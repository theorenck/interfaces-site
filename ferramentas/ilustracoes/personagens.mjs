// Os personagens do site, tirados da cena da Avaliação, para montar ilustrações novas com o mesmo traço.
import { readFileSync } from 'node:fs';
const t = readFileSync(new URL('../../src/cenas/avaliacao-neuropsicologica.html', import.meta.url), 'utf8');
const corpo = t.slice(t.indexOf('const PAL = {'), t.indexOf('const CINCO = {')).replace("rabo: 'ana' }", "rabo: 'ana', ju: 'ju' }").replace('A25 27 0 0 1 8 -27', 'A25 27 0 0 1 13.3 -28.4'); // a Ju só existe na cena do CTA; o arco do fone passa um pouco do contorno do cabelo
const cinco = t.slice(t.indexOf('const CINCO = {'), t.indexOf('\n', t.indexOf('const CINCO = {')));
const nomes = 'PAL,CABECA,pessoa,rosto,EMPE,SENT,SOLTO,SOLTOF,gr,tra,pt,tr,ci,re,el,n,mix,EU,CTA,BENTO,LAURA,PAR,DOIS,TRES,QUATRO,CINCO';
const P = new Function(corpo + cinco + `\nreturn {${nomes}};`)();
// as outras cabeças aprovadas moram nas outras cenas
for (const c of ['servicos', 'centro-tdah-adulto', 'psiquiatria', 'psicoterapia']) for (const m of readFileSync(new URL(`../../src/cenas/${c}.html`, import.meta.url), 'utf8').matchAll(/const CABECA = (\{.*?\});\n/g)) { const o = new Function('return ' + m[1])(); for (const k in o) P.CABECA[k] ??= o[k]; }
P.LUANA = { ...P.QUATRO, corte: 'solto' };
export default P;
