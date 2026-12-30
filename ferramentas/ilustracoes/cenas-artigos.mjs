// A segunda cena de cada artigo, 1600 x 900. node cenas-artigos.mjs <pasta>
import { P, acende, escala, granula, pende, mecha, rabo, sil, rad, svg, projeta, ilumina, alcanca, cai, mult, tela, poltrona, vaso, monstera, sala, fio, busto, no } from './luz.mjs';
const { pessoa, SENT, EMPE, EU, CTA, BENTO, LAURA, PAR, DOIS, CINCO, TRES, LUANA, gr, tra, pt, tr, ci, re } = P, W = 1600, H = 900;
const JU = { pele: '#F0C8A8', pele2: '#D8A57F', cabelo: '#6B4C33', corte: 'ju', roupa: '#7E3145', manga: '#6A2639', calca: '#FFFFFF', calca2: '#ECEADC', calcado: 'sapatilha', sapato: '#7F9F8A', sapato2: '#6C8B77' };
const ANA = { pele: '#F0C8A8', pele2: '#D8A57F', cabelo: '#D9A441', corte: 'rabo', roupa: '#C1D3BC', manga: '#ABBEA8', calca: '#3E565A', calca2: '#344A4E', calcado: 'tenis', sapato: '#FC7E5B', sapato2: '#F2653F' };
// a pessoa na cena, com o lado aceso e a sombra saindo da mesma luz
const poe = (id, pose, luz, o) => { const { x, y, e, vira = 1, parede, longe = 90, op = .5, cor = '#13242A', escuro = '#16242E', forca, extra = '' } = o; return projeta(id, gr(`scale(${e * vira} ${e})`, extra + pessoa(pose)), luz, { x, y, parede, longe, op, cor, borra: 6 }) + gr(`translate(${x} ${y}) scale(${e * vira} ${e})`, extra + ilumina(id + 'l', pessoa(pose), luz, { x, y, e, vira, q: pose.q, inc: pose.inc, escuro, forca })); };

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
  // -semsol: sem o disco do sol. Fica só o brilho atrás do topo, como na ilustração fonte
  for (const [SOL, SUF] of [[1, ''], [0, '-semsol']]) svg('s-procrastinar' + SUF, W, H, sil('sp', '#1A1030', 9) + rad('esc', sol[0], sol[1], 1500, [0, '#FFFFFF'], [.22, '#FFE3CC'], [.5, '#C79AA6'], [.8, '#7A6594'], [1, '#54497C']) + (SOL ? rad('br', sol[0], sol[1], 620, [0, '#FFF3C9', .8], [.3, '#FFD98F', .35], [1, '#F7A35C', 0]) : rad('br', 1150, 300, 760, [0, '#FFE9B8', .5], [.4, '#FFD08A', .26], [1, '#F7A35C', 0])) + rad('es2', sol[0], sol[1], 1400, [0, '#FFFFFF'], [.3, '#F6E9E6'], [.65, '#CDBBD0'], [1, '#8F83AE']) + '<clipPath id="ca"><rect width="1600" height="735"/></clipPath>',
    sala(W, H, 776, '#EE9A80', '#A85F66', '#F6BFA6') + mult(W, H, 'esc') + tela(W, H, 'br') + (SOL ? ci(sol[0], sol[1], 84, '#FFF9E6') : '')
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
const cena = (nome, QUEM, cab, dobra, cauda) => {
  const X = [612, 732, 852, 972, 1092], T = [262, 348, 440, 540, 650], L = 90, B = 800, E = 1.95, AX = 1284, AY = 818, CERA = ['#F7C848', '#F9A26C', '#FC7E5B', '#D9626B'];
  // a cera fica clara perto da chama e escurece até o chão; o lado direito perde luz, como em todo o resto da cena
  const cores = (i) => (i < 4 ? [CERA[i], '#FFF1D2'] : ['#7C8BA0', '#A9B6C6']), faixa = (i) => (i < 4 ? [[0, '#FFF6EA'], [.3 + i * .04, '#F0D4CC'], [1, '#7A6A9C']] : [[0, '#B4B0D6'], [1, '#6A6AA0']]);
  const tons = X.map((_, i) => cores(i).map((c, k) => escala(`v${i}${k}`, c, T[i], B, ...faixa(i))).join('')).join('');
  const vela = (i) => { const x = X[i], y = T[i], m = x + L / 2, h = B - y, p = `url(#v${i}1)`;
    return tr(`M${m} ${y - 8}V${y - 28}`, '#1E1F22', 6) + acende('va' + i, re(x, y, L, h, 0, `url(#v${i}0)`) + re(x - 6, y - 6, L + 12, 26, 13, p) + tr(`M${x + 8} ${y + 10}V${y + Math.min(h - 40, 92 + i * 6)}M${x + 36} ${y + 10}V${y + 48}M${x + L - 8} ${y + 10}V${y + Math.min(h - 30, 66)}`, p, 18), [m, y + 60], [m - 190, y - 40], 26, i < 4 ? .46 : .6, i < 4 ? '#5A1F3A' : '#141A3C'); };
  // a chama é a coisa mais clara da cena, mas não é chapada: miolo quase branco, corpo laranja e borda que avermelha
  const chama = (i) => { const m = X[i] + L / 2, y = T[i] - 58, g = (r, k, c) => `<path d="M${m} ${y - k}L${m + r * .87} ${y - r * .5}A${r} ${r} 0 1 1 ${m - r * .87} ${y - r * .5}Z" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`;
    return `<radialGradient id="ch${i}" gradientUnits="userSpaceOnUse" cx="${m}" cy="${y + 6}" r="66"><stop offset="0" stop-color="#FFE2A0"/><stop offset=".3" stop-color="#FFB851"/><stop offset=".62" stop-color="#F98A35"/><stop offset="1" stop-color="#E2572F"/></radialGradient><g filter="url(#b10)" opacity=".75">${g(27, 60, '#FF9A3D')}</g><g filter="url(#gra)">${g(25, 66, `url(#ch${i})`)}<g filter="url(#b2)">${gr('translate(0 8)', g(12, 32, '#FFF3D2'))}</g></g>`; };
  // encostada na vela que apagou, uma perna esticada, a outra dobrada, a mão solta no joelho
  const p = { q: -16, inc: -14 }, pose = { cor: QUEM, ...SENT, ...p, cab, pt: [56, -19, 114, -10, -62], pf: [44, -60, 74, -6], bf: alcanca(10, p, [52, -72], 39, 1), bt: alcanca(-8, p, [-2, -8], 39, -1) }, ela = gr(`scale(${E})`, (cauda ? (s, g) => rabo(s, g, cauda) : mecha)(pende(pessoa(pose), dobra), p.inc + dobra + cab));
  const luzes = [0, 1, 2, 3].map((i) => ci(X[i] + L / 2, T[i] - 60, 170 - i * 14, '#FFB04A')).join('');
  // como na capa: a luz tem um lugar, que é a última chama acesa. Fora dela o quarto escurece, ela só acende do lado da vela e a sombra sobe pela parede
  const luz = [X[3] + L / 2, T[3] - 60, 120], acesa = ilumina('il', ela.slice(ela.indexOf('>') + 1, -4), luz, { x: AX, y: AY, e: E, ...p, escuro: '#141A3C', forca: .84, borda: 9, pe: .45 });
  svg(nome, W, H, sil('sp', '#0A0E28', 8) + rad('esc', 930, 380, 900, [0, '#FFF3E2'], [.24, '#F6D2B8'], [.5, '#B596B4'], [.76, '#4F5088'], [1, '#20264E']) + rad('br', 850, 310, 560, [0, '#FFC77A', .5], [.45, '#F2926B', .2], [1, '#F2926B', 0]) + tons + granula('gra', .15) + rad('perto', luz[0], luz[1], 300, [0, '#FFD08A', .34], [.5, '#FF9A3D', .14], [1, '#FF9A3D', 0]),
    sala(W, H, B - 24, '#3E5080', '#2C3862', '#5C6C9C')
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<g filter="url(#b40)" opacity=".4">${luzes}</g>`
    + `<g filter="url(#sp)" opacity=".7" style="mix-blend-mode:multiply">${X.map((x, i) => `<path d="M${x + 4} ${B}H${x + L}L${x + L + 150 - i * 12} ${B + 66}H${x + 74}Z"/>`).join('')}</g>`
    + '<g style="mix-blend-mode:multiply">' + projeta('so', gr(`translate(${-AX} ${-AY})`, re(X[4] - 6, T[4], L + 12, B - T[4], 0, '#000')) + ela, luz, { x: AX, y: AY, parede: B - 24, longe: 70, op: .8, cor: '#1C2150', borra: 7 }) + '</g>'
    + X.map((_, i) => vela(i)).join('') + tela(W, H, 'perto') + [0, 1, 2, 3].map(chama).join('')
    + `<g filter="url(#b4)" opacity=".7">${tr(`M${X[4] + 54} ${T[4] - 40}C${X[4] + 20} ${T[4] - 110} ${X[4] + 96} ${T[4] - 160} ${X[4] + 58} ${T[4] - 240}C${X[4] + 24} ${T[4] - 316} ${X[4] + 98} ${T[4] - 370} ${X[4] + 66} ${T[4] - 460}`, '#AEBBD0', 12)}</g>`
    + gr(`translate(${AX} ${AY}) scale(${E})`, acesa));
};
cena('s-burnout-marina', CINCO, 26, 38); cena('s-burnout-ju', JU, 26, 38);
cena('s-burnout-ana', ANA, 26, 38, [[-3, -43], [-20, -45], [-36, -30], [-43, -6], [-45, 16], [-50, 38]]);
}
/* o abajur: a luz da capa da procrastinação. O tapete sai por um lado da página, volta pelo outro e termina debaixo dos pés de quem puxa. Na versão -artur, o corte e a barba são do Artur e a cor do cabelo é a do Bento */
for (const [QUEM, SUF] of [[BENTO, ''], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte }, '-artur'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: BENTO.roupa, manga: BENTO.manga, calca: BENTO.calca, calca2: BENTO.calca2 }, '-azulbege'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: PAR.roupa, manga: PAR.manga, calca: PAR.calca, calca2: PAR.calca2 }, '-amarelo'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: DOIS.roupa, manga: DOIS.manga, calca: DOIS.calca, calca2: DOIS.calca2 }, '-salvia'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: LUANA.roupa, manga: LUANA.manga, calca: LUANA.calca, calca2: LUANA.calca2 }, '-rosa'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: '#76608F', manga: '#634E7C', calca: BENTO.calca, calca2: BENTO.calca2 }, '-roxo'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: LAURA.roupa, manga: LAURA.manga, calca: '#F3E3BE', calca2: '#D9C49A' }, '-vinho'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: EU.roupa, manga: EU.manga, calca: EU.calca, calca2: EU.calca2 }, '-petroleo'], [{ ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte, roupa: '#F3E3BE', manga: '#D9C49A', calca: LAURA.calca, calca2: LAURA.calca2 }, '-creme']]) {
  const LX = 196, LY = 574, luz = [LX, LY - 20, 560], X = 1120, Y = 806, E = 3, RODAPE = 690, p = { q: -58, inc: 30 }, D = [-54, -78], M = [112, -92];
  const pose = { cor: QUEM, ...EMPE, ...p, cab: -18, pt: [40, -60, 28, -8, 0], pf: [62, -64, 74, -6, 0], bf: alcanca(10, p, M, 39, 1), bt: alcanca(-8, p, [M[0] + 14, M[1] - 24], 45, 1) }, mao = [X - M[0] * E, Y + M[1] * E], f = (v) => v.toFixed(1);
  const linha = (qs) => { const r = []; for (const [c, n] of qs) for (let i = r.length ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t; r.push([0, 1].map((k) => u ** 3 * c[0][k] + 3 * u * u * t * c[1][k] + 3 * u * t * t * c[2][k] + t ** 3 * c[3][k])); } return r; };
  const A = linha([[[[-60, 822], [40, 824], [60, 790], [150, 790]], 24], [[[150, 790], [240, 790], [240, 830], [360, 828]], 30], [[[360, 828], [540, 824], [580, 640], [mao[0] + 6, mao[1] + 6]], 70], [[[mao[0] + 6, mao[1] + 6], [mao[0] + 44, mao[1] - 14], [mao[0] + 66, mao[1] + 20], [mao[0] + 62, mao[1] + 112]], 26]]);
  const B = linha([[[[860, 826], [980, 826], [1120, 826], [1210, 826]], 24], [[[1210, 826], [1290, 826], [1290, 742], [1370, 742]], 40], [[[1370, 742], [1450, 742], [1470, 822], [1680, 818]], 44]]);
  const em = (L, i, v) => [L[i][0] + D[0] * v, L[i][1] + D[1] * v], pl = (l) => l.map((q) => q.map(f).join(' ')).join('L'), cheio = (L) => 'M' + pl([...L.map((_, i) => em(L, i, 0)), ...L.map((_, i) => em(L, i, 1)).reverse()]) + 'Z';
  const mistura = (a, b, t) => { const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), B2 = h(b); return '#' + h(a).map((v, i) => Math.round(v + (B2[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  // a face do tapete virada para o abajur clareia e a outra escurece, sem corte
  const claro = (L, i) => { const x = L[i + 1][0] - L[i][0], y = L[i + 1][1] - L[i][1]; return Math.max(L === A && i > 124 ? .66 : .38, Math.min(1, .8 - y / Math.hypot(x, y) * .55)); };
  const pano = (L) => `<path d="M${pl((L === A ? L.slice(0, -1) : L).map(([x, y]) => [x, y + 8]))}" fill="none" stroke="#5A1D26" stroke-width="18" stroke-linecap="${L === A ? 'butt' : 'round'}"/>` + L.slice(1).map((_, i) => [[0, 1, '#FC7E5B'], [.1, .16, '#F6D9B8'], [.84, .9, '#F6D9B8']].map(([a, z, c]) => { const k = mistura('#4A1A22', c, claro(L, i)); return `<path d="M${pl([em(L, i, a), em(L, i + 1, a), em(L, i + 1, z), em(L, i, z)])}Z" fill="${k}" stroke="${k}" stroke-width="1"/>`; }).join('')).join('');
  const franja = tr(Array.from({ length: 13 }, (_, k) => { const [x, y] = em(B, 0, .02 + k * .08); return `M${f(x)} ${f(y)}l-20 3`; }).join(''), '#F6D9B8', 4.5), franja2 = tr(Array.from({ length: 9 }, (_, k) => { const [x, y] = em(A, A.length - 1, .03 + k * .118); return `M${f(x)} ${f(y)}l-2 26`; }).join(''), '#F6D9B8', 4.5);
  const quem = `scale(${-E} ${E})`, vulto = gr(quem, pessoa(pose) + `<circle cx="61" cy="-79" r="13"/>`) + `<path d="${cheio(A.slice(54))}" transform="translate(${-X} ${-Y})"/>`;
  // a luminária de pé da sala de terapia (página de psicoterapia), na mesma proporção; o pé fica fora da imagem
  const Q = 2.55, cupula = `M${LX - 26.5 * Q} ${LY - 33 * Q}H${LX + 26.5 * Q}L${LX + 45.5 * Q} ${LY + 33 * Q}H${LX - 45.5 * Q}Z`, luminaria = re(LX - 3 * Q, LY + 30 * Q, 6 * Q, 400, 0, '#142026') + pt(cupula, 'url(#cu)');
  const bento = gr(`translate(${X} ${Y}) ${quem}`, ilumina('il', pessoa(pose).replaceAll(TRES.cabelo, BENTO.cabelo), luz, { x: X, y: Y, e: E, vira: -1, q: p.q, inc: p.inc, escuro: '#10181C', forca: .72, borda: 9 }));
  svg('s-ciclo-emocional-abajur' + SUF, W, H, sil('ct', '#0C171B', 9) + `<mask id="mf" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path d="M${mao[0]} ${mao[1]}L900 536" fill="none" stroke="#fff" stroke-width="70" stroke-linecap="round"/></mask>` + rad('esc', LX, LY, 1650, [0, '#FFF3D8'], [.22, '#F2CDA2'], [.5, '#C4B09E'], [.74, '#77828A'], [1, '#2C3E48']) + rad('br', LX, LY, 560, [0, '#FFE9A8', .8], [.2, '#F7C848', .3], [.36, '#F7C848', .1], [1, '#F7C848', 0]) + rad('cu', LX, LY + 14, 165, [0, '#FFF3BE'], [.55, '#FBD86E'], [1, '#F2B93C']),
    sala(W, H, RODAPE, '#5B7A7C', '#45595D', '#7F9F8A') + projeta('so', vulto, luz, { x: X, y: Y, parede: RODAPE, longe: 180, op: .66, cor: '#0F1E23', borra: 6 })
    + `<g filter="url(#ct)" opacity=".5">${`<ellipse cx="190" cy="846" rx="400" ry="11"/>` + re(850, 832, 780, 20, 10, '#000')}</g>` + franja + pano(B)
    + `<g filter="url(#ct)" opacity=".5">${re(X - 250, Y - 8, 250, 14, 7, '#000')}</g>` + bento
    // a mão de cima segura por trás do tapete; a de baixo, pela frente
    + franja2 + pano(A) + `<g mask="url(#mf)">${bento}</g>`
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<path d="${cupula}" fill="#F7C848" opacity=".6" filter="url(#b40)"/>` + luminaria, .55);
}
/* fim do abajur */
/* autismo, releitura: ela corta a etiqueta que sai de dentro da camiseta, na nuca. Quem corta é o braço de trás: ele sobe por trás da cabeça e a mão aparece na nuca. A luminária fica na frente dela, cortada pela borda do quadro; a sombra das duas cai na parede de trás */
{
  const FR = 0, SUF = '';
  const E = 4.3, X = 1040, Y = 1300, luz = [1552, 236, 420], p = { q: EMPE.q, inc: 0 }, N = 160, LG = 58, f = (v) => v.toFixed(1), CORTE = [806, 508];
  const curva = (cam) => { const r = []; for (const [a, b, c, d] of cam) for (let i = r.length ? 1 : 0; i <= N; i++) { const t = i / N, u = 1 - t; r.push([0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k])); } return r; };
  const nor = (L, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / h, (b[0] - a[0]) / h]; };
  const lado = (L, k) => L.map((q, i) => { const m = nor(L, i); return f(q[0] + m[0] * k) + ' ' + f(q[1] + m[1] * k); }), faixa = (L, a = -LG, b = LG) => 'M' + lado(L, a).join('L') + 'L' + lado(L, b).reverse().join('L') + 'Z';
  const toco = curva([[[1044, 408], [968, 402], [894, 410], [848, 482]]]), solta = curva([[[778, 508], [682, 446], [650, 236], [520, 236]], [[520, 236], [350, 232], [430, 640], [250, 650]], [[250, 650], [90, 658], [90, 330], [-120, 300]]]);
  // os símbolos de lavagem, com o traço da mesma grossura em todos
  const T = '#8A5A5E', ic = [tr('M-28 -14L-20 20H20L28 -14', T, 7) + tr('M-26 -4Q-17 -12 -9 -4T9 -4T26 -4', T, 7), tr('M0 -24L27 20H-27Z', T, 7), tr('M-23 -23H23V23H-23Z', T, 7) + `<circle r="12" fill="none" stroke="${T}" stroke-width="7"/>`, tr('M-34 -24H34M-34 0H22M-34 24H30', T, 7), `<circle r="21" fill="none" stroke="${T}" stroke-width="7"/>` + tr('M-26 26L26 -26M-26 -26L26 26', T, 7), tr('M-28 20H28L20 -14H-6M-28 20Q-24 -2 0 -2H22', T, 7)];
  const marcas = [40, 92, 142, 196, 250, 304, 358, 412].map((i, j) => { const m = nor(solta, i); return gr(`translate(${solta[i].map(f)}) rotate(${f(Math.atan2(-m[0], m[1]) * 180 / Math.PI + 180)})`, ic[j % 6]); }).join('');
  const borda = (L) => [LG - 11, 11 - LG].map((k) => `<path d="M${lado(L, k).join('L')}" fill="none" stroke="#F2653F" stroke-width="5" stroke-dasharray="17 13"/>`).join('');
  // a torção: na nuca a etiqueta está deitada, no plano do chão, e a gente vê só a espessura dela; até o corte ela gira 90 graus e fica de frente
  const gira = (i) => { const t = Math.max(0, Math.min(1, (i / N - .12) / .88)); return Math.sin(t * t * (3 - 2 * t) * Math.PI / 2); }, ponta = (() => { const m = nor(toco, N), [x, y] = toco[N]; return [x - m[0] * LG, y - m[1] * LG]; })();
  // a borda de baixo é um arco só, para o mesmo lado da de cima: sai da mesma espessura na nuca e termina no mesmo canto do corte, paralela a ela
  const baixo = curva([[[1044, 411.5], [972, 410], [ponta[0] + 40, ponta[1] - 63], ponta]]);
  const lt = (v, d) => v < 0 ? lado(baixo, d) : toco.map((q, i) => { const m = nor(toco, i), k = v * Math.max(3.5 * (d ? 0 : 1), (LG - d) * gira(i)); return f(q[0] + m[0] * k) + ' ' + f(q[1] + m[1] * k); }), formaT = 'M' + lt(-1, 0).join('L') + 'L' + lt(1, 0).reverse().join('L') + 'Z';
  const PESP = Math.round(N * .42), fitaT = pt(formaT, 'url(#to2)') + [1, -1].map((v) => `<path d="M${lt(v, 11).slice(PESP).reverse().join('L')}" fill="none" stroke="#F2653F" stroke-width="5" stroke-dasharray="17 13"/>`).join(''), fita = pt(faixa(solta), '#FFF6E6') + borda(solta) + marcas;
  // a blusa é a verde do Gui (#3E565A), compensada: a luz coral desta parede deixaria a cor dele cinza
  const mao = FR ? [-40, -226] : [-47, -224], pose = { cor: { ...CTA, roupa: '#386F6D', manga: '#2E5E5D' }, ...EMPE, fone: '#76608F', cab: 14, ...(FR ? { bf: alcanca(10, p, mao, 39, 1), bt: [6, 38, 20, 74] } : { bf: [3, 38, 12, 75], bt: alcanca(-8, p, mao, 39, 1) }) }, M = [X + mao[0] * E, Y + mao[1] * E];
  const BR = FR ? pose.bf : pose.bt, osso = (x, y) => f(X + ((FR ? 10 : -8) + x) * E) + ' ' + f(Y + (p.q - 76 + y) * E);
  // a tesoura: as duas lâminas passam por cima e por baixo da etiqueta, bem no corte
  const G = Math.atan2(CORTE[1] - M[1], CORTE[0] - M[0]) * 180 / Math.PI, argola = (y, r) => `<ellipse cx="-8" cy="${y}" rx="37" ry="25" fill="none" stroke="#F7C848" stroke-width="16" transform="rotate(${r} -8 ${y})"/>`;
  const lamina = (r, c) => gr(`translate(96 0) rotate(${r})`, pt('M-34 -10L176 -9A9 9 0 0 1 178 8L-34 10Z', c)), tesoura = gr(`translate(${M.map(f)}) rotate(${f(G)})`, lamina(-15, '#8FA9AA') + lamina(15, '#DDE7E4') + tr('M24 -22L96 0L24 22', '#F7C848', 16) + argola(-28, 24) + argola(28, -24) + ci(96, 0, 9, '#243336'));
  const ela = pessoa(pose), corpo = (id, s) => gr(`translate(${X} ${Y}) scale(${E})`, ilumina(id, s, luz, { x: X, y: Y, e: E, q: p.q, inc: 0, escuro: '#3A1430', forca: .6, borda: 7 }));
  const vulto = gr(`scale(${E})`, ela) + gr(`translate(${-X} ${-Y})`, pt(formaT, '#000') + pt(faixa(solta), '#000') + tesoura);
  svg('s-etiqueta' + SUF, W, H, '<linearGradient id="to2" gradientUnits="userSpaceOnUse" x1="1010" y1="400" x2="870" y2="450"><stop offset="0" stop-color="#D9A08A"/><stop offset=".45" stop-color="#F0CDB6"/><stop offset="1" stop-color="#FFF6E6"/></linearGradient>' + sil('sp', '#2B0F22', 8) + rad('esc', luz[0], luz[1], 1640, [0, '#FFFFFF'], [.3, '#FFE3CF'], [.62, '#C893A2'], [1, '#5C3E66']) + rad('br', luz[0], luz[1], 600, [0, '#FFE9A8', .85], [.35, '#FFC98A', .3], [1, '#FC7E5B', 0]) + rad('cu', luz[0], luz[1], 190, [0, '#FFF3BE'], [.55, '#FBD86E'], [1, '#F2B93C']),
    re(0, 0, W, H, 0, '#E08A74') + projeta('so', vulto, luz, { x: X, y: Y, parede: 1240, longe: 95, op: .5, cor: '#4A1C3A', borra: 7 })
    + fita
    // a etiqueta passa por cima do ombro e na frente do braço de trás; o pescoço cobre o começo dela. A mão fecha por cima da tesoura
    + corpo('il', ela) + (FR ? '' : corpo('if', pessoa({ ...pose, bt: pose.bf }))) + `<clipPath id="to"><path d="M913 900L895.5 510C893 440 950 402 1040 402H1200V900Z"/></clipPath><g clip-path="url(#to)"><g filter="url(#sp)" opacity=".4" transform="translate(-6 16)">${pt(formaT, '#000')}</g></g>` + fitaT
    + `<clipPath id="ca"><path d="M930 0H1250V364H1098V392A40 40 0 0 1 1018 392V362H930Z"/></clipPath><g clip-path="url(#ca)">${corpo('ic', pessoa({ ...pose, bt: pose.bf }))}</g>` + tesoura
    + `<mask id="mb" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path d="M${osso(0, 0)}L${osso(BR[0], BR[1])}L${osso(BR[2], BR[3])}" fill="none" stroke="#fff" stroke-width="${21 * E}" stroke-linecap="round" stroke-linejoin="round"/>${FR ? '' : pt(formaT, '#000') + re(960, 360, 300, 300, 0, '#000')}</mask><g mask="url(#mb)">${corpo('im', ela)}</g>`
    + mult(W, H, 'esc') + tela(W, H, 'br') + pt(`M${luz[0] - 74} ${luz[1] - 90}H${luz[0] + 74}L${luz[0] + 128} ${luz[1] + 78}H${luz[0] - 128}Z`, '#F7C848', ' opacity=".6" filter="url(#b40)"') + re(luz[0] - 6, -10, 12, luz[1] - 70, 0, '#243336') + pt(`M${luz[0] - 74} ${luz[1] - 90}H${luz[0] + 74}L${luz[0] + 128} ${luz[1] + 78}H${luz[0] - 128}Z`, 'url(#cu)'));
}
/* loops, releitura: o carrossel da infância, e ela ainda dá voltas nele, com os pés no chão */
{
  const E = 1.62, CX = 800, X = CX - 29 - 45 * 1.62, Y = 790, luz = [CX + 30, 300, 130], R = 630, BY = 214, AP = [CX, -30], K = 12, f = (v) => v.toFixed(1), q = -98;
  const cav = (x, y, e, [a, b, s, l]) => gr(`translate(${x} ${y}) scale(${e})`, tr('M-104 -14C-150 -10 -150 50 -128 84', s, 24) + tr('M-56 30L-74 84L-112 104', b, 25) + tr('M40 34L84 70L60 112', b, 25) + tr('M-72 26L-104 76L-84 124', a, 25) + tr('M62 26L112 50L108 98', a, 25) + tr('M-62 0H56', a, 92) + tr('M62 -12L104 -92', a, 50) + tr('M108 -98L152 -72', a, 38) + pt('M84 -112L92 -150L112 -116Z', a) + tr('M42 -50C56 -84 66 -106 88 -126', s, 24) + pt('M-58 -50C-30 -38 14 -38 40 -50L34 -8C10 4 -30 4 -52 -8Z', l) + tr('M66 -44L132 -62', l, 9));
  const vara = (x, a, b, w = 12, c = '#F7C848', c2 = '#D9A02E') => re(x - w / 2, a, w, b - a, 0, c2) + re(x - w / 2, a, w * .55, b - a, 0, c);
  const A = Array.from({ length: K + 1 }, (_, i) => [CX - R * Math.cos(i / K * Math.PI), BY + 36 * Math.sin(i / K * Math.PI)]), mi = (a, b, t) => a + (b - a) * t, desce = ([x, y]) => `${f(mi(AP[0], x, .6))} ${f(mi(AP[1], y, .44))}`;
  let lona = '', franja = '', luzes = ''; for (let i = 0; i < K; i++) { const [a, b] = [A[i], A[i + 1]], m = (a[0] + b[0]) / 2, k = i % 2, r = Math.abs(b[0] - a[0]) / 2; lona += pt(`M${AP}Q${desce(a)} ${a.map(f).join(' ')}L${b.map(f).join(' ')}Q${desce(b)} ${AP}Z`, `url(#lo${k})`); franja += pt(`M${a.map(f).join(' ')}L${b.map(f).join(' ')}V${f(b[1] + 30)}A${f(r)} ${f(Math.min(r, 40))} 0 0 1 ${f(a[0])} ${f(a[1] + 30)}Z`, `url(#fr${k})`); luzes += ci(f(a[0]), f(a[1] + 8), 9, '#FFF6D8') + ci(f(m), f((a[1] + b[1]) / 2 + 30 + Math.min(r, 40) + 8), 7, '#FFF6D8'); }
  luzes += ci(CX + R, BY + 8, 9, '#FFF6D8');
  // a segunda figura é a mesma, sem a perna de trás: entre uma e outra passam a barra e o cavalo. A barra fica no vão entre o primeiro e o segundo sulco do pilar; ela some atrás do cavalo e sai por baixo da barriga até o chão
  const p = { q, inc: 3 }, VX = X + 45 * E, mao = [45, -172], base = { cor: LAURA, ...SENT, ...p, cab: 9, pf: [34, -56, 22, -6], bf: alcanca(10, p, mao, 39, 1), bt: alcanca(-8, p, [45, -154], 39, 1) }, inteira = pessoa({ ...base, pt: [44, -60, 46, -6] }), frente = pessoa({ ...base, pt: base.pf });
  const veste = (id, s) => gr(`translate(${X} ${Y}) scale(${E})`, ilumina(id, s, luz, { x: X, y: Y, e: E, q, inc: 3, escuro: '#241040', forca: .85, borda: 9, pe: .5 }));
  // o cavalo também só acende do lado da luz
  const lado = (id, x, y, b, g, op = .72) => acende(id, g, [x, y], luz, b, op, '#241040');
  // a luz sai de baixo da lona em fatia, até o chão; fora dela é noite
  const fatia = `M${CX - R + 24} 236H${CX + R - 24}L${CX + R + 190} 960H${CX - R - 190}Z`;
  const sombra = (x, r, y = Y + 2) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * .1)}" fill="#2A1030" opacity=".6" filter="url(#b10)" style="mix-blend-mode:multiply"/>`, roda = [0, 1, 2].map((i) => `<ellipse cx="${CX}" cy="${790 + i * 13}" rx="${650 + i * 62}" ry="${62 + i * 13}" fill="none" stroke="#FFD98F" stroke-width="${6 - i}" opacity="${f(.6 - i * .15)}" stroke-dasharray="${460 + i * 90} ${150 + i * 70}" stroke-linecap="round"/>`).join('');
  // estudo do pilar: borda, meio, outra borda, sulco em cima e sulco embaixo
  const PILAR = { '-roxo': ['#432450', '#57305F', '#3A1F48', '#6E4376', '#4C2A58'], '-petroleo': ['#1F2E32', '#2E4146', '#19262A', '#42585D', '#2A3B40'], '-grafite': ['#2C282B', '#3D383B', '#242023', '#544D50', '#383235'], '-ameixa': ['#33262F', '#46353F', '#2A1F27', '#5E4954', '#3E2E38'], '-noite': ['#23293A', '#323A4F', '#1C2130', '#475069', '#2D3448'],
    // mais leves: o contraste vem da cor e da sombra da lona, não do preto
    '': ['#63405F', '#7A5274', '#583855', '#8A6083', '#73506E'], '-azul': ['#3F5D70', '#527387', '#385466', '#648699', '#4E6F82'], '-lona': ['#8A5F7E', '#A27592', '#7E5574', '#AD829C', '#A0758F', .8] };
  for (const [SUF, C] of Object.entries(PILAR)) svg('s-carrossel' + SUF, W, H, '<linearGradient id="pil" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="'+C[0]+'"/><stop offset=".5" stop-color="'+C[1]+'"/><stop offset="1" stop-color="'+C[2]+'"/></linearGradient><linearGradient id="pic" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="'+C[3]+'"/><stop offset="1" stop-color="'+C[4]+'"/></linearGradient>' + (C[5] ? `<linearGradient id="som" x1="0" x2="0" y1="0" y2="1"><stop offset=".15" stop-color="#3A1F48" stop-opacity="${C[5]}"/><stop offset=".5" stop-color="#3A1F48" stop-opacity="${C[5] * .7}"/><stop offset=".95" stop-color="#3A1F48" stop-opacity="0"/></linearGradient>` : '') + rad('esc', luz[0], 330, 860, [0, '#FFFFFF'], [.34, '#FFE0CC'], [.68, '#C58DA6'], [1, '#5A3E80']) + rad('br', luz[0], 310, 560, [0, '#FFE3A0', .62], [.45, '#FFB060', .24], [1, '#FC7E5B', 0]) + '<filter id="borda" filterUnits="userSpaceOnUse" x="-200" y="0" width="2000" height="1200"><feGaussianBlur stdDeviation="16"/></filter>' + granula('gra', .12) + ['#F7C848', '#D9A02E'].map((c, k) => escala('vr' + k, c, 300, 790, [0, '#FFFFFF'], [.4, '#F6DCD0'], [1, '#A9809A'])).join('') + ['#F2653F', '#FBE7DC'].map((c, k) => escala('lo' + k, c, 0, 250, [0, '#54376E'], [.55, '#A77C9C'], [1, '#FFF4E6'])).join('') + ['#F7F6EC', '#FC7E5B'].map((c, k) => escala('fr' + k, c, 214, 320, [0, '#FFF8EC'], [1, '#D9AEBB'])).join(''),
    re(0, 0, W, H, 0, '#8E5A86') + re(0, 742, W, 158, 0, '#6E4470') + roda
    + `<path d="M${CX - R} 768A${R} 62 0 0 0 ${CX + R} 768V806A${R} 62 0 0 1 ${CX - R} 806Z" fill="#7E3145"/><ellipse cx="${CX}" cy="768" rx="${R}" ry="62" fill="#E0785F"/>`
    + sombra(526, 80, 742) + sombra(1036, 80, 742) + vara(526, 230, 738, 8, '#D9A65A', '#B87F45') + lado('l3', 520, 566, 12, cav(520, 566, .58, ['#C9808A', '#A8637A', '#8A4A70', '#8A4A70']), .4) + vara(1036, 230, 738, 8, '#D9A65A', '#B87F45') + lado('l4', 1030, 536, 12, cav(1030, 536, .58, ['#C9808A', '#A8637A', '#8A4A70', '#8A4A70']), .4)
    + sombra(306, 136, 786) + vara(330, 230, 784) + lado('le', 322, 606, 18, cav(322, 606, .94, ['#F7F6EC', '#D9CDBE', '#5B8CA8', '#5B8CA8']), .48) + sombra(1310, 136, 786) + vara(1286, 230, 784) + lado('ld', 1278, 566, 18, cav(1278, 566, .94, ['#F6D9B8', '#D9B08A', '#76608F', '#76608F']), .48)
    + `<g style="mix-blend-mode:multiply">${re(0, 0, W, H, 0, '#3A2A62')}<path d="${fatia}" fill="url(#esc)" filter="url(#borda)"/></g><path d="${fatia}" fill="url(#br)" filter="url(#borda)" style="mix-blend-mode:screen"/>`
    // o pilar entra depois da luz em malva: destaca o rosto dela sem pesar na cena
    + pt(`M${CX - 88} 200H${CX + 88}V748A88 12 0 0 1 ${CX - 88} 748Z`, 'url(#pil)') + [-58, 0, 58].map((k) => re(CX + k - 20, 330, 40, 372, 20, 'url(#pic)')).join('') + (C[5] ? pt(`M${CX - 88} 200H${CX + 88}V748A88 12 0 0 1 ${CX - 88} 748Z`, 'url(#som)') : '')
    + sombra(X + 40, 190) + veste('l1', inteira) + vara(VX, 230, Y + 1, 12, 'url(#vr0)', 'url(#vr1)') + lado('lp', X + 24, Y + q * E + 44, 20, cav(X + 24, Y + q * E + 44, .96, ['#F7F6EC', '#D9CDBE', '#F7C848', '#F2653F'])) + veste('l2', frente)
    + lona + franja + `<g filter="url(#b10)" opacity=".9">${luzes.replace(/r="(\d)"/g, (_, r) => `r="${r * 2}"`)}</g><g filter="url(#gra)">${luzes}</g>`);
}
/* altas habilidades, releitura: gavetas todas iguais, e uma que não cabe em si. A luz sai da gaveta e faz a sombra dele no móvel */
{
  const E = 2.6, X = 1104, Y = 826, L = 200, A = 172, X0 = -90, Y0 = -88, RODAPE = 774, gx = X0 + 4 * L + 8, gy = Y0 + 3 * A + 8, w = L - 16, OX = gx + w / 2, OY = gy + 10, luz = [OX, OY, 190], p = { q: EMPE.q, inc: 4 }, f = (v) => v.toFixed(1);
  let mov = ''; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const x = X0 + i * L, y = Y0 + j * A; mov += re(x + 8, y + 8, L - 16, A - 16, 8, '#5B8088') + re(x + L / 2 - 34, y + 42, 68, 34, 4, '#A9C0BC') + re(x + L / 2 - 26, y + 112, 52, 10, 5, '#2C474E'); }
  const fx = gx - 30, fy = gy + 78, fw = w + 60, fh = 176, dentro = re(gx, gy, w, A - 16, 6, '#FFF3C4') + pt(`M${gx} ${gy + 40}H${gx + w}L${fx + fw - 6} ${fy + 8}H${fx + 6}Z`, '#FFFBE6');
  const lados = pt(`M${gx} ${gy + 40}L${fx + 6} ${fy + 6}V${fy + fh - 14}L${gx} ${gy + A - 16}Z`, '#2C474E') + pt(`M${gx + w} ${gy + 40}L${fx + fw - 6} ${fy + 6}V${fy + fh - 14}L${gx + w} ${gy + A - 16}Z`, '#2C474E');
  const face = re(fx, fy, fw, fh, 10, '#5B8088') + re(fx, fy, fw, 9, 4.5, '#FFE9A8') + re(OX - 44, fy + 40, 88, 42, 5, '#FBE7DC') + tr(`M${OX - 24} ${fy + 66}Q${OX - 14} ${fy + 44} ${OX - 6} ${fy + 62}T${OX + 10} ${fy + 60}T${OX + 26} ${fy + 56}`, '#F2653F', 6) + re(OX - 36, fy + 116, 72, 13, 6.5, '#F7C848');
  // o que sai da gaveta: cada coisa de um assunto, com a mesma linguagem chapada dos objetos do site. A lâmpada é a de Serviços e a flor é a da Avaliação
  const planeta = gr('rotate(-27)', tr('M-93 0A93 25 0 0 1 93 0', '#F7C848', 10)) + ci(0, 0, 56, '#FC7E5B') + pt('M-54 -14A56 56 0 0 1 52 -20Z', '#F9A88C') + pt('M-54 16A56 56 0 0 0 50 26Z', '#D9583C') + gr('rotate(-27)', tr('M-93 0A93 25 0 0 0 93 0', '#F7C848', 10));
  const aviao = pt('M70 -44L-8.6 13.1L-10.8 40.3L-0.8 22.5Z', '#A9B2A3') + pt('M70 -44L-46.4 -1.3L-8.6 13.1Z', '#F7F6EC') + pt('M70 -44L-0.8 22.5L6.3 62.4Z', '#F7F6EC'), nota = ci(-19.5, 40, 17, '#A48CC0') + ci(42.5, 26, 17, '#A48CC0') + pt('M-11.5 40V-36Q-11.5 -40 -7.6 -40.9L54.6 -54.9Q59.5 -56 59.5 -51V26H50.5V-35L-2.5 -23V40Z', '#A48CC0');
  const flor = tr('M0 20C6 60 -6 90 4 126', '#6C8B77', 9) + pt('M2 86C30 60 50 66 60 60C54 90 30 100 2 98Z', '#7F9F8A') + gr('scale(1.626)', [0, 72, 144, 216, 288].map((a) => gr(`rotate(${a})`, ci(0, -17.5, 13.5, '#F2653F'))).join('') + ci(0, 0, 10.5, '#F7C848'));
  const livro = pt('M0 -30C-24 -46 -52 -46 -78 -36V34C-52 24 -24 26 0 40Z', '#F7F6EC') + pt('M0 -30C24 -46 52 -46 78 -36V34C52 24 24 26 0 40Z', '#DAD3C2') + tr('M-60 -16C-44 -22 -30 -20 -16 -12M-60 4C-44 -2 -30 0 -16 8M16 -12C30 -20 44 -22 60 -16M16 8C30 0 44 -2 60 4', '#A89A8C', 5);
  const passaro = pt('M-40 0L-98 5L-85 16L-95 30L-34 22Z', '#43718B') + pt('M-72 13C-44 -4 -34 -34 6 -31C18 -30 28 -25 36 -18L62 -22L44 -2C38 32 -22 38 -72 13Z', '#5B8CA8') + pt('M-8 -16C-30 -66 -60 -72 -78 -70C-66 -38 -46 -8 -14 4Z', '#A9CFE0'), lampada = gr('translate(0 8) scale(2.7)', re(-6.5, 10, 13, 4.4, 2, '#3E565A') + re(-5.5, 15.4, 11, 3.8, 1.9, '#3E565A') + pt('M-6.5 9C-6.5 4 -14 1 -14 -8A14 14 0 0 1 14 -8C14 1 6.5 4 6.5 9Z', '#FFE9A8'));
  const estrela = pt('M0 -42L12 -14L42 -12L19 8L27 38L0 21L-27 38L-19 8L-42 -12L-12 -14Z', '#F7C848', ' stroke="#F7C848" stroke-width="6" stroke-linejoin="round"'), engr = [0, 45, 90, 135].map((a) => `<rect x="-10" y="-50" width="20" height="100" rx="4" fill="#C1D3BC" transform="rotate(${a})"/>`).join('') + ci(0, 0, 36, '#C1D3BC') + ci(0, 0, 15, '#4A6A70');
  const coisas = [[lampada, 806, 330, .86, 8], [flor, 640, 296, 1, -26], [estrela, 926, 250, .8, 14], [livro, 772, 180, 1.1, -8], [planeta, 432, 236, 1.4, 10], [engr, 604, 104, 1, 10], [passaro, 880, 74, -1.05, 8], [nota, 300, 70, 1.05, -10], [aviao, 176, 330, -1.35, 4], [estrela, 74, 150, .6, -10], [estrela, 440, 440, .5, 18]];
  const poeC = ([s, x, y, e, a]) => gr(`translate(${f(x)} ${f(y)}) rotate(${a}) scale(${e} ${Math.abs(e)})`, s), longeC = ([s, x, y, e, a]) => [s, x + (x - OX) * .07, y + (y - OY) * .07 + 8, e * 1.06, a];
  const mao = [X - (fx + fw - 4), fy + 2 - Y], M = [mao[0] / E, mao[1] / E], pose = { cor: DOIS, ...EMPE, ...p, cab: -10, pt: [-20, -56, -34, -6], pf: [20, -58, 28, -6], bf: alcanca(10, p, M, 39, 1), bt: alcanca(-8, p, [M[0] + 4, M[1] + 2], 42, 1) }, quem = `scale(${-E} ${E})`;
  // o pó de luz não encosta no pássaro nem no livro, para não parecer uma peça solta deles
  const sorte = ((v) => () => (v = (v * 16807) % 2147483647) / 2147483647)(29), po = Array.from({ length: 46 }, (_, i) => { const k = sorte(), a = -Math.PI / 2 - .35 + (sorte() - .5) * 1.7, r = 90 + k * 620, [cx, cy] = [OX + r * Math.cos(a), OY + r * Math.sin(a)]; return [passaro, livro].some((o) => coisas.some(([c, x, y]) => c === o && Math.hypot(cx - x, (cy - y) * 1.5) < 112)) ? '' : `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(2.5 + (i * .29) % 1 * 4)}" fill="${['#FFF6D8', '#F7C848'][i % 2]}" opacity="${f(.95 - k * .5)}"/>`; }).join('');
  svg('s-gaveta', W, H, sil('sp', '#0C1B20', 7) + rad('esc', OX, OY - 60, 1080, [0, '#FFFFFF'], [.24, '#FFE9C4'], [.5, '#B9B8A4'], [.76, '#5F7D86'], [1, '#263F4A']) + rad('br', OX, OY, 520, [0, '#FFE9A8', .8], [.35, '#F7C848', .3], [1, '#F7C848', 0]) + `<linearGradient id="fe" gradientUnits="userSpaceOnUse" x1="0" y1="${OY}" x2="0" y2="-40"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".5"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></linearGradient>`,
    re(0, 0, W, H, 0, '#3A5A62') + mov + re(0, RODAPE, W, H - RODAPE, 0, '#34505A') + projeta('so', gr(quem, pessoa(pose)), luz, { x: X, y: Y, parede: RODAPE, longe: 74, op: .6, cor: '#0F2229', borra: 6 })
    + `<g filter="url(#sp)" opacity=".5">${coisas.map(longeC).map(poeC).join('')}</g>` + `<rect x="${fx - 4}" y="${fy + fh - 16}" width="${fw + 8}" height="46" rx="10" fill="#0C1B20" opacity=".6" filter="url(#b10)"/>`
    + gr(`translate(${X} ${Y}) ${quem}`, ilumina('il', pessoa(pose), luz, { x: X, y: Y, e: E, vira: -1, q: p.q, inc: p.inc, escuro: '#13262E', forca: .75, borda: 8 }))
    + mult(W, H, 'esc') + pt(`M${gx} ${gy + 40}L40 -20H1000L${gx + w} ${gy + 40}Z`, 'url(#fe)') + dentro + tela(W, H, 'br') + po + coisas.map(poeC).join('') + lados + face);
}
