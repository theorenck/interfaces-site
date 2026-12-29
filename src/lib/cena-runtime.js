// Runtime mínimo das cenas: faz no HTML já pronto o que o protótipo fazia com React.
// Mesma vida do original: renderVals, ref, setState agrupado, didMount, didUpdate, unmount.
const acha = (nome, esc) => { let o = esc; for (const k of nome.split('.')) { if (o == null) return; o = o[k]; } return o; };
const UM = /^\s*\{\{\s*([\w.$]+)\s*\}\}\s*$/, VARS = /\{\{\s*([\w.$]+)\s*\}\}/g;
const monta = (txt, esc) => { const u = txt.match(UM); if (u) return acha(u[1], esc); return txt.replace(VARS, (_, n) => { const v = acha(n, esc); return v == null || v === false ? '' : v; }); };

export class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(novo, feito) {
    this.state = { ...this.state, ...(typeof novo === 'function' ? novo(this.state) : novo) };
    this.$pede && this.$pede(feito);
  }
  forceUpdate(feito) { this.$pede && this.$pede(feito); }
  componentDidMount() {} componentDidUpdate() {} componentWillUnmount() {}
}

function poeAtributo(el, nome, v, antes) {
  if (nome === 'style') {
    // só mexe no que mudou: as cenas também escrevem estilo direto no elemento
    const a = document.createElement('i'), b = document.createElement('i');
    a.style.cssText = antes || ''; b.style.cssText = v || '';
    for (const p of a.style) if (!b.style.getPropertyValue(p)) el.style.removeProperty(p);
    for (const p of b.style) if (a.style.getPropertyValue(p) !== b.style.getPropertyValue(p)) el.style.setProperty(p, b.style.getPropertyValue(p), b.style.getPropertyPriority(p));
    return;
  }
  if (v == null || (v === false && !nome.startsWith('aria-'))) el.removeAttribute(nome); else el.setAttribute(nome, v);
}

export function montaCena(Classe, lig, raiz) {
  const cena = new Classe({});
  const moldes = {};
  document.querySelectorAll('template[data-m]').forEach((t) => { moldes[t.dataset.m] = t; });

  // liga uma sequência de nós vivos; "pronto" = o HTML já veio com os valores desta passada
  function liga(nos, pronto) {
    const partes = [];
    const anda = (lista) => {
      for (let i = 0; i < lista.length; i++) {
        const n = lista[i];
        if (n.nodeType === 8) {
          const m = n.data;
          if (m[0] === 't') {
            const l = lig[m.slice(1)];
            let t = n.nextSibling;
            if (!t || t.nodeType !== 3) { t = document.createTextNode(''); n.after(t); if (lista[i + 1] !== t) lista.splice(i + 1, 0, t); }
            partes.push(texto(t, l, pronto));
          } else if (m[0] === 'b') {
            const fim = '/' + m; let j = i + 1; while (!(lista[j].nodeType === 8 && lista[j].data === fim)) j++;
            partes.push(bloco(m.slice(1), lista[j], lista.slice(i + 1, j), pronto));
            i = j;
          }
          continue;
        }
        if (n.nodeType !== 1) continue;
        // filhos primeiro, como o React faz com os refs
        if (n.firstChild) anda([...n.childNodes]);
        if (n.dataset.l != null) partes.push(elemento(n, lig[n.dataset.l], pronto));
      }
    };
    anda(nos);
    return {
      nos,
      atualiza: (esc) => partes.forEach((p) => p.atualiza(esc)),
      solta: () => partes.forEach((p) => p.solta && p.solta()),
    };
  }
  function texto(t, l, pronto) {
    let antes, novo = pronto;
    return { atualiza(esc) { let v = monta(l.x, esc); v = v == null || typeof v === 'boolean' ? '' : String(v); if (v !== antes && !novo) t.data = v; antes = v; novo = false; } };
  }
  function elemento(el, l, pronto) {
    const antes = {}, evs = {}; let ref, visto, primeiro = true;
    for (const nome in l.ev || {}) el.addEventListener(nome, (e) => { const f = evs[nome]; if (f) return f(e); });
    return {
      atualiza(esc) {
        for (const k in l.at || {}) { const v = monta(l.at[k], esc); if (v !== antes[k] || primeiro) { if (!(primeiro && pronto)) poeAtributo(el, k, v, antes[k]); antes[k] = v; } }
        for (const k in l.ev || {}) evs[k] = acha(l.ev[k], esc);
        if (l.mostra) { const v = !!acha(l.mostra, esc); if (v !== visto) { el.style.display = v ? '' : 'none'; visto = v; } }
        if (l.ref && primeiro) { ref = acha(l.ref, esc); if (typeof ref === 'function') fila.push(() => ref(el)); }
        primeiro = false;
      },
      solta() { if (typeof ref === 'function') ref(null); },
    };
  }
  function cria(id) { const f = moldes[id].content.cloneNode(true); return [...f.childNodes]; }
  function chaveDe(nos, esc) { for (const n of nos) if (n.dataset && n.dataset.l != null && lig[n.dataset.l].key) return acha(lig[n.dataset.l].key, esc); }
  function bloco(id, fim, dentro, pronto) {
    const l = lig[id];
    let vivos = [], primeiro = true;
    const tira = (v) => { v.solta(); v.nos.forEach((n) => n.remove()); };
    const poe = (esc) => { const nos = cria(id); const v = liga(nos, false); v.nos.forEach((n) => fim.before(n)); v.atualiza(esc); return v; };
    return {
      atualiza(esc) {
        if (l.t === 'se') {
          const quer = !!acha(l.v, esc);
          if (primeiro && pronto && quer) { vivos = [liga(dentro, true)]; vivos[0].atualiza(esc); }
          else if (quer) { if (vivos[0]) vivos[0].atualiza(esc); else vivos = [poe(esc)]; }
          else if (vivos[0]) { tira(vivos[0]); vivos = []; }
        } else {
          const lista = acha(l.v, esc) || [];
          if (primeiro && pronto) {
            const grupos = []; for (const n of dentro) { if (n.nodeType === 8 && n.data === 'i') grupos.push([]); else grupos[grupos.length - 1].push(n); }
            vivos = grupos.map((g) => liga(g, true));
          }
          while (vivos.length > lista.length) tira(vivos.pop());
          lista.forEach((item, i) => {
            const e = { ...esc, [l.as]: item }; let v = vivos[i];
            const k = v ? chaveDe(v.nos, e) : 0;
            if (v && v.k !== undefined && v.k !== k) { tira(v); v = null; }
            if (v) v.atualiza(e); else { v = poeEm(e, vivos[i + 1]); vivos[i] = v; }
            v.k = chaveDe(v.nos, e);
          });
        }
        primeiro = false;
      },
      solta() { vivos.forEach((v) => v.solta()); },
    };
    function poeEm(esc, prox) { const v = liga(cria(id), false); const alvo = prox ? prox.nos[0] : fim; v.nos.forEach((n) => alvo.before(n)); v.atualiza(esc); return v; }
  }

  let fila = [], marcado = false, feitos = [];
  const passa = (esc) => { arv.atualiza(esc); const f = fila; fila = []; f.forEach((x) => x()); };
  const arv = liga([...raiz.childNodes], true);
  passa(cena.renderVals());
  cena.$pede = (feito) => {
    if (feito) feitos.push(feito);
    if (marcado) return; marcado = true;
    queueMicrotask(() => { marcado = false; const f = feitos; feitos = []; passa(cena.renderVals()); cena.componentDidUpdate(); f.forEach((x) => x.call(cena)); });
  };
  cena.componentDidMount();
  return cena;
}
