/* As aberturas de Avaliação, Psicoterapia, Psiquiatria e Tutoria no formato do primeiro bloco do CTA: a cena que já abria cada página, em quadrado, com luz, sombra e grão.
   Uso: node cenas-servicos.mjs <pasta>. Depois de abrir cada SVG no Chrome e salvar em PNG (1120 x 1120), `node ferramentas/abertura-servicos.mjs <pasta>` grava as imagens em public/img. */
import { P, sil, rad, svg, projeta, ilumina, acende, vaso, poltrona, mult, tela } from './luz.mjs';
const { pessoa, SENT, SOLTO, SOLTOF, PAL, PAR, CTA, LAURA, DOIS, BENTO, LUANA, gr, tra, pt, tr, ci, re, el } = P, F = 1120;
const sala = (y, parede, chao, roda) => re(0, 0, F, F, 0, parede) + re(0, y, F, F - y, 0, chao) + re(0, y - 12, F, 13, 0, roda);
// sombra de peça rente à parede, para o lado contrário da luz
const rente = (c, dx, dy, op = .5) => `<g filter="url(#rs)" opacity="${op}" transform="translate(${dx} ${dy})">${c}</g>` + c;
const RS = sil('rs', '#0C1A1C', 3.5), CT = sil('ct', '#0C171B', 9);
const chaoS = (...l) => `<g filter="url(#ct)" opacity=".5">${l.map(([x, y, w, h = 14]) => re(x - w / 2, y - h / 2, w, h, h / 2, '#000')).join('')}</g>`;
// põe a pessoa na cena já com a luz: x, y dos pés, e = tamanho, vira = -1 olha para a esquerda
const gente = (id, pose, luz, o) => { const { x, y, e, vira = 1 } = o; return gr(`translate(${x} ${y}) scale(${e * vira} ${e})`, ilumina(id, pessoa(pose), luz, { q: pose.q ?? -112, inc: pose.inc || 0, borda: 8, forca: .6, escuro: '#16242E', ...o })); };
const sombra = (id, pose, luz, o) => projeta(id, gr(`scale(${o.e * (o.vira || 1)} ${o.e})`, pessoa(pose)), luz, { op: .5, cor: '#0F1E23', borra: 7, longe: 90, ...o });
const FOLHA = 'M0 -20A20 20 0 0 1 20 0V17.4A2.6 2.6 0 0 1 17.4 20H0A20 20 0 1 1 0 -20Z';

/* Psicoterapia: as duas poltronas sob a mesma luminária, e a parede em que falta um quadro */
{
  const X = 560, Y = 962, B = 2.18, R = 830, luz = [X, 330, 260];
  const quadro = (x, y, g, w, h, m, papel, d) => rente(gr(`translate(${x} ${y}) rotate(${g}) scale(1.62)`, re(-w / 2, -h / 2, w, h, 7, m) + re(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 3, papel) + d), Math.sign(x - X) * 9, 5);
  const quadros = quadro(160, 176, -5, 104, 78, PAL.MA, '#CFE0E6', ci(24, -14, 10, PAL.AM) + pt('M-44 31V12Q-22 -14 0 8T44 2V31Z', PAL.SA))
    + quadro(338, 372, 4, 74, 92, PAL.AM, '#FBF1D2', tr('M0 34V-4', PAL.SA, 4) + pt('M0 14C-24 8 -24 -14 -16 -24C-4 -14 2 0 0 14Z', PAL.SA) + pt('M0 8C22 0 24 -20 15 -30C3 -20 -3 -6 0 8Z', '#6C8B77'))
    + quadro(962, 180, -4, 78, 86, PAL.CO, '#E6EFE2', re(-19, -4, 38, 34, 2, PAL.OV) + pt('M-26 -2L0 -26L26 -2Z', PAL.CF) + re(-6, 10, 12, 20, 1, PAL.MA));
  const vago = gr('translate(792 372) rotate(3) scale(1.62)', '<rect x="-46" y="-36" width="92" height="72" rx="7" fill="#C4D3BF" stroke="#4F6B5B" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 11"/>');
  const base = { ...SENT, inc: 2 }, c1 = { cor: PAR, ...base, cab: -5, bf: [24, 31, 47, 9], bt: [12, 35, 36, 25] };
  const prancha = gr(tra(52, -44, 1, 10), re(-25, -33, 50, 66, 5, '#8A5A3C') + re(-20, -26, 40, 54, 2, PAL.BR) + re(-10, -38, 20, 9, 3, PAL.PE) + [1, .8, .94, .6].map((l, i) => re(-14, -17 + i * 9, 28 * l, 3.6, 1.8, '#CDD0C0')).join(''));
  const c2 = { cor: CTA, ...base, cab: -2, bf: [12, 38, 29, 52], bt: [20, 34, 60, 30], frente: prancha };
  const D = 122 * B, polt = (l, c, f) => gr(`translate(${X + l * D} ${Y + 8 * B}) scale(${-l * B} ${B})`, poltrona(...c, f)), RX = ['#76608F', '#634E7C'], AM = ['#F7C848', '#E2AE2C'];
  const mesa = gr(`translate(${X} ${Y + 8 * B}) scale(${B})`, re(-26, -58, 52, 8, 4, '#8A5A3C') + re(-4, -52, 8, 50, 3, '#8A5A3C') + re(-16, -6, 32, 6, 3, '#8A5A3C') + re(-17, -78, 15, 20, 4, PAL.BR) + pt('M12 -58C2 -70 4 -86 10 -92C16 -84 20 -70 14 -58Z', PAL.SA) + pt('M12 -62C16 -74 24 -80 30 -80C28 -70 22 -62 14 -58Z', '#6C8B77') + re(4, -66, 18, 10, 3, PAL.CF));
  const cup = `M${X - 34} 196H${X + 34}L${X + 92} 288H${X - 92}Z`, pa = (id, g, x) => acende(id, g, [x, 760], luz, 26, .5, '#16242E');
  const o1 = { x: X - D, y: Y, e: B }, o2 = { x: X + D, y: Y, e: B, vira: -1 };
  svg('psicoterapia', F, F, RS + CT + rad('esc', X, 420, 900, [0, '#FFF6E2'], [.3, '#F6DDB4'], [.58, '#A79C8C'], [.82, '#5E6E70'], [1, '#2C3F45']) + rad('br', X, 300, 520, [0, '#FFE9A8', .7], [.28, '#F7C848', .26], [.6, '#F7C848', .06], [1, '#F7C848', 0]) + rad('cu', X, 262, 110, [0, '#FFF6CF'], [.55, '#FBD86E'], [1, '#F2B93C']),
    sala(R, '#D1DECC', '#7F9F8A', '#E6EFE2') + vago + quadros
    + sombra('s1', c1, luz, { ...o1, parede: R, op: .34 }) + sombra('s2', c2, luz, { ...o2, parede: R, op: .34 })
    + el(X, Y + 22, 500, 46, PAL.CO) + el(X, Y + 20, 452, 36, '#F6A98D') + chaoS([X - D, Y + 20, 260], [X + D, Y + 20, 260], [X, Y + 18, 90, 10])
    + pa('m1', mesa, X) + pa('p1', polt(-1, RX, 0), X - D) + pa('p2', polt(1, AM, 0), X + D)
    + gente('g2', c2, luz, { ...o2, forca: .56 }) + gente('g1', c1, luz, { ...o1, forca: .56 })
    + pa('p3', polt(-1, RX, 1), X - D) + pa('p4', polt(1, AM, 1), X + D)
    + mult(F, F, 'esc') + tela(F, F, 'br') + re(X - 3, 0, 6, 200, 0, '#1B2A30') + `<path d="${cup}" fill="#F7C848" opacity=".55" filter="url(#b40)"/>` + pt(cup, 'url(#cu)'), .55);
}

/* Psiquiatria: a porta da sala está aberta, e a luz de dentro chega em quem ainda está no corredor */
{
  const R = 900, Y = 986, E = 2.62, PX = 760, PL = 262, PT = 262, luz = [PX + 90, 560, 150];
  const ele = { cor: { ...DOIS, roupa: '#7F9F8A', manga: '#6C8B77', calca: '#D9C49A', calca2: '#C6AF82' }, q: -112, cab: 1, pf: [18, -58, 28, -6], pt: [-14, -58, -24, -8, 12], bf: [0, 38, 4, 74], bt: [-2, 38, 8, 73] };
  const ela = { cor: { ...LAURA, roupa: '#FFFFFF', manga: '#ECEADC' }, q: -112, inc: 2, cab: -3, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6], bf: [30, 20, 54, -12], bt: SOLTO };
  const o1 = { x: 262, y: Y, e: E }, o2 = { x: 622, y: Y, e: E, vira: -1 };
  const dentro = re(PX, PT, PL, R - PT, 0, '#FFE2A3') + re(PX, R - 74, PL, 74, 0, '#E9A86F') + rente(gr(`translate(${PX + 92} 440) scale(1.5)`, re(-40, -32, 80, 64, 6, PAL.MA) + re(-32, -24, 64, 48, 3, '#CFE0E6') + ci(16, -8, 8, PAL.AM) + pt('M-32 24V8Q-14 -10 2 6T32 2V24Z', PAL.SA)), 6, 5, .3) + vaso(PX + 84, R - 26, 1.5, '#C9724F');
  // a folha da porta, aberta para dentro, em perspectiva
  const fx = PX + PL, fo = `M${fx} ${PT}L${fx - 84} ${PT + 40}V${R - 34}L${fx} ${R}Z`, folha = pt(fo, '#A87848') + gr(`matrix(.95 -.45 0 1.9 ${fx - 44} 500)`, pt(FOLHA, '#F7F6EC')) + el(fx - 70, 640, 6, 10, '#F7F6EC');
  const facho = `M${PX} ${R}H${PX + PL}L${PX + 40} ${F}H${PX - 620}Z`;
  svg('psiquiatria', F, F, RS + CT + rad('esc', PX + 100, 600, 980, [0, '#FFF6E6'], [.28, '#F6D3B0'], [.58, '#C39A8E'], [.84, '#785F6A'], [1, '#43384A']) + rad('br', PX + 110, 580, 620, [0, '#FFE9B8', .62], [.3, '#FFC97A', .3], [.65, '#F7A860', .07], [1, '#F7A860', 0]),
    sala(R, '#F6CDBA', '#D98E78', '#F7F6EC') + re(PX - 24, PT - 24, PL + 48, R - PT + 24, 6, '#F7F6EC') + dentro + folha
    + `<path d="${facho}" fill="#FFD594" opacity=".75" filter="url(#b10)"/>`
    + sombra('s1', ele, luz, { ...o1, parede: R, longe: 60, op: .4 }) + sombra('s2', ela, luz, { ...o2, parede: R, longe: 60, op: .4 })
    + chaoS([270, Y + 4, 210], [610, Y + 4, 170])
    + gente('g1', ele, luz, { ...o1, forca: .56, escuro: '#2A1A24' }) + gente('g2', ela, luz, { ...o2, forca: .62, escuro: '#3A2430' })
    + mult(F, F, 'esc') + tela(F, F, 'br'), .55);
}

/* Avaliação: a conversa na entrada, com o sol da janela atravessando a parede */
{
  const R = 900, Y = 986, E = 2.36, PX = 792, PL = 250, PT = 300, luz = [-60, 120, 420];
  const ANA = { pele: '#F0C8A8', pele2: '#D8A57F', cabelo: '#D6AE62', corte: 'rabo', roupa: '#3E565A', manga: '#344A4E', calca: '#F3E3BE', calca2: '#D9C49A', calcado: 'tira', sapato: '#243336', sapato2: '#1E1F22' };
  const pe = { q: -112, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6] };
  const lu = { cor: LUANA, ...pe, inc: 2, cab: -3, bf: [24, 26, 50, 2], bt: SOLTO }, an = { cor: ANA, ...pe, inc: 3, cab: 3, bf: [-14, 34, -40, 52], bt: [24, 30, 46, 20] };
  const o1 = { x: 356, y: Y, e: E }, o2 = { x: 690, y: Y, e: E, vira: -1 };
  const porta = re(PX - 22, PT - 22, PL + 44, R - PT + 22, 6, '#F7F6EC') + re(PX, PT, PL, R - PT, 0, '#B98A5E') + gr(`translate(${PX + PL / 2 + 14} 470) scale(2.2)`, pt(FOLHA, '#F7F6EC')) + ci(PX + PL - 28, 640, 10, '#F7F6EC');
  // o vão da janela na parede: quatro vidros, inclinados pelo sol
  const jan = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => { const x = 210 + i * 250, y = 96 + j * 292 + i * 64; return `M${x} ${y}l226 58v264l-226 -58Z`; }).join('');
  const balao = `M470 206H664A30 30 0 0 1 694 236V276A30 30 0 0 1 664 306H440V236A30 30 0 0 1 470 206Z`;
  svg('avaliacao-neuropsicologica', F, F, RS + CT + rad('esc', 380, 400, 1050, [0, '#FFF8E8'], [.38, '#F8ECD0'], [.62, '#B9BBA8'], [.84, '#6B827E'], [1, '#314A4C']) + rad('br', 330, 330, 640, [0, '#FFF0BE', .26], [.45, '#F7D98A', .12], [1, '#F7C848', 0]),
    sala(R, '#C9D9C6', '#7F9F8A', '#E6EFE2') + porta + `<path d="${jan}" fill="#FFF1C4" opacity=".85" filter="url(#b4)"/>`
    + sombra('s1', lu, luz, { ...o1, parede: R, longe: 70, op: .42 }) + sombra('s2', an, luz, { ...o2, parede: R, longe: 70, op: .42 })
    + chaoS([130, Y + 2, 150], [366, Y + 4, 170], [690, Y + 4, 170])
    + acende('va', vaso(126, Y + 4, 3, '#D8A57F'), [126, 780], luz, 18, .45, '#16302C')
    + gente('g1', lu, luz, { ...o1, forca: .56 }) + gente('g2', an, luz, { ...o2, forca: .56 })
    + mult(F, F, 'esc') + tela(F, F, 'br') + pt(balao, '#FFFBEE') + re(476, 234, 150, 11, 5.5, '#B9BDAE') + re(476, 266, 98, 11, 5.5, '#B9BDAE'), .55);
}

/* Tutoria: o refletor do treino em cima do cérebro, com o quadro da semana atrás */
{
  const R = 862, Y = 968, E = 2.44, XC = 372, XB = 812, eb = 4.15, luz = [420, -40, 260], D9 = '#D97786', F9 = '#F2A3AC';
  const pe = (x, v) => gr(`translate(${x} -5)` + (v ? ' scale(-1 1)' : ''), pt('M-7 3V-2Q-7 -5 -4 -5H3C5.5 -5 6 -3 9 -2.4C13.5 -1.6 16 0 16 3Z', '#FFFFFF') + pt('M-7.6 2.6H16.4V4Q16.4 6 14.4 6H-5.6Q-7.6 6 -7.6 4Z', '#D1DDDF'));
  const j = .86, m = (a, b) => a + (b - a) * j;
  const perna = (l) => { const q = 10 * l, px = q + 25 * l * j; return tr(`M${q} -44L${q + 14 * l * j} -25L${px} -6`, D9, 6.4) + pe(px, l < 0); };
  const braco = (l) => { const o = l * 30, a = m(1.15, -1.12), c = m(.75, -1.5), cx = o + Math.cos(a) * 23 * l, cy = -60 + Math.sin(a) * 23, hx = cx + Math.cos(c) * 23 * l, hy = cy + Math.sin(c) * 23; return tr(`M${o} -60L${cx} ${cy}L${hx} ${hy}`, D9, 5.8) + ci(hx, hy, 5.4, D9); };
  const nuvem = pt('M-34 -52A10.1 10.1 0 0 1 -35 -70A12.28 12.28 0 0 1 -20 -86A12.52 12.52 0 0 1 0 -96A12.23 12.23 0 0 1 21 -90A11.91 11.91 0 0 1 37 -76A10.14 10.14 0 0 1 39 -58A10.42 10.42 0 0 1 28 -43A11.69 11.69 0 0 1 8 -37A12.37 12.37 0 0 1 -14 -39A13.36 13.36 0 0 1 -34 -52Z', F9) + ['M-31 -57Q-23 -66 -15 -58T0 -57', 'M-20 -86Q-12 -78 -4 -87', 'M9 -92Q12 -82 23 -84', 'M9 -61Q17 -53 25 -60T38 -59', 'M-21 -45Q-12 -53 -3 -45', 'M10 -45Q18 -53 27 -46'].map((d) => tr(d, D9, 3.6)).join('');
  const fita = tr('M37 -73Q46 -68 54 -72', PAL.AM, 5) + tr('M37 -72Q45 -59 48 -60', PAL.AM, 5) + tr('M-36 -71Q0 -79 37 -72', PAL.AM, 8.5);
  const cer = gr(`translate(${XC} ${Y - 26}) scale(${eb})`, braco(-1) + braco(1) + perna(-1) + perna(1) + nuvem + fita);
  const quadro = gr('translate(372 262) scale(1.94)', re(-150, -58, 300, 116, 14, PAL.BR) + re(-150, -58, 300, 34, 14, '#243336') + re(-150, -40, 300, 16, 0, '#243336') + 'STQQS'.split('').map((d, i) => { const x = -112 + i * 56; return `<text x="${x}" y="-34" text-anchor="middle" font-family="'Exo 2 Variable','Exo 2',sans-serif" font-size="19" font-weight="600" fill="#FFFFFF">${d}</text>` + (i < 3 ? gr(`translate(${x} 10)`, re(-20, -20, 40, 40, 9, '#2C9145') + tr('M-9 1L-2 8L10 -7', PAL.BR, 5.5)) : re(x - 20, -10, 40, 40, 9, '#C3D3DC')); }).join(''));
  const an = Math.atan2(-39, 3), apito = gr('translate(23 -111)', pt('M0 -4.5H25A9.5 9.5 0 1 1 15.5 5L14.5 3H0Z', PAL.AM) + pt('M12 -4.5h7l-2.5 4h-4.5z', '#C9962B') + ci(25, 5, 3.4, '#C9962B'));
  const tras = ci(35, -101, 9.5, BENTO.pele2) + tr(`M-8 -76L32 -62L${35 - Math.cos(an) * 9} ${-101 - Math.sin(an) * 9}`, '#3F6B84', 20);
  const bento = { cor: BENTO, q: -112, inc: 2, cab: 0, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6], bf: [21, 27, 54, 14], bt: [0, 10, 0, 20], costas: tras, frente: apito }, ob = { x: XB, y: Y + 8, e: E, vira: -1 };
  const sopro = gr(`translate(${XB - 67 * E} ${Y + 8 - 220 * E}) scale(${-E * .9} ${E * .9})`, tr('M0 -10L9 -15', PAL.CF, 3.4) + tr('M4 0H15', PAL.CF, 3.4) + tr('M0 10L9 15', PAL.CF, 3.4));
  const cone = gr(`translate(1010 ${Y + 34}) scale(2)`, pt('M-7 -52H7L22 0H-22Z', PAL.CF) + pt('M-13.95 -29H13.95L17.42 -17H-17.42Z', PAL.OV) + re(-29, -5, 58, 9, 4, PAL.CF));
  const halter = gr(`translate(104 ${Y + 52}) scale(1.5)`, re(-34, -5, 68, 10, 5, PAL.PM) + re(-46, -20, 15, 40, 5, PAL.PE) + re(31, -20, 15, 40, 5, PAL.PE));
  svg('tutoria', F, F, RS + CT + rad('esc', 440, 420, 940, [0, '#FFFBEF'], [.4, '#F6EBD2'], [.64, '#A3AFB2'], [.84, '#566C7A'], [1, '#22384A']) + rad('br', 400, -40, 900, [0, '#FFF0BE', .5], [.4, '#FFE2A0', .1], [1, '#F7C848', 0]),
    sala(R, '#C3DBE5', '#6F9BB0', '#E9F1F4')
    + `<path d="M330 -20H520L760 ${Y + 60}H20Z" fill="#FFF3CC" opacity=".5" filter="url(#b10)"/>`
    + rente(quadro, 10, 12, .45)
    + projeta('sc', gr(`translate(${-XC} ${-Y})`, cer), luz, { x: XC, y: Y, parede: R, longe: 70, op: .3, cor: '#0F1E2B', borra: 7 }) + sombra('s1', bento, luz, { ...ob, parede: R, longe: 70, op: .42 })
    + el(XC, Y + 20, 268, 34, PAL.CO) + el(XC, Y + 17, 232, 25, '#F6A98D') + chaoS([XC, Y + 14, 270, 16], [XB, Y + 14, 190], [1010, Y + 38, 120], [104, Y + 82, 150])
    + acende('ha', halter, [104, Y + 52], luz, 8, .5) + acende('ce', cer, [XC, 700], luz, 20, .36, '#6A2440') + gente('g1', bento, luz, { ...ob, forca: .6 }) + sopro + acende('co', cone, [1010, Y], luz, 14, .5, '#4A1A14')
    + mult(F, F, 'esc') + tela(F, F, 'br'), .55);
}
