// As ilustrações explicativas de dentro dos artigos, no mesmo estilo das cenas: node cenas-explica.mjs <pasta>
import { P, pende, sil, rad, svg, projeta, alcanca, mult, tela, sala, busto, fio } from './luz.mjs';
const { pessoa, SENT, EMPE, EU, gr, tra, pt, tr, ci, re } = P, W = 800, H = 600;

/* ciclo da procrastinação 1: a tarefa parece enorme. A pilha passa do teto e a sombra dela cobre o Gui */
{
  const E = .98, X = 176, Y = 520, luz = [700, 60, 260], pilha = [['#F2653F', '#C94E30', 494, 250, 0], ['#F7F6EC', '#CFCDBE', 390, 270, 22], ['#7F9F8A', '#5F7F6E', 286, 256, -14], ['#F7C848', '#D9A02E', 182, 274, 16], ['#5B8CA8', '#417591', 78, 252, -6], ['#FC7E5B', '#D65C45', -26, 268, 14]];
  const p = { q: -112, inc: -4 }, ela = gr(`scale(${E})`, pessoa({ cor: EU, ...EMPE, ...p, cab: -26 }));
  svg('e-ciclo-1', W, H, sil('sp', '#0B1518', 9) + rad('esc', luz[0], luz[1], 900, [0, '#FFFFFF'], [.35, '#E3D9C6'], [.7, '#8C9C9C'], [1, '#43595E']) + rad('br', luz[0], luz[1], 420, [0, '#FFE9B8', .7], [.5, '#F7C848', .18], [1, '#F7C848', 0]),
    sala(W, H, 470, '#7FA09A', '#55777A', '#A9C3B8') + mult(W, H, 'esc') + tela(W, H, 'br')
    + `<g filter="url(#sp)" opacity=".62"><path d="M640 545L340 536L-60 552V640H300Z"/></g>`
    + pilha.map(([c, s, y, w, d]) => re(498 + d - w / 2, y - 52, w, 102, 14, s) + re(498 + d - w / 2, y - 52, w - 46, 102, 14, c) + re(498 + d - w / 2 + 26, y - 14, w - 118, 14, 7, s)).join('')
    + gr(`translate(${X} ${Y + 8})`, ela));
}

/* ciclo da procrastinação 2: vem a sensação de bloqueio. A luz e a mesa ficam do outro lado do muro */
{
  const E = 1.5, X = 236, Y = 540, luz = [640, 214], p = { q: -108, inc: 9 };
  // muro: o volume é o mesmo das pastas da cena 1 (duas faces chapadas). Os tijolos são grandes e só as juntas aparecem, um tom abaixo
  const fiada = 474 / 7, juntas = [], juntasLuz = [];
  for (let i = 0; i < 7; i++) { const y = 66 + i * fiada; if (i) { juntas.push(`M358.5 ${y.toFixed(1)}H446`); juntasLuz.push(`M446 ${y.toFixed(1)}H485.5`); } juntas.push(`M${i % 2 ? 386 : 416} ${(y + (i ? 0 : 2.5)).toFixed(1)}V${(y + fiada - (i === 6 ? 2.5 : 0)).toFixed(1)}`); }
  const muro = re(356, 66, 132, 474, 14, '#FC8E6C') + `<path d="M370 66H446V540H370Q356 540 356 526V80Q356 66 370 66Z" fill="#D9573A"/>` + tr(juntas.join(''), '#B9442D', 5) + tr(juntasLuz.join(''), '#E8714F', 5);
  const ela = gr(`scale(${E})`, pende(pessoa({ cor: EU, ...EMPE, ...p, cab: 8, pt: [-14, -56, -26, -6], pf: [12, -58, 8, -6], bf: alcanca(10, p, [68, -168], 39, 1), bt: [-2, 38, 4, 74] }), 24));
  svg('e-ciclo-2', W, H, sil('sp', '#0B1518', 8) + rad('esc', luz[0], luz[1], 800, [0, '#FFFFFF'], [.35, '#E3D9C6'], [.7, '#8C9C9C'], [1, '#43595E']) + rad('br', luz[0], luz[1], 260, [0, '#FFF1C4', .9], [.45, '#F7C848', .3], [1, '#F7C848', 0]),
    sala(W, H, 480, '#7FA09A', '#55777A', '#A9C3B8')
    + re(536, 398, 230, 14, 6, '#B98A5E') + re(556, 410, 14, 130, 5, '#8A5A3C') + re(734, 410, 14, 130, 5, '#8A5A3C') + re(584, 384, 96, 14, 4, '#F7F6EC') + re(592, 372, 84, 12, 4, '#C1D3BC')
    + mult(W, H, 'esc') + tela(W, H, 'br') + pt('M604 190H676L700 254H580Z', '#FFE28A') + re(636, 252, 8, 0, 0, '#243336') + tr('M640 -10V190', '#243336', 6)
    + `<g filter="url(#sp)" opacity=".6"><path d="M356 60H-40V640H300L356 540Z"/></g>` + muro
    + `<g filter="url(#sp)" opacity=".5"><ellipse cx="${X - 20}" cy="${Y}" rx="86" ry="10"/></g>` + gr(`translate(${X} ${Y})`, ela));
}

/* ciclo da procrastinação 3: a culpa aumenta. A pedra pesa nas costas e a sombra dobra de tamanho */
{
  const E = 1.6, X = 360, Y = 526, luz = [130, 90, 230], p = { q: -92, inc: 60 };
  const pedra = gr('translate(2 -180) scale(1.28)', pt('M-52 24L-58 -14L-30 -46L16 -50L52 -22L56 18L20 40L-24 42Z', '#F2653F') + pt('M-58 -14L-30 -46L16 -50L-8 -14Z', '#FF9A7A') + pt('M16 -50L52 -22L56 18L22 2L-8 -14Z', '#D9573A') + pt('M56 18L20 40L-24 42L22 2Z', '#B5432C'));
  const quem = pedra + pende(pessoa({ cor: EU, ...EMPE, ...p, cab: 6, pt: [-2, -50, -26, -6], pf: [28, -56, 16, -6], bf: alcanca(10, p, [74, -50], 39, -1), bt: alcanca(-8, p, [60, -48], 39, -1) }), 34), ela = gr(`scale(${E})`, quem);
  svg('e-ciclo-3', W, H, sil('sp', '#0B1518', 8) + rad('esc', luz[0], luz[1], 860, [0, '#FFFFFF'], [.35, '#E3D9C6'], [.7, '#8C9C9C'], [1, '#43595E']) + rad('br', luz[0], luz[1], 360, [0, '#FFE9B8', .7], [.5, '#F7C848', .18], [1, '#F7C848', 0]),
    sala(W, H, 480, '#7FA09A', '#55777A', '#A9C3B8') + projeta('so', ela, luz, { x: X, y: Y, parede: 480, longe: 130, op: .5, cor: '#14272B', borra: 5 })
    + mult(W, H, 'esc') + tela(W, H, 'br') + gr(`translate(${X} ${Y})`, ela));
}

/* ciclo da procrastinação 4: e o ciclo se repete. As duas setas viram uma roda, e o Gui anda dentro dela sem sair do lugar */
{
  const E = 1.2, R = 214, cx = 400, cy = 300, g = Math.PI / 180, no = (a, r = R) => `${(cx + r * Math.cos(a * g)).toFixed(1)} ${(cy + r * Math.sin(a * g)).toFixed(1)}`;
  const arco = (a, b, c) => `<path d="M${no(a)}A${R} ${R} 0 0 1 ${no(b)}" fill="none" stroke="${c}" stroke-width="40"/>`, ponta = (a, c) => pt(`M${no(a, R - 46)}L${no(a, R + 46)}L${no(a + 20)}Z`, c);
  const p = { q: -108, inc: 8 }, ela = gr(`scale(${E})`, pende(pessoa({ cor: EU, ...EMPE, ...p, cab: 8, pt: [-22, -58, -44, -14, 24], pf: [26, -60, 32, -8], bf: [-8, 38, 8, 74], bt: [12, 36, 34, 66] }), 14));
  const roda = arco(20, 178, '#F2653F') + ponta(178, '#F2653F') + arco(200, 358, '#F7C848') + ponta(358, '#F7C848');
  svg('e-ciclo-4', W, H, sil('sp', '#0B1518', 8) + rad('esc', cx, 220, 620, [0, '#FFFFFF'], [.35, '#E3D9C6'], [.7, '#8C9C9C'], [1, '#43595E']) + rad('br', cx, 230, 230, [0, '#FFF1C4', .55], [1, '#F7C848', 0]),
    sala(W, H, 480, '#7FA09A', '#55777A', '#A9C3B8') + mult(W, H, 'esc') + tela(W, H, 'br')
    + `<g filter="url(#sp)" opacity=".5"><ellipse cx="${cx}" cy="540" rx="190" ry="13"/></g>` + `<g filter="url(#sp)" opacity=".28" transform="translate(26 14)">${roda}</g>` + roda
    + gr(`translate(${cx - 4} ${cy + R - 21})`, ela));
}

/* o cérebro e a motivação: o cérebro nasce da cabeça do personagem (círculo de raio 23) e só usa círculos.
   Os gomos acompanham a curva do crânio com folga igual em toda a volta, e a orelha (raio 5) fica por cima. */
{
  const L = 800, luz = [694, 176], T = 'translate(398.5 348.2) scale(6.7)';
  const R = 12.2, g = 6.4, cyc = -7.6, ang = [184, 218, 252, 286, 320, 354].map((d) => d * Math.PI / 180);
  const gomos = [...ang.map((t) => [R * Math.cos(t), cyc + R * Math.sin(t), g]), [-5.4, cyc + 1.6, 5.4], [5.4, cyc + 1.6, 5.4], [0, cyc - 3, 7]];
  const bola = (d, c) => gomos.map(([x, y, r]) => `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r + d}" fill="${c}"/>`).join('');
  // sulco: sai do encontro de dois gomos e segue a borda de um deles para dentro, ora de um lado, ora do outro
  const arcoG = ([x, y], [cx, cy, r], ds) => { const a = Math.atan2(y - cy, x - cx) + ds; return `M${x.toFixed(2)} ${y.toFixed(2)}A${r} ${r} 0 0 ${ds > 0 ? 1 : 0} ${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`; };
  const sulco = ang.slice(1).map((t, k) => { const m = (t + ang[k]) / 2, d = (t - ang[k]) / 2, h = R * Math.sin(d), q = R * Math.cos(d) + Math.sqrt(g * g - h * h), par = k % 2 === 0; return arcoG([q * Math.cos(m), cyc + q * Math.sin(m)], gomos[par ? k : k + 1], (par ? 1 : -1) * [.95, 1.15, .9, 1.1, 1.15][k]); }).join('')
    + arcoG([0, cyc + 1.6], [5.4, cyc + 1.6, 5.4], 1.1) + `M0 ${cyc + 1.6}V${cyc + 2.2}`;
  const cerebro = `<g transform="${T}">${bola(.75, '#4A2A22')}${bola(0, '#FC7E5B')}<path d="${sulco}" fill="none" stroke="#4A2A22" stroke-width="1.15" stroke-linecap="round"/><circle cx="-5" cy="4" r="5" fill="#B98A5E"/></g>`;
  const quem = busto(EU, 372, 428, 6.7, 1);
  svg('e-cerebro', L, L, sil('sp', '#8A4A14', 13) + rad('esc', luz[0], luz[1], 950, [0, '#FFFFFF'], [.45, '#F6DDB4'], [1, '#A8653A']) + rad('br', luz[0], luz[1], 330, [0, '#FFF6D8', .85], [.4, '#FFE28A', .3], [1, '#FFE28A', 0]),
    re(0, 0, L, L, 0, '#F7C065') + `<g filter="url(#sp)" opacity=".5" transform="translate(-46 26)">${quem}</g>` + quem + cerebro + mult(L, L, 'esc') + tela(L, L, 'br')
    + pt(`M${luz[0]} ${luz[1] - 62}Q${luz[0] + 9} ${luz[1] - 9} ${luz[0] + 62} ${luz[1]}Q${luz[0] + 9} ${luz[1] + 9} ${luz[0]} ${luz[1] + 62}Q${luz[0] - 9} ${luz[1] + 9} ${luz[0] - 62} ${luz[1]}Q${luz[0] - 9} ${luz[1] - 9} ${luz[0]} ${luz[1] - 62}Z`, '#FFFBEA'));
}
