/* Põe as cenas com luz na página inicial (as duas) e na do Centro de TDAH Adulto (a do computador), com as micro animações de move-luz.js.
   Uso: node cenas-inicio.mjs <pasta> && node pagina-inicial.mjs <pasta>. Pode rodar de novo quando uma cena mudar. */
import fs from 'node:fs';
const PASTA = process.argv[2], MOVE = new URL('./move-luz.js', import.meta.url);
const CENAS = [
  ['historia', 'i-historia-fiel-parede', 'Pessoa de costas diante de uma parede de quadros fora de ordem, com um espaço ainda vazio, à luz de uma luminária'],
  ['mesa', 'i-abas-fiel', 'Pessoa de costas, em contraluz, diante do computador com várias abas abertas, bilhetes e um relógio na parede'],
];
for (const [arq, quais] of [['index', ['historia', 'mesa']], ['centro-tdah-adulto', ['mesa']]]) {
const ALVO = new URL(`../../src/cenas/${arq}.html`, import.meta.url);
let t = fs.readFileSync(ALVO, 'utf8');
for (const [k, f, alt] of CENAS.filter((c) => quais.includes(c[0]))) {
  const s = fs.readFileSync(`${PASTA}/${f}.svg`, 'utf8');
  // cada cena com ids só dela, e tags fechadas por extenso
  const c = s.slice(s.indexOf('>') + 1, s.lastIndexOf('</svg>')).replace(/(id="|url\(#)([\w]+)/g, `$1${k}-$2`).replace(/<(\w+)([^>]*?)\/>/g, '<$1$2></$1>');
  const a = t.indexOf(`<svg class="cena" data-cena="${k}"`), z = t.indexOf('</svg>', a) + 6;
  if (a < 0) throw new Error('não achei a cena ' + k);
  t = t.slice(0, a) + `<svg class="cena" data-cena="${k}" viewBox="0 0 1120 1120" role="img" aria-label="${alt}" style="display: block; width: 100%; height: auto; isolation: isolate">${c}</svg>` + t.slice(z);
}
// a cena não é mais redesenhada inteira a cada passo: só a peça marcada com data-m se mexe
const mov = 'moveLuz(el, tipo, v) {\n' + fs.readFileSync(MOVE, 'utf8') + 'moveLuz(el, tipo, v);\n}\n';
const i = t.includes('\ncenasCasa() {') ? t.indexOf('\ncenasCasa() {') : t.indexOf('\nmoveLuz(el, tipo, v) {');
t = t.slice(0, i + 1) + mov + t.slice(t.indexOf('ligarCenas(raiz) {'));
t = t.replace('this.tinta = this.tinta || this.cenasCasa();\n', '').replace("c.el.innerHTML = this.tinta[c.tipo](c.tipo === 'mesa' ? h : s);", "this.moveLuz(c.el, c.tipo, c.tipo === 'mesa' ? h : s);");
if (/cenasCasa|this\.tinta/.test(t)) throw new Error('sobrou o desenho antigo');
fs.writeFileSync(ALVO, t);
}
