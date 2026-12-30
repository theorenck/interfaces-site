// Capas do índice do blog, 960 x 600, uma cena com pessoa por artigo. node cenas-capas.mjs <pasta>
// A capa de mitos-tdah-tea junta as cabeças de TDAH e TEA da matéria.
import { Q, P, rabo, sil, rad, svg, recorte, ilumina, projeta, opcoes, mult, tela, vaso, sala, busto, fio } from './luz.mjs';
import './quadro.mjs';
const { pessoa, SENT, EMPE, EU, CTA, BENTO, LAURA, PAR, DOIS, TRES, gr, tra, pt, tr, ci, re } = P, W = Q.w || 960, H = Q.h || 600;
const ANA = { pele: '#F0C8A8', pele2: '#D8A57F', cabelo: '#D9A441', corte: 'rabo', roupa: '#C1D3BC', manga: '#ABBEA8', calca: '#3E565A', calca2: '#344A4E', calcado: 'tenis', sapato: '#FC7E5B', sapato2: '#F2653F' };
// sombra no chão, só dentro da faixa do chão: um contato embaixo dos pés e um rastro para o lado contrário da luz
const chao = (x, y, r, lado, comp, cor = '#13242A') => `<ellipse cx="${x + lado * comp * .5}" cy="${y + 3}" rx="${r + comp * .5}" ry="13" fill="${cor}" opacity=".3" filter="url(#b10)"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="8" fill="${cor}" opacity=".42" filter="url(#b4)"/>`;

/* o peso que vai junto para o trabalho */
// a pedra do meio: a face de apoio cobre as costas do pescoço ao quadril e o peso fica sobre os pés. u corre pelas costas para cima, v sai delas
const pedraMeio = ({ k, u: U, v: O, r }) => {
  const a = (51.5 - r) * Math.PI / 180, c = Math.cos(a), z = Math.sin(a);
  const q = (u, v) => [513 + c * (u * k + U) - z * (v * k + O) - 384, 268 - z * (u * k + U) - c * (v * k + O) - 206].map((n) => n.toFixed(1)).join(' ');
  const V = { G: [-70, 0], F: [62, 0], E: [100, 88], D: [94, 160], C: [34, 212], B: [-52, 206], A: [-108, 138], H: [-112, 46], I: [48, 122], J: [-16, 142], K: [-76, 112] };
  const f = (n, c) => pt('M' + [...n].map((x) => q(...V[x])).join('L') + 'Z', c);
  return f('GFEDCBAH', '#243336') + f('DCJI', '#4A6166') + f('EDI', '#3A5055') + f('CBKJ', '#354A4F');
};
const ARTUR = { ...BENTO, cabelo: TRES.cabelo, corte: TRES.corte };
// AJ: a pedra desce pelas costas (d), abre no pescoço (g, graus) e muda de tamanho (k)
for (const [QUEM, SUF, AJ = { d: 0, g: 0, k: 1 }] of [[BENTO, ''], [ARTUR, '-artur', { k: 1.2, u: -18, v: 0, r: 8, inc: 32 }], [ARTUR, '-deitada'], [ARTUR, '-espelho'], [ARTUR, '-e1', { d: 18, g: 0, k: 1 }], [ARTUR, '-e2', { d: 34, g: 0, k: 1 }], [ARTUR, '-e3', { d: 8, g: -9, k: 1 }], [ARTUR, '-e4', { d: 22, g: -6, k: 1 }], [ARTUR, '-e5', { d: 10, g: 0, k: .88 }]]) {
  const X = 500, Y = 536, E = 1.62, pose = { cor: QUEM, ...EMPE, pt: [-24, -56, -42, -10, 18], pf: [24, -60, 30, -6], q: -108, inc: AJ.inc || 24, cab: -8, bf: [4, 38, 22, 72], bt: [-2, 38, -6, 74] };
  const luz = [900, 110, 320];
  // a escolhida é a do meio (pedraMeio): a deitada puxa o peso para trás dos pés, e em pé ela parece guarda-chuva (3 a 0 no teste com leitores). Nos estudos ela gira 44,7 graus para a esquerda: a face de baixo, a mais comprida, assenta do pescoço ao quadril. Ela também vira sobre o eixo que sai reto das costas, e a mesma face continua apoiada. Depois desce e abre no pescoço, para a cabeça ter silhueta. As faces trocam de claro porque a luz não gira
  const gira = !['', '-artur', '-deitada'].includes(SUF), [PX, PY] = gira ? [410.6, 213.6] : [384, 206], [c1, c2, c3] = gira ? ['#3A5055', '#2C4045', '#4A6166'] : ['#4A6166', '#3A5055', '#354A4F'];
  const pedra = tra(PX, PY, 1), rocha = AJ.r !== undefined ? pedraMeio(AJ, QUEM) : gr((gira ? `translate(${(-.625 * AJ.d).toFixed(1)} ${(.78 * AJ.d).toFixed(1)}) translate(43 129) rotate(${AJ.g}) scale(${AJ.k}) translate(-43 -129) ` + 'translate(92.2 67.7) rotate(128.7) scale(-1 1) rotate(-128.7) translate(-92.2 -67.7) ' : '') + (gira ? 'rotate(-44.7)' : ''), pt('M-176 62L-196 -34L-120 -118L22 -136L138 -78L168 14L96 104L-60 122Z', '#243336') + pt('M-120 -118L22 -136L-14 -52L-104 -30Z', c1) + pt('M22 -136L138 -78L60 -26L-14 -52Z', c2) + pt('M-196 -34L-120 -118L-104 -30L-150 50Z', c3));
  svg('ciclo-emocional' + SUF, W, H, sil('sp', '#2C4540', 5) + rad('esc', 900, 120, 1000, [0, '#FFFBEA'], [.35, '#E6DDBE'], [.7, '#9DB3A6'], [1, '#557A78']) + rad('br', 900, 110, 380, [0, '#FFF1C0', .8], [1, '#F7C848', 0]),
    sala(W, H, 500, '#C1D3BC', '#9DB79A', '#E3ECDF')
    + projeta('so', gr(`scale(${E})`, pessoa(pose)) + gr(`translate(${PX - X} ${PY - Y})`, rocha), luz, { x: X, y: Y, parede: 500, longe: 75, op: .5, cor: '#1F3A3A' }) + chao(X - 4, Y, 70, -1, 30)
    + gr(`translate(${X} ${Y}) scale(${E})`, ilumina('il', pessoa(pose).replaceAll(TRES.cabelo, BENTO.cabelo), luz, { x: X, y: Y, e: E, q: pose.q, inc: pose.inc, escuro: '#23324A' }) + gr('translate(31 -76)', (re(-26, -8, 52, 36, 6, '#8A5A3C') + re(-26, 4, 52, 4, 0, '#6B4C33') + tr('M-10 -8V-15H10V-8', '#6B4C33', 4) + re(-5, 1, 10, 10, 2, '#F7C848'))))
    + gr(pedra, rocha) + mult(W, H, 'esc') + tela(W, H, 'br'));
  recorte('homem-com-pedra-e-pasta' + SUF, W, H, gr(`translate(${X} ${Y}) scale(${E})`, (pessoa(pose)) + gr('translate(31 -76)', (re(-26, -8, 52, 36, 6, '#8A5A3C') + re(-26, 4, 52, 4, 0, '#6B4C33') + tr('M-10 -8V-15H10V-8', '#6B4C33', 4) + re(-5, 1, 10, 10, 2, '#F7C848')))) + gr(pedra, rocha));
}
/* cem abas abertas */
{
  const jan = (x, y, r, s, cor, o = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity="${o}"><rect x="-102" y="-66" width="204" height="140" rx="13" fill="#FFE9C4" opacity=".4" filter="url(#b10)"/>${re(-95, -64, 190, 128, 11, '#F7F6EC')}${pt('M-84 -64H84A11 11 0 0 1 95 -53V-37H-95V-53A11 11 0 0 1 -84 -64Z', cor)}${ci(-80, -50, 4, '#F7F6EC')}${ci(-66, -50, 4, '#F7F6EC')}${re(-78, -20, 66, 64, 6, '#D9DCCB')}${re(4, -18, 74, 9, 4, '#BFC4B2')}${re(4, 2, 58, 9, 4, '#BFC4B2')}${re(4, 22, 68, 9, 4, '#BFC4B2')}</g>`;
  svg('viver-com-tdah', W, H, sil('sp', '#4A1420', 9) + rad('esc', 480, 250, 640, [0, '#FFF6E8'], [.4, '#F2BFA4'], [1, '#7A2C34']),
    re(Q.x, Q.y, W, H, 0, '#FC7E5B') + mult(W, H, 'esc')
    + jan(130, 120, -10, .82, '#6B8F7A', .72) + jan(840, 116, 9, .86, '#5B8CA8', .72) + jan(478, 70, 3, .7, '#76608F', .6) + jan(70, 370, 7, .8, '#F7C848', .75) + jan(900, 372, -8, .8, '#6B8F7A', .75)
    + `<g filter="url(#sp)" opacity=".45" transform="translate(16 18)">${busto(PAR, 480, 356, 4.1, 1)}</g>` + busto(PAR, 480, 356, 4.1, 1)
    + jan(246, 262, 6, 1.08, '#243336') + jan(742, 250, -6, 1.12, '#F2653F') + jan(196, 482, -6, 1.2, '#5B8CA8') + jan(776, 480, 5, 1.22, '#F7C848'));
  recorte('busto-mulher-ruiva', W, H, busto(PAR, 480, 356, 4.1, 1));
  recorte('janela-de-navegador', W, H, jan(480, 300, 0, 2, '#F2653F'));
}
/* o circuito que se repete */
{
  const oito = 'M480 432C410 356 170 340 170 432S410 508 480 432S790 340 790 432S550 508 480 432Z', X = 300, Y = 494, E = 1.62;
  const pose = { cor: LAURA, ...EMPE, pt: [-24, -56, -40, -8, 16], pf: [22, -60, 34, -6], q: -110, inc: 5, cab: 16, bf: [10, 38, 26, 70], bt: [-14, 36, -22, 70] };
  svg('terapia-do-esquema', W, H, sil('sp', '#7A4A1C', 5) + rad('esc', 700, 120, 1000, [0, '#FFFDF2'], [.4, '#F6DDA0'], [.75, '#D9995A'], [1, '#9A5A3C']),
    re(Q.x, Q.y, W, H, 0, '#F7C848') + re(Q.x, 330, W, H, 0, '#EDB83A')
    + `<path d="${oito}" fill="none" stroke="#243336" stroke-width="60"/><path d="${oito}" fill="none" stroke="#F7F6EC" stroke-width="4" stroke-dasharray="18 20"/>`
    + gr(`translate(${X} ${Y}) scale(${E})`, ilumina('il', pessoa(pose), [700, 120, 320], { x: X, y: Y, e: E, q: pose.q, inc: pose.inc, escuro: '#4A2A20' }))
    + [[566, 380, .92, .3], [742, 398, .98, .18]].map(([x, y, s, o]) => `<g opacity="${o}" filter="url(#b2)">${gr(`translate(${x} ${y}) scale(${x > 700 ? -s : s} ${s})`, pessoa(pose))}</g>`).join('')
    + mult(W, H, 'esc'));
  recorte('mulher-caminhando', W, H, gr(`translate(${X} ${Y}) scale(${E})`, (pessoa(pose))));
  recorte('pista-infinita', W, H, `<path d="${oito}" fill="none" stroke="#243336" stroke-width="60"/><path d="${oito}" fill="none" stroke="#F7F6EC" stroke-width="4" stroke-dasharray="18 20"/>`);
}
/* a ideia que sai do mapa */
{
  const X = 270, Y = 540, E = 1.6, pose = { cor: DOIS, ...EMPE, inc: 2, cab: -10, bf: [14, 34, 46, 16], bt: [18, 32, 52, 10] };
  // o mapa é a fonte de luz da cena: brilho, volume do rapaz e sombra saem todos deste ponto
  const luz = [opcoes.luzX ?? 448, opcoes.luzY ?? 262, opcoes.luzZ ?? 110];
  const rota = 'M462 262C500 246 480 226 526 214S600 268 654 220S640 110 722 118S800 190 846 128';
  const mapa = gr('translate(448 272) rotate(-6)', pt('M-88 -46L-30 -62V46L-88 62Z', '#F7F6EC') + pt('M-30 -62L30 -46V62L-30 46Z', '#DDE0CE') + pt('M30 -46L88 -62V46L30 62Z', '#F7F6EC') + pt('M-88 14C-70 0 -50 14 -30 4V46L-88 62Z', '#9DB79A') + pt('M30 -46L88 -62V-20C66 -10 48 -28 30 -14Z', '#F2B79F') + pt('M-30 -20C-8 -14 10 4 30 0V24C8 20 -10 4 -30 6Z', '#8FB6C4'));
  svg('altas-habilidades', W, H, sil('sp', '#0C1517', 5) + rad('esc', luz[0], luz[1], 760, [0, '#FFF8E6'], [.3, '#C3CDBE'], [.65, '#62808A'], [1, '#2C414C']) + rad('br', luz[0], luz[1], 270, [0, '#FFE9A8', .75], [.4, '#F7C848', .22], [1, '#F7C848', 0]),
    sala(W, H, 506, '#6C8B8E', '#4E6B6E', '#9DB79A') + projeta('so', gr(`scale(${E})`, pessoa(pose)), luz, { x: X, y: Y, parede: 506, longe: 46, op: .62, cor: '#13242A' }) + chao(X + 4, Y, 50, -1, 20) + mult(W, H, 'esc') + mapa + gr(`translate(${X} ${Y}) scale(${E})`, ilumina('il', pessoa(pose), luz, { x: X, y: Y, e: E, q: pose.q ?? -112, inc: pose.inc, escuro: '#16242E' }))
    + tela(W, H, 'br')
    + fio(rota, '#FFE08A', 4.5) + [[526, 214, 9], [654, 220, 11], [722, 118, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="#FFE08A" opacity=".45" filter="url(#b10)"/>${ci(x, y, r, '#F7F6EC')}`).join('')
    + pt('M846 128C818 92 808 78 808 58A38 38 0 0 1 884 58C884 78 874 92 846 128Z', '#FC7E5B') + ci(846, 58, 14, '#F7F6EC') + gr('translate(600 330)', ci(0, 0, 3, '#FFE9A8') + ci(60, -36, 2.4, '#FFE9A8') + ci(210, -100, 3, '#FFE9A8') + ci(-10, -210, 2.6, '#FFE9A8')));
  recorte('rapaz-com-mapa', W, H, mapa + gr(`translate(${X} ${Y}) scale(${E})`, ilumina('il', pessoa(pose), luz, { x: X, y: Y, e: E, q: pose.q ?? -112, inc: pose.inc, escuro: '#16242E' })));
}
/* a hora passa na parede */
{
  const X = 420, Y = 540, E = 1.75, cel = gr(tra(58, -88, 1, 38), re(-4, -20, 8, 40, 3, '#1E1F22') + re(-5.4, -17, 3, 34, 1.2, '#FFF9EA'));
  const pose = { cor: EU, ...SENT, inc: -13, cab: 38, bf: [22, 33, 46, 1], bt: [18, 34, 43, -3], frente: cel };
  const relogio = `<circle r="172" fill="none" stroke="#000" stroke-width="22"/>` + [...Array(12)].map((_, i) => `<rect x="-5" y="-150" width="10" height="${i % 3 ? 16 : 30}" rx="4" transform="rotate(${i * 30})"/>`).join('') + tr('M0 0V-112', '#000', 13) + tr('M0 0L70 48', '#000', 17) + ci(0, 0, 14, '#000');
  svg('procrastinar', W, H, sil('sp', '#122024', 4) + rad('esc', 210, 250, 900, [0, '#FFF3D8'], [.28, '#E8B98C'], [.6, '#7F7F84'], [1, '#2C3E48']) + rad('br', 176, 224, 300, [0, '#FFE9A8', .8], [.4, '#F7C848', .25], [1, '#F7C848', 0]) + rad('luzcel', 480, 262, 145, [0, '#FFF4DC', .75], [.5, '#FFE9C4', .28], [1, '#FFF4DC', 0]) + '<filter id="borda" filterUnits="userSpaceOnUse" x="200" y="60" width="360" height="340"><feGaussianBlur stdDeviation="5"/></filter>',
    sala(W, H, 500, '#5B7A7C', '#45595D', '#7F9F8A')
    + `<g filter="url(#sp)" opacity=".62" transform="translate(700 226) skewY(-4) scale(1.12 1)">${relogio}</g>`
    + projeta('so', gr(`translate(${-X} -546)`, re(268, 318, 380, 170, 34, '#000') + re(248, 392, 52, 132, 24, '#000') + re(618, 392, 52, 132, 24, '#000') + re(300, 516, 16, 30, 4, '#000') + re(600, 516, 16, 30, 4, '#000') + re(282, 424, 352, 98, 20, '#000') + gr(`translate(${X} ${Y}) scale(${E})`, pessoa(pose))), [176, 224, 260], { x: X, y: 546, parede: 500, longe: 52, op: .5, cor: '#122024' })
    + (re(170, 250, 12, 276, 5, '#243336') + re(128, 520, 96, 13, 6, '#243336') + pt('M126 160H226L254 262H98Z', '#F7C848'))
    + `<ellipse cx="450" cy="548" rx="290" ry="20" fill="#FC7E5B"/><ellipse cx="450" cy="548" rx="252" ry="13" fill="#F6A98D"/>` + chao(470, 547, 200, 1, 130, '#4A1E1A')
    + (re(268, 318, 380, 170, 34, '#6C8B77') + re(300, 516, 16, 26, 4, '#8A5A3C') + re(600, 516, 16, 26, 4, '#8A5A3C') + re(282, 424, 352, 98, 20, '#7F9F8A'))
    + (gr('rotate(12 580 380)', re(536, 336, 86, 86, 18, '#F7C848')))
    + gr(`translate(${X} ${Y}) scale(${E})`, ilumina('il', pessoa(pose), [176, 224, 170], { x: X, y: Y, e: E, q: -58, inc: pose.inc, escuro: '#10181C' })) + (re(248, 392, 52, 132, 24, '#6C8B77') + re(618, 392, 52, 132, 24, '#6C8B77'))
    + mult(W, H, 'esc') + tela(W, H, 'br') + `<path d="M467 290L490 238L390 96L268 330Z" fill="url(#luzcel)" filter="url(#borda)" style="mix-blend-mode:screen"/>`);
  recorte('homem-sentado-celular', W, H, gr(`translate(${X} ${Y}) scale(${E})`, (pessoa(pose))));
}
/* silêncio no meio do barulho */
{
  const X = 480, Y = 548, E = 1.86, anda = (c, v, d) => ({ cor: c, ...EMPE, pt: [-24, -56, -40, -8, 16], pf: [22, -60, 34, -6], q: -110, inc: 5, cab: 0, bf: [12, 36, 34, 66], bt: [-16, 34, -28, 66], vira: v });
  const gente = [[-338, 1.72, PAR, 1], [-196, 1.86, EU, 1], [-66, 1.74, LAURA, -1], [70, 1.9, BENTO, 1], [196, 1.78, ANA, -1], [330, 1.7, DOIS, 1], [640, 1.72, EU, -1], [764, 1.84, LAURA, 1], [892, 1.92, PAR, -1]];
  svg('tea-adultos', W, H, '<filter id="cor" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="13 1.4"/></filter>' + rad('esc', 480, 300, 700, [0, '#FFFFFF'], [.26, '#FBE7DC'], [.6, '#C98A86'], [1, '#6A3A52']) + rad('halo', 480, 330, 260, [0, '#FFF8E6', 1], [.6, '#FFEFD2', .7], [1, '#FFE3C8', 0]),
    sala(W, H, 508, '#F6C3AE', '#D9998A', '#FBE7DC')
    + `<g opacity=".8">${gente.map(([x, s, c, v]) => `<g filter="url(#cor)" opacity=".5" transform="translate(${-v * 34} 0)">${gr(`translate(${x} 540) scale(${s})`, pessoa(anda(c, v)))}</g><g filter="url(#cor)">${gr(`translate(${x} 540) scale(${s})`, pessoa(anda(c, v)))}</g>`).join('')}</g>`
    + mult(W, H, 'esc') + `<rect x="${Q.x}" y="${Q.y}" width="${W}" height="${H}" fill="url(#halo)"/><ellipse cx="480" cy="548" rx="150" ry="18" fill="#FFF8E6" opacity=".9"/><ellipse cx="480" cy="550" rx="62" ry="8" fill="#8A4A50" opacity=".5" filter="url(#b4)"/>`
    + gr(`translate(${X} ${Y}) scale(${E})`, (pessoa({ cor: CTA, ...EMPE, fone: '#76608F', cab: 6 }))));
  recorte('mulher-com-fone', W, H, gr(`translate(${X} ${Y}) scale(${E})`, (pessoa({ cor: CTA, ...EMPE, fone: '#76608F', cab: 6 }))));
}
/* a última luz acesa do escritório */
for (const [NOME, CAUDA] of [['burnout', [[28, -39], [41, -33], [48, -15], [50, 8], [55, 37]]]]) {
  const X = 690, Y = 540, E = 1.72, pose = { cor: ANA, ...SENT, pf: [50, -58, 50, -6], pt: [40, -58, 36, -6], inc: 64, cab: 14, bf: [15, -26, 27, -56], bt: [14, -24, 36, -64] }, ela = rabo(pessoa(pose), pose.inc + pose.cab, CAUDA);
  const fogo = (x, y, r, c, k) => [...Array(k)].map((_, i) => { const a = i / k * 6.283; return `<path d="M${x + Math.cos(a) * r * .35} ${y + Math.sin(a) * r * .35}L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>`; }).join('');
  const folha = (y, i) => re(150 + (i * 7) % 11, y, 104, 11, 2, i % 3 ? '#93A5B6' : '#7D90A3');
  // a tela só ilumina para onde aponta: a luz abre em fatia, da borda de cima da tela até o tampo da mesa, e atrás dela fica escuro
  const luz = [300, 372, 200], fatia = 'M308 416L286 322L437 -400H1500V668L622 417Z';
  svg(NOME, W, H, '<filter id="borda" filterUnits="userSpaceOnUse" x="-950" y="-450" width="2500" height="1400"><feGaussianBlur stdDeviation="10"/></filter>' + rad('esc', 300, 372, 780, [0, '#FFFFFF'], [.2, '#D3E4EE'], [.5, '#8FAAC0'], [1, '#4A6080']) + rad('br', 300, 372, 400, [0, '#E6F5FF', .8], [.35, '#B4D8F0', .34], [1, '#9CC8E6', 0]) + '<clipPath id="jan"><rect x="620" y="66" width="264" height="236"/></clipPath>',
    sala(W, H, 508, '#7FA3B8', '#567486', '#A9C3D0') + `<g style="mix-blend-mode:multiply">${re(Q.x, Q.y, W, H, 0, '#3B4C68')}<path d="${fatia}" fill="url(#esc)" filter="url(#borda)"/></g>`
    + projeta('so', gr(`translate(${-X} -540)`, re(700, 456, 14, 84, 5, '#000') + re(652, 444, 100, 16, 7, '#000') + re(744, 332, 15, 122, 7, '#000') + gr(`translate(${X} ${Y}) scale(${-E} ${E})`, ela)), luz, { x: X, y: 540, parede: 508, longe: 45, op: .5, cor: '#0E1A2C' })
    + re(606, 52, 292, 264, 10, '#4A6178') + `<g clip-path="url(#jan)">${re(620, 66, 264, 236, 0, '#1F2C4A')}${fogo(700, 142, 46, '#F7C848', 12)}${fogo(812, 116, 34, '#FC7E5B', 10)}${fogo(790, 202, 24, '#C1D3BC', 9)}${[[620, 252, 46], [666, 226, 38], [704, 262, 52], [756, 240, 44], [800, 256, 40], [840, 230, 50]].map(([x, y, w]) => re(x, y, w, 90, 0, '#141D33')).join('')}${[[630, 264], [676, 240], [690, 256], [768, 254], [852, 246], [866, 262]].map(([x, y]) => re(x, y, 6, 8, 1, '#F7C848')).join('')}</g>` + re(748, 66, 8, 236, 0, '#4A6178')
    + `<g style="isolation:isolate">${(re(700, 456, 14, 84, 5, '#344A4E') + re(652, 444, 100, 16, 7, '#344A4E') + re(744, 332, 15, 122, 7, '#344A4E'))}${gr(`translate(${X} ${Y}) scale(${-E} ${E})`, ilumina('il', ela, [luz[0], luz[1], 130], { x: X, y: Y, e: E, vira: -1, q: -58, inc: pose.inc, escuro: '#1C3352', forca: .75, borda: 9 }))}${(re(110, 417, 512, 18, 8, '#B98A5E') + re(140, 435, 16, 105, 5, '#8A5A3C') + re(574, 435, 16, 105, 5, '#8A5A3C'))}</g>`
    + ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => folha(406 - i * 12, i)).join('')) + gr('translate(0 20)', pt('M296 396L278 306H288L310 396Z', '#6F8799') + pt('M288 308L310 392L312 392L291 307Z', '#EAF6FF') + re(300, 388, 96, 9, 4, '#2C414C')) + `<path d="M-900 436H622L1400 662V900H-900Z" fill="#8492AE" filter="url(#borda)" style="mix-blend-mode:multiply"/><path d="${fatia}" fill="url(#br)" filter="url(#borda)" style="mix-blend-mode:screen"/>`);
  recorte('mulher-exausta-na-mesa', W, H, gr(`translate(${X} ${Y}) scale(${-E} ${E})`, ela) + (re(110, 417, 512, 18, 8, '#B98A5E') + re(140, 435, 16, 105, 5, '#8A5A3C') + re(574, 435, 16, 105, 5, '#8A5A3C')));
}
