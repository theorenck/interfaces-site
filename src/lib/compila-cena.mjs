// Transforma uma página no formato do protótipo (x-dc, sc-if, sc-for, {{ }}) em
// HTML completo + uma tabela de ligações que o runtime (cena-runtime.js) usa no navegador.
// O texto inteiro sai pronto no HTML: buscador e IA leem sem rodar JavaScript.
import { parseFragment, serialize, defaultTreeAdapter as T } from 'parse5';
import vm from 'node:vm';

const SO_VAR = /^\s*\{\{\s*([\w.$]+)\s*\}\}\s*$/;
const TEM_VAR = /\{\{\s*([\w.$]+)\s*\}\}/g;
const MARCAS = /\{\{/;
export const acha = (nome, esc) => nome.split('.').reduce((o, k) => (o == null ? undefined : o[k]), esc);
const monta = (txt, esc) => {
  const um = txt.match(SO_VAR);
  if (um) return acha(um[1], esc);
  return txt.replace(TEM_VAR, (_, n) => { const v = acha(n, esc); return v == null || v === false ? '' : String(v); });
};

export function separa(fonte) {
  const ini = fonte.indexOf('<x-dc>'), fim = fonte.indexOf('</x-dc>');
  let corpo = fonte.slice(ini + 6, fim);
  const css = [];
  corpo = corpo.replace(/<helmet>([\s\S]*?)<\/helmet>/, (_, h) => {
    h.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (_, c) => css.push(c));
    return '';
  });
  const s = fonte.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/);
  if (!s) throw new Error('cena sem script');
  return { corpo, css: css.join('\n'), script: s[1], titulo: (fonte.match(/<title>(.*?)<\/title>/) || [])[1] };
}

export function valoresIniciais(script, estado) {
  const nada = () => {};
  const janela = { matchMedia: () => ({ matches: false, addEventListener: nada }), innerWidth: 1280, innerHeight: 800, addEventListener: nada };
  const ctx = vm.createContext({ ...janela, window: janela, console, document: { addEventListener: nada, documentElement: {} }, encodeURIComponent, localStorage: { getItem: () => null } });
  return vm.runInContext(`class DCLogic{constructor(p){this.props=p||{};this.state={}}setState(){}forceUpdate(){}};${script};(()=>{const c=new Component({});Object.assign(c.state,${JSON.stringify(estado || {})});return c.renderVals()})()`, ctx);
}

export function compila(fonte, arruma = (x) => x) {
  const { corpo, css, script, titulo } = separa(fonte);
  const arv = parseFragment(corpo);
  const lig = [];          // ligações por número
  const moldes = [];       // <template> dos sc-if e dos itens de sc-for
  const vals = valoresIniciais(script);
  const SVG = 'http://www.w3.org/2000/svg';
  const novo = (l) => (lig.push(l), lig.length - 1);
  const com = (t) => T.createCommentNode(t);

  // 1ª passada: arranca os {{ }} e deixa a marca. Os sc-if/sc-for viram pares de comentários.
  function prepara(pai) {
    const filhos = pai.childNodes.slice();
    for (const n of filhos) {
      if (n.nodeName === '#text') {
        if (MARCAS.test(n.value)) {
          const sozinho = pai.childNodes.filter((x) => x.nodeName !== '#comment').length;
          const id = novo({ t: 'texto', x: n.value });
          // o texto fica entre comentários, assim o navegador nunca o junta ao vizinho
          T.insertBefore(pai, com('t' + id), n);
          n.$t = id;
          if (sozinho > 1) { const i = pai.childNodes.indexOf(n), d = pai.childNodes[i + 1]; const c = com('/'); d ? T.insertBefore(pai, c, d) : T.appendChild(pai, c); }
        }
        continue;
      }
      if (!n.attrs) continue;
      const a = Object.fromEntries(n.attrs.map((x) => [x.name, x.value]));
      if (n.tagName === 'sc-if' || n.tagName === 'sc-for') {
        const emSvg = n.namespaceURI === SVG;
        const nome = (n.tagName === 'sc-if' ? a.value : a.list).match(SO_VAR)[1];
        prepara(n);
        if (emSvg) {
          if (n.tagName !== 'sc-if') throw new Error('sc-for dentro de svg');
          n.tagName = n.nodeName = 'g';
          n.attrs = [{ name: 'data-l', value: String(novo({ t: 'attrs', mostra: nome })) }];
          n.$mostra = nome;
          continue;
        }
        const id = novo(n.tagName === 'sc-if' ? { t: 'se', v: nome } : { t: 'cada', v: nome, as: a.as });
        n.$bloco = id;
        continue;
      }
      const l = {};
      n.attrs = n.attrs.filter(({ name, value }) => {
        if (name.startsWith('hint-')) return false;
        if (!MARCAS.test(value)) return true;
        if (name === 'ref') l.ref = value.match(SO_VAR)[1];
        else if (name === 'key') l.key = value.match(SO_VAR)[1];
        else if (name.startsWith('on')) (l.ev ||= {})[name.slice(2)] = value.match(SO_VAR)[1];
        else { (l.at ||= {})[name] = value; }
        return false;
      });
      if (Object.keys(l).length) n.attrs.push({ name: 'data-l', value: String(novo({ t: 'attrs', ...l })) });
      prepara(n);
    }
  }
  prepara(arv);

  const copia = (n) => {
    const c = { ...n };
    if (n.attrs) c.attrs = n.attrs.map((x) => ({ ...x }));
    if (n.childNodes) c.childNodes = n.childNodes.map((f) => { const k = copia(f); k.parentNode = c; return k; });
    return c;
  };
  const caixa = (nos) => { const f = T.createDocumentFragment(); nos.forEach((n) => T.appendChild(f, n)); return f; };

  // 2ª passada: preenche com os valores iniciais.
  function preenche(pai, esc) {
    const saida = [];
    for (const n of pai.childNodes) {
      if (n.$bloco != null) {
        const l = lig[n.$bloco];
        if (!moldes[n.$bloco]) { moldes[n.$bloco] = ' '; moldes[n.$bloco] = serialize(molde(n)); }
        saida.push(com('b' + n.$bloco));
        const v = acha(l.v, esc);
        if (l.t === 'se') { if (v) saida.push(...preenche(copia(n), esc)); }
        else (v || []).forEach((item) => saida.push(com('i'), ...preenche(copia(n), { ...esc, [l.as]: item })));
        saida.push(com('/b' + n.$bloco));
        continue;
      }
      if (n.$t != null) {
        const v = monta(lig[n.$t].x, esc);
        n.value = v == null || v === false || v === true ? '' : String(v);
        saida.push(n); continue;
      }
      const id = n.attrs && n.attrs.find((x) => x.name === 'data-l');
      if (id) {
        const l = lig[id.value];
        for (const [k, x] of Object.entries(l.at || {})) {
          const v = monta(x, esc);
          if (v == null || (v === false && !k.startsWith('aria-'))) continue;
          n.attrs.push({ name: k, value: String(v) });
        }
        if (l.mostra && !acha(l.mostra, esc)) n.attrs.push({ name: 'style', value: 'display:none' });
      }
      if (n.childNodes) { n.childNodes = preenche(n, esc); n.childNodes.forEach((f) => { f.parentNode = n; }); }
      saida.push(n);
    }
    return saida;
  }
  // molde de um bloco: mesma marcação, com os blocos internos vazios (o runtime os enche)
  function molde(n) {
    const c = copia(n);
    const anda = (p) => {
      p.childNodes = p.childNodes.flatMap((f) => {
        if (f.$bloco != null) {
          if (!moldes[f.$bloco]) { moldes[f.$bloco] = ' '; moldes[f.$bloco] = serialize(molde(f)); }
          return [com('b' + f.$bloco), com('/b' + f.$bloco)];
        }
        if (f.$t != null) f.value = ' ';
        if (f.childNodes) anda(f);
        return [f];
      });
    };
    anda(c);
    return caixa(c.childNodes.slice());
  }

  let html = serialize(caixa(preenche(arv, vals)));
  const usados = moldes.map((m, i) => (m ? `<template data-m="${i}">${m}</template>` : '')).join('');
  return { html: arruma(html.trim()), moldes: arruma(usados), css, script, lig, titulo };
}
