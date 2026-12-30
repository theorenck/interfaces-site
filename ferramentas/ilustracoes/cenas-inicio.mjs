// As duas ilustrações da página inicial refeitas no estilo do blog, 1600 x 900, para teste no canvas. node cenas-inicio.mjs <pasta>
import { P, sil, rad, svg, projeta, ilumina, alcanca, mult, tela, sala } from './luz.mjs';
const { pessoa, SENT, EMPE, EU, PAR, gr, tra, pt, tr, ci, re } = P, W = 1600, H = 900;

/* a história fora de ordem: quadros tortos, um lugar vago na parede e o quadro que ainda está em branco na mão dela */
{
  const LX = 640, LY = 330, luz = [LX, LY + 20, 420], X = 850, Y = 812, E = 2.45, RODAPE = 700, p = { q: -110, inc: 5 }, M = [82, -204];
  const pose = { cor: PAR, ...EMPE, ...p, cab: -12, pt: [-14, -56, -24, -8, 14], pf: [12, -58, 14, -6], bf: alcanca(10, p, M, 39, 1), bt: alcanca(-8, p, [M[0] + 5, M[1] - 32], 49, 1) };
  // o quadro na mão: moldura clara, sem nada dentro
  const branco = gr('translate(104 -222) rotate(6)', re(-21, -27, 42, 54, 3, '#B98A5E') + re(-16.5, -22.5, 33, 45, 1.5, '#F7F6EC'));
  const moldura = (x, y, g, s, w, h, cor, papel, c) => gr(`translate(${x} ${y}) rotate(${g}) scale(${s})`, `<rect x="${-w / 2 + 9}" y="${-h / 2 + 11}" width="${w}" height="${h}" rx="6" fill="#10201F" opacity=".45" filter="url(#b4)"/>` + re(-w / 2, -h / 2, w, h, 6, cor) + re(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 2, papel) + c);
  const quadros = moldura(1050, 96, -5, 1.5, 104, 84, '#B98A5E', '#CFE0E6', ci(22, -13, 11, '#F7C848') + pt('M-43 33V14Q-20 -13 2 9T43 5V33Z', '#7F9F8A'))
    + moldura(1476, 138, 7, 1.5, 88, 104, '#F7C848', '#FBF1D2', tr('M0 38V-2', '#7F9F8A', 5) + pt('M0 16C-26 9 -26 -15 -17 -27C-4 -15 2 0 0 16Z', '#7F9F8A') + pt('M0 9C24 0 26 -22 16 -33C3 -22 -3 -7 0 9Z', '#6C8B77'))
    + moldura(1462, 372, -8, 1.5, 104, 88, '#243336', '#FBE7DC', ci(-14, -7, 11, '#9A6545') + ci(14, -9, 11, '#B98A5E') + pt('M-35 35V28Q-35 9 -14 9T7 28V35Z', '#FC7E5B') + pt('M-5 35V26Q-5 7 15 7T35 26V35Z', '#3E565A'))
    + moldura(1262, 474, 6, 1.5, 84, 100, '#FC7E5B', '#E6EFE2', re(-20, -4, 40, 38, 2, '#F7F6EC') + pt('M-29 0L0 -28L29 0Z', '#F2653F') + re(-7, 12, 14, 22, 2, '#B98A5E'));
  // o lugar vago: o papel de parede guardou a marca de um quadro que ainda não chegou
  const vago = re(1186, 132, 172, 214, 5, '#C9DCC6', ' opacity=".6"') + ci(1272, 122, 6, '#243336');
  const Q = 2.1, cupula = `M${LX - 26.5 * Q} ${LY - 33 * Q}H${LX + 26.5 * Q}L${LX + 45.5 * Q} ${LY + 33 * Q}H${LX - 45.5 * Q}Z`;
  svg('i-historia', W, H, sil('ct', '#0C171B', 9) + rad('esc', LX, LY, 1300, [0, '#FFF3D8'], [.08, '#EBC79C'], [.22, '#CDB094'], [.5, '#B9A99A'], [.76, '#6C7982'], [1, '#2C3E48']) + rad('br', LX, LY, 460, [0, '#FFE9A8', .8], [.2, '#F7C848', .32], [.4, '#F7C848', .04], [1, '#F7C848', 0]) + rad('cu', LX, LY + 12, 140, [0, '#FFF3BE'], [.55, '#FBD86E'], [1, '#F2B93C']),
    sala(W, H, RODAPE, '#6A8C82', '#4C6660', '#8FAE9B') + vago + quadros
    + projeta('so', gr(`scale(${E})`, pessoa(pose) + branco), luz, { x: X, y: Y, parede: RODAPE, longe: 150, op: .62, cor: '#0F1E23', borra: 6 })
    + `<g filter="url(#ct)" opacity=".55">${re(X - 60, Y - 6, 190, 13, 7, '#000') + re(LX - 70, 786, 170, 12, 6, '#000')}</g>`
    + re(LX - 6, LY + 30 * Q, 12, 786 - LY - 30 * Q, 4, '#142026') + re(LX - 62, 780, 124, 15, 7, '#142026')
    + gr(`translate(${X} ${Y}) scale(${E})`, gr('', ilumina('il', pessoa(pose), luz, { x: X, y: Y, e: E, q: p.q, inc: p.inc, escuro: '#10181C', forca: .72, borda: 8 })) + branco)
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<path d="${cupula}" fill="#F7C848" opacity=".6" filter="url(#b40)"/>` + pt(cupula, 'url(#cu)'), .55);
}
/* as abas abertas viram onda e quebram em cima de quem só precisava responder um e-mail */
{
  const TX = 868, TY = 566, luz = [TX - 40, TY, 330], X = 1190, Y = 812, E = 2.35, RODAPE = 712, MESA = 636, p = { q: -58, inc: 14 }, M = [48, -190];
  const pose = { cor: EU, ...SENT, ...p, cab: -20, bf: alcanca(10, p, M, 39, 1), bt: alcanca(-8, p, [82, -88], 47, 1) }, vira = `scale(${-E} ${E})`;
  const jan = (x, y, r, s, cor) => gr(`translate(${x} ${y}) rotate(${r}) scale(${s})`, re(-95, -64, 190, 128, 11, '#F7F6EC') + pt('M-84 -64H84A11 11 0 0 1 95 -53V-37H-95V-53A11 11 0 0 1 -84 -64Z', cor) + ci(-80, -50, 4, '#F7F6EC') + ci(-66, -50, 4, '#F7F6EC') + re(-78, -20, 66, 64, 6, '#D9DCCB') + re(4, -18, 74, 9, 4, '#BFC4B2') + re(4, 2, 58, 9, 4, '#BFC4B2') + re(4, 22, 68, 9, 4, '#BFC4B2'));
  const nota = (x, y, r, s, cor, c2) => gr(`translate(${x} ${y}) rotate(${r}) scale(${s})`, re(-36, -34, 72, 68, 4, cor) + tr('M-20 -10H20M-20 10H6', c2, 5));
  const relogio = gr('translate(1004 224) rotate(-10)', ci(0, 0, 47, '#243336') + ci(0, 0, 38, '#F7F6EC') + [0, 90, 180, 270].map((a) => `<path d="M0 -30V-26" stroke="#7F9F8A" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/>`).join('') + tr('M0 0V-24', '#243336', 5) + tr('M0 0L16 9', '#243336', 6) + ci(0, 0, 5, '#FC7E5B'));
  const onda = [[806, 462, -14, .5, '#F7C848'], [742, 392, 10, .62, '#5B8CA8'], [716, 286, -8, .74, '#F2653F'], [768, 176, 14, .86, '#7F9F8A'], [892, 96, -6, .98, '#F7C848'], [1066, 66, 8, 1.08, '#76608F'], [1258, 92, 14, 1.18, '#F2653F'], [1428, 178, 30, 1.26, '#5B8CA8'], [1534, 356, 66, 1.3, '#F7C848']];
  const voa = onda.map((o) => jan(...o)).join(''), papel = nota(846, 300, 16, .8, '#F7C848', '#8A5A3C') + relogio + nota(1150, 206, 10, 1, '#FC7E5B', '#BC3F3B') + nota(1376, 330, 38, 1.08, '#FBE7DC', '#C98A72');
  const cadeira = re(X - 78, 646, 170, 20, 9, '#4A3A5C') + re(X + 74, 470, 24, 200, 11, '#5E4C76') + re(X + 6, 664, 12, 130, 4, '#243336') + re(X - 52, 786, 128, 14, 7, '#243336');
  svg('i-abas', W, H, sil('ct', '#0A1220', 9) + sil('sv', '#0B1424', 9) + rad('esc', TX, TY, 1150, [0, '#FFF7E6'], [.24, '#E8CDB0'], [.5, '#9C97A0'], [.76, '#565F78'], [1, '#232C44']) + rad('br', TX - 82, TY + 4, 440, [0, '#FFF1CC', .85], [.25, '#FFD98F', .34], [.55, '#F7C848', .08], [1, '#F7C848', 0]),
    sala(W, H, RODAPE, '#56788C', '#3E5468', '#7F9FB0')
    + `<g filter="url(#sv)" opacity=".5" transform="translate(${-TX * .1 + 18} ${-TY * .1 - 4}) scale(1.1)">${voa + papel}</g>`
    + projeta('so', gr(`translate(${-X} ${-Y})`, cadeira) + gr(vira, pessoa(pose)), luz, { x: X, y: Y, parede: RODAPE, longe: 110, op: .62, cor: '#0B1424', borra: 6 })
    + `<g filter="url(#ct)" opacity=".5">${re(X - 90, 800, 250, 14, 7, '#000') + re(700, 800, 360, 12, 6, '#000')}</g>`
    + cadeira + re(1000, MESA + 12, 14, 158, 4, '#5A3F2B')
    + gr(`translate(${X} ${Y}) ${vira}`, ilumina('il', pessoa(pose), luz, { x: X, y: Y, e: E, vira: -1, q: p.q, inc: p.inc, escuro: '#0E1626', forca: .74, borda: 8 }))
    + re(720, MESA + 12, 16, 166, 4, '#6B4C33') + re(690, MESA, 396, 18, 8, '#B98A5E') + voa + papel
    + mult(W, H, 'esc') + tela(W, H, 'br')
    + pt(`M${TX - 74} ${MESA - 4}L${TX - 104} ${MESA - 124}H${TX - 92}L${TX - 60} ${MESA - 4}Z`, '#FFF7DC') + pt(`M${TX - 80} ${MESA - 2}L${TX - 112} ${MESA - 126}H${TX - 104}L${TX - 72} ${MESA - 2}Z`, '#1B2A30') + re(TX - 78, MESA - 9, 132, 10, 4, '#33474F'), .55);
}
