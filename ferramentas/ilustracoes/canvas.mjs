// Leva cada ilustração para o canvas do redesign como código, não como imagem: a prancha traz a pessoa(), as funções de luz e a cena, e se desenha sozinha.
// node canvas.mjs <pasta> pranchas.json  -> uma prancha .dc.html por cena ou recorte; pranchas.json diz o nome, a medida e a parte de cada uma
import { readFileSync, writeFileSync } from 'node:fs';
import P from './personagens.mjs';
const aqui = (f) => readFileSync(new URL(f, import.meta.url), 'utf8'), S = process.argv[2], med = JSON.parse(readFileSync(process.argv[3], 'utf8'));
const site = aqui('../../src/cenas/avaliacao-neuropsicologica.html');
let gente = site.slice(site.indexOf('const PAL = {'), site.indexOf('const CINCO = {')) + site.slice(site.indexOf('const CINCO = {'), site.indexOf('\n', site.indexOf('const CINCO = {'))) + "\nconst LUANA = { ...QUATRO, corte: 'solto' };";
gente = gente.replace("rabo: 'ana' }", "rabo: 'ana', ju: 'ju' }").replace('A25 27 0 0 1 8 -27', 'A25 27 0 0 1 13.3 -28.4');
const luz = aqui('./luz.mjs').split('\n').filter((l) => !/^(import|export|const \{ pessoa)/.test(l)).join('\n');
const blocos = {}; // nome do desenho -> o trecho do arquivo que o faz
for (const f of ['cenas-mitos.mjs', 'cenas-capas.mjs', 'cenas-artigos.mjs', 'cenas-explica.mjs', 'cenas-inicio.mjs', 'conceitos.mjs']) {
  const t = aqui('./' + f), ini = t.slice(0, t.indexOf('\n/*')).split('\n').filter((l) => !/^(import|\/\/)/.test(l)).join('\n').replace(/const \{ pessoa.*?\} = P(, |;)/, (m, x) => (x === ', ' ? 'const ' : ''));
  for (const b of t.slice(t.indexOf('\n/*')).split(/\n(?=\/\*)/)) for (const m of b.matchAll(/(svg|recorte|cena)\('([\w-]+)'( \+ SUF)?/g)) for (const suf of m[3] ? ['', ...[...b.matchAll(/, '(-\w+)'[\],]/g)].map((q) => q[1])] : ['']) blocos[(m[1] === 'recorte' ? 'r-' : '') + m[2] + suf] = [ini, b.trim()];
}
const DE = { curto: ['gui', 'teo'], longo: ['marina', 'clara'], solto: ['luana'], coque: ['helena'], topete: ['bento'], ondas: ['laura', 'lauraE'], cacho: ['davi'], rabo: ['ana', 'anaE'], ju: ['ju'], grisalho: ['artur'] };
const COR = { LUANA: 'solto', EU: 'curto', CINCO: 'longo', PAR: 'longo', CTA: 'coque', BENTO: 'topete', LAURA: 'ondas', DOIS: 'cacho', ANA: 'rabo', JU: 'ju', TRES: 'grisalho' };
const cabecas = (c) => { const q = {}; for (const k in COR) if (new RegExp(`\\b${k}\\b`).test(c)) for (const n of DE[COR[k]]) if (P.CABECA[n]) q[n] = P.CABECA[n]; return 'const CABECA = ' + JSON.stringify(q).replaceAll('</', '<\\/') + ';\n'; };
const lista = [];
for (const d of med) {
  const [ini, b] = d.alvo.reduce(([i, x], n) => [blocos[n][0], x.includes(blocos[n][1]) ? x : (x + '\n' + blocos[n][1]).trim()], ['', '']);
  const codigo = ini + '\n' + b, ger = gente.replace(/const CABECA = \{.*?\};\n/, () => cabecas(codigo));
  const [x, y, w, h] = d.caixa, props = { ...(d.props || {}), $preview: { width: d.pw || d.w, height: d.ph || d.h } };
  const fonte = `/* QUEM: a pessoa do site, com as cabeças desta cena. É a mesma da R9Avaliacao */
${ger}
/* COMO: luz, sombra e grão do blog */
${luz.replace("const S = process.argv[2] || '.';", '')}
/* A CENA */
${codigo}`;
  // aqui os desenhos vão para FEITOS, em vez de virar arquivo; cada um com ids só dele
  const corpo = fonte.replace(/const svg = [^\n]*\n/, () => `const FEITOS = {}, meus = (nome, s) => s.replace(/(id="|url\\(#)(\\w+)/g, '$1${d.arquivo}-' + nome + '-$2');
const svg = (nome, w, h, defs, c, g = .5) => { ult = defs; FEITOS[nome] = meus(nome, \`<defs>\${GR}\${defs}</defs>\${c}\` + (g ? \`<rect width="\${w}" height="\${h}" filter="url(#grao)" opacity="\${g}" style="mix-blend-mode:soft-light"/>\` : '')); };\n`)
    .replace(/const recorte = [^\n]*\n/, () => "const recorte = (nome, w, h, c) => { FEITOS['r-' + nome] = meus('r-' + nome, `<defs>${GR}${ult}</defs>${c}`); };\n")
    .replace(/const opcoes = \{\};/, 'const opcoes = props;').replaceAll('</script', '<\\/script');
  const devolve = d.pares ? `return ${JSON.stringify(d.pares)}.map(([n, a, v]) => '<svg x="' + a + '" y="0" width="640" height="800" viewBox="' + v + '">' + FEITOS[n] + '</svg>').join('');` : `return FEITOS['${d.alvo[0]}'];`;
  const desenha = `function desenha(props = {}) {\n${corpo}\n${devolve}\n}`;
  const parado = new Function(desenha + '\nreturn desenha();')().replace(/<(\w+)([^>]*?)\/>/g, '<$1$2></$1>');
  const svgTag = `<svg ref="{{ pega }}" role="img" aria-label="${d.alt.replaceAll('"', '')}" viewBox="${x} ${y} ${w} ${h}" width="${d.w}" height="${d.h - (d.topo || 0)}" style="display: block; isolation: isolate; overflow: hidden${d.estilo || ''}">${parado}</svg>`;
  writeFileSync(`${S}/${d.arquivo}.dc.html`, `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>${d.titulo}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${d.html ? '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;500;600;700&amp;display=swap">\n' : ''}<style>
body{margin:0}
</style>
</helmet>
${d.html ? d.html.replace('<!--svg-->', () => svgTag) : `<div style="width: ${d.w}px; height: ${d.h}px; overflow: hidden">${svgTag}</div>`}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${JSON.stringify(props).replaceAll('&', '&amp;').replaceAll("'", '&#39;')}'>
${desenha}
class Component extends DCLogic {
pinta() { if (this.el) this.el.innerHTML = desenha(this.props); }
componentDidMount() { this.pinta(); }
componentDidUpdate() { this.pinta(); }
renderVals() { return { pega: (el) => { this.el = el; } }; }
}
</script>
</body>
</html>
`);
  lista.push([d.arquivo, d.w, d.h]);
}
console.log(lista.length, 'pranchas');
