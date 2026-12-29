// Cenas da matéria dos mitos: personagens do site + luz e sombra mais fortes + grão. node cenas-mitos.mjs <pasta>
import { writeFileSync } from 'node:fs';
import P from './personagens.mjs';
const { pessoa, CABECA, SENT, EMPE, LUANA, EU, CINCO, gr, tra, pt, tr, ci, re, el } = P, S = process.argv[2] || '.';
// vol: cada peça ganha sombra do lado oposto à luz e um fio de luz do lado dela. lx, ly = para onde a luz está
const vol = (id, lx, ly, sombra = '#1A1230', fs = .5, luz = '#FFE3B0', fl = .6, k = .7) => [[id, '-200" y="-340" width="400" height="420', k], [id + 'G', '0" y="0" width="1600" height="1120', k * 1.6]].map(([id, reg, k]) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="${reg}" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="${lx * 8 * k}" dy="${ly * 8 * k}"/><feGaussianBlur stdDeviation="${5 * k}" result="a"/><feComposite in="SourceAlpha" in2="a" operator="out" result="b"/><feFlood flood-color="${sombra}" flood-opacity="${fs}"/><feComposite in2="b" operator="in" result="som"/><feOffset in="SourceAlpha" dx="${-lx * 2.6 * k}" dy="${-ly * 2.6 * k}"/><feGaussianBlur stdDeviation="${1.3 * k}" result="c"/><feComposite in="SourceAlpha" in2="c" operator="out" result="d"/><feFlood flood-color="${luz}" flood-opacity="${fl}"/><feComposite in2="d" operator="in" result="lu"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="som"/><feMergeNode in="lu"/></feMerge></filter>`).join('');
const sil = (id, cor, b) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="${b}"/></filter>`;
// peças vizinhas da mesma cor (rosto e nariz, tronco e ombro) recebem a luz como uma coisa só
const corDe = (e) => { const f = e.match(/fill="(.*?)"/)?.[1]; return f && f !== 'none' ? f : e.match(/stroke="(.*?)"/)?.[1]; };
const luz = (s, f) => s.replace(/(?:<(?:path|circle|rect|ellipse) [^>]*?\/>)+/g, (m) => { let o = '', ant; for (const e of m.match(/<[^>]*>/g)) { const c = corDe(e); if (c !== ant) o += (ant ? '</g>' : '') + `<g filter="url(#${f})">`; ant = c; o += e; } return o + '</g>'; });
const rad = (id, x, y, r, ...p) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${p.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const GR = '<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><filter id="b40" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="40"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>';
const svg = (nome, w, h, defs, c, g = .5) => writeFileSync(`${S}/${nome}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="isolation:isolate"><defs>${GR}${defs}</defs>${c}<rect width="${w}" height="${h}" filter="url(#grao)" opacity="${g}" style="mix-blend-mode:soft-light"/></svg>`);
const mult = (w, h, id) => `<rect width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:multiply"/>`, tela = (w, h, id) => `<rect width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
const poltrona = (c, c2, f) => f ? re(-40, -88, 74, 20, 10, c2) + re(-34, -76, 14, 50, 6, c2) + re(18, -76, 14, 50, 6, c2) : re(-34, -14, 8, 16, 3, '#8A5A3C') + re(34, -14, 8, 16, 3, '#8A5A3C') + re(-54, -156, 36, 142, 17, c) + re(-48, -62, 98, 48, 14, c);
const vaso = (x, y, s, c) => gr(tra(x, y, s), pt('M0 -38C-40 -60 -42 -104 -28 -124C-10 -104 0 -76 0 -38Z', '#7F9F8A') + pt('M0 -38C40 -56 46 -92 36 -116C14 -98 2 -72 0 -38Z', '#ABBEA8') + pt('M0 -38C-12 -84 -4 -126 6 -146C18 -118 14 -76 0 -38Z', '#6C8B77') + pt('M-20 -42H20L15 0H-15Z', c));
const sala = (w, h, y, parede, chao, roda) => re(0, 0, w, h, 0, parede) + re(0, y, w, h, 0, chao) + re(0, y - 10, w, 12, 0, roda);

/* abertura: Luana na poltrona, à noite, com o celular */
{
  const X = 1130, Y = 822, E = 3.4, fx = X - 74 * E, fy = Y - 113 * E;
  const cel = gr(tra(62, -56, 1, -20), re(-4, -19, 8, 38, 3, '#1E1F22') + re(-5, -16, 2.4, 32, 1, '#FFF6DE'));
  const pose = { cor: LUANA, ...SENT, inc: 5, cab: 13, bf: [14, 34, 50, 16], bt: [16, 34, 47, 24], frente: cel };
  const bal = (x, y, s, o, inv) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${pt(inv ? 'M22 0H138A22 22 0 0 1 160 22V54A22 22 0 0 1 138 76H6A6 6 0 0 1 0 70V22A22 22 0 0 1 22 0Z' : 'M22 0H138A22 22 0 0 1 160 22V70A6 6 0 0 1 154 76H22A22 22 0 0 1 0 54V22A22 22 0 0 1 22 0Z', '#F7F6EC')}${re(24, 22, 106, 9, 4.5, '#CDD0C0')}${re(24, 43, 68, 9, 4.5, '#CDD0C0')}</g>`;
  svg('noite', 1600, 900, vol('ve', 1, -.1, '#150F2A', .62, '#FFE9C4', .85) + vol('vd', -1, -.1, '#150F2A', .6, '#FFE9C4', .5) + sil('sp', '#101C1F', 5) + rad('esc', fx, fy, 1050, [0, '#FFF1DC'], [.24, '#D9B9AE'], [.55, '#6F7690'], [1, '#2C3A48']) + rad('br', fx, fy, 420, [0, '#FFD9A8', .5], [.4, '#F2926B', .18], [1, '#F2926B', 0]),
    sala(1600, 900, 742, '#4E6B6E', '#3E565A', '#7F9F8A')
    + `<g opacity=".55" transform="translate(150 44)"><g filter="url(#sp)">${gr(`translate(${X} ${Y - 10}) scale(${-E * 1.13} ${E * 1.13})`, poltrona('#000', '#000', 0) + pessoa(pose))}</g></g>`
    + luz(re(1420, 230, 12, 560, 5, '#243336') + re(1376, 780, 100, 14, 7, '#243336') + pt('M1366 130H1486L1518 246H1334Z', '#F7C848'), 'vdG')
    + luz(vaso(740, 800, 1.65, '#D8A57F'), 've')
    + `<ellipse cx="${X}" cy="${Y + 18}" rx="330" ry="26" fill="#FC7E5B"/><ellipse cx="${X}" cy="${Y + 18}" rx="290" ry="18" fill="#F6A98D"/>`
    + gr(`translate(${X} ${Y}) scale(${-E} ${E})`, luz(gr('translate(0 8)', poltrona('#76608F', '#634E7C', 0)) + pessoa(pose) + gr('translate(0 8)', poltrona('#76608F', '#634E7C', 1)), 've'))
    + mult(1600, 900, 'esc') + tela(1600, 900, 'br')
    + bal(640, 236, 1.05, .92) + bal(500, 128, .8, .5, 1) + bal(700, 78, .56, .26));
}
/* mito 1: a mesa em ordem e a sombra que segura a pedra */
{
  const pedra = 'M-250 60L-204 -62L-92 -124L70 -110L166 -28L184 66L104 112L-110 124L-216 106Z';
  const pose = { cor: LUANA, ...SENT, pf: [50, -58, 50, -6], pt: [40, -58, 36, -6], inc: 3, cab: 4, bf: [12, 36, 56, 32], bt: [16, 34, 60, 30] };
  const forca = { cor: LUANA, ...EMPE, pt: [-22, -58, -26, -6], pf: [22, -58, 26, -6], q: -106, inc: 0, cab: 14, bt: [-46, -16, -44, -84], bf: [46, -16, 44, -84] };
  svg('sombra', 1600, 1120, vol('ve', 1, -.35, '#3A1230', .5, '#FFF3D0', .9) + sil('sp', '#6A2F35', 3.4) + sil('ch', '#3A1A22', 6) + rad('esc', 420, 620, 1350, [0, '#FFF9EC'], [.3, '#FFE2BC'], [.62, '#E39A78'], [1, '#8A4350']) + rad('br', 356, 640, 520, [0, '#FFF3C9', .75], [.35, '#FFD98F', .3], [1, '#F7C848', 0]),
    sala(1600, 1120, 964, '#F8D9B4', '#C97F5E', '#FBE7DC')
    + `<g filter="url(#sp)" opacity=".9">${gr('translate(1150 962) scale(-3 2.75)', pessoa(forca))}${gr('translate(1160 62) scale(1.5 1.12)', pt(pedra, '#000'))}</g>`
    + gr('translate(1160 62) scale(1.5 1.12)', `<g filter="url(#b4)" opacity=".28">${pt('M-204 -62L-92 -124L-40 -20L-150 26Z', '#C9724F')}${pt('M-40 -20L70 -110L166 -28L40 30Z', '#C9724F')}</g>`)
    + `<g filter="url(#ch)" opacity=".45"><ellipse cx="560" cy="1040" rx="360" ry="20"/></g>`
    + gr('translate(640 1036) scale(-2.75 2.75)', luz(re(-26, -50, 52, 9, 4, '#8A5A3C') + re(-30, -128, 9, 84, 4.5, '#8A5A3C') + re(-22, -44, 6, 44, 3, '#7A4A30') + re(16, -44, 6, 44, 3, '#7A4A30') + pessoa(pose), 've'))
    + luz(re(110, 776, 470, 24, 12, '#B98A5E') + re(150, 800, 20, 236, 6, '#8A5A3C') + re(520, 800, 20, 236, 6, '#8A5A3C')
      + re(164, 752, 104, 13, 3, '#FC7E5B') + re(170, 764, 98, 13, 3, '#F7F6EC') + re(172, 740, 88, 13, 3, '#7F9F8A')
      + tr('M214 738V548L268 486', '#243336', 11) + pt('M246 452L322 510L286 556L206 500Z', '#243336') + re(330, 764, 112, 11, 4, '#243336') + pt('M334 768L302 660H314L346 766Z', '#3E565A'), 'veG')
    + `<ellipse cx="304" cy="536" rx="30" ry="13" transform="rotate(-50 304 536)" fill="#FFF6DE"/>`
    + mult(1600, 1120, 'esc') + tela(1600, 1120, 'br'), .5);
}
/* cabeças: a linha embaraçada e os pontos em ordem */
const alea = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(11);
const no = (cx, cy, r, k) => { const p = []; let a = 0; for (let i = 0; i < k; i++) { a += 1.9 + alea() * 1.5; const q = r * (.7 + 1 * alea()); p.push([cx + q * Math.cos(a) * 1.1, cy + q * Math.sin(a) * .9]); } let d = `M${p[0]}`; for (let i = 1; i < k - 1; i++) d += `Q${p[i]} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; return d; };
const pontos = (cx, cy, r, st, cor, f) => { let s = ''; for (let i = -9; i < 10; i++) for (let j = -9; j < 10; j++) { const x = cx + i * st, y = cy + j * st; if (Math.hypot(x - cx, y - cy) > r) continue; const d = Math.hypot(x - f[0], y - f[1]), g = Math.exp(-((d / (st * 2)) ** 2)); s += `<circle cx="${x}" cy="${y}" r="${(st * (.12 + .27 * g)).toFixed(1)}" opacity="${(.55 + .45 * g).toFixed(2)}"/>`; } return `<g fill="${cor}">${s}</g>`; };
const busto = (c, x, y, s, v, f, o = {}) => gr(`translate(${x} ${y}) scale(${s * v} ${s})`, luz(pessoa({ cor: c, ...o, y: 226 }), f));
const fio = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * 2}" stroke-linecap="round" opacity=".45" filter="url(#b10)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
{
  const D = { ...EU, cabelo: '#4A2A20' }, d = no(446, 236, 76, 32);
  svg('tdah', 800, 800, vol('v', -1, -.5, '#2A0F22', .5, '#FFE3B0', .75, .55) + sil('sp', '#7A2A1C', 12) + rad('esc', 200, 200, 950, [0, '#FFFFFF'], [.45, '#F3C9B4'], [1, '#9A4A48']),
    re(0, 0, 800, 800, 0, '#FC7E5B') + `<g filter="url(#sp)" opacity=".5" transform="translate(54 34)">${busto(D, 415, 405, 6.7, -1, 'v')}</g>` + busto(D, 415, 405, 6.7, -1, 'v') + mult(800, 800, 'esc') + fio(d, '#FFE9A8', 5.5) + fio('M372 250C290 270 240 150 160 172S50 90 -20 118', '#FFE9A8', 5.5));
  svg('tea', 800, 800, vol('v', 1, -.5, '#1A1230', .5, '#FFF3D0', .7, .55) + vol('w', -1, -.5, '#1A1230', .5, '#FFF3D0', .7, .55) + sil('sp', '#2F4A3E', 12) + rad('esc', 620, 180, 950, [0, '#FFFFFF'], [.45, '#C9DACB'], [1, '#4E6B70']),
    re(0, 0, 800, 800, 0, '#ABBEA8') + `<g filter="url(#sp)" opacity=".5" transform="translate(-54 34)">${busto(CINCO, 385, 405, 6.7, 1, 'w')}</g>` + busto(CINCO, 385, 405, 6.7, 1, 'w') + mult(800, 800, 'esc') + `<circle cx="440" cy="196" r="28" fill="#F7C848" opacity=".7" filter="url(#b10)"/>` + pontos(400, 216, 92, 20, '#F7F6EC', [440, 196]) + '<circle cx="440" cy="196" r="9.5" fill="#F7C848"/>');
}
/* as duas coisas na mesma pessoa */
{
  const d = no(985, 236, 52, 26);
  svg('juntas', 1600, 900, vol('v', -1, -.5, '#120C28', .55, '#FFD9C0', .7, .55) + sil('sp', '#241C40', 14) + rad('esc', 760, 160, 1250, [0, '#FFFFFF'], [.4, '#C6B5DA'], [1, '#3A3560']),
    re(0, 0, 1600, 900, 0, '#8F78A8') + `<g filter="url(#sp)" opacity=".5" transform="translate(66 40)">${busto(LUANA, 1060, 470, 7.1, -1, 'v')}</g>` + busto(LUANA, 1060, 470, 7.1, -1, 'v') + mult(1600, 900, 'esc') + pontos(1160, 256, 96, 20, '#DDE9D6', [1180, 236]) + '<circle cx="1180" cy="236" r="22" fill="#F7C848" opacity=".6" filter="url(#b10)"/><circle cx="1180" cy="236" r="9.5" fill="#F7C848"/>' + fio(d, '#FF9A7A', 5));
}
/* em resumo: a porta aberta */
{
  const X = 760, Y = 806, E = 2.55, pose = { cor: LUANA, ...EMPE, pt: [-24, -56, -40, -8, 16], pf: [22, -60, 34, -6], q: -110, inc: 3, cab: -5, bf: [10, 38, 26, 72], bt: [-14, 36, -22, 70] };
  svg('porta', 1600, 900, vol('v', 1, -.15, '#0F1420', .62, '#FFE3B0', .95) + vol('w', -1, 0, '#3A1A22', .4, '#FFE9C4', .7) + sil('sp', '#0C1517', 7) + rad('esc', 1060, 470, 1150, [0, '#FFF6E6'], [.2, '#D8C3B4'], [.5, '#76828A'], [1, '#33434C']) + '<linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEFC2"/><stop offset="1" stop-color="#FBC99B"/></linearGradient><linearGradient id="f" gradientUnits="userSpaceOnUse" x1="1040" y1="720" x2="620" y2="900"><stop offset="0" stop-color="#FFDFA6"/><stop offset="1" stop-color="#F2926B" stop-opacity=".12"/></linearGradient>',
    sala(1600, 900, 722, '#5B7A7C', '#3E565A', '#ABBEA8')
    + re(918, 176, 268, 546, 6, '#F7F6EC')
    + mult(1600, 900, 'esc')
    + `<rect x="910" y="170" width="284" height="552" fill="#FFD98F" opacity=".5" filter="url(#b40)"/><rect x="938" y="196" width="228" height="526" fill="url(#v)"/>`
    + `<g transform="translate(1012 716) scale(1.18)">${gr('translate(0 0)', luz(poltrona('#FC7E5B', '#F2653F', 0) + poltrona('#FC7E5B', '#F2653F', 1), 'w'))}</g>` + luz(vaso(1128, 720, 1.35, '#F7F6EC'), 'w')
    + '<path d="M938 722H1166L900 900H330Z" fill="url(#f)"/>'
    + `<g filter="url(#vG)">${pt('M1166 196L1338 138V812L1166 722Z', '#B98A5E')}</g>` + pt('M1166 196L1174 193V727L1166 722Z', '#FFE9C4') + pt('M1222 330C1222 296 1244 268 1268 262C1292 260 1306 286 1306 326V392L1262 386C1238 382 1222 362 1222 330Z', '#F7F6EC') + ci(1308, 498, 9, '#F7C848')
    + `<g filter="url(#sp)" opacity=".75" transform="translate(${X} ${Y - 6}) skewX(66) scale(1 .28)">${gr(`scale(${E})`, pessoa(pose))}</g>`
    + gr(`translate(${X} ${Y}) scale(${E})`, luz(pessoa(pose), 'v')));
}
