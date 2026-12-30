// Cenas da matéria dos mitos. node cenas-mitos.mjs <pasta>
import { Q, P, sil, contra, rad, svg, recorte, cai, alcanca, projeta, opcoes, mult, tela, poltrona, vaso, monstera, sala, no, pontos, busto, fio } from './luz.mjs';
const { pessoa, CABECA, SENT, EMPE, LUANA, EU, CINCO, gr, tra, pt, tr, ci, re, el } = P;

/* abertura: Luana na cama, reclinada, no escuro, só com a luz do celular */
{
  const X = 1204, Y = 652, E = 3.3, fx = X - 52 * E, fy = Y - 84 * E;
  const cel = gr(tra(60, -72, 1, 27), re(-4, -20, 8, 40, 3, '#1E1F22') + re(-5.4, -17, 3, 34, 1.2, '#FFF9EA'));
  const pose = { cor: { ...LUANA, calca: 'none', calca2: 'none' }, q: 0, inc: -9, cab: 24, bt: [14, 35, 43, 10], bf: [18, 34, 47, 14], frente: cel };
  const bal = (x, y, s, o, inv) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${pt(inv ? 'M22 0H138A22 22 0 0 1 160 22V54A22 22 0 0 1 138 76H6A6 6 0 0 1 0 70V22A22 22 0 0 1 22 0Z' : 'M22 0H138A22 22 0 0 1 160 22V70A6 6 0 0 1 154 76H22A22 22 0 0 1 0 54V22A22 22 0 0 1 22 0Z', '#F7F6EC')}${re(24, 22, 106, 9, 4.5, '#CDD0C0')}${re(24, 43, 68, 9, 4.5, '#CDD0C0')}</g>`;
  const janela = re(196, 70, 268, 292, 10, '#8A7F78') + re(210, 84, 240, 264, 4, '#31456B') + ci(262, 150, 2.6, '#F7F6EC') + ci(300, 226, 2, '#F7F6EC') + ci(418, 236, 2.4, '#F7F6EC') + re(326, 84, 8, 264, 0, '#8A7F78') + re(182, 356, 296, 16, 8, '#A3958B');
  // monstera embaixo da janela: [x, y de onde a folha nasce, giro, tamanho, metade clara, metade escura]
  const V = '#C1D3BC', M = '#8FAE97', D = '#5F7F6E', planta = monstera([[-84, -250, 62, .74, M, D], [74, -276, -46, .76, M, D], [-14, -340, 10, .74, V, M], [116, -186, -74, .72, V, M], [-74, -164, 48, .84, V, M], [40, -178, -20, .84, V, M]]);
  svg('noite', 1600, 900, sil('sp', '#0B1318', 9) + rad('esc', fx, fy, 1000, [0, '#FFF4E2'], [.16, '#E8CDBE'], [.36, '#8E85A0'], [.62, '#465270'], [1, '#1D2838']) + rad('br', fx, fy, 380, [0, '#FFE4B8', .6], [.35, '#F2B08A', .2], [1, '#F2926B', 0]),
    sala(1600, 900, 790, '#5B7A7C', '#4A5F63', '#7F9F8A') + janela
    + projeta('pl', planta, [fx, fy, 420], { x: 330, y: 822, parede: 790, longe: 62, op: .5, cor: '#0B1318', borra: 6 }) + gr('translate(330 822)', planta)
    + `<g opacity=".6" transform="translate(205 24)"><g filter="url(#sp)">${gr(`translate(${X} ${Y}) scale(${-E * 1.06} ${E * 1.06})`, cai(pessoa(pose), -13))}</g></g>`
    + re(1476, 320, 60, 504, 26, '#8A5A3C') + re(640, 750, 880, 62, 12, '#8A5A3C') + re(668, 806, 22, 40, 6, '#6B4C33') + re(1470, 806, 22, 40, 6, '#6B4C33')
    + re(700, 672, 794, 92, 30, '#F7F6EC')
    + gr('rotate(7 1410 540)', re(1356, 384, 112, 308, 50, '#ABBEA8')) + gr('rotate(12 1330 560)', re(1284, 420, 106, 270, 48, '#F7F6EC'))
    + gr(`translate(${X} ${Y}) scale(${-E} ${E})`, cai(pessoa(pose), -13))
    + pt('M1262 764C1272 700 1258 634 1222 606C1160 572 1076 508 1004 500C944 498 902 566 860 626C826 664 720 664 662 676C634 684 626 720 628 764C630 800 640 806 668 806H1226C1252 806 1260 790 1262 764Z', '#76608F')
    + pt('M1262 764C1272 700 1258 634 1222 606C1206 597 1190 588 1174 578C1196 640 1196 720 1186 806H1226C1252 806 1260 790 1262 764Z', '#9C86B4')
    + tr('M1004 500C1010 590 962 690 900 750', '#634E7C', 5) + tr('M1062 526C1080 610 1062 700 1030 762', '#634E7C', 5) + tr('M822 652C800 690 776 720 744 742', '#634E7C', 5)
    + mult(1600, 900, 'esc') + tela(1600, 900, 'br')
    + pt('M398 128A26 26 0 1 1 370 164A22 22 0 0 0 398 128Z', '#E9E6D2')
    + bal(800, 214, 1.05, .95) + bal(676, 118, .8, .5, 1) + bal(872, 62, .56, .28));
  recorte('mulher-reclinada-celular', 1600, 900, gr(`translate(${X} ${Y}) scale(${-E} ${E})`, cai(pessoa(pose), -13)));
}
/* mito 1: ela trabalha tranquila e a sombra dela ergue uma pedra. O processo está em SOMBRA.md */
{
  const pose = { cor: LUANA, ...SENT, pf: [50, -58, 50, -6], pt: [40, -58, 36, -6], inc: 3, cab: 4, bf: [12, 36, 56, 32], bt: [16, 34, 60, 30] };
  const luzes = sil('ch', '#3A1A22', 6) + rad('esc', 420, 620, 1350, [0, '#FFF9EC'], [.3, '#FFE2BC'], [.62, '#E39A78'], [1, '#8A4350']) + rad('br', 356, 640, 520, [0, '#FFF3C9', .75], [.35, '#FFD98F', .3], [1, '#F7C848', 0]);
  const sentada = (re(-26, -50, 52, 9, 4, '#8A5A3C') + re(-30, -128, 9, 84, 4.5, '#8A5A3C') + re(-22, -44, 6, 44, 3, '#7A4A30') + re(16, -44, 6, 44, 3, '#7A4A30') + pessoa(pose));
  const LW = Q.w || 1600, LH = Q.h || 1120; // quadro mais largo, quando a cena divide o espaço com um título
  const cena = (sombra, rodape) => sala(LW, LH, rodape, '#F8D9B4', '#C97F5E', '#FBE7DC')
    + sombra
    + `<g filter="url(#ch)" opacity=".45"><ellipse cx="560" cy="1040" rx="360" ry="20"/></g>`
    + gr('translate(640 1036) scale(-2.75 2.75)', sentada)
    + (re(110, 776, 470, 24, 12, '#B98A5E') + re(150, 800, 20, 236, 6, '#8A5A3C') + re(520, 800, 20, 236, 6, '#8A5A3C')
      + re(164, 752, 104, 13, 3, '#FC7E5B') + re(170, 764, 98, 13, 3, '#F7F6EC') + re(172, 740, 88, 13, 3, '#7F9F8A')
      + tr('M214 738V548L268 486', '#243336', 11) + pt('M246 452L322 510L286 556L206 500Z', '#243336') + re(330, 764, 112, 11, 4, '#243336') + pt('M334 768L302 660H314L346 766Z', '#3E565A'))
    + `<ellipse cx="304" cy="536" rx="30" ry="13" transform="rotate(-50 304 536)" fill="#FFF6DE"/>`
    + mult(LW, LH, 'esc') + tela(LW, LH, 'br');
  recorte('mulher-no-computador', 1600, 1120, gr('translate(640 1036) scale(-2.75 2.75)', (pessoa(pose))));
  const larga = pt('M-250 60L-204 -62L-92 -124L70 -110L166 -28L184 66L104 112L-110 124L-216 106Z', '#243336') + pt('M-204 -62L-92 -124L-40 -20L-150 26Z', '#5F787C') + pt('M-40 -20L70 -110L166 -28L40 30Z', '#5F787C');
  // a sombra natural dela, da cadeira ao cabelo, só que com os braços para cima e a pedra.
  // angulo = quanto a luz vem de lado: 0 é a lâmpada bem na frente dela, 90 é rente à parede. A pedra cresce junto com a sombra.
  // distancia = da cadeira até a parede, em centímetros (5 unidades da cena são 1 cm): mais longe, a parede recua, aparece mais chão, e a sombra anda, cresce e desfoca.
  // VISTA é a câmera, a 1175 da pessoa: tudo o que está na parede encolhe para o ponto de fuga (800, 400)
  const alto = { q: pose.q, inc: 3 }, L9 = [304, 536, 336 / Math.tan((opcoes.angulo ?? 45) * Math.PI / 180)], longe = (opcoes.distancia ?? 65) * 5, K9 = (L9[2] + longe) / L9[2], VISTA = [800, 400, (1175 + 150) / (1175 + longe)], naVista = (v, i) => VISTA[i] + (v - VISTA[i]) * VISTA[2], CM = 1 / .55;
  // a âncora da pedra é o centro do crânio (o círculo da cabeça). pedraX: centímetros para a direita na parede; pedraY: centímetros para cima.
  const giro = pose.inc * Math.PI / 180, cranio = [4 * Math.cos(giro) + 126 * Math.sin(giro), pose.q + 4 * Math.sin(giro) - 126 * Math.cos(giro)];
  // escala do modelo original da pedra (larga), que tem o meio em x = -33; o giro é em torno desse meio, positivo no sentido do relógio
  const eX = opcoes.pedraEscalaX ?? 0.5, eY = opcoes.pedraEscalaY ?? 0.5, gP = -(opcoes.pedraGira ?? -5.5) * Math.PI / 180;
  const ondePedra = `translate(${(cranio[0] - (opcoes.pedraX ?? 0) * CM - 33 * eX * Math.cos(gP)).toFixed(2)} ${(cranio[1] - (opcoes.pedraY ?? 61) * CM - 33 * eX * Math.sin(gP)).toFixed(2)}) rotate(${(gP * 180 / Math.PI).toFixed(2)}) scale(${-eX} ${eY})`;
  // na sombra não tem mão: o antebraço sai do cotovelo inclinado para dentro (antebracoInclina, em graus) e entra por baixo da pedra, até a ponta redonda da manga sumir
  const TOMBA = -(opcoes.antebracoInclina ?? 6) * Math.PI / 180, ate = (b, lado) => { const t = lado * TOMBA + alto.inc * -Math.PI / 180, L = (opcoes.antebracoComprimento ?? 45) * CM; return [b[0], b[1], b[0] + L * Math.sin(t), b[1] - L * Math.cos(t)]; };
  const semMao = (g) => g.replace(/<circle cx="[-\d.]+" cy="[-\d.]+" r="10" fill="#\w+"><\/circle>(?=<path d="M[-\d. ]+L[-\d. ]+L[-\d. ]+" fill="none" stroke="#\w+" stroke-width="21")/g, '');
  const levanta = gr(ondePedra, larga) + ci(19, -156, 14, '#243336') + sentada.replace(pessoa(pose), semMao(pessoa({ ...pose, bf: ate(alcanca(10, alto, [66, -231], 62, 1), 1), bt: ate(alcanca(-8, alto, [-52, -234], 62, -1), -1) })));
  const facetas = `<g opacity=".3" filter="url(#b4)">${gr(`translate(${naVista(L9[0] + (640 - L9[0]) * K9, 0)} ${naVista(L9[1] + (1036 - L9[1]) * K9, 1)}) scale(${-2.75 * K9 * VISTA[2]} ${2.75 * K9 * VISTA[2]})`, gr(ondePedra, pt('M-204 -62L-92 -124L-40 -20L-150 26Z', '#C9724F') + pt('M-40 -20L70 -110L166 -28L40 30Z', '#C9724F')))}</g>`;
  const erguida = projeta('erg', gr('scale(-2.75 2.75)', levanta), L9, { x: 640, y: 1036, parede: 964, longe, op: .84, cor: '#6A2F35', borra: 4 * Math.sqrt(longe / 150), vista: VISTA }) + facetas;
  const RODAPE = naVista(964, 1);
  svg('sombra', LW, LH, luzes, cena(erguida, RODAPE), .5);
  // o processo, uma etapa por quadro: a pessoa, o gesto, a projeção, a cor e a luz
  const T = 'translate(640 1036) scale(-2.75 2.75)', noQuadro = (x, y) => [640 - 2.75 * x, 1036 + 2.75 * y], [cx, cy] = noQuadro(...cranio), [px, py] = noQuadro(cranio[0] - (opcoes.pedraX ?? 0) * CM, cranio[1] - (opcoes.pedraY ?? 61) * CM);
  const vazia = re(0, 0, 1600, 1120, 0, '#F3C9A0') + re(0, RODAPE, 1600, 400, 0, '#D08E6C') + re(0, RODAPE - 10, 1600, 12, 0, '#FBE7DC');
  const naParede = (id, cor) => projeta(id, gr('scale(-2.75 2.75)', levanta), L9, { x: 640, y: 1036, parede: 964, longe, op: 1, cor, borra: 0, vista: VISTA });
  const raio = (x, y) => { const fx = naVista(L9[0] + (x - L9[0]) * K9, 0), fy = naVista(L9[1] + (y - L9[1]) * K9, 1); return `<path d="M${L9[0]} ${L9[1]}L${fx.toFixed(1)} ${fy.toFixed(1)}" stroke="#FFF6DE" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round" fill="none"/>`; };
  const etapas = [vazia + gr(T, sentada), vazia + gr(T, levanta) + `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}" stroke="#F7C848" stroke-width="7" stroke-dasharray="2 18" stroke-linecap="round" fill="none"/>` + ci(cx, cy, 17, '#F7C848') + ci(px, py, 17, '#F7C848'),
    vazia + naParede('ec') + raio(...noQuadro(66, -100)) + raio(cx, cy) + ci(L9[0], L9[1], 22, '#FFF6DE') + gr(T, sentada), vazia + naParede('eu', '#6A2F35') + gr(T, sentada), cena(erguida, RODAPE)];
  svg('sombra-passos', 1728, 281, luzes, etapas.map((c, i) => `<svg x="${i * 350.5}" y="0" width="326" height="281" viewBox="180 0 1300 1120">${c}</svg>`).join(''), 0);
}
/* cabeças: a linha embaraçada e os pontos em ordem */
{
  const D = { ...EU, cabelo: '#4A2A20' }, d = no(446, 236, 76, 32, 91, [372, 250, 82, -20]), linha = 'M-20 118C50 90 80 194 160 172C240 150 290 270 372 250' + d.slice(d.indexOf('Q'));
  svg('tdah', 800, 800, sil('sp', '#7A2A1C', 12) + rad('esc', 200, 200, 950, [0, '#FFFFFF'], [.45, '#F3C9B4'], [1, '#9A4A48']),
    re(0, 0, 800, 800, 0, '#FC7E5B') + `<g filter="url(#sp)" opacity=".5" transform="translate(54 34)">${busto(D, 415, 405, 6.7, -1)}</g>` + busto(D, 415, 405, 6.7, -1) + mult(800, 800, 'esc') + fio(linha, '#FFE9A8', 5.5));
  svg('tea', 800, 800, sil('sp', '#2F4A3E', 12) + rad('esc', 620, 180, 950, [0, '#FFFFFF'], [.45, '#C9DACB'], [1, '#4E6B70']),
    re(0, 0, 800, 800, 0, '#ABBEA8') + `<g filter="url(#sp)" opacity=".5" transform="translate(-54 34)">${busto(CINCO, 385, 405, 6.7, 1)}</g>` + busto(CINCO, 385, 405, 6.7, 1) + mult(800, 800, 'esc') + `<circle cx="440" cy="196" r="28" fill="#F7C848" opacity=".7" filter="url(#b10)"/>` + pontos(400, 216, 92, 20, '#F7F6EC', [440, 196]) + '<circle cx="440" cy="196" r="9.5" fill="#F7C848"/>');
  recorte('busto-tdah', 800, 800, busto(D, 415, 405, 6.7, -1) + fio(d.replace(/^M[^Q]*Q\S+ (\S+) ([^Q]+)/, 'M$1 $2'), '#FFE9A8', 5.5));
  recorte('busto-tea', 800, 800, busto(CINCO, 385, 405, 6.7, 1) + pontos(400, 216, 92, 20, '#F7F6EC', [440, 196]) + '<circle cx="440" cy="196" r="9.5" fill="#F7C848"/>');
}
/* as duas coisas na mesma pessoa, com o mesmo peso */
{
  const d = no(968, 250, 80, 32, 91, [890, 262, 86, -22]), linha = 'M-20 92C130 60 220 176 390 168C560 160 640 96 730 178C772 216 804 284 890 262' + d.slice(d.indexOf('Q'));
  svg('juntas', 1600, 900, sil('sp', '#241C40', 14) + rad('esc', 760, 160, 1250, [0, '#FFFFFF'], [.4, '#C6B5DA'], [1, '#3A3560']),
    re(0, 0, 1600, 900, 0, '#8F78A8') + `<g filter="url(#sp)" opacity=".5" transform="translate(66 40)">${busto(LUANA, 1060, 470, 7.1, -1)}</g>` + busto(LUANA, 1060, 470, 7.1, -1) + mult(1600, 900, 'esc') + pontos(1172, 284, 94, 21, '#B5D3AE', [1193, 263]) + '<circle cx="1193" cy="263" r="26" fill="#A9DDA0" opacity=".7" filter="url(#b10)"/><circle cx="1193" cy="263" r="10.5" fill="#D6F2CB"/>' + fio(linha, '#FF8A66', 5.5));
  recorte('busto-tdah-e-tea', 1600, 900, busto(LUANA, 1060, 470, 7.1, -1) + pontos(1172, 284, 94, 21, '#B5D3AE', [1193, 263]) + '<circle cx="1193" cy="263" r="10.5" fill="#D6F2CB"/>' + fio(d.replace(/^M[^Q]*Q\S+ (\S+) ([^Q]+)/, 'M$1 $2'), '#FF8A66', 5.5));
}
/* em resumo: parada diante da porta; do outro lado, uma poltrona vaga no fim da tarde. A luz sai do vão, do tamanho do vão */
{
  const X = 742, Y = 852, E = 2.2, pose = { cor: LUANA, ...EMPE, pt: [-9, -58, -13, -6], pf: [10, -58, 11, -6], q: -112, inc: 1, cab: -7, bf: [5, 38, 9, 75], bt: [-6, 38, -5, 75] };
  const x1 = 930, x2 = 1160, y1 = 190, y2 = 722;
  svg('porta', 1600, 900, contra('cv', 1, -.12, 5, '#101A22', .8, '-200" y="-340" width="400" height="420') + sil('sp', '#070C0E', 5) + rad('esc', 1045, 470, 1000, [0, '#FFEBD0'], [.2, '#A79C94'], [.48, '#4E5C66'], [1, '#18242B'])
    + `<linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0C4"/><stop offset=".6" stop-color="#FBCB93"/><stop offset="1" stop-color="#F5A078"/></linearGradient><linearGradient id="f" gradientUnits="userSpaceOnUse" x1="1040" y1="722" x2="700" y2="910"><stop offset="0" stop-color="#FFD9A0"/><stop offset=".55" stop-color="#D98A66" stop-opacity=".75"/><stop offset="1" stop-color="#8A4A3C" stop-opacity=".35"/></linearGradient><linearGradient id="fo" x1="0" x2="1"><stop offset="0" stop-color="#B9794F"/><stop offset="1" stop-color="#5E3A2C"/></linearGradient><clipPath id="vao"><rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}"/></clipPath>`,
    sala(1600, 900, y2, '#5B7A7C', '#3E565A', '#7F9F8A') + mult(1600, 900, 'esc')
    + `<rect x="${x1 - 26}" y="${y1 - 26}" width="${x2 - x1 + 52}" height="${y2 - y1 + 26}" fill="#FFC98A" opacity=".55" filter="url(#b40)"/>`
    + `<path d="M${x1 - 24} ${y1 - 24}H${x2 + 24}V${y2}H${x1 - 24}Z" fill="#8A5A3C"/><path d="M${x1 - 7} ${y1 - 7}H${x2 + 7}V${y2}H${x1 - 7}Z" fill="#E8A877"/>`
    + `<g clip-path="url(#vao)"><rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="url(#v)"/><rect x="${x1}" y="684" width="${x2 - x1}" height="40" fill="#E58A66"/>`
    + `<g opacity=".92">${gr('translate(1016 706) scale(1.5)', poltrona('#E8704E', '#D65E3E', 0) + poltrona('#E8704E', '#D65E3E', 1))}${vaso(1132, 704, 1.5, '#C9724F')}</g><rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="#FFD9A0" opacity=".26"/></g>`
    + `<path d="M${x1} ${y2}H${x2}L1010 900H430Z" fill="url(#f)"/>`
    + pt(`M${x2} ${y1}L1312 140V778L${x2} ${y2}Z`, 'url(#fo)') + pt(`M${x2} ${y1}L${x2 + 7} ${y1 - 2.3}V${y2 + 2.6}L${x2} ${y2}Z`, '#FFE3B0') + pt('M1206 322C1206 288 1226 262 1248 258C1270 256 1282 280 1282 318V382L1242 375C1220 371 1206 352 1206 322Z', '#E9D9C2') + ci(1290, 470, 9, '#F7C848')
    + `<g filter="url(#sp)" opacity=".7" transform="translate(${X} ${Y - 4}) skewX(-58) scale(1 -.4)">${gr(`scale(${E})`, pessoa(pose))}</g>`
    + gr(`translate(${X} ${Y}) scale(${E})`, `<g filter="url(#cv)">${pessoa(pose)}</g>`));
  recorte('mulher-em-pe', 1600, 900, gr(`translate(${X} ${Y}) scale(${E})`, (pessoa(pose))));
}
