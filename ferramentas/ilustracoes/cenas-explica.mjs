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
  // muro visto de perfil: só aparece a espessura dele, sem face lateral. Fiada sim, fiada não: um tijolo atravessado, depois duas cabeças de tijolo
  const T = ['#FC7E5B', '#F2653F', '#F77350'], LM = 112, HF = 34, RT = 5; // o rejunte recua o raio do tijolo em todos os lados: quem desenha a borda do muro são os tijolos
  let muro = re(358 + RT, 68 + RT, LM - 4 - 2 * RT, 14 * HF - 4 - 2 * RT, 0, '#B9442D');
  for (let i = 0; i < 14; i++) { const y = 68 + i * HF, h = HF - 4, c = (n) => T[(i * 2 + n) % 3]; muro += i % 2 ? re(358, y, LM / 2 - 4, h, RT, c(0)) + re(358 + LM / 2, y, LM / 2 - 4, h, RT, c(1)) : re(358, y, LM - 4, h, RT, c(0)); }
  const ela = gr(`scale(${E})`, pende(pessoa({ cor: EU, ...EMPE, ...p, cab: 8, pt: [-14, -56, -26, -6], pf: [12, -58, 8, -6], bf: alcanca(10, p, [68, -168], 39, 1), bt: [-2, 38, 4, 74] }), 24));
  svg('e-ciclo-2', W, H, sil('sp', '#0B1518', 8) + rad('esc', luz[0], luz[1], 800, [0, '#FFFFFF'], [.35, '#E3D9C6'], [.7, '#8C9C9C'], [1, '#43595E']) + rad('br', luz[0], luz[1], 260, [0, '#FFF1C4', .9], [.45, '#F7C848', .3], [1, '#F7C848', 0]),
    sala(W, H, 480, '#7FA09A', '#55777A', '#A9C3B8')
    + re(536, 398, 230, 14, 6, '#B98A5E') + re(556, 410, 14, 130, 5, '#8A5A3C') + re(734, 410, 14, 130, 5, '#8A5A3C') + re(584, 384, 96, 14, 4, '#F7F6EC') + re(592, 372, 84, 12, 4, '#C1D3BC')
    + muro + mult(W, H, 'esc') + tela(W, H, 'br') + pt('M604 190H676L700 254H580Z', '#FFE28A') + re(636, 252, 8, 0, 0, '#243336') + tr('M640 -10V190', '#243336', 6)
    + `<g filter="url(#sp)" opacity=".6"><path d="M350 60H-40V640H296L350 540Z"/></g>`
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

/* o cérebro e a motivação: a linha acende perto do estímulo e vai apagando para trás.
   Desenhado para o crânio do personagem: o círculo da cabeça (centro C, raio 154), sem contar o cabelo. Os gomos correm por dentro do círculo com folga igual,
   a base da frente para na linha dos olhos, o cerebelo fecha a nuca. Ele passa na frente de tudo, inclusive da orelha. Só linha, sem preenchimento: o contraste vem da sombra macia que o topete faz na testa. */
{
  const L = 800, luz = [694, 176], C = [398, 304], W = 7.6, quem = busto(EU, 372, 428, 6.7, 1);
  // gomos [x, y, raio] no sentido do relógio, a partir da nuca
  const gomos = [[294, 326, 44], [318, 278, 44], [364, 248, 43], [421, 246, 43], [471, 272, 43], [499, 316, 41], [456, 336, 39], [406, 348, 42], [350, 350, 43]], cerebelo = [309, 372, 35];
  const bola = ([x, y, r], d, c) => `<circle cx="${x}" cy="${y}" r="${r + d}" fill="${c}"/>`;
  // sulco: sai do encontro de dois gomos vizinhos e segue a borda de um deles para dentro
  const encontro = ([x0, y0, r0], [x1, y1, r1]) => { const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), a = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h = Math.sqrt(r0 * r0 - a * a), P = [1, -1].map((k) => [x0 + (a * dx - k * h * dy) / d, y0 + (a * dy + k * h * dx) / d]); return P.sort((p, q) => Math.hypot(q[0] - C[0], q[1] - C[1]) - Math.hypot(p[0] - C[0], p[1] - C[1]))[0]; };
  const sulco = (k, lado, abre) => { const n = (k + 1) % gomos.length, [x, y] = encontro(gomos[k], gomos[n]), [cx, cy, r] = gomos[lado > 0 ? k : n], a = Math.atan2(y - cy, x - cx) + lado * abre; return `M${x.toFixed(1)} ${y.toFixed(1)}A${r} ${r} 0 0 ${lado > 0 ? 1 : 0} ${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; };
  const dobras = sulco(0, 1, 1.05) + sulco(1, -1, 1.1) + sulco(2, 1, 1.35) + sulco(3, -1, 1) + sulco(4, 1, .85) + sulco(5, -1, 1) + sulco(6, 1, 1) + sulco(7, -1, 1.05) + 'M346 304C358 318 380 318 392 304C402 291 420 291 430 304';
  const traco = `<mask id="linha" maskUnits="userSpaceOnUse" x="0" y="0" width="${L}" height="${L}">${bola(cerebelo, W / 2, '#fff') + bola(cerebelo, -W / 2, '#000')}${gomos.map((c) => bola(c, W / 2, '#fff')).join('') + gomos.map((c) => bola(c, -W / 2, '#000')).join('')}<ellipse cx="398" cy="300" rx="96" ry="52" fill="#000"/><path d="${dobras}" fill="none" stroke="#fff" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"/></mask>`;
  const linha = `<g mask="url(#linha)"><rect width="${L}" height="${L}" fill="url(#ac)"/></g>`;
  svg('e-cerebro', L, L, sil('sp', '#8A4A14', 13) + sil('pen', '#FFFFFF', 0) + rad('esc', luz[0], luz[1], 950, [0, '#FFFFFF'], [.45, '#F6DDB4'], [1, '#A8653A']) + rad('br', luz[0], luz[1], 330, [0, '#FFF6D8', .85], [.4, '#FFE28A', .3], [1, '#FFE28A', 0])
    + rad('ac', 540, 270, 300, [0, '#FFFBEA'], [.4, '#FFE28A'], [.72, '#FFB070'], [1, '#F2805C']) + rad('pn', 430, 225, 220, [0, '#AE8064'], [.4, '#B98C6E'], [.74, '#EAD6C4'], [1, '#FFFFFF']) + traco,
    re(0, 0, L, L, 0, '#F7C065') + `<g filter="url(#sp)" opacity=".5" transform="translate(-46 26)">${quem}</g>` + quem + mult(L, L, 'esc')
    + `<mask id="so" maskUnits="userSpaceOnUse" x="0" y="0" width="${L}" height="${L}"><g filter="url(#pen)">${quem}</g></mask><rect width="${L}" height="${L}" fill="url(#pn)" mask="url(#so)" style="mix-blend-mode:multiply"/>` + tela(L, L, 'br')
    + `<g filter="url(#b10)" opacity=".6">${linha}</g>` + linha
    + pt(`M${luz[0]} ${luz[1] - 62}Q${luz[0] + 9} ${luz[1] - 9} ${luz[0] + 62} ${luz[1]}Q${luz[0] + 9} ${luz[1] + 9} ${luz[0]} ${luz[1] + 62}Q${luz[0] - 9} ${luz[1] + 9} ${luz[0] - 62} ${luz[1]}Q${luz[0] - 9} ${luz[1] - 9} ${luz[0]} ${luz[1] - 62}Z`, '#FFFBEA'));
}
