// A segunda cena de cada artigo, 1600 x 900. node cenas-artigos.mjs <pasta>
import { P, pende, mecha, sil, rad, svg, projeta, ilumina, alcanca, cai, mult, tela, poltrona, vaso, monstera, sala, fio, busto, no } from './luz.mjs';
const { pessoa, SENT, EMPE, EU, CTA, BENTO, LAURA, PAR, DOIS, CINCO, TRES, LUANA, gr, tra, pt, tr, ci, re } = P, W = 1600, H = 900;
const JU = { pele: '#F0C8A8', pele2: '#D8A57F', cabelo: '#6B4C33', corte: 'ju', roupa: '#7E3145', manga: '#6A2639', calca: '#FFFFFF', calca2: '#ECEADC', calcado: 'sapatilha', sapato: '#7F9F8A', sapato2: '#6C8B77' };
const ANA = { pele: '#F0C8A8', pele2: '#D8A57F', cabelo: '#D9A441', corte: 'rabo', roupa: '#C1D3BC', manga: '#ABBEA8', calca: '#3E565A', calca2: '#344A4E', calcado: 'tenis', sapato: '#FC7E5B', sapato2: '#F2653F' };
// a pessoa na cena, com o lado aceso e a sombra saindo da mesma luz
const poe = (id, pose, luz, o) => { const { x, y, e, vira = 1, parede, longe = 90, op = .5, cor = '#13242A', escuro = '#16242E', forca, extra = '' } = o; return projeta(id, gr(`scale(${e * vira} ${e})`, extra + pessoa(pose)), luz, { x, y, parede, longe, op, cor, borra: 6 }) + gr(`translate(${x} ${y}) scale(${e * vira} ${e})`, extra + ilumina(id + 'l', pessoa(pose), luz, { x, y, e, vira, q: pose.q, inc: pose.inc, escuro, forca })); };

/* puxando o próprio tapete */
{
  const luz = [190, 150, 420], X = 960, Y = 806, E = 3.1, p = { q: -88, inc: 52 }, F = [118, -62];
  const pose = { cor: BENTO, ...EMPE, ...p, cab: -14, pt: [2, -46, -34, -6], pf: [38, -50, 22, -6], bf: alcanca(10, p, F, 39, -1), bt: alcanca(-8, p, [F[0] - 6, F[1] + 2], 39, -1) };
  const m = [X + F[0] * E, Y + F[1] * E], tapete = `M${X - 330} ${Y + 4}H${X + 120}C${X + 210} ${Y + 4} ${m[0] + 60} ${Y - 20} ${m[0] + 40} ${m[1] + 60}C${m[0] + 34} ${m[1] + 30} ${m[0] + 20} ${m[1] + 10} ${m[0]} ${m[1] - 14}`;
  const faixa = (c, w, d = '') => `<path d="${tapete}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${d}/>`;
  svg('a-ciclo-emocional', W, H, sil('sp', '#2C4540', 8) + rad('esc', luz[0], luz[1], 1500, [0, '#FFFBEA'], [.35, '#E6DDBE'], [.7, '#9DB3A6'], [1, '#557A78']) + rad('br', luz[0], luz[1], 620, [0, '#FFF1C0', .8], [1, '#F7C848', 0]),
    sala(W, H, 736, '#C1D3BC', '#9DB79A', '#E3ECDF')
    + projeta('ta', gr(`translate(${-X} ${-Y})`, faixa('#000', 20)), luz, { x: X, y: Y, parede: 736, longe: 110, op: .4, cor: '#1F3A3A', borra: 6 })
    + `<g filter="url(#sp)" opacity=".4"><ellipse cx="${X - 90}" cy="${Y + 20}" rx="270" ry="14"/></g>`
    + faixa('#E4603F', 24) + faixa('#F7C848', 6, 'stroke-dasharray="30 26"') + [0, 1, 2, 3].map((i) => re(X - 352, Y - 6 + i * 6, 24, 3, 1.5, '#F7C848')).join('')
    + poe('p', pose, luz, { x: X, y: Y - 8, e: E, parede: 736, longe: 110, op: .42, cor: '#1F3A3A', escuro: '#23324A', forca: .42 })
    + mult(W, H, 'esc') + tela(W, H, 'br'));
}
/* as mesmas janelas, agora em ordem */
{
  const luz = [1010, 420, 260], X = 760, Y = 830, E = 2.9;
  const jan = (x, y, s, cor, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${re(-95, -64, 190, 128, 11, '#F7F6EC')}${pt('M-84 -64H84A11 11 0 0 1 95 -53V-37H-95V-53A11 11 0 0 1 -84 -64Z', cor)}${ci(-80, -50, 4, '#F7F6EC')}${ci(-66, -50, 4, '#F7F6EC')}${re(-78, -20, 66, 64, 6, '#D9DCCB')}${re(4, -18, 74, 9, 4, '#BFC4B2')}${re(4, 2, 58, 9, 4, '#BFC4B2')}${re(4, 22, 68, 9, 4, '#BFC4B2')}</g>`;
  const pose = { cor: PAR, ...SENT, pf: [50, -58, 50, -6], pt: [40, -58, 36, -6], inc: 2, cab: -4, bf: [12, 36, 58, 30], bt: [16, 34, 62, 28] }, cadeira = re(-26, -50, 52, 9, 4, '#8A5A3C') + re(-30, -128, 9, 84, 4.5, '#8A5A3C') + re(-22, -44, 6, 44, 3, '#7A4A30') + re(16, -44, 6, 44, 3, '#7A4A30');
  const cores = ['#243336', '#F2653F', '#6B8F7A', '#5B8CA8', '#F7C848', '#76608F'];
  svg('a-viver-com-tdah', W, H, sil('sp', '#4A1420', 9) + rad('esc', 1010, 420, 1250, [0, '#FFFFFF'], [.4, '#F6CDB4'], [1, '#8A3A3A']) + rad('br', 1010, 420, 420, [0, '#FFF3C9', .55], [1, '#F7C848', 0]),
    sala(W, H, 762, '#FC7E5B', '#D9593A', '#FBE7DC')
    + `<g filter="url(#sp)" opacity=".3" transform="translate(14 18)">${cores.map((c, i) => re(986 + (i % 3) * 200 - 82, 170 + (i > 2 ? 146 : 0) - 55, 164, 110, 10, '#000')).join('')}</g>` + cores.map((c, i) => jan(986 + (i % 3) * 200, 170 + (i > 2 ? 146 : 0), .86, c, i === 4 ? 1 : .86)).join('')
    + poe('p', pose, luz, { x: X, y: Y, e: E, parede: 762, longe: 90, op: .42, cor: '#4A1420', escuro: '#5A2430', extra: cadeira, forca: .55 })
    + re(884, 552, 470, 24, 12, '#B98A5E') + re(924, 576, 20, 254, 6, '#8A5A3C') + re(1294, 576, 20, 254, 6, '#8A5A3C') + re(934, 540, 112, 12, 4, '#243336') + pt('M1044 544L1076 436H1088L1056 552Z', '#3E565A') + vaso(1260, 552, .74, '#F7C848')
    + mult(W, H, 'esc') + tela(W, H, 'br'));
}
/* fora do circuito */
{
  const luz = [1660, 210, 420], X = 1000, Y = 800, E = 2.5, oito = 'M470 726C370 616 60 594 60 726S370 836 470 726S880 594 880 726S570 836 470 726Z';
  const pose = { cor: LAURA, ...EMPE, pt: [-24, -56, -40, -8, 16], pf: [22, -60, 34, -6], q: -110, inc: 6, cab: -8, bf: [10, 38, 30, 68], bt: [-14, 36, -22, 70] };
  svg('a-terapia-do-esquema', W, H, rad('esc', 1660, 210, 1700, [0, '#FFFDF2'], [.4, '#F9E3A4'], [.75, '#DDA05A'], [1, '#8A5038']) + rad('br', 1660, 210, 900, [0, '#FFFDF2', .85], [.5, '#FFF1C0', .3], [1, '#F7C848', 0]),
    re(0, 0, W, H, 0, '#F7C848') + re(0, 590, W, 310, 0, '#EDB83A')
    + `<g opacity=".8"><path d="${oito}" fill="none" stroke="#243336" stroke-width="76"/><path d="${oito}" fill="none" stroke="#F7F6EC" stroke-width="5" stroke-dasharray="24 26"/></g>`
    + `<path d="M900 816C1060 850 1280 836 1640 742" fill="none" stroke="#F7F6EC" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 34"/>`
    + `<g transform="translate(${X} ${Y}) skewX(62) scale(1 -.3)" opacity=".34" filter="url(#so)">${gr(`scale(${E})`, pessoa(pose))}</g>`.replace(' filter="url(#so)"', '').replace('opacity=".34"', 'opacity="0"')
    + `<ellipse cx="${X - 70}" cy="${Y + 4}" rx="150" ry="13" fill="#5A3420" opacity=".4" filter="url(#b10)"/>`
    + gr(`translate(${X} ${Y}) scale(${E})`, ilumina('l', pessoa(pose), luz, { x: X, y: Y, e: E, q: pose.q, inc: pose.inc, escuro: '#4A2A20' }))
    + mult(W, H, 'esc') + tela(W, H, 'br'));
}
/* maior do que o molde */
{
  const B = [['curto', EU, 1], ['longo', PAR, 1], ['ondas', LAURA, 1]], caixa = (x) => re(x - 104, 196, 208, 252, 10, '#28434A') + re(x - 92, 208, 184, 228, 5, '#5B7A7C');
  const rota = 'M1130 330C1060 250 1120 130 1220 170S1300 60 1400 96S1430 230 1520 180', rota2 = 'M1180 300C1200 220 1290 300 1350 250S1460 330 1540 290', rota3 = 'M1100 300C1000 280 980 170 1040 120S960 40 900 80';
  const pontas = [[1220, 170, 9], [1400, 96, 11], [1520, 180, 9], [1350, 250, 8], [1540, 290, 10], [1040, 120, 9], [900, 80, 8]];
  svg('a-altas-habilidades', W, H, sil('sp', '#0C1517', 12) + rad('esc', 1160, 330, 1200, [0, '#FFF8E6'], [.35, '#C3CDBE'], [.7, '#62808A'], [1, '#2C414C']) + rad('br', 1160, 260, 520, [0, '#FFE9A8', .6], [.4, '#F7C848', .2], [1, '#F7C848', 0]) + [0, 1, 2].map((i) => `<clipPath id="c${i}"><rect x="${168 + i * 232 - 92}" y="208" width="184" height="228" rx="5"/></clipPath>`).join('') + '<clipPath id="fora"><path d="M700 0H1600V388H1316V758H1004V388H700Z"/></clipPath>',
    re(0, 0, W, H, 0, '#6C8B8E') + B.map(([, c], i) => caixa(168 + i * 232) + `<g clip-path="url(#c${i})">${gr(`translate(${168 + i * 232 - 6} 330) scale(1.75)`, pessoa({ cor: { ...c, roupa: '#8FA6A3', manga: '#7D9693', cabelo: '#4F6669', pele: '#B7C4BB', pele2: '#A3B2AA', barba: undefined }, y: 226 }))}</g>`).join('')
    + mult(W, H, 'esc')
    + `<rect x="984" y="368" width="376" height="410" rx="12" fill="#0C1517" opacity=".4" filter="url(#b10)" transform="translate(-16 18)"/>` + re(984, 368, 352, 410, 12, '#28434A') + re(1004, 388, 312, 370, 6, '#4E6B6E')
    + `<g clip-path="url(#fora)">${`<g filter="url(#sp)" opacity=".5" transform="translate(-22 24)">${busto(DOIS, 1160, 470, 4.4, 1)}</g>` + busto(DOIS, 1160, 470, 4.4, 1)}</g>`
    + tela(W, H, 'br') + [rota, rota2, rota3].map((r) => fio(r, '#FFE08A', 5)).join('') + pontas.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="#FFE08A" opacity=".45" filter="url(#b10)"/>${ci(x, y, r, '#F7F6EC')}`).join(''));
}
/* a conversa */
{
  const luz = [800, 250, 300], Y = 800, E = 2.75;
  const a = { cor: { ...EU }, ...SENT, pt: [40, -58, 44, -6], pf: [52, -58, 60, -6], inc: 4, cab: 2, bf: [14, 34, 44, 44], bt: [8, 36, 34, 52] }, b = { cor: CINCO, ...SENT, inc: -4, cab: -2, pt: [40, -58, 38, -6], pf: [52, -58, 54, -6], bf: [16, 32, 50, 14], bt: [10, 36, 38, 46] };
  const quem = (id, x, v, pose, c, c2) => projeta(id, gr(`scale(${E * v} ${E})`, poltrona('#000', '#000', 0) + gr('translate(0 0)', pessoa(pose))), luz, { x, y: Y, parede: 730, longe: 70, op: .45, cor: '#122024', borra: 6 }) + gr(`translate(${x} ${Y}) scale(${E * v} ${E})`, poltrona(c, c2, 0) + ilumina(id + 'l', pessoa(pose), luz, { x, y: Y, e: E, vira: v, q: -58, inc: pose.inc, escuro: '#10181C' }));
  svg('a-procrastinar', W, H, rad('esc', 800, 250, 1150, [0, '#FFF6E0'], [.3, '#F0CDA0'], [.65, '#8F8F8C'], [1, '#2C3E48']) + rad('br', 800, 250, 480, [0, '#FFE9A8', .85], [.4, '#F7C848', .28], [1, '#F7C848', 0]),
    sala(W, H, 730, '#5B7A7C', '#45595D', '#7F9F8A')
    + `<ellipse cx="800" cy="${Y + 6}" rx="620" ry="42" fill="#FC7E5B"/><ellipse cx="800" cy="${Y + 6}" rx="560" ry="31" fill="#F6A98D"/>`
    + quem('a', 500, 1, a, '#6C8B77', '#587561') + quem('b', 1110, -1, b, '#E8704E', '#C95536')
    + re(794, 0, 12, 170, 0, '#243336') + pt('M746 166H854L904 268H696Z', '#F7C848')
    + mult(W, H, 'esc') + tela(W, H, 'br'));
}
/* cada um do seu jeito */
{
  const gente = [[150, 2.5, DOIS, 1, { bf: [14, 34, 46, 16], bt: [18, 32, 52, 10] }, '#F7C848'], [410, 2.62, PAR, 1, {}, '#C1D3BC'], [670, 2.7, TRES, -1, { bf: [10, 36, 34, 60] }, '#B7D3E2'], [940, 2.66, CTA, 1, { fone: '#76608F', cab: 6 }, '#FFE3C8'], [1200, 2.55, LUANA, -1, { bf: [16, 26, 46, 2], bt: [14, 32, 42, 18] }, '#D9CBE8'], [1450, 2.7, BENTO, -1, {}, '#FBD3C2']];
  svg('a-tea-adultos', W, H, rad('esc', 800, 420, 1200, [0, '#FFFFFF'], [.5, '#F2CDB8'], [1, '#8A4A5E']) + gente.map(([x, , , , , c], i) => `<radialGradient id="h${i}" gradientUnits="userSpaceOnUse" cx="${x}" cy="440" r="300"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".5" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join(''),
    sala(W, H, 730, '#E9A08C', '#C97F78', '#FBE7DC') + mult(W, H, 'esc')
    + gente.map(([x], i) => `<rect x="${x - 300}" y="140" width="600" height="600" fill="url(#h${i})"/>`).join('')
    + gente.map(([x, e, c, v, p, luz]) => `<ellipse cx="${x}" cy="792" rx="118" ry="17" fill="${luz}"/><ellipse cx="${x}" cy="795" rx="70" ry="9" fill="#7A3A48" opacity=".5" filter="url(#b4)"/>${gr(`translate(${x} 792) scale(${e * v * .92} ${e * .92})`, pessoa({ cor: c, ...EMPE, ...p }))}`).join(''));
}
/* o prédio inteiro */
{
  const S = .8, janela = (x, y, on, quem, v = 1) => { const id = `j${x}-${y}`; return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="190" height="150"/></clipPath>` + re(x - 8, y - 8, 206, 166, 4, '#1B2840') + re(x, y, 190, 150, 0, on ? '#F6CE84' : '#2B3D5C') + (quem ? `<g clip-path="url(#${id})">${re(x, y + 124, 190, 26, 0, on ? '#D99A5A' : '#22324E')}${gr(`translate(${x + (v > 0 ? 62 : 128)} ${y + 177}) scale(${S * v} ${S})`, pessoa({ cor: quem, ...SENT, inc: on ? 6 : 4, cab: 4, bf: [12, 36, 56, 32], bt: [16, 34, 60, 30] }))}${re(v > 0 ? x + 90 : x - 10, y + 92, 112, 7, 3, '#8A5A3C')}${pt(v > 0 ? `M${x + 128} ${y + 91}L${x + 141} ${y + 58}H${x + 146}L${x + 134} ${y + 91}Z` : `M${x + 62} ${y + 91}L${x + 49} ${y + 58}H${x + 44}L${x + 56} ${y + 91}Z`, '#243336')}</g>` : '') + (on ? `<rect x="${x - 40}" y="${y - 40}" width="270" height="230" fill="#F7C848" opacity=".16" filter="url(#b40)"/>` : ''); };
  const col = [820, 1070, 1320], lin = [60, 270, 480], G = [[LAURA, 1], null, [EU, -1], null, [ANA, 1], null, [DOIS, -1], null, [LUANA, 1]];
  svg('a-burnout', W, H, rad('esc', 1160, 340, 1300, [0, '#FFFFFF'], [.5, '#B9C6DA'], [1, '#56688A']) + '<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F2C4A"/><stop offset="1" stop-color="#41557A"/></linearGradient>',
    re(0, 0, W, H, 0, 'url(#ceu)') + [[90, 90], [700, 250], [520, 480], [330, 330], [660, 60], [120, 400]].map(([x, y]) => ci(x, y, 2.6, '#F7F6EC')).join('')
    + [[0, 610, 150], [130, 560, 120], [230, 650, 170], [380, 590, 130], [490, 660, 180], [640, 620, 130]].map(([x, y, w]) => re(x, y, w, 300, 0, '#1A2540')).join('') + [[40, 660], [90, 710], [170, 610], [290, 700], [420, 640], [450, 700], [560, 720]].map(([x, y]) => re(x, y, 11, 15, 1, '#F7C848')).join('')
    + re(760, -10, 820, 800, 0, '#30456A') + re(760, -10, 14, 800, 0, '#3D5580') + re(0, 786, W, 120, 0, '#18223A')
    + G.map((g, i) => janela(col[i % 3], lin[i / 3 | 0], !!g, g && g[0], g ? g[1] : 1)).join('') + re(1106, 690, 120, 98, 4, '#1B2840') + re(1114, 698, 104, 90, 0, '#5B7391')
    + mult(W, H, 'esc'));
}

/* ciclo emocional, releitura: o dia está bonito, quem chove é o próprio guarda-chuva */
{
const cena = (nome, QUEM) => {
  const X = 990, Y = 806, E = 1.86, R = 296, B = 330, sorte = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
  // a haste fica onde a mão alcança, sem esticar o braço
  const p = { q: -88, inc: 5 }, mao = [30, -146], pose = { cor: QUEM, ...EMPE, ...p, cab: 16, pt: [-8, -46, -10, -6], pf: [8, -46, 10, -6], bf: alcanca(10, p, mao, 39, 1), bt: [-4, 38, 2, 74] }, XP = X + mao[0] * E; // a haste é o centro do guarda-chuva; a pessoa fica atrás dela
  const chao = Y + 6, coluna = `M${X - R + 26} ${B - 60}H${X + R - 26}L${X + R - 6} ${chao}A${R - 6} 30 0 0 1 ${X - R + 6} ${chao}Z`;
  let chuva = '', roda = ''; for (let i = 0; i < 34; i++) for (let j = 0; j < 5; j++) { const x = X - R + 40 + i * (2 * R - 80) / 33, y = B + 12 + j * 98 + sorte() * 84, l = 22 + sorte() * 26; if (y + l < chao + 12 && !(Math.abs(x - X - 22) < 34 && y < 470 && y + l > 372)) chuva += tr(`M${x.toFixed(1)} ${y.toFixed(1)}v${l.toFixed(1)}`, sorte() > .45 ? '#E3F0F2' : '#A9D0DC', 4.5); }
  for (let i = 0; i < 13; i++) roda += `<ellipse cx="${(X - 230 + i * 38).toFixed(1)}" cy="${(chao + (sorte() - .5) * 30).toFixed(1)}" rx="${(12 + sorte() * 12).toFixed(1)}" ry="4" fill="none" stroke="#E3F0F2" stroke-width="3" opacity=".7"/>`;
  // seis gomos: todas as curvas são arcos de círculo
  const G = [0, 1, 2, 3, 4, 5, 6].map((i) => X - R + i * R / 3), topo = B - 226, gomo = (i, cor) => { const a = G[i], b = G[i + 1], k = (v) => ((v - X) / R); return `<path d="M${X} ${topo}Q${(X + k(a) * R * .98).toFixed(1)} ${topo + 40} ${a.toFixed(1)} ${B}A${(R / 5).toFixed(1)} ${(R / 5).toFixed(1)} 0 0 1 ${b.toFixed(1)} ${B}Q${(X + k(b) * R * .98).toFixed(1)} ${topo + 40} ${X} ${topo}Z" fill="${cor}"/>`; };
  const azul = ['#4F86A5', '#417591', '#36657F', '#2C566D', '#24485C', '#1C3A4B'];
  const inteiro = pessoa(pose), figura = gr(`translate(${XP} ${Y}) scale(${-E} ${E})`, inteiro);
  svg(nome, W, H, sil('sp', '#5E2A35', 12) + rad('esc', 300, 240, 1500, [0, '#FFFFFF'], [.3, '#FFE9C4'], [.65, '#F0AE84'], [1, '#A8566A']) + rad('br', 300, 240, 560, [0, '#FFF6D8', .95], [.3, '#FFE9A8', .45], [1, '#F7C848', 0]) + `<linearGradient id="ag" gradientUnits="userSpaceOnUse" x1="0" y1="${B}" x2="0" y2="${chao}"><stop offset="0" stop-color="#16303D"/><stop offset=".55" stop-color="#2F5F77"/><stop offset="1" stop-color="#6FA3B8"/></linearGradient><clipPath id="cl"><path d="${coluna}"/></clipPath>`,
    re(0, 0, W, H, 0, '#FBD07A') + ci(300, 240, 92, '#FFFBEA') + ci(1330, 1500, 830, '#F4B45E') + ci(250, 1720, 1010, '#EFA552') + re(0, 748, W, 152, 0, '#E5924A')
    + `<g filter="url(#sp)" opacity=".42"><path d="M${X - 60} ${chao + 6}L${X + 250} ${chao - 6}L1640 858V940H1240Z" fill="#000"/></g>` + mult(W, H, 'esc') + tela(W, H, 'br')
    + `<ellipse cx="${X}" cy="${chao}" rx="${R + 14}" ry="36" fill="#4F86A5"/>` + `<ellipse cx="${X}" cy="${chao}" rx="${R - 6}" ry="29" fill="#8FBBCB"/>`
    + `<path d="${coluna}" fill="url(#ag)" opacity=".93"/>` + roda + (QUEM === EU ? `<g clip-path="url(#cl)"><ellipse cx="${XP - 10}" cy="590" rx="130" ry="200" fill="#9CC6D4" opacity=".62" filter="url(#b40)"/></g>` : '') + tr(`M${X} ${topo}V${Y + mao[1] * E + 34}`, '#EBD3A8', 9) + figura + `<g opacity=".15" clip-path="url(#cl)"><rect x="${X - R}" y="${B - 60}" width="${R * 2}" height="600" fill="url(#ag)"/></g>` + `<g clip-path="url(#cl)" opacity=".9">${chuva}</g>`
    + azul.map((c, i) => gomo(i, c)).join('') + tr(`M${X} ${topo + 4}V${topo - 26}`, '#EBD3A8', 9));
};
cena('s-ciclo-emocional', BENTO); cena('s-ciclo-emocional-gui', EU);
}

/* TDAH, releitura: o emaranhado passa pelas agulhas e sai tricô. Duas mãos, cada uma com a sua agulha */
{
  const X = 1168, Y = 804, E = 2.75, p = { q: SENT.q, inc: 0 }, luz = [560, 270, 520], CO = ['#FF8A66', '#F7C848', '#FBE7DC'];
  // tudo em medida de cena; loc leva um ponto para dentro do corpo, porque a agulha é desenhada junto com o braço que a segura
  const FRENTE = [1086, 494], TRAS = [992, 452], loc = ([x, y]) => [(X - x) / E, (y - Y) / E - p.q], noChao = ([x, y]) => [(X - x) / E, (y - Y) / E];
  const pose = { cor: PAR, ...SENT, ...p, pf: [50, -58, 50, -6], pt: [40, -58, 36, -6], cab: 16, bf: alcanca(10, p, noChao(FRENTE), 39, 1), bt: alcanca(-8, p, noChao(TRAS), 39, 1) };
  const agulha = (a, b) => { const [x, y] = loc(a), [u, v] = loc(b); return tr(`M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}`, '#FFF1D2', 3.8) + ci(x, y, 4.8, '#F2653F'); };
  const A1 = [[1180, 464], [910, 556]], A2 = [[944, 366], [1036, 536]];
  const altoDaMalha = (i) => { const k = 41.5 - i * 16.6; return [1010.0 + -0.9466 * k + 0.3225 * -8, 521.9 + 0.3225 * k + 0.9466 * -8]; };
  const BRACO = /<circle cx="[-\d.]+" cy="[-\d.]+" r="10" fill="#\w+"><\/circle><path d="[^"]+" fill="none" stroke="#\w+" stroke-width="21"/g;
  const inteira = pessoa(pose), onde = [...inteira.matchAll(BRACO)].map((m) => m.index), corte = onde[1] ?? onde[0];
  const poltronaG = re(-62, -14, 9, 16, 3, '#5E3A28') + re(30, -14, 9, 16, 3, '#5E3A28') + re(-68, -160, 42, 150, 20, '#2C4A52') + re(-60, -54, 100, 44, 14, '#39606A');
  const nos = [[455, 262, 150, 50, 12, [640, 292, -86, 10]], [478, 236, 150, 44, 47, [640, 244, -86, -6]], [430, 292, 138, 40, 91, [612, 338, -86, 4]]].map(([a, b, r, k, s, l], i) => { const d = no(a, b, r, k, s, l), [x, y, dx, dy] = l, [fx, fy] = altoDaMalha([1, 2, 0][i]); return `M${fx.toFixed(1)} ${fy.toFixed(1)}C${(fx - 60).toFixed(1)} ${(fy - 65).toFixed(1)} ${x + 150} ${y - dy * 1.5 + 6} ${x} ${y}` + d.slice(d.indexOf('Q')); });
  const linha = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ma = 'M1015.5 538.0L1020.0 551.3C1052.9 647.8 908 648 908 726C904 814 966 848 1116 850C1306 854 1446 838 1690 852', LM = 92, faixa = (c, x = '') => `<path d="${ma}" fill="none" stroke="${c}" stroke-width="${LM}" ${x}/>`;
  // a primeira carreira: seis malhas em esquadro com a agulha; a primeira e a última acabam rentes aos lados da manta
  const [U, N] = [[-0.9466, 0.3225], [0.3225, 0.9466]], meio = [1010.0, 521.9], noFio = (i) => { const k = 41.5 - i * 16.6; return [meio[0] + U[0] * k, meio[1] + U[1] * k]; };
  const malhas = (quais) => quais.map((i) => { const [x, y] = noFio(i), p = (s) => (x + N[0] * s).toFixed(1) + ' ' + (y + N[1] * s).toFixed(1); return tr(`M${p(-8)}L${p(23)}`, CO[[2, 0, 1][i] ?? 0], 9); }).join('');
  const T = `translate(${X} ${Y}) scale(${-E} ${E})`, corpo = inteira.slice(0, onde[0]) + (onde.length > 1 ? agulha(...A2) : '') + inteira.slice(onde[0]);
  // o braço da frente sai de novo por cima da manta; a agulha dele passa sobre a manga, e a mão fecha por cima
  const bracoF = inteira.slice(corte).match(/^<circle[^>]*><\/circle><path[^>]*><\/path>/)[0];
  svg('s-viver-com-tdah', W, H, sil('sp', '#0B1B20', 9) + rad('esc', luz[0], luz[1], 1450, [0, '#FFFFFF'], [.35, '#F1EBDC'], [.7, '#A9B4B0'], [1, '#4A666E']) + rad('br', luz[0], luz[1], 520, [0, '#FFE9B8', .55], [.45, '#FFD98F', .16], [1, '#F7C848', 0]),
    sala(W, H, 668, '#4F8480', '#34605F', '#86B0A8')
    + projeta('po', gr(`scale(${-E} ${E})`, poltronaG + inteira), luz, { x: X, y: Y, parede: 668, longe: 110, op: .42, cor: '#10282E', borra: 6 })
    + `<g filter="url(#sp)" opacity=".34" transform="translate(-12 34)">${nos.map((d) => linha(d, '#000')).join('')}</g>` + `<g filter="url(#sp)" opacity=".45"><ellipse cx="${X + 20}" cy="${Y + 2}" rx="190" ry="12"/></g>`
    + gr(T, poltronaG + corpo)
    + `<g filter="url(#sp)" opacity=".4" transform="translate(8 16)">${faixa('#000')}</g>` + faixa(CO[0]) + faixa(CO[1], 'stroke-dasharray="44 132" stroke-dashoffset="-44"') + faixa(CO[2], 'stroke-dasharray="44 132" stroke-dashoffset="-132"')
    + gr(T, gr(`translate(0 ${p.q})`, bracoF + agulha(...A1) + bracoF.match(/^<circle[^>]*><\/circle>/)[0])) + malhas([3, 4, 5]) // debaixo da luz, no mesmo tom da manta
    + mult(W, H, 'esc') + tela(W, H, 'br') + nos.map((d, i) => linha(d, CO[i])).join('') + malhas([0, 1, 2]));
}

/* procrastinar, releitura: a coberta virou montanha, e o sol nasce do outro lado dela */
{
  const E = 2.6, G = -72, OX = 912, OY = 748, sol = [1290, 316], EUD = EU;
  const pose = { cor: EUD, ...EMPE, cab: 14, bf: [8, 38, 26, 74], bt: [2, 38, 10, 75] }, inteira = pessoa(pose), T = `translate(${OX} ${OY}) rotate(${G}) scale(${E})`;
  const BRACO = /<circle cx="[-\d.]+" cy="[-\d.]+" r="10" fill="#\w+"><\/circle><path d="[^"]+" fill="none" stroke="#\w+" stroke-width="21"[^>]*><\/path>/g, bracoF = [...inteira.matchAll(BRACO)].pop()[0];
  // cada morro é chapado: a face virada para o sol e a face na sombra. O contorno tem a mesma cor, para o canto ficar redondo
  const face = (p, c, r = 26) => `<path d="${p}" fill="${c}" stroke="${c}" stroke-width="${r}" stroke-linejoin="round"/>`, costura = (p) => `<path d="${p}" fill="none" stroke="#F7F6EC" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="15 15" opacity=".6"/>`;
  const alto = face('M706 734L1116 146L1190 734Z', '#5F78B4') + face('M1116 146L1478 734H1190Z', '#A3BCE4') + face('M1116 146L1012 296L1056 330L1092 300L1136 338Z', '#D5D3E6') + face('M1116 146L1136 338L1170 306L1212 326L1228 328Z', '#FFFFFF');
  const meio = face('M560 734L760 430L842 734Z', '#4F66A2') + face('M760 430L1010 734H842Z', '#8AA5D6') + face('M1020 734L1252 520L1322 734Z', '#4F66A2') + face('M1252 520L1478 734H1322Z', '#8AA5D6');
  const colo = `<path d="M462 748L480 566A62 62 0 0 1 552 511C690 536 800 612 912 748Z" fill="#435893"/>`, dobra = `<path d="M462 748L480 566A62 62 0 0 1 552 511Q572 513 594 519A62 62 0 0 0 524 574L506 748Z" fill="#E6E3EE" stroke="#E6E3EE" stroke-width="2.5"/>`;
  // chinelo visto de frente: só a ponta redonda e a sola, como o calçado de frente da prancha de corpo inteiro
  const chinelo = (x) => gr(`translate(${x} 846)`, pt('M-45 -5A45 45 0 0 1 45 -5Z', '#F2653F') + re(-46, -11, 92, 13, 6.5, '#F7F6EC'));
  svg('s-procrastinar', W, H, sil('sp', '#1A1030', 9) + rad('esc', sol[0], sol[1], 1500, [0, '#FFFFFF'], [.22, '#FFE3CC'], [.5, '#C79AA6'], [.8, '#7A6594'], [1, '#54497C']) + rad('br', sol[0], sol[1], 620, [0, '#FFF3C9', .8], [.3, '#FFD98F', .35], [1, '#F7A35C', 0]) + rad('es2', sol[0], sol[1], 1400, [0, '#FFFFFF'], [.3, '#F6E9E6'], [.65, '#CDBBD0'], [1, '#8F83AE']) + '<clipPath id="ca"><rect width="1600" height="735"/></clipPath>',
    sala(W, H, 776, '#EE9A80', '#A85F66', '#F6BFA6') + mult(W, H, 'esc') + tela(W, H, 'br') + ci(sol[0], sol[1], 84, '#FFF9E6')
    + `<g filter="url(#sp)" opacity=".55"><path d="M90 850H1500L1250 884H-60Z" fill="#000"/></g>`
    + re(92, 452, 46, 396, 18, '#A8714C') + re(1486, 612, 42, 236, 18, '#C98B5E') + re(112, 742, 1396, 48, 10, '#B98A5E') + re(130, 676, 1360, 74, 24, '#F7F0E6')
    + re(142, 566, 280, 130, 54, '#FFFBF2') + `<g clip-path="url(#ca)">${gr(T, inteira)}</g>` + alto + costura('M842 588L1150 556L1186 564') + costura('M940 434L1140 414L1268 442') + meio + costura('M640 640L800 610L914 650') + costura('M1130 662L1280 636L1392 678') + colo + costura('M600 620C690 634 770 676 826 736') + dobra
    + re(128, 734, 1366, 46, 14, '#435893') + costura('M150 757H1474') + gr(T, gr(`translate(0 ${EMPE.q})`, bracoF)) + tr('M1116 136V56', '#F7F6EC', 8) + pt('M1118 54L1190 78L1118 102Z', '#F2653F') + chinelo(232) + chinelo(338) + mult(W, H, 'es2'));
}

/* autismo, releitura: as portas são todas iguais, e uma tem a forma dela */
{
  const E = 2.25, X = 600, Y = 824, BX = 1120, BY = 706, luz = [BX + 60, 470], V = '#C1D3BC', M = '#8FAE97', D = '#5F7F6E';
  const planta = gr('translate(82 -40) scale(.4)', monstera([[-52, -250, 34, .74, M, D], [84, -262, -50, .76, M, D], [16, -346, -8, .78, V, M], [122, -168, -80, .72, V, M], [46, -178, -24, .8, V, M]]));
  const pose = { cor: CTA, ...EMPE, fone: '#76608F', pt: [-22, -58, -44, -12, 20], pf: [24, -60, 30, -6], q: -110, inc: 3, bf: [18, 34, 62, 40], bt: [22, 32, 66, 34], frente: planta }, ela = gr(`scale(${E})`, pessoa(pose)), forma = gr(`translate(${BX} ${BY})`, ela);
  const porta = (x) => re(x - 14, 180, 218, 526, 6, '#8E4A52') + re(x, 194, 190, 512, 0, '#B9666A') + re(x + 26, 226, 138, 186, 6, '#A3565E') + re(x + 26, 446, 138, 222, 6, '#A3565E') + ci(x + 168, 442, 9, '#F7C848');
  svg('s-tea-adultos', W, H, sil('sp', '#2B0F22', 7) + sil('va', '#FFF6DC', .6) + sil('hl', '#FFE3AE', 34) + sil('ch', '#FFE9BE', 3.5) + rad('esc', luz[0], luz[1], 1250, [0, '#FFFFFF'], [.25, '#FFE6D6'], [.55, '#C99AA6'], [1, '#5C3E66']) + rad('br', luz[0], luz[1], 620, [0, '#FFE3AE', .5], [.45, '#FFC79A', .18], [1, '#FC7E5B', 0]),
    sala(W, H, 706, '#D9806F', '#9C4B58', '#EFA58E') + porta(-70) + porta(178) + porta(426) + porta(1512)
    + mult(W, H, 'esc') + tela(W, H, 'br')
    + `<g filter="url(#hl)" opacity=".9">${forma}</g>` + `<g filter="url(#ch)" opacity=".6">${gr(`translate(${BX} ${BY}) matrix(1 0 .5 -.31 0 0)`, ela)}</g>` + `<g filter="url(#va)">${forma}</g>`
    + `<g filter="url(#sp)" opacity=".5">${gr(`translate(${X} ${Y - 4}) matrix(1 0 1.2 -.13 0 0)`, ela)}</g>` + gr(`translate(${X} ${Y})`, ela));
}

/* burnout, releitura: o gráfico de resultados é feito de velas, e quem fez os resultados está ao lado da que apagou */
{
const cena = (nome, QUEM, cab, dobra) => {
  const X = [612, 732, 852, 972, 1092], T = [262, 348, 440, 540, 650], L = 90, B = 800, E = 1.95, AX = 1284, AY = 818, CERA = ['#F7C848', '#F9A26C', '#FC7E5B', '#D9626B'], SOMB = ['#D9A02E', '#D97F4F', '#D65C45', '#A9465C'];
  const vela = (i) => { const x = X[i], y = T[i], m = x + L / 2, on = i < 4, c = on ? CERA[i] : '#7C8BA0', s = on ? SOMB[i] : '#5E6E88', p = on ? '#FFF1D2' : '#A9B6C6', h = B - y;
    return re(x, y, L, h, 0, s) + re(x, y, L * .62, h, 0, c) + re(x - 6, y - 6, L + 12, 26, 13, p) + tr(`M${x + 15} ${y + 10}V${y + Math.min(h - 40, 92 + i * 6)}M${x + 37} ${y + 10}V${y + 48}M${x + L - 14} ${y + 10}V${y + Math.min(h - 30, 66)}`, p, 18) + tr(`M${m} ${y - 8}V${y - 28}`, '#1E1F22', 6); };
  const chama = (i) => { const m = X[i] + L / 2, y = T[i] - 58, g = (r, k, f) => `<path d="M${m} ${y - k}L${m + r * .87} ${y - r * .5}A${r} ${r} 0 1 1 ${m - r * .87} ${y - r * .5}Z" fill="${f}" stroke="${f}" stroke-width="4" stroke-linejoin="round"/>`; return g(25, 66, '#FF9A3D') + gr('translate(0 8)', g(13, 34, '#FFF6DE')); };
  // encostada na vela que apagou, uma perna esticada, a outra dobrada, a mão solta no joelho
  const p = { q: -16, inc: -14 }, pose = { cor: QUEM, ...SENT, ...p, cab, pt: [56, -19, 114, -10, -62], pf: [44, -60, 74, -6], bf: alcanca(10, p, [52, -72], 39, 1), bt: alcanca(-8, p, [-2, -8], 39, -1) }, ela = gr(`scale(${E})`, mecha(pende(pessoa(pose), dobra), p.inc + dobra + cab));
  const luzes = [0, 1, 2, 3].map((i) => ci(X[i] + L / 2, T[i] - 60, 170 - i * 14, '#FFB04A')).join('');
  svg(nome, W, H, sil('sp', '#060B18', 8) + rad('esc', 960, 330, 1150, [0, '#FFFFFF'], [.3, '#D9CFE0'], [.62, '#8E93BC'], [1, '#3E4A78']) + rad('br', 860, 300, 620, [0, '#FFC77A', .42], [.5, '#F2926B', .14], [1, '#F2926B', 0]),
    sala(W, H, B - 24, '#3E5080', '#2C3862', '#5C6C9C')
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<g filter="url(#b40)" opacity=".4">${luzes}</g>`
    + `<g filter="url(#sp)" opacity=".5">${X.map((x, i) => `<path d="M${x + 4} ${B}H${x + L}L${x + L + 150 - i * 12} ${B + 66}H${x + 74}Z"/>`).join('')}</g>`
    + X.map((_, i) => vela(i)).join('') + [0, 1, 2, 3].map(chama).join('')
    + `<g filter="url(#b4)" opacity=".7">${tr(`M${X[4] + 54} ${T[4] - 40}C${X[4] + 20} ${T[4] - 110} ${X[4] + 96} ${T[4] - 160} ${X[4] + 58} ${T[4] - 240}C${X[4] + 24} ${T[4] - 316} ${X[4] + 98} ${T[4] - 370} ${X[4] + 66} ${T[4] - 460}`, '#AEBBD0', 12)}</g>`
    + `<g filter="url(#sp)" opacity=".6">${gr(`translate(${AX} ${AY - 4}) matrix(1 0 -.42 -.19 0 0)`, ela)}</g>` + gr(`translate(${AX} ${AY})`, ela));
};
cena('s-burnout-marina', CINCO, 26, 38); cena('s-burnout-ju', JU, 26, 38);
}
/* puxando o próprio tapete: releitura. O Bento está em cima do tapete que ele mesmo puxa: corpo para trás, braços e tapete esticados na mesma linha, os pés já escapando */
{
  const luz = [330, 120, 380], X = 1000, Y = 800, E = 2.95, p = { q: -78, inc: -30 }, M = [50, -112], D = [30, -34];
  const pose = { cor: BENTO, ...EMPE, ...p, cab: 16, pt: [32, -50, 58, -8, -14], pf: [44, -66, 84, -40, -34], bf: alcanca(10, p, M, 39, 1), bt: alcanca(-8, p, [M[0] + 12, M[1] - 14], 39, 1) };
  const f = (v) => v.toFixed(1), q = (a) => 'M' + a.map(([x, y]) => `${f(x)} ${f(y)}`).join('L'), soma = ([x, y]) => [x + D[0], y + D[1]];
  // a borda da frente do tapete é uma linha só: corre no chão, dobra e sobe esticada até as mãos. O tapete é essa linha arrastada para o fundo (D)
  const A = -250, F0 = 16, C0 = [92, F0], C1 = [138, F0], C2 = [130, -6], C3 = [112, -31], TOPO = [M[0] - 7, M[1] - 13], linha = [[A, F0], C0];
  for (let i = 1; i <= 30; i++) { const t = i / 30, u = 1 - t; linha.push([0, 1].map((k) => u ** 3 * C0[k] + 3 * u * u * t * C1[k] + 3 * u * t * t * C2[k] + t ** 3 * C3[k])); } linha.push(TOPO);
  const S = [0]; linha.slice(1).forEach((v, i) => S.push(S[i] + Math.hypot(v[0] - linha[i][0], v[1] - linha[i][1]))); const FIM = S.at(-1);
  const em = (s) => { let i = S.findIndex((v) => v >= s); if (i < 1) i = 1; const t = (s - S[i - 1]) / (S[i] - S[i - 1]); return [0, 1].map((k) => linha[i - 1][k] + (linha[i][k] - linha[i - 1][k]) * t); };
  const corte = (a, b) => [em(a), ...linha.filter((_, i) => S[i] > a && S[i] < b), em(b)], faixa = (a, b, c) => { const l = corte(a, b); return pt(q([...l, ...l.map(soma).reverse()]) + 'Z', c); };
  // até onde se vê o direito: o ponto em que a borda corre na mesma direção de D. Dali para cima é o avesso
  let V = 0; for (let k = 2; k < linha.length; k++) if (!V && (linha[k][0] - linha[k - 1][0]) * D[1] - (linha[k][1] - linha[k - 1][1]) * D[0] > 0) V = S[k - 1];
  const fios = (s, dx, dy) => Array.from({ length: 7 }, (_, i) => { const t = (i + .5) / 7, [x, y] = em(s); return `M${f(x + D[0] * t)} ${f(y + D[1] * t)}l${dx} ${dy}`; }).join('');
  const chao = tr(fios(0, -13, 0), '#F7F6EC', 2.6) + faixa(0, V, '#F2653F') + faixa(16, 30, '#F7C848') + faixa(40, 46, '#F7F6EC') + faixa(160, 174, '#F7C848') + faixa(184, 190, '#F7F6EC') + faixa(304, 318, '#F7C848') + faixa(328, 334, '#F7F6EC');
  const sobe = tr(fios(FIM, -6.5, -9), '#F7F6EC', 2.6) + faixa(V, FIM, '#C94E30') + faixa(FIM - 30, FIM - 16, '#D9A02E') + faixa(FIM - 46, FIM - 40, '#DDD6C2'), borda = `<path d="${q(linha)}" fill="none" stroke="#B9442D" stroke-width="4.5" stroke-linejoin="round"/>`;
  const quem = pessoa(pose), tudo = gr(`scale(${E})`, sobe + chao + `<g filter="url(#ct)" opacity=".4">${re(44, -3, 74, 9, 4.5, '#7A2B1E')}</g>` + borda + quem);
  svg('s-ciclo-emocional-tapete', W, H, sil('sp', '#2C4540', 9) + sil('ct', '', 2.4) + rad('esc', luz[0], luz[1], 1500, [0, '#FFFFFF'], [.35, '#EFE6CC'], [.7, '#A9BBA9'], [1, '#5E807C']) + rad('br', luz[0], luz[1], 700, [0, '#FFF1C0', .75], [1, '#F7C848', 0]),
    sala(W, H, 716, '#C1D3BC', '#9DB79A', '#E3ECDF') + projeta('so', gr(`scale(${E})`, sobe + quem), luz, { x: X, y: Y, parede: 716, longe: 120, op: .42, cor: '#2C4F4A', borra: 6 })
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<g filter="url(#sp)" opacity=".4">${gr(`translate(${X + 6} ${Y + 14})`, gr(`scale(${E})`, re(A, F0, 370, 9, 0, '#000')))}</g>` + gr(`translate(${X} ${Y})`, tudo));
}
/* fim do tapete */
/* o tapete dá a volta na cena: a ponta que o Bento puxa é a outra ponta do tapete em que ele pisa */
{
  const luz = [330, 120, 380], X = 998, Y = 796, E = 2.3, p = { q: -78, inc: -30 }, M = [54, -108], D = [30, -34];
  const pose = { cor: BENTO, ...EMPE, ...p, cab: 16, pt: [32, -50, 58, -8, -14], pf: [44, -66, 84, -40, -34], bf: alcanca(10, p, M, 39, 1), bt: alcanca(-8, p, [M[0] + 12, M[1] - 14], 39, 1) };
  const f = (v) => v.toFixed(1), q = (l) => 'M' + l.map(([x, y]) => `${f(x)} ${f(y)}`).join('L'), soma = ([x, y]) => [x + D[0], y + D[1]];
  // a borda da frente é uma linha só: sai debaixo dos pés, vai para a esquerda, sobe, passa por cima, desce e volta pelo chão até as mãos
  const ESQ = -146, DIR = 214, TETO = -284, CHAO = 16, R = 60, PONTA = 80, linha = [[PONTA, CHAO]];
  const canto = (cx, cy, g) => { for (let i = 0; i <= 24; i++) { const t = (g + i * 90 / 24) * Math.PI / 180; linha.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); } };
  canto(ESQ + R, CHAO - R, 90); canto(ESQ + R, TETO + R, 180); canto(DIR - R, TETO + R, 270); canto(DIR - R, CHAO - R, 0);
  const u0 = linha.at(-1), u3 = [M[0] - 5, M[1] - 10], u1 = [134, CHAO], u2 = [118, -16];
  for (let i = 1; i <= 40; i++) { const t = i / 40, u = 1 - t; linha.push([0, 1].map((k) => u ** 3 * u0[k] + 3 * u * u * t * u1[k] + 3 * u * t * t * u2[k] + t ** 3 * u3[k])); }
  const S = [0]; linha.slice(1).forEach((v, i) => S.push(S[i] + Math.hypot(v[0] - linha[i][0], v[1] - linha[i][1]))); const FIM = S.at(-1);
  const em = (s) => { let i = S.findIndex((v) => v >= s); if (i < 1) i = 1; const t = (s - S[i - 1]) / (S[i] - S[i - 1]); return [0, 1].map((k) => linha[i - 1][k] + (linha[i][k] - linha[i - 1][k]) * t); };
  const faixa = (a, b, c) => { const l = [em(a), ...linha.filter((_, i) => S[i] > a && S[i] < b), em(b)]; return pt(q([...l, ...l.map(soma).reverse()]) + 'Z', c); };
  // o lado de dentro da volta é o direito do tapete; em cima e à direita aparece o avesso. A troca é onde a borda corre na mesma direção de D
  const lado = (k) => Math.sign((linha[k][0] - linha[k - 1][0]) * D[1] - (linha[k][1] - linha[k - 1][1]) * D[0]), V = []; for (let k = 2; k < linha.length; k++) if (lado(k) !== lado(k - 1)) V.push(S[k - 1]);
  const [A, B] = V, pinta = (a, b, avesso) => { let s = faixa(a, b, avesso ? '#C94E30' : '#F2653F'); for (let k = 0; k < 14; k++) { const o = 14 + k * (FIM - 60) / 11; if (o > FIM - 20 || V.some((v) => o - 26 < v && v < o + 50)) continue; for (const [i, j, c, d] of [[0, 14, '#F7C848', '#D9A02E'], [23, 29, '#F7F6EC', '#DDD6C2']]) { const x = Math.max(a, o + i), y = Math.min(b, o + j); if (y > x) s += faixa(x, y, avesso ? d : c); } } return s; };
  const fios = (s, dx, dy) => tr(Array.from({ length: 7 }, (_, i) => { const t = (i + .5) / 7, [x, y] = em(s); return `M${f(x + D[0] * t)} ${f(y + D[1] * t)}l${dx} ${dy}`; }).join(''), '#F7F6EC', 2.6);
  const tapete = fios(0, 12, 0) + fios(FIM, -7, -9) + pinta(0, A) + pinta(B, FIM) + pinta(A, B, 1), borda = `<path d="${q(linha)}" fill="none" stroke="#B9442D" stroke-width="4.5" stroke-linejoin="round"/>`;
  const quem = pessoa(pose), g = (c) => gr(`scale(${E})`, c);
  svg('s-ciclo-emocional-volta', W, H, sil('sp', '#2C4540', 9) + sil('ct', '', 2.4) + rad('esc', luz[0], luz[1], 1500, [0, '#FFFFFF'], [.35, '#EFE6CC'], [.7, '#A9BBA9'], [1, '#5E807C']) + rad('br', luz[0], luz[1], 700, [0, '#FFF1C0', .75], [1, '#F7C848', 0]),
    sala(W, H, 716, '#C1D3BC', '#9DB79A', '#E3ECDF') + projeta('so', g(tapete + quem), luz, { x: X, y: Y, parede: 716, longe: 70, op: .38, cor: '#2C4F4A', borra: 6 })
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<g filter="url(#sp)" opacity=".4">${gr(`translate(${X + 6} ${Y + 12})`, g(re(ESQ + 34, CHAO, PONTA - ESQ - 34, 8, 0, '#000') + re(138, CHAO, 34, 8, 0, '#000')))}</g>`
    + gr(`translate(${X} ${Y})`, g(tapete + `<g filter="url(#ct)" opacity=".4">${re(42, -3, 44, 9, 4.5, '#7A2B1E')}</g>` + borda + quem)));
}
/* fim da volta */
/* a sombra puxa o tapete: o Bento toma um café, distraído, e a sombra dele arranca o tapete em que ele está. Mesmo processo de SOMBRA.md */
{
  const luz = [344, 762, 250], X = 664, Y = 806, E = 1.95, LONGE = 230, KS = (luz[2] + LONGE) / luz[2], RODAPE = 672, ANDA = -60;
  const calmo = { cor: BENTO, ...EMPE, q: -88, inc: 2, cab: 4, bf: [4, 36, 40, 20] }, g = { q: -70, inc: -40 };
  // o gesto da sombra: o corpo todo jogado para trás, as pernas travadas e uma mão na frente da outra, como quem puxa uma corda
  const M1 = [69, -110], M2 = [34, -124], OSSO = 58, gesto = { ...calmo, ...g, cab: 34, pt: [42, -50, 34, -6, 0], pf: [46, -44, 86, -10, -14], bf: alcanca(10, g, M1, OSSO, 1), bt: alcanca(-8, g, M2, OSSO, -1) };
  const naParede = ([x, y]) => [luz[0] + (X - (x + ANDA) * E - luz[0]) * KS, luz[1] + (Y + y * E - luz[1]) * KS], h1 = naParede(M1), h2 = naParede(M2), f = (v) => v.toFixed(1);
  // o tapete é de verdade: corre no chão, enruga, sobe esticado e passa pelas duas mãos da sombra
  const F = [], c = (a, b, d, e, n) => { for (let i = F.length ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t; F.push([0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * d[k] + t ** 3 * e[k])); } };
  const dx = h2[0] - h1[0], dy = h2[1] - h1[1];
  c([424, 862], [520, 862], [600, 862], [690, 862], 24); c([690, 862], [728, 862], [734, 844], [756, 844], 14); c([756, 844], [778, 844], [782, 862], [804, 860], 14); c([804, 860], [842, 856], [h1[0] - (h1[0] - 836) * .7, h1[1] + (850 - h1[1]) * .7], [h1[0] - 17, h1[1]], 50); const n1 = F.length; { const p = (t) => [h1[0] + dx * t - 5, h1[1] + dy * t + 16]; c(p(0), p(.33), p(.66), p(1), 14); };
  const N = F.length, D = (i) => { if (i >= n1) return [10, -32]; const r = Math.max(0, Math.min(1, (i - 50) / (n1 - 51))), m = r * (2 - r); return [86 - 50 * m, -104 + 92 * m]; }, em = (i, v) => { const d = D(i); return [F[i][0] + d[0] * v, F[i][1] + d[1] * v]; };
  const mistura = (a, b, t) => { const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), B = h(b); return '#' + h(a).map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const lado = (i) => { const d = D(i), x = F[i + 1][0] - F[i][0], y = F[i + 1][1] - F[i][1]; return (x * d[1] - y * d[0]) / Math.hypot(x, y); };
  const LISTRAS = [[0, 1, '#FC7E5B'], [.1, .2, '#F7C848'], [.27, .31, '#F7F6EC'], [.69, .73, '#F7F6EC'], [.8, .9, '#F7C848']];
  const fatia = (i) => { const x = F[i + 1][0] - F[i][0], y = F[i + 1][1] - F[i][1], sobe = -y / Math.hypot(x, y), avesso = lado(i) > 0, luzes = avesso ? .6 : Math.max(.45, Math.min(1, .86 - sobe * .9)); return LISTRAS.map(([a, b, cor]) => { const k = mistura('#7A2433', cor, luzes), P = [em(i, a), em(i + 1, a), em(i + 1, b), em(i, b)].map((v) => v.map(f).join(' ')); return `<path d="M${P.join('L')}Z" fill="${k}" stroke="${k}" stroke-width="1"/>`; }).join(''); };
  const fios = tr(Array.from({ length: 9 }, (_, n) => { const [x, y] = em(0, (n + .5) / 9); return `M${f(x)} ${f(y)}h-24`; }).join(''), '#F7F0DC', 5);
  const tapete = fios + Array.from({ length: N - 1 }, (_, i) => fatia(i)).join('') + `<path d="M${F.map((v) => v.map(f).join(' ')).join('L')}" fill="none" stroke="#A93A34" stroke-width="8" stroke-linejoin="round"/>`;
  const punhos = `<g filter="url(#ma)" fill="#0F3038">${[h1, h2].map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(10.5 * E * KS)}"/>`).join('')}</g>`;
  const xicara = gr('translate(57 -148)', re(-10, -14, 20, 25, 5, '#F2653F')), quem = gr(`scale(${-E} ${E})`, xicara + pessoa(calmo)), ela = gr(`scale(${-E} ${E})`, gr(`translate(${ANDA} 0)`, pessoa(gesto)));
  const sombra = projeta('so', ela, luz, { x: X, y: Y, parede: RODAPE, longe: LONGE, op: 1, cor: '#0F3038', borra: 3.4 });
  // a luz é um globo no chão: por vir de baixo, faz a sombra crescer parede acima
  const globo = re(luz[0] - 26, luz[1] + 34, 52, 14, 6, '#243336') + ci(luz[0], luz[1], 42, '#FFF9E2');
  svg('s-ciclo-emocional-sombra', W, H, sil('ct', '#0B2A30', 8) + sil('ma', '', 3.4) + rad('pa', luz[0], luz[1] - 20, 1350, [0, '#FFF6D8'], [.16, '#F4EFCB'], [.42, '#BCDCC6'], [.64, '#6BA99C'], [.86, '#276468'], [1, '#184A52']) + rad('ch', luz[0], luz[1] + 40, 1300, [0, '#E9EBC2'], [.22, '#9CC7AC'], [.5, '#4B8C84'], [.8, '#1F565B'], [1, '#143F47']) + rad('fi', luz[0], luz[1], 900, [0, '#FFFFFF'], [.4, '#FFF4DF'], [1, '#A9BDBB']) + rad('br', luz[0], luz[1], 330, [0, '#FFF4C8', .9], [.35, '#FFE08A', .35], [1, '#F7C848', 0]),
    re(0, 0, W, RODAPE + 2, 0, 'url(#pa)') + re(0, RODAPE, W, H - RODAPE, 0, 'url(#ch)') + re(0, RODAPE - 7, W, 8, 0, '#F3F4E2', ' opacity=".22"') + sombra
    + `<g filter="url(#ct)" opacity=".5">${re(444, 858, 360, 18, 9, '#000') + re(luz[0] - 60, luz[1] + 44, 120, 12, 6, '#000')}</g>` + tapete + punhos
    + `<g filter="url(#ct)" opacity=".45">${re(X - 44, Y - 8, 150, 13, 6, '#000')}</g>` + gr(`translate(${X} ${Y})`, quem) + mult(W, H, 'fi') + globo + tela(W, H, 'br'));
}
/* fim da sombra */
/* o abajur: a luz da capa da procrastinação. O tapete sai por um lado da página, volta pelo outro e termina debaixo dos pés de quem puxa */
{
  const LX = 196, LY = 574, luz = [LX, LY - 20, 560], X = 1120, Y = 806, E = 3, RODAPE = 690, p = { q: -58, inc: 30 }, D = [-54, -78], M = [112, -92];
  const pose = { cor: BENTO, ...EMPE, ...p, cab: -18, pt: [40, -60, 28, -8, 0], pf: [62, -64, 74, -6, 0], bf: alcanca(10, p, M, 39, 1), bt: alcanca(-8, p, [M[0] + 14, M[1] - 24], 45, 1) }, mao = [X - M[0] * E, Y + M[1] * E], f = (v) => v.toFixed(1);
  const linha = (qs) => { const r = []; for (const [c, n] of qs) for (let i = r.length ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t; r.push([0, 1].map((k) => u ** 3 * c[0][k] + 3 * u * u * t * c[1][k] + 3 * u * t * t * c[2][k] + t ** 3 * c[3][k])); } return r; };
  const A = linha([[[[-60, 822], [40, 824], [60, 790], [150, 790]], 24], [[[150, 790], [240, 790], [240, 830], [360, 828]], 30], [[[360, 828], [540, 824], [580, 640], [mao[0] + 6, mao[1] + 6]], 70]]);
  const B = linha([[[[860, 826], [980, 826], [1120, 826], [1210, 826]], 24], [[[1210, 826], [1290, 826], [1290, 742], [1370, 742]], 40], [[[1370, 742], [1450, 742], [1470, 822], [1680, 818]], 44]]);
  const em = (L, i, v) => [L[i][0] + D[0] * v, L[i][1] + D[1] * v], pl = (l) => l.map((q) => q.map(f).join(' ')).join('L'), cheio = (L) => 'M' + pl([...L.map((_, i) => em(L, i, 0)), ...L.map((_, i) => em(L, i, 1)).reverse()]) + 'Z';
  const mistura = (a, b, t) => { const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), B2 = h(b); return '#' + h(a).map((v, i) => Math.round(v + (B2[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  // a face do tapete virada para o abajur clareia e a outra escurece, sem corte
  const claro = (L, i) => { const x = L[i + 1][0] - L[i][0], y = L[i + 1][1] - L[i][1]; return Math.max(.38, Math.min(1, .8 - y / Math.hypot(x, y) * .55)); };
  const pano = (L) => `<path d="M${pl(L.map(([x, y]) => [x, y + 8]))}" fill="none" stroke="#5A1D26" stroke-width="18" stroke-linecap="round"/>` + L.slice(1).map((_, i) => [[0, 1, '#FC7E5B'], [.1, .16, '#F6D9B8'], [.84, .9, '#F6D9B8']].map(([a, z, c]) => { const k = mistura('#4A1A22', c, claro(L, i)); return `<path d="M${pl([em(L, i, a), em(L, i + 1, a), em(L, i + 1, z), em(L, i, z)])}Z" fill="${k}" stroke="${k}" stroke-width="1"/>`; }).join('')).join('');
  const franja = tr(Array.from({ length: 13 }, (_, k) => { const [x, y] = em(B, 0, .02 + k * .08); return `M${f(x)} ${f(y)}l-20 3`; }).join(''), '#F6D9B8', 4.5);
  const quem = `scale(${-E} ${E})`, vulto = gr(quem, pessoa(pose) + `<circle cx="61" cy="-79" r="13"/>`) + `<path d="${cheio(A.slice(54))}" transform="translate(${-X} ${-Y})"/>`;
  // a luminária de pé da sala de terapia (página de psicoterapia), na mesma proporção; o pé fica fora da imagem
  const Q = 2.55, cupula = `M${LX - 26.5 * Q} ${LY - 33 * Q}H${LX + 26.5 * Q}L${LX + 45.5 * Q} ${LY + 33 * Q}H${LX - 45.5 * Q}Z`, luminaria = re(LX - 3 * Q, LY + 30 * Q, 6 * Q, 400, 0, '#142026') + pt(cupula, 'url(#cu)');
  svg('s-ciclo-emocional-abajur', W, H, sil('ct', '#0C171B', 9) + rad('esc', LX, LY, 1650, [0, '#FFF3D8'], [.22, '#F2CDA2'], [.5, '#C4B09E'], [.74, '#77828A'], [1, '#2C3E48']) + rad('br', LX, LY, 560, [0, '#FFE9A8', .8], [.2, '#F7C848', .3], [.36, '#F7C848', .1], [1, '#F7C848', 0]) + rad('cu', LX, LY + 14, 165, [0, '#FFF3BE'], [.55, '#FBD86E'], [1, '#F2B93C']),
    sala(W, H, RODAPE, '#5B7A7C', '#45595D', '#7F9F8A') + projeta('so', vulto, luz, { x: X, y: Y, parede: RODAPE, longe: 180, op: .66, cor: '#0F1E23', borra: 6 })
    + `<g filter="url(#ct)" opacity=".5">${`<ellipse cx="190" cy="846" rx="400" ry="11"/>` + re(850, 832, 780, 20, 10, '#000')}</g>` + franja + pano(B) + pano(A)
    + `<g filter="url(#ct)" opacity=".5">${re(X - 250, Y - 8, 250, 14, 7, '#000')}</g>` + gr(`translate(${X} ${Y}) ${quem}`, ilumina('il', pessoa(pose), luz, { x: X, y: Y, e: E, vira: -1, q: p.q, inc: p.inc, escuro: '#10181C', forca: .72, borda: 9 }))
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<path d="${cupula}" fill="#F7C848" opacity=".6" filter="url(#b40)"/>` + luminaria, .55);
}
/* fim do abajur */
