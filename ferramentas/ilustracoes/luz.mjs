// O estilo do blog: personagens do site + luz e sombra mais fortes + grão
import { writeFileSync } from 'node:fs';
import P from './personagens.mjs';
const { pessoa, CABECA, SENT, EMPE, LUANA, EU, CINCO, gr, tra, pt, tr, ci, re, el } = P, S = process.argv[2] || '.';
// contraluz: a figura inteira escurece e só o lado da luz fica aceso
const contra = (id, lx, ly, r, cor, op, reg = '-500" y="-500" width="2600" height="2000') => `<filter id="${id}" filterUnits="userSpaceOnUse" x="${reg}" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="${-lx * r}" dy="${-ly * r}"/><feGaussianBlur stdDeviation="${r * .45}" result="a"/><feFlood flood-color="${cor}" flood-opacity="${op}"/><feComposite in2="a" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="b"/></feMerge></filter>`;
const sil = (id, cor, b) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="${b}"/></filter>`;
const rad = (id, x, y, r, ...p) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${p.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const GR = '<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><filter id="b40" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="40"/></filter><filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.5"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>';
const svg = (nome, w, h, defs, c, g = .5) => (ult = defs) && writeFileSync(`${S}/${nome}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="isolation:isolate"><defs>${GR}${defs}</defs>${c}<rect width="${w}" height="${h}" filter="url(#grao)" opacity="${g}" style="mix-blend-mode:soft-light"/></svg>`);
// peça solta com fundo transparente, para o kit do Canva; usa as definições da última cena
let ult = '';
const recorte = (nome, w, h, c) => writeFileSync(`${S}/r-${nome}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -300 ${w + 600} ${h + 600}" width="${w + 600}" height="${h + 600}"><defs>${GR}${ult}</defs>${c}</svg>`);
// cabelo solto articulado: a parte que cai do pescoço para baixo gira no próprio eixo, para pender com a gravidade quando a cabeça inclina
const cai = (s, ang, cor = '#1E1F22') => s.replace(/<path d="(M[-\d. L]+Z)" fill="(#\w+)"/g, (m, d, c) => { if (c !== cor || !/ 4\d/.test(d)) return m; return `<path d="${d.replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g, (_, l, x, y) => { x = +x + 21; y = +y - 2; const k = Math.max(0, Math.min(1, x > 17 && y < 6 ? 0 : (y + 4) / 26)), a = ang * k * Math.PI / 180; return `${l}${(x * Math.cos(a) - y * Math.sin(a) - 21).toFixed(2)} ${(x * Math.sin(a) + y * Math.cos(a) + 2).toFixed(2)}`; })}" fill="${c}"`; });
// SOMBRA DE VERDADE. A figura é uma pessoa() da cena, em cores, com o que estiver nas mãos. Ela passa por etapas, uma por cima da outra:
// 1 a pessoa  2 a projeção (a luz baixa inclina, estica e aumenta)  3 as cores viram dois tons  4 o desfoque cresce longe dos pés  5 a parede aparece através dela
// p = { x, y: onde os pés encostam; vira, aumenta, estica, inclina, borra, escuro, claro, alto }, ate = em que etapa parar
const defsSombra = (p) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), A = h(p.escuro), B = h(p.claro), area = 'filterUnits="userSpaceOnUse" x="-600" y="-600" width="2800" height="2300"';
  return `<filter id="tons" ${area} color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${A.map((a, i) => { const d = B[i] - a; return `${(d * .45).toFixed(3)} ${(d * .5).toFixed(3)} ${(d * .2).toFixed(3)} 0 ${a.toFixed(3)}`; }).join(' ')} 0 0 0 1 0"/></filter><filter id="perto" ${area}><feGaussianBlur stdDeviation="${p.borra * .25}"/></filter><filter id="longe" ${area}><feGaussianBlur stdDeviation="${p.borra}"/></filter>`
    + `<linearGradient id="subindo" gradientUnits="userSpaceOnUse" x1="0" y1="${p.y - p.alto}" x2="0" y2="${p.y}"><stop offset="0" stop-color="#000"/><stop offset=".4" stop-color="#000"/><stop offset="1" stop-color="#FFF"/></linearGradient><mask id="mPerto" maskUnits="userSpaceOnUse" x="-600" y="-600" width="2800" height="2300"><rect x="-600" y="-600" width="2800" height="2300" fill="url(#subindo)"/></mask>`; };
const sombra = (figura, p, ate = 5) => {
  const dePe = (g) => gr(`translate(${p.x} ${p.y})`, gr(`scale(${p.vira} 1)`, g));
  if (ate === 1) return dePe(gr(`scale(${p.aumenta * .86})`, figura));
  let s = dePe(gr(`skewX(${p.inclina})`, gr(`scale(1 ${p.estica})`, gr(`scale(${p.aumenta})`, figura))));
  if (ate >= 3) s = `<g filter="url(#tons)">${s}</g>`;
  if (ate >= 4) s = `<g filter="url(#longe)">${s}</g><g mask="url(#mPerto)"><g filter="url(#perto)">${s}</g></g>`;
  return ate >= 5 ? `<g opacity="${p.opaca}">${s}</g>` : s;
};
// o que a prancha do canvas deixa mexer; aqui, vazio, vale o padrão da cena
const opcoes = {};
const mult = (w, h, id) => `<rect width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:multiply"/>`, tela = (w, h, id) => `<rect width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
const poltrona = (c, c2, f) => f ? re(-40, -88, 74, 20, 10, c2) + re(-34, -76, 14, 50, 6, c2) + re(18, -76, 14, 50, 6, c2) : re(-34, -14, 8, 16, 3, '#8A5A3C') + re(34, -14, 8, 16, 3, '#8A5A3C') + re(-54, -156, 36, 142, 17, c) + re(-48, -62, 98, 48, 14, c);
const vaso = (x, y, s, c) => gr(tra(x, y, s), pt('M0 -38C-40 -60 -42 -104 -28 -124C-10 -104 0 -76 0 -38Z', '#7F9F8A') + pt('M0 -38C40 -56 46 -92 36 -116C14 -98 2 -72 0 -38Z', '#ABBEA8') + pt('M0 -38C-12 -84 -4 -126 6 -146C18 -118 14 -76 0 -38Z', '#6C8B77') + pt('M-20 -42H20L15 0H-15Z', c));
const sala = (w, h, y, parede, chao, roda) => re(0, 0, w, h, 0, parede) + re(0, y, w, h, 0, chao) + re(0, y - 10, w, 12, 0, roda);

// o emaranhado: sempre o mesmo desenho, porque o sorteio começa sempre do mesmo ponto; pula = quantos sorteios saltar para ter outro
const no = (cx, cy, r, k, pula = 0) => { let s = 11; const alea = () => (s = (s * 16807) % 2147483647) / 2147483647; while (pula--) alea(); const p = []; let a = 0; for (let i = 0; i < k; i++) { a += 1.9 + alea() * 1.5; const q = r * (.7 + 1 * alea()); p.push([cx + q * Math.cos(a) * 1.1, cy + q * Math.sin(a) * .9]); } let d = `M${p[0]}`; for (let i = 1; i < k - 1; i++) d += `Q${p[i]} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; return d; };
const pontos = (cx, cy, r, st, cor, f) => { let s = ''; for (let i = -9; i < 10; i++) for (let j = -9; j < 10; j++) { const x = cx + i * st, y = cy + j * st; if (Math.hypot(x - cx, y - cy) > r) continue; const d = Math.hypot(x - f[0], y - f[1]), g = Math.exp(-((d / (st * 2)) ** 2)); s += `<circle cx="${x}" cy="${y}" r="${(st * (.12 + .27 * g)).toFixed(1)}" opacity="${(.55 + .45 * g).toFixed(2)}"/>`; } return `<g fill="${cor}">${s}</g>`; };
const busto = (c, x, y, s, v, o = {}) => gr(`translate(${x} ${y}) scale(${s * v} ${s})`, pessoa({ cor: c, ...o, y: 226 }));
const fio = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * 2}" stroke-linecap="round" opacity=".45" filter="url(#b10)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export { P, sil, contra, rad, svg, recorte, cai, sombra, defsSombra, opcoes, mult, tela, poltrona, vaso, sala, no, pontos, busto, fio };
