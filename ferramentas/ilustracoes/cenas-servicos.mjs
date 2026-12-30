/* As aberturas de Avaliação, Psicoterapia, Psiquiatria e Tutoria no formato do primeiro bloco do CTA: a cena que já abria cada página, em quadrado, com luz, sombra, grão e a mesma animação.
   Cada cena é uma função de s, de 0 (a página abriu) a 1 (a cena terminou). Uso: node cenas-servicos.mjs <pasta> [quadros por segundo] grava os quadros em SVG; sem o segundo número, só o último de cada cena.
   ferramentas/abertura-servicos.mjs filma os quadros e grava vídeo e imagens em public/img. */
import { mkdirSync } from 'node:fs';
import { P, sil, rad, svg, projeta, ilumina, acende, vaso, poltrona, mult, tela } from './luz.mjs';
const { pessoa, SENT, SOLTO, SOLTOF, PAL, PAR, CTA, LAURA, DOIS, BENTO, LUANA, gr, tra, pt, tr, ci, re, el } = P, F = 1120;
const lim = (x) => Math.min(1, Math.max(0, x)), sua = (x) => { x = lim(x); return x * x * (3 - 2 * x); }, mix = (a, b, v) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * v) : a + (b - a) * v;
const sala = (y, parede, chao, roda) => re(0, 0, F, F, 0, parede) + re(0, y, F, F - y, 0, chao) + re(0, y - 12, F, 13, 0, roda);
// sombra de peça rente à parede, para o lado contrário da luz
const rente = (c, dx, dy, op = .5) => `<g filter="url(#rs)" opacity="${op}" transform="translate(${dx} ${dy})">${c}</g>` + c;
const RS = sil('rs', '#0C1A1C', 3.5), CT = sil('ct', '#0C171B', 9);
const chaoS = (...l) => `<g filter="url(#ct)" opacity="${SUAVE ? .3 : .5}">${l.map(([x, y, w, h = 14]) => re(x - w / 2, y - h / 2, w, h, h / 2, '#000')).join('')}</g>`;
// põe a pessoa na cena já com a luz: x, y dos pés, e = tamanho, vira = -1 olha para a esquerda
const gente = (id, pose, luz, o) => { const { x, y, e, vira = 1 } = o; return gr(`translate(${x} ${y}) scale(${e * vira} ${e})`, ilumina(id, pessoa(pose), luz, { q: pose.q ?? -112, inc: pose.inc || 0, borda: 8, forca: .6, escuro: '#16242E', ...o })); };
const sombra = (id, pose, luz, o) => projeta(id, gr(`scale(${o.e * (o.vira || 1)} ${o.e})`, pessoa(pose)), luz, { op: .5, cor: '#0F1E23', borra: 7, longe: 90, ...o });
const FOLHA = 'M0 -20A20 20 0 0 1 20 0V17.4A2.6 2.6 0 0 1 17.4 20H0A20 20 0 1 1 0 -20Z';

// a luz suave: vem de cima, de fora do quadro, e chega a tudo; a sombra é curta e quase some
const DE_CIMA = [F / 2, -420, 620], LEVE = { op: .17, borra: 11, longe: 46 };
let SUAVE = true;
const suave = (cor = '#8C9AA0') => rad('esc', F / 2, -120, 1500, [0, '#FFFDF6'], [.45, '#FFF6E6'], [.72, '#E9DFD2'], [1, cor]) + rad('br', F / 2, -160, 1000, [0, '#FFF3CF', .42], [.5, '#FFE9B8', .14], [1, '#FFE9B8', 0]);
const cenas = {};
// recorte: o quadrado mostra um pedaço da cena larga que já abria a página. z = zoom, cx = o meio do pedaço, base = onde fica o chão da cena (y 656).
// Tudo passa pela mesma conta, então posições, tamanhos e distâncias entre as peças continuam os da cena original
const recorte = (z, cx, base) => [(x) => (x - cx) * z + F / 2, (y) => (y - 656) * z + base];

/* o quinto quadro, igual ao da cena de Serviços: o lugar tracejado vira moldura, o contorno de uma lâmpada aparece, ganha corpo de baixo para cima e acende */
const VIDRO = 'M-6.5 9C-6.5 4 -14 1 -14 -8A14 14 0 0 1 14 -8C14 1 6.5 4 6.5 9Z';
const lampada = (v) => { const m = sua(v / .26), c = sua((v - .18) / .2), e = sua((v - .32) / .3), l = sua((v - .72) / .1), r = lim((v - .76) / .24), br = r <= 0 ? 0 : 1 + Math.sin(r * Math.PI) * .22 - (1 - r) ** 3, topo = 21 - 46 * e;
  return (m < 1 ? `<rect x="-46" y="-33" width="92" height="66" rx="7" fill="none" stroke="#5E7A69" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 11" opacity="${1 - m}"/>` : '')
    + (m > 0 ? `<g opacity="${m}">${rente(re(-46, -33, 92, 66, 7, '#B98A5E') + re(-38, -25, 76, 50, 3, '#CFE0E6') + re(-38, -25, 76, 50, 3, '#FBF1D2', ` opacity="${l}"`), 0, 3.3, .26)}</g>` : '')
    + gr('translate(0 4.5) scale(.84)', (c > 0 && e < 1 ? `<path d="${VIDRO}" fill="none" stroke="#5B8CA8" stroke-width="2" stroke-linecap="round" stroke-dasharray="3.4 4.4" opacity="${c * (1 - e)}"/>` : '')
      + (e > 0 ? `<clipPath id="vis"><rect x="-20" y="${topo}" width="40" height="50"/></clipPath><g clip-path="url(#vis)">${re(-6.5, 10, 13, 4.4, 2, '#3E565A') + re(-5.5, 15.4, 11, 3.8, 1.9, '#3E565A') + pt(VIDRO, '#F7F6EC') + pt(VIDRO, '#F7C848', ` opacity="${l}"`)}</g>` : '')
      + (br > 0 ? [-78, -39, 0, 39, 78].map((a) => gr(`translate(0 -8) rotate(${a})`, tr(`M0 -18.5V${-18.5 - 5 * br * (a ? 1 : .55)}`, '#E2AE2C', 3))).join('') : '')); };

/* Psicoterapia: ela conta, e cada coisa que conta vira um quadro na parede; a psicoterapeuta acena que sim e, no lugar que faltava, uma lâmpada se acende */
cenas.psicoterapia = (inteiro, nome) => {
  const s = lim(inteiro / .74), lz = lim((inteiro - .72) / .24), acesa = sua((lz - .72) / .16);
  const z = 1.5, [px, py] = recorte(z, 984, 962), X = px(1010), Y = 962, B = 1.62 * z, R = py(646), luz = DE_CIMA, D = 108 * B, q = 1.42 * z;
  const QD = [[104, 78, PAL.MA, '#CFE0E6', ci(24, -14, 10, PAL.AM) + pt('M-44 31V12Q-22 -14 0 8T44 2V31Z', PAL.SA)],
    [84, 84, PAL.PE, PAL.BL, ci(-13, -8, 9, '#9A6545') + ci(13, -10, 9, '#B98A5E') + pt('M-30 34V22Q-30 6 -13 6T3 22V34Z', PAL.CO) + pt('M-2 34V20Q-2 4 14 4T30 20V34Z', PAL.PM)],
    [74, 92, PAL.AM, '#FBF1D2', tr('M0 34V-4', PAL.SA, 4) + pt('M0 14C-24 8 -24 -14 -16 -24C-4 -14 2 0 0 14Z', PAL.SA) + pt('M0 8C22 0 24 -20 15 -30C3 -20 -3 -6 0 8Z', '#6C8B77')],
    [78, 86, PAL.CO, '#E6EFE2', re(-19, -4, 38, 34, 2, PAL.OV) + pt('M-26 -2L0 -26L26 -2Z', PAL.CF) + re(-6, 10, 12, 20, 1, PAL.MA)]].map(([w, h, m, p, d]) => re(-w / 2, -h / 2, w, h, 7, m) + re(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 3, p) + d);
  const LUG = [[770, 150, -5], [930, 112, 4], [1080, 168, -4], [716, 330, 5]].map(([x, y, g]) => [px(x), py(y), g]), boca = [X - D + 56 * B, Y - 178 * B];
  const quadros = [2, 0, 3, 1].map((k, i) => { const v = sua((s - .04 - i * .18) / .27); if (v <= 0) return ''; const L = LUG[k], g = gr(tra(mix(boca[0], L[0], v), mix(boca[1], L[1], v) - Math.sin(v * Math.PI) * 40 * z, (.12 + .88 * v) * q, mix(-24, L[2], v)), QD[k]); return `<g opacity="${sua(v / .25)}">${rente(g, 0, 7 + 16 * (1 - v), .26)}</g>`; }).join('');
  const vago = gr(tra(px(1248), py(132), q, 3), lampada(lz)), clarao = acesa ? ci(px(1248), py(132), 300, 'url(#cl)', ` opacity="${acesa}"`) : '';
  const viva = sua((s - .28) / .1) * (1 - sua((s - .58) / .1)), g1 = (s - .28) / .25 * 6.283, mx = Math.cos(g1) * 4 * viva, my = Math.sin(g1) * 6 * viva, m2 = Math.sin(g1 + 2.2) * 3.5 * viva;
  const base = { ...SENT, inc: 2 }, c1 = { cor: PAR, ...base, cab: mix(4, -5, sua(s)) + Math.sin(g1 * 1.5) * 2.6 * viva, bf: [24, 31 + my * .15, 45 + mx, 13 + my], bt: [12, 35, 37 - mx * .6, 24 + m2] };
  const sim = (1 - Math.cos(lim((s - .7) / .27) * 12.566)) * 1.6;
  const prancha = gr(tra(52, -44, 1, 10), re(-25, -33, 50, 66, 5, '#8A5A3C') + re(-20, -26, 40, 54, 2, PAL.BR) + re(-10, -38, 20, 9, 3, PAL.PE) + [1, .8, .94, .6].map((l, i) => re(-14, -17 + i * 9, 28 * l, 3.6, 1.8, '#CDD0C0')).join(''));
  const c2 = { cor: CTA, ...base, cab: mix(1, -4, sua(s)) + sim, bf: [12, 38, 29, 52], bt: [20, 34, 60, 30], frente: prancha };
  const polt = (l, c, f) => gr(`translate(${X + l * D} ${Y + 8 * B}) scale(${-l * B} ${B})`, poltrona(...c, f)), RX = ['#76608F', '#634E7C'], AM = ['#F7C848', '#E2AE2C'];
  const mesa = gr(`translate(${X} ${Y + 8 * B}) scale(${B})`, re(-26, -58, 52, 8, 4, '#8A5A3C') + re(-4, -52, 8, 50, 3, '#8A5A3C') + re(-16, -6, 32, 6, 3, '#8A5A3C') + re(-17, -78, 15, 20, 4, PAL.BR) + pt('M12 -58C2 -70 4 -86 10 -92C16 -84 20 -70 14 -58Z', PAL.SA) + pt('M12 -62C16 -74 24 -80 30 -80C28 -70 22 -62 14 -58Z', '#6C8B77') + re(4, -66, 18, 10, 3, PAL.CF));
  const pa = (id, g, x) => acende(id, g, [x, 760], luz, 16, .24, '#1C2A38'), o1 = { x: X - D, y: Y, e: B }, o2 = { x: X + D, y: Y, e: B, vira: -1 }, G = { forca: .36, borda: 9 };
  svg(nome, F, F, RS + CT + suave() + rad('cl', px(1248), py(132), 300, [0, '#FFE39A', .75], [.35, '#FFE7A8', .42], [.7, '#FFEFC4', .12], [1, '#FFF3D0', 0]),
    sala(R, '#D1DECC', '#889F85', '#E6EFE2') + clarao + vago + quadros
    + sombra('s1', c1, luz, { ...o1, parede: R, ...LEVE }) + sombra('s2', c2, luz, { ...o2, parede: R, ...LEVE })
    + el(X, Y + 10 * B, 186 * B, 13 * B, PAL.CO) + el(X, Y + 10 * B, 164 * B, 9.5 * B, '#F6A98D') + chaoS([X - D, Y + 20, 260], [X + D, Y + 20, 260], [X, Y + 18, 90, 10])
    + pa('m1', mesa, X) + pa('p1', polt(-1, RX, 0), X - D) + pa('p2', polt(1, AM, 0), X + D)
    + gente('g2', c2, luz, { ...o2, ...G }) + gente('g1', c1, luz, { ...o1, ...G }) + pa('p3', polt(-1, RX, 1), X - D) + pa('p4', polt(1, AM, 1), X + D)
    + mult(F, F, 'esc') + tela(F, F, 'br'), .5);
};

/* Psiquiatria: ele chega, ela acena e o convida a entrar. O enquadramento é o da Avaliação */
cenas.psiquiatria = (s, nome) => {
  const R = 900, Y = 986, E = 2.36, PX = 790, PL = 256, PT = 300, luz = DE_CIMA;
  const v = sua((s + .35) / .95), f = v * 12.566, a = 1 - sua((v - .84) / .16), oi = sua((s - .05) / .2) * (1 - sua((s - .72) / .2)), on = Math.sin(s * 34), ap = sua((s - .72) / .22);
  const S1 = Math.sin(f) * a, C1 = Math.max(0, Math.cos(f)) * a, C2 = Math.max(0, -Math.cos(f)) * a;
  const ele = { cor: { ...DOIS, roupa: '#7F9F8A', manga: '#6C8B77', calca: '#D9C49A', calca2: '#C6AF82' }, q: -112, cab: 4 * Math.sin(s * 9) * ap, pf: [12 + S1 * 14, -58, 14 + S1 * 28, -6 - C1 * 9], pt: [-10 - S1 * 14, -58, -14 - S1 * 28, -6 - C2 * 9], bf: [6 - S1 * 12, 38, 14 - S1 * 24, 73], bt: [-8 + S1 * 12, 38, -3 + S1 * 24, 73] };
  const ela = { cor: { ...LAURA, roupa: '#FFFFFF', manga: '#ECEADC' }, q: -112, inc: 3 * oi, cab: -3 + 2 * on * oi, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6], bf: mix(mix([6, 38, 14, 75], [34, 4, 52 + 8 * on, -34], oi), [26, 26, 52, 6], ap), bt: SOLTO };
  const o1 = { x: mix(70, 344, v), y: Y, e: E }, o2 = { x: 684, y: Y, e: E, vira: -1 }, G = { forca: .36, borda: 9, escuro: '#3A2430' };
  const porta = re(PX - 22, PT - 22, PL + 44, R - PT + 22, 6, '#F7F6EC') + re(PX, PT, PL, R - PT, 0, '#B98A5E') + gr(`translate(${PX + PL / 2} 470) scale(2.2)`, pt(FOLHA, '#F7F6EC')) + ci(PX + PL - 28, 640, 10, '#F7F6EC');
  // decoração: dois quadros na parede e um vaso
  const moldura = (x, y, w, h, m, papel, d) => rente(gr(`translate(${x} ${y})`, re(-w / 2, -h / 2, w, h, 8, m) + `<svg x="${-w / 2 + 13}" y="${-h / 2 + 13}" width="${w - 26}" height="${h - 26}" viewBox="${-w / 2 + 13} ${-h / 2 + 13} ${w - 26} ${h - 26}">${re(-w / 2, -h / 2, w, h, 0, papel) + d}</svg>`), 0, 8, .24);
  const quadros = moldura(430, 176, 216, 156, '#8A5A3C', '#F7F6EC', ci(44, -18, 25, PAL.AM) + pt('M-120 30Q-70 -34 -18 14T120 6V90H-120Z', '#F2B79F') + pt('M-120 56Q-40 16 24 44T120 34V90H-120Z', '#7E3145')) + moldura(618, 176, 116, 156, '#8A5A3C', '#E6EFE2', gr('translate(0 62) scale(.92)', tr('M0 0V-70', PAL.SA, 5) + pt('M0 -30C-34 -38 -38 -66 -28 -82C-10 -72 -2 -54 0 -30Z', PAL.SA) + pt('M0 -46C30 -52 36 -80 26 -98C8 -88 -2 -70 0 -46Z', '#6C8B77')));
  svg(nome, F, F, RS + CT + suave('#A08C92'),
    sala(R, '#FBE7DC', '#DC9A82', '#F7F6EC') + `<g filter="url(#rs)" opacity=".16" transform="translate(0 6)">${re(PX - 22, PT - 22, PL + 44, R - PT + 18, 6, '#000')}</g>` + porta + quadros
    + sombra('s1', ele, luz, { ...o1, parede: R, ...LEVE, cor: '#4A2630' }) + sombra('s2', ela, luz, { ...o2, parede: R, ...LEVE, cor: '#4A2630' })
    + chaoS([126, Y + 2, 150], [o1.x + 6, Y + 4, 180], [674, Y + 4, 160]) + acende('va', vaso(126, Y + 4, 3, PAL.CO), [126, 780], luz, 14, .24, '#3A2430') + gente('g1', ele, luz, { ...o1, ...G }) + gente('g2', ela, luz, { ...o2, ...G })
    + mult(F, F, 'esc') + tela(F, F, 'br'), .5);
};

/* Avaliação: a conversa na entrada, com o sol da janela atravessando a parede. Uma pergunta com as mãos, a outra escuta e acena que sim */
cenas['avaliacao-neuropsicologica'] = (s, nome) => {
  SUAVE = false;
  const R = 900, Y = 986, E = 2.36, PX = 768, PL = 300, PT = 300, luz = [-60, 120, 420];
  const ANA = { pele: '#F0C8A8', pele2: '#D8A57F', cabelo: '#D6AE62', corte: 'rabo', roupa: '#3E565A', manga: '#344A4E', calca: '#F3E3BE', calca2: '#D9C49A', calcado: 'tira', sapato: '#243336', sapato2: '#1E1F22' };
  const pe = { q: -112, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6] };
  const g0 = s * 15, viva = 1 - sua((s - .72) / .2), sim = (1 - Math.cos(lim((s - .5) / .36) * 12.566)) / 2 * 11, fala = sua((s - .03) / .13);
  const lu = { cor: LUANA, ...pe, inc: 2, cab: -3 + 2 * Math.sin(g0) * viva, bf: [24, 26 + 2 * Math.sin(g0) * viva, 50 + 2 * Math.cos(g0) * viva, 2 + 6 * Math.sin(g0) * viva], bt: SOLTO }, an = { cor: ANA, ...pe, inc: 3, cab: 3 + sim, bf: [-14, 34, -40, 52], bt: [24, 30, 46, 20] };
  const o1 = { x: 356, y: Y, e: E }, o2 = { x: 690, y: Y, e: E, vira: -1 };
  const porta = re(PX - 22, PT - 22, PL + 44, R - PT + 22, 6, '#F7F6EC') + re(PX, PT, PL, R - PT, 0, '#B98A5E') + gr(`translate(${PX + PL / 2 + 14} 470) scale(2.2)`, pt(FOLHA, '#F7F6EC')) + ci(PX + PL - 28, 640, 10, '#F7F6EC');
  // o vão da janela na parede: quatro vidros, inclinados pelo sol
  const jan = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => { const x = 210 + i * 250, y = 96 + j * 292 + i * 64; return `M${x} ${y}l226 58v264l-226 -58Z`; }).join('');
  const balao = `M470 206H664A30 30 0 0 1 694 236V276A30 30 0 0 1 664 306H440V236A30 30 0 0 1 470 206Z`;
  svg(nome, F, F, RS + CT + rad('esc', 380, 400, 1050, [0, '#FFF8E8'], [.38, '#F8ECD0'], [.62, '#B9BBA8'], [.84, '#6B827E'], [1, '#314A4C']) + rad('br', 330, 330, 640, [0, '#FFF0BE', .26], [.45, '#F7D98A', .12], [1, '#F7C848', 0]),
    sala(R, '#C9D9C6', '#7F9F8A', '#E6EFE2') + porta + `<path d="${jan}" fill="#FFF1C4" opacity=".85" filter="url(#b4)"/>`
    + sombra('s1', lu, luz, { ...o1, parede: R, longe: 70, op: .42 }) + sombra('s2', an, luz, { ...o2, parede: R, longe: 70, op: .42 })
    + chaoS([130, Y + 2, 150], [366, Y + 4, 170], [690, Y + 4, 170])
    + acende('va', vaso(126, Y + 4, 3, '#D8A57F'), [126, 780], luz, 18, .45, '#16302C')
    + gente('g1', lu, luz, { ...o1, forca: .56 }) + gente('g2', an, luz, { ...o2, forca: .56 })
    + mult(F, F, 'esc') + tela(F, F, 'br') + `<g opacity="${lim(fala * 1.6)}" transform="translate(440 306) scale(${.3 + .7 * fala}) translate(-440 -306)">` + pt(balao, '#FFFBEE') + re(476, 234, 150 * sua((s - .12) / .2), 11, 5.5, '#B9BDAE') + re(476, 266, 98 * sua((s - .3) / .16), 11, 5.5, '#B9BDAE') + '</g>', .55);
  SUAVE = true;
};

/* Tutoria: um polichinelo por dia, o apito, o quadro da semana que vai sendo marcado e, no fim, o polegar */
cenas.tutoria = (s, nome) => {
  const z = 1.33, [px, py] = recorte(z, 456, 940), R = py(646), Y = py(660), E = 1.86 * z, XC = px(330), XB = px(640), eb = 2.7 * z, luz = DE_CIMA, D9 = '#D97786', F9 = '#F2A3AC', N = 5;
  const u = lim((s - .04) / .9) * N, k = Math.min(N - 1, Math.floor(u)), f = u - k, j = u >= N ? 0 : Math.sin(f * Math.PI) ** 1.3, ar = Math.abs(Math.sin(f * Math.PI * 2)) * (u >= N ? 0 : 1), pulo = ar * 9 * z, b = sua(ar);
  const pe = (x, v) => gr(`translate(${x} -5)` + (v ? ' scale(-1 1)' : ''), pt('M-7 3V-2Q-7 -5 -4 -5H3C5.5 -5 6 -3 9 -2.4C13.5 -1.6 16 0 16 3Z', '#FFFFFF') + pt('M-7.6 2.6H16.4V4Q16.4 6 14.4 6H-5.6Q-7.6 6 -7.6 4Z', '#D1DDDF'));
  const perna = (l) => { const q = 10 * l, px = q + 25 * l * j; return tr(`M${q} -44L${q + 14 * l * j} -25L${px} -6`, D9, 6.4) + pe(px, l < 0); };
  const braco = (l) => { const o = l * 30, a = mix(1.15, -1.12, j), c = mix(.75, -1.5, j), cx = o + Math.cos(a) * 23 * l, cy = -60 + Math.sin(a) * 23, hx = cx + Math.cos(c) * 23 * l, hy = cy + Math.sin(c) * 23; return tr(`M${o} -60L${cx} ${cy}L${hx} ${hy}`, D9, 5.8) + ci(hx, hy, 5.4, D9); };
  const nuvem = pt('M-34 -52A10.1 10.1 0 0 1 -35 -70A12.28 12.28 0 0 1 -20 -86A12.52 12.52 0 0 1 0 -96A12.23 12.23 0 0 1 21 -90A11.91 11.91 0 0 1 37 -76A10.14 10.14 0 0 1 39 -58A10.42 10.42 0 0 1 28 -43A11.69 11.69 0 0 1 8 -37A12.37 12.37 0 0 1 -14 -39A13.36 13.36 0 0 1 -34 -52Z', F9) + ['M-31 -57Q-23 -66 -15 -58T0 -57', 'M-20 -86Q-12 -78 -4 -87', 'M9 -92Q12 -82 23 -84', 'M9 -61Q17 -53 25 -60T38 -59', 'M-21 -45Q-12 -53 -3 -45', 'M10 -45Q18 -53 27 -46'].map((d) => tr(d, D9, 3.6)).join('');
  const fita = tr(`M37 -73Q46 ${-73 + b * 5} 54 ${-63 - b * 9}`, PAL.AM, 5) + tr(`M37 -72Q45 ${-63 + b * 4} 48 ${-53 - b * 7}`, PAL.AM, 5) + tr('M-36 -71Q0 -79 37 -72', PAL.AM, 8.5);
  const cer = gr(`translate(${XC} ${Y - pulo}) scale(${eb})`, braco(-1) + braco(1) + perna(-1) + perna(1) + nuvem + fita);
  const quadro = gr(tra(px(322), py(176), 1.3 * z), re(-150, -58, 300, 116, 14, PAL.BR) + re(-150, -58, 300, 34, 14, '#243336') + re(-150, -40, 300, 16, 0, '#243336') + 'STQQS'.split('').map((d, i) => { const x = -112 + i * 56, v = sua((u - i - .42) / .3); return `<text x="${x}" y="-34" text-anchor="middle" font-family="'Exo 2 Variable','Exo 2',sans-serif" font-size="19" font-weight="600" fill="#FFFFFF">${d}</text>` + re(x - 20, -10, 40, 40, 9, '#DFEAF1') + (v > 0 ? `<g opacity="${v}">${gr(tra(x, 10, .5 + .5 * v), re(-20, -20, 40, 40, 9, '#2C9145') + tr('M-9 1L-2 8L10 -7', PAL.BR, 5.5))}</g>` : ''); }).join(''));
  const t5 = u / N, jan = (a, c) => sua((t5 - a) / .07) * (1 - sua((t5 - c) / .09)), sopro = Math.max(jan(.02, .16), jan(.32, .44)), baixa = sua((u - 2.75) / .9), fim = sua((u - 3.2) / 1), g1 = .5 - .5 * Math.cos(lim(u / 3) * Math.PI * 4);
  const [ex, ey, hx, hy, ga] = mix([32, -62, 35, -101, 0], [4, -40, 8, -18, 80], baixa), an = Math.atan2(hy - ey, hx - ex);
  const tras = ci(hx, hy, 9.5, BENTO.pele2) + tr(`M-8 -76L${ex} ${ey}L${hx - Math.cos(an) * 9} ${hy - Math.sin(an) * 9}`, '#3F6B84', 20);
  const apito = gr(tra(hx - 12, hy - 10, 1, ga), pt('M0 -4.5H25A9.5 9.5 0 1 1 15.5 5L14.5 3H0Z', PAL.AM) + pt('M12 -4.5h7l-2.5 4h-4.5z', '#C9962B') + ci(25, 5, 3.4, '#C9962B'));
  const bf = mix(mix([20, 28, 52, 24], [22, 26, 55, 8], g1), [24, 24, 54, -4], fim), dx = 10 + bf[2], dy = -76 + bf[3], v = sua((fim - .45) / .5), dedo = v > 0 ? tr(`M${dx - 2} ${dy - 2}L${dx - 2 - 2 * v} ${dy - 4 - 13 * v}`, BENTO.pele, 8.5) : '';
  const bento = { cor: BENTO, q: -112, inc: 2, cab: Math.sin(lim((u - 3.9) / 1) * Math.PI) * 9, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6], bf, bt: [0, 10, 0, 20], costas: tras + (baixa > .08 ? apito : ''), frente: (baixa > .08 ? '' : apito) + dedo }, ob = { x: XB, y: py(662), e: E, vira: -1 };
  const som = sopro > .01 ? `<g opacity="${sopro}">${gr(`translate(${XB - 67 * E} ${py(662) - 220 * E}) scale(${-E * (.8 + .1 * sopro)} ${E * (.8 + .1 * sopro)})`, tr('M0 -10L9 -15', PAL.CF, 3.4) + tr('M4 0H15', PAL.CF, 3.4) + tr('M0 10L9 15', PAL.CF, 3.4))}</g>` : '';
  const cone = gr(tra(px(806), py(660), 1.2 * z), pt('M-7 -52H7L22 0H-22Z', PAL.CF) + pt('M-13.95 -29H13.95L17.42 -17H-17.42Z', PAL.OV) + re(-29, -5, 58, 9, 4, PAL.CF));
  const halter = gr(tra(px(118), py(650), 1.1 * z), re(-34, -5, 68, 10, 5, PAL.PM) + re(-46, -20, 15, 40, 5, PAL.PE) + re(31, -20, 15, 40, 5, PAL.PE));
  svg(nome, F, F, RS + CT + suave('#7E93A2'),
    sala(R, '#CFE0E6', '#7396A5', '#DFEAF1') + rente(quadro, 0, 9, .24)
    + projeta('sc', gr(`translate(${-XC} ${-Y})`, cer), luz, { x: XC, y: Y, parede: R, ...LEVE, cor: '#0F1E2B' }) + sombra('s1', bento, luz, { ...ob, parede: R, ...LEVE })
    + el(XC, py(664), 138 * z, 17 * z, PAL.CO) + el(XC, py(662), 118 * z, 12.5 * z, '#F6A98D') + chaoS([XC, Y + 6, 140 + 180 * j - pulo * 4, 14], [XB, Y + 6, 180], [px(806), Y + 4, 100], [px(118), py(672), 130])
    + acende('ha', halter, [px(118), py(650)], luz, 6, .25) + acende('ce', cer, [XC, 700], luz, 15, .2, '#6A2440') + gente('g1', bento, luz, { ...ob, forca: .36, borda: 9 }) + som + acende('co', cone, [px(806), Y], luz, 9, .25, '#4A1A14')
    + mult(F, F, 'esc') + tela(F, F, 'br'), .5);
};

// duração de cada cena, em segundos
export const DURA = { 'avaliacao-neuropsicologica': 4.8, psicoterapia: 7.2, psiquiatria: 4.4, tutoria: 5.6 };
const [, , pasta, qps] = process.argv;
for (const [k, cena] of Object.entries(cenas)) {
  mkdirSync(`${pasta}/${k}`, { recursive: true });
  const T = qps ? Math.round(DURA[k] * qps) : 0;
  for (let i = 0; i <= T; i++) cena(T ? i / T : 1, `${k}/${String(i).padStart(3, '0')}`);
}
