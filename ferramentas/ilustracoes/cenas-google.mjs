/* As aberturas de Avaliação, Psicoterapia, Psiquiatria e Tutoria no formato do primeiro bloco do CTA: a cena que já abria cada página, em quadrado, com luz, sombra, grão e a mesma animação.
   Cada cena é uma função de s, de 0 (a página abriu) a 1 (a cena terminou). Uso: node cenas-servicos.mjs <pasta> [quadros por segundo] grava os quadros em SVG; sem o segundo número, só o último de cada cena.
   ferramentas/abertura-servicos.mjs filma os quadros e grava vídeo e imagens em public/img. */
import { mkdirSync } from 'node:fs';
import { P, sil, rad, svg, projeta, ilumina, acende, vaso, poltrona, mult, tela, no, fio, pontos } from './luz.mjs';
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

/* a porta segue a régua da animação de Serviços: a pessoa em pé tem 1,70 m, e a porta, 2,10 por 1,08 m. x = onde começa o vão; e = tamanho das pessoas da cena */
const portaDe = (x, chao, e) => { const m = 288 * e / 1.86, k = e / 1.86, l = 1.08 * m, h = 2.1 * m; return { l, moldura: [x - 20 * k, chao - h - 20 * k, l + 40 * k, h + 20 * k], d: re(x - 20 * k, chao - h - 20 * k, l + 40 * k, h + 20 * k, 5, '#F7F6EC') + re(x, chao - h, l, h, 0, '#B98A5E') + gr(tra(x + l / 2, chao - 1.5 * m, 2.5 * k), pt(FOLHA, '#F7F6EC')) + ci(x + l - 32 * k, chao - 1.02 * m, 11 * k, '#F7F6EC') }; };


const RX = ['#76608F', '#634E7C'], AM = ['#F7C848', '#E2AE2C'], AZ = ['#5B8CA8', '#4C7A95'], VD = ['#7F9F8A', '#6C8B77'], G = { forca: .36, borda: 9 };
const prancha = gr(tra(52, -44, 1, 10), re(-25, -33, 50, 66, 5, '#8A5A3C') + re(-20, -26, 40, 54, 2, PAL.BR) + re(-10, -38, 20, 9, 3, PAL.PE) + [1, .8, .94, .6].map((l, i) => re(-14, -17 + i * 9, 28 * l, 3.6, 1.8, '#CDD0C0')).join(''));
const JADE = { ...P.EU, roupa: '#5B8CA8', manga: '#4C7A95' };

/* TDAH: o emaranhado que ele traz vira, na mão da psicóloga, um novelo que dá para seguir */
cenas.tdah = (nome) => {
  const B = 2.45, X = 560, Y = 982, R = 900, D = 262, luz = DE_CIMA;
  const c1 = { cor: { ...JADE, calca: '#D9C49A', calca2: '#C6AF82' }, ...SENT, inc: 2, cab: 2, bf: [24, 31, 45, 13], bt: [12, 35, 37, 24] };
  const c2 = { cor: LAURA, ...SENT, inc: 2, cab: 1, bf: [30, 24, 62, 6], bt: [28, 28, 58, 12] };
  const polt = (l, c, f) => gr(`translate(${X + l * D} ${Y + 8 * B}) scale(${-l * B} ${B})`, poltrona(...c, f));
  const pa = (id, g, x) => acende(id, g, [x, 760], luz, 16, .24, '#4A2630'), o1 = { x: X - D, y: Y, e: B }, o2 = { x: X + D, y: Y, e: B, vira: -1 }, g2 = { ...G, escuro: '#3A2430' };
  const nx = 330, ny = 285, mx = X + D - 62 * B, my = Y - 128 * B;
  const L = [nx + 118, ny - 6, 60, -26];
  const novelo = ci(mx - 6, my - 38, 50, '#F2653F') + [[-34, 'M-44 -14Q0 -44 44 -14'], [0, 'M-48 4Q0 -24 48 4'], [0, 'M-44 22Q0 0 44 22'], [0, 'M-30 38Q0 24 30 38']].map(([, d]) => gr(`translate(${mx - 6} ${my - 38}) rotate(-24)`, tr(d, '#C94B2A', 6))).join('');
  const mesa = gr(`translate(${X} ${Y + 8 * B}) scale(${B})`, re(-24, -58, 48, 8, 4, '#8A5A3C') + re(-4, -52, 8, 50, 3, '#8A5A3C') + re(-16, -6, 32, 6, 3, '#8A5A3C') + re(-14, -70, 18, 12, 3, PAL.BR));
  const emb = no(nx, ny, 78, 24, 0, undefined);
  svg(nome, F, F, RS + CT + suave('#A08C92') + rad('cl', nx, ny, 260, [0, '#FFE39A', .6], [.5, '#FFE7A8', .2], [1, '#FFF3D0', 0]),
    sala(R, '#F9CDB8', '#D9886C', '#FBE7DC') + ci(nx, ny, 260, 'url(#cl)')
    + sombra('s1', c1, luz, { ...o1, parede: R, ...LEVE, cor: '#4A2630' }) + sombra('s2', c2, luz, { ...o2, parede: R, ...LEVE, cor: '#4A2630' })
    + el(X, Y + 10 * B, 200 * B, 13 * B, '#F7F6EC') + el(X, Y + 10 * B, 178 * B, 9.5 * B, '#FBE7DC') + chaoS([X - D, Y + 20, 260], [X + D, Y + 20, 260], [X, Y + 18, 90, 10])
    + pa('m1', mesa, X) + pa('p1', polt(-1, VD, 0), X - D) + pa('p2', polt(1, AM, 0), X + D)
    + gente('g2', c2, luz, { ...o2, ...g2 }) + gente('g1', c1, luz, { ...o1, ...g2 }) + pa('p3', polt(-1, VD, 1), X - D) + pa('p4', polt(1, AM, 1), X + D)
    + fio(`M${nx + 66} ${ny}C530 170 600 330 540 440S500 640 620 634`, '#F2653F', 8)
    + (typeof emb === 'string' && emb.startsWith('M') ? fio(emb, '#F2653F', 8) : '') + acende('nv', novelo, [mx, my - 38], luz, 14, .22, '#7A2A10')
    + mult(F, F, 'esc') + tela(F, F, 'br'), .5);
};

/* Autismo: a história inteira na parede, da infância até hoje, e alguém que olha junto */
cenas.autismo = (nome) => {
  const R = 900, Y = 982, E = 2.2, luz = DE_CIMA, D3 = P.CTA, pe = { q: -112, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6] };
  const ela = { cor: { ...D3, roupa: '#F7C848', manga: '#E2AE2C' }, ...pe, inc: 0, cab: -8, bf: [28, 10, 56, -34], bt: SOLTO }, ele = { cor: BENTO, ...pe, inc: 1, cab: -5, bf: [12, 38, 29, 52], bt: [20, 34, 60, 30], frente: prancha };
  const o1 = { x: 262, y: Y, e: E }, o2 = { x: 790, y: Y, e: E, vira: -1 }, g = { ...G, escuro: '#2C2440' };
  const q = (x, y, w, h, m, f, d, r = 0) => rente(gr(`translate(${x} ${y}) rotate(${r})`, re(-w / 2, -h / 2, w, h, 12, m) + re(-w / 2 + 13, -h / 2 + 13, w - 26, h - 26, 5, f) + d), 0, 10, .26);
  const mini = (id, w, h, s, dx, cor) => `<clipPath id="${id}"><rect x="${-w / 2 + 13}" y="${-h / 2 + 13}" width="${w - 26}" height="${h - 26}" rx="5"/></clipPath><g clip-path="url(#${id})">${gr(`translate(${dx} ${h / 2 + 128 * s}) scale(${s})`, pessoa({ cor }))}</g>`;
  const nova = { ...D3, roupa: '#7F9F8A', manga: '#6C8B77' }, meio = { ...D3, roupa: '#5B8CA8', manga: '#4C7A95' };
  const trem = gr('translate(0 14) scale(1.15)', re(-52, -18, 38, 30, 5, PAL.CO) + re(-10, -8, 28, 20, 4, PAL.AM) + re(22, -8, 28, 20, 4, PAL.SA) + re(-46, -34, 10, 18, 3, PAL.PE) + [-42, -24, -3, 11, 29, 43].map((x) => ci(x, 14, 7, PAL.PE)).join('') + re(-70, 23, 140, 5, 2.5, '#8A5A3C'));
  svg(nome, F, F, RS + CT + suave('#8C8CA8'),
    sala(R, '#DCD3E6', '#9C89B3', '#ECE6F1')
    + q(248, 196, 190, 170, PAL.MA, '#FBF1D2', trem, -3) + q(482, 176, 176, 210, PAL.OV, '#E6EFE2', mini('m1', 176, 210, 1.0, -6, nova), 2) + q(714, 206, 200, 200, PAL.PE, '#FBE7DC', mini('m2', 200, 200, 1.15, -8, meio), -2) + q(532, 420, 230, 190, PAL.AM, '#CFE0E6', ci(52, -34, 16, PAL.AM) + pt('M-102 82V34Q-60 -28 -14 24T102 14V82Z', PAL.SA), 1)
    + sombra('s1', ela, luz, { ...o1, parede: R, ...LEVE, cor: '#2C2440' }) + sombra('s2', ele, luz, { ...o2, parede: R, ...LEVE, cor: '#2C2440' })
    + chaoS([o1.x + 6, Y + 4, 168], [o2.x - 6, Y + 4, 168], [990, Y + 2, 120]) + acende('va', vaso(990, Y + 4, 2.3, '#E58A66'), [990, 800], luz, 14, .13, '#2C2440')
    + gente('g1', ela, luz, { ...o1, ...g }) + gente('g2', ele, luz, { ...o2, ...g }) + mult(F, F, 'esc') + tela(F, F, 'br'), .5);
};

/* Como funciona: a mesa, os cubos e, na parede, as etapas acendendo até o laudo */
cenas.etapas = (nome) => {
  const B = 2.3, X = 560, Y = 982, R = 860, D = 290, luz = DE_CIMA;
  const c1 = { cor: LUANA, ...SENT, inc: 4, cab: 8, bf: [30, 22, 66, 18], bt: [26, 28, 56, 24] }, c2 = { cor: { ...P.EU, roupa: '#FC7E5B', manga: '#F2653F' }, ...SENT, inc: 3, cab: 5, bf: [26, 26, 58, 22], bt: [22, 30, 50, 26] };
  const o1 = { x: X - D, y: Y, e: B }, o2 = { x: X + D, y: Y, e: B, vira: -1 }, g = { ...G, escuro: '#16303A' };
  const cad = (l) => gr(`translate(${X + l * D} ${Y}) scale(${-l * B} ${B})`, re(-34, -50, 8, 50, 3, '#8A5A3C') + re(22, -50, 8, 50, 3, '#8A5A3C') + re(-40, -58, 76, 12, 6, '#B98A5E') + re(-42, -140, 11, 88, 5.5, '#B98A5E'));
  const T = Y - 92 * B, mesa = re(X - 210, T, 420, 24, 12, '#B98A5E') + re(X - 172, T + 20, 22, Y - T - 20, 8, '#8A5A3C') + re(X + 150, T + 20, 22, Y - T - 20, 8, '#8A5A3C');
  const cu = (x, y, c) => re(x, y, 44, 44, 6, c), cor2 = (x, y, a, b) => re(x, y, 44, 44, 6, a) + pt(`M${x + 5} ${y + 44}H${x + 38}Q${x + 44} ${y + 44} ${x + 44} ${y + 38}V${y + 5}Z`, b);
  const cubos = cu(X - 68, T - 44, PAL.CF) + cor2(X - 22, T - 44, PAL.BR, PAL.CF) + cu(X + 24, T - 44, PAL.BR) + cor2(X - 45, T - 90, PAL.CF, PAL.BR) + cu(X + 1, T - 90, PAL.CF);
  const E5 = [[170, 392, '#FC7E5B'], [350, 268, '#F7C848'], [560, 214, '#7F9F8A'], [770, 268, '#76608F']], lx = 950, ly = 372;
  const ic = [re(-24, -15, 48, 30, 10, PAL.BR) + pt('M-12 12L-16 26L2 13Z', PAL.BR), re(-20, -20, 18, 18, 4, PAL.PE) + re(3, -20, 18, 18, 4, PAL.PE) + re(-20, 3, 18, 18, 4, PAL.PE) + tr('M7 12L11 17L20 6', PAL.PE, 5), tr('M-20 -12H20M-20 1H14M-20 14H18', PAL.BR, 6), tr('M-18 14L-4 0L6 8L20 -12', PAL.BR, 6)];
  const passo = E5.map(([x, y, c], i) => rente(gr(tra(x, y, 2.5), pt(FOLHA, c)) + gr(`translate(${x} ${y})`, ic[i]), 0, 8, .24)).join('');
  const laudo = rente(gr(`translate(${lx} ${ly}) rotate(5)`, re(-56, -72, 112, 144, 10, PAL.BR) + ci(-28, -42, 12, PAL.CO) + re(-6, -47, 44, 9, 4.5, '#B9BDAE') + [0, 1, 2, 3].map((i) => re(-38, -14 + i * 19, [76, 64, 72, 44][i], 8, 4, '#D1DDDF')).join('')), 0, 10, .28);
  const tri = `<path d="M170 392Q250 300 350 268T560 214T770 268T950 372" fill="none" stroke="#F7F6EC" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 20"/>`;
  svg(nome, F, F, RS + CT + suave('#7E93A2'),
    sala(R, '#BCD3DC', '#6F97A8', '#DFEAF1') + tri + passo + laudo
    + sombra('s1', c1, luz, { ...o1, parede: R, ...LEVE, cor: '#0F1E2B' }) + sombra('s2', c2, luz, { ...o2, parede: R, ...LEVE, cor: '#0F1E2B' })
    + el(X, Y + 14, 470, 34, '#F7C848') + el(X, Y + 14, 424, 25, '#FBE3A0') + chaoS([X - D, Y + 8, 220], [X + D, Y + 8, 220], [X, Y + 8, 380, 12])
    + acende('c1', cad(-1), [X - D, 800], luz, 10, .24, '#16303A') + acende('c2', cad(1), [X + D, 800], luz, 10, .24, '#16303A')
    + gente('g2', c2, luz, { ...o2, ...g }) + gente('g1', c1, luz, { ...o1, ...g }) + acende('ms', mesa + cubos, [X, T], luz, 10, .2, '#4A2A20')
    + mult(F, F, 'esc') + tela(F, F, 'br'), .5);
};

/* Quem procurar: três portas, todas abertas para quem chega */
cenas.portas = (nome) => {
  // a porta tem a proporção da portaDe (2,10 por 1,08 m); m = um metro no plano das portas. Davi está mais perto, e os olhos dele ficam na mesma linha de horizonte
  const R = 790, Y = 1054, E = 2.2, luz = DE_CIMA, m = 198, W = 1.08 * m, H = 2.1 * m;
  const pes = { cor: { ...DOIS, roupa: '#5B8CA8', manga: '#4C7A95', calca: '#D9C49A', calca2: '#C6AF82' }, q: -112, cab: -6, inc: 0, pf: [12, -58, 14, -6], pt: [-10, -58, -14, -6], bf: [22, 30, 16, -14], bt: SOLTO };
  const o = { x: 168, y: Y, e: E }, g = { ...G, escuro: '#3A3020' };
  const ic = [re(-30, -24, 46, 32, 11, '#FC7E5B') + pt('M-20 4L-24 19L-6 6Z', '#FC7E5B') + re(-6, -6, 40, 28, 10, '#243336') + pt('M22 18L28 32L10 20Z', '#243336'),
    re(-28, -28, 25, 25, 5, '#76608F') + re(3, -28, 25, 25, 5, '#F7C848') + re(-28, 3, 25, 25, 5, '#F7C848') + re(3, 3, 25, 25, 5, '#76608F'),
    pt('M0 28C-34 6 -34 -22 -15 -24C-6 -24 0 -17 0 -12C0 -17 6 -24 15 -24C34 -22 34 6 0 28Z', '#BC3F3B') + tr('M-20 1H-8L-3 -9L4 10L9 1H20', PAL.BR, 4)];
  const quadro = gr('translate(690 210)', re(-150, -8, 300, 16, 8, '#FFFFFF', ' opacity="0"'));
  const porta = (x, c, i) => rente(re(x - 14, R - H - 14, W + 28, H + 14, 5, '#F7F6EC'), 0, 6, .2) + re(x, R - H, W, H, 0, c) + gr(tra(x + W / 2, R - 1.5 * m, 2.7), pt(FOLHA, '#F7F6EC')) + gr(tra(x + W / 2, R - 1.5 * m, .95), ic[i]) + ci(x + W - 22, R - 1.02 * m, 8, '#F7F6EC');
  svg(nome, F, F, RS + CT + suave('#A89A78'),
    sala(R, '#F8E4A9', '#D3A24A', '#FBF1D2') + porta(322, '#7F9F8A', 0) + porta(584, '#5B8CA8', 1) + porta(846, '#F2653F', 2)
    + chaoS([o.x + 6, Y + 4, 160]) + gente('g1', pes, luz, { ...o, ...g })
    + mult(F, F, 'esc') + tela(F, F, 'br'), .5);
};
for (const [k, c] of Object.entries(cenas)) c(k);
