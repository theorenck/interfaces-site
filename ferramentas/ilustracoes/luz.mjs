// O estilo do blog: personagens do site + luz e sombra mais fortes + grão
import { writeFileSync } from 'node:fs';
import P from './personagens.mjs';
const { pessoa, CABECA, SENT, EMPE, LUANA, EU, CINCO, gr, tra, pt, tr, ci, re, el, n } = P, S = process.argv[2] || '.';
// contraluz: a figura inteira escurece e só o lado da luz fica aceso
const contra = (id, lx, ly, r, cor, op, reg = '-500" y="-500" width="2600" height="2000') => `<filter id="${id}" filterUnits="userSpaceOnUse" x="${reg}" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="${-lx * r}" dy="${-ly * r}"/><feGaussianBlur stdDeviation="${r * .45}" result="a"/><feFlood flood-color="${cor}" flood-opacity="${op}"/><feComposite in2="a" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="b"/></feMerge></filter>`;
const sil = (id, cor, b) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="${b}"/></filter>`;
const rad = (id, x, y, r, ...p) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${p.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const GR = '<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><filter id="b40" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="40"/></filter><filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.5"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>';
const svg = (nome, w, h, defs, c, g = .5) => (ult = defs) && writeFileSync(`${S}/${nome}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="isolation:isolate"><defs>${GR}${defs}</defs>${c}<rect width="${w}" height="${h}" filter="url(#grao)" opacity="${g}" style="mix-blend-mode:soft-light"/></svg>`);
// peça solta com fundo transparente, para o kit do Canva; usa as definições da última cena
let ult = '';
const recorte = (nome, w, h, c) => writeFileSync(`${S}/r-${nome}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -300 ${w + 600} ${h + 600}" width="${w + 600}" height="${h + 600}"><defs>${GR}${ult}</defs>${c}</svg>`);
// cabelo solto articulado: a parte que cai do pescoço para baixo gira no próprio eixo, para pender com a gravidade quando a cabeça inclina
const cai = (s, ang, cor = '#1E1F22') => s.replace(/<path d="(M[-\d. L]+Z)" fill="(#\w+)"/g, (m, d, c) => { if (c !== cor || !/ 4\d/.test(d)) return m; return `<path d="${d.replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g, (_, l, x, y) => { x = +x + 21; y = +y - 2; const k = Math.max(0, Math.min(1, x > 17 && y < 6 ? 0 : (y + 4) / 26)), a = ang * k * Math.PI / 180; return `${l}${(x * Math.cos(a) - y * Math.sin(a) - 21).toFixed(2)} ${(x * Math.sin(a) + y * Math.cos(a) + 2).toFixed(2)}`; })}" fill="${c}"`; });
// MASSINHA: pega a pessoa() pronta e deforma cada parte dela, sem redesenhar nenhuma.
// membro: estica [osso de cima, osso de baixo], largura [começo, dobra, ponta], dobra (raio da junta), mao [comprimento, largura, giro], raiz [x, y] muda de onde o membro sai
// tronco: ombros e quadril alargam ou afunilam, curva arqueia as costas. cabeca: { x, y, gira, largo, alto }
const tubo = (P0, P1, P2, l, dobra, cor) => {
  const vai = (A, B, k) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k], u = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), v = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]);
  const E = vai(P1, P0, dobra / u), S = vai(P1, P2, dobra / v), eixo = [];
  for (let i = 0; i <= 10; i++) eixo.push([vai(P0, E, i / 10), i / 20]);
  for (let i = 1; i < 10; i++) eixo.push([vai(vai(E, P1, i / 10), vai(P1, S, i / 10), i / 10), .5]);
  for (let i = 0; i <= 10; i++) eixo.push([vai(S, P2, i / 10), .5 + i / 20]);
  const suave = (k) => k * k * (3 - 2 * k), L = (k) => (k < .5 ? l[0] + (l[1] - l[0]) * suave(k * 2) : l[1] + (l[2] - l[1]) * suave(k * 2 - 1)) / 2;
  const lado = (s) => eixo.map(([p, k], i) => { const a = eixo[Math.max(0, i - 1)][0], b = eixo[Math.min(eixo.length - 1, i + 1)][0], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / h * L(k) * s, p[1] + (b[0] - a[0]) / h * L(k) * s]; });
  const f = (q) => q.map((c) => c.toFixed(1)).join(' ');
  return pt('M' + [...lado(1), ...lado(-1).reverse()].map(f).join('L') + 'Z', cor) + ci(...P0, l[0] / 2, cor) + ci(...P1.map((c, i) => vai(vai(E, P1, .5), vai(P1, S, .5), .5)[i]), l[1] / 2, cor) + ci(...P2, l[2] / 2, cor);
};
const molda = (s, m = {}) => {
  const nomes = ['pernaT', 'pernaF', 'bracoT', 'bracoF'], num = (d) => d.match(/-?[\d.]+/g).map(Number); let i = 0;
  // braços e pernas: o traço vira um tubo com largura própria em cada ponto; a mão vai junto na ponta
  s = s.replace(/(<circle cx="[-\d.]+" cy="[-\d.]+" r="10" fill="(#\w+)"><\/circle>)?<path d="(M[-\d. ]+L[-\d. ]+L[-\d. ]+)" fill="none" stroke="(#\w+)" stroke-width="(2[15])"[^>]*><\/path>/g, (tudo, mao, pele, d, cor, w) => {
    const o = m[nomes[i++]]; if (!o) return tudo;
    const [x0, y0, x1, y1, x2, y2] = num(d), [e, g] = o.estica || [1, 1], [rx, ry] = o.raiz || [0, 0];
    const A = [x0 + rx, y0 + ry], B = [A[0] + (x1 - x0) * e, A[1] + (y1 - y0) * e], C = [B[0] + (x2 - x1) * g, B[1] + (y2 - y1) * g], l = (o.largura || [1, 1, 1]).map((k) => k * w), ang = Math.atan2(C[1] - B[1], C[0] - B[0]) * 180 / Math.PI, [c, a, gira] = o.mao || [1, 1, 0];
    return (mao ? gr(`translate(${n(C[0])} ${n(C[1])}) rotate(${n(ang + gira)})`, re(-4 * c, -10 * a, 17 * c, 20 * a, 8 * Math.min(a, c), pele)) : '') + tubo(A, B, C, l, o.dobra ?? 12, cor);
  });
  // tronco: cada ponto do contorno anda conforme a altura em que está
  if (m.tronco) s = s.replace(/M-34 -70C[^"]*Z/, (d) => { const { ombros = 1, quadril = 1, curva = 0 } = m.tronco; let x = 0, y = 0; const q = (X, Y) => { const k = (Y + 96) / 108; return n(X * (ombros + (quadril - ombros) * k) - curva * Math.sin(Math.PI * k)) + ' ' + n(Y); };
    return d.replace(/([MCHL])([-\d. ]+)/g, (_, c, v) => { v = num(v); if (c === 'H') { x = v[0]; return 'L' + q(x, y); } const r = []; for (let j = 0; j < v.length; j += 2) r.push(q(x = v[j], y = v[j + 1])); return c + r.join(' '); }); });
  if (m.cabeca) s = s.replace(/translate\(4 -126\) rotate\((-?[\d.]+)\)/, (_, r) => { const { x = 0, y = 0, gira = 0, largo = 1, alto = 1 } = m.cabeca; return `translate(${4 + x} ${-126 + y}) rotate(${+r + gira}) scale(${largo} ${alto})`; });
  return s;
};
// A SOMBRA. Sai de uma pessoa() da cena e do que ela carrega, uma etapa por cima da outra:
// 1 a pessoa na pose  2 as partes deformadas  3 a projeção na parede  4 a cor única da sombra  5 o desfoque e a luz da parede
// p = { x, y: onde os pés encostam; vira, aumenta, estica, inclina, borra, cor, opaca, alto }
const defsSombra = (p) => { const h = [1, 3, 5].map((i) => parseInt(p.cor.slice(i, i + 2), 16) / 255), area = 'filterUnits="userSpaceOnUse" x="-600" y="-600" width="2800" height="2300"', tom = (id, k) => `<filter id="${id}" ${area} color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${h.map((c, i) => { const v = k * [1, .6, .3][i]; return `${v} ${v} ${v} 0 ${(c - k * [.62, .37, .18][i]).toFixed(3)}`; }).join(' ')} 0 0 0 1 0"/></filter>`;
  return tom('corpo', 0) + tom('facetas', .15) + `<filter id="perto" ${area}><feGaussianBlur stdDeviation="${p.borra * .6}"/></filter><filter id="longe" ${area}><feGaussianBlur stdDeviation="${p.borra}"/></filter>`
    + `<linearGradient id="subindo" gradientUnits="userSpaceOnUse" x1="0" y1="${p.y - p.alto}" x2="0" y2="${p.y}"><stop offset="0" stop-color="#000"/><stop offset=".4" stop-color="#000"/><stop offset="1" stop-color="#FFF"/></linearGradient><mask id="mPerto" maskUnits="userSpaceOnUse" x="-600" y="-600" width="2800" height="2300"><rect x="-600" y="-600" width="2800" height="2300" fill="url(#subindo)"/></mask>`; };
const sombra = (pessoa, partes, carga, p, ate = 5) => {
  const poe = (g, k = 1) => gr(`translate(${p.x} ${p.y}) scale(${p.vira} 1)`, ate < 3 ? gr(`scale(${p.aumenta * .86})`, g) : gr(`skewX(${p.inclina}) scale(1 ${p.estica})`, gr(`scale(${p.aumenta})`, g)));
  const corpo = poe(ate === 1 ? pessoa : molda(pessoa, partes)), peso = poe(carga);
  if (ate < 4) return peso + corpo;
  const s = `<g filter="url(#corpo)">${corpo}</g><g filter="url(#facetas)">${peso}</g>`;
  return ate < 5 ? s : `<g opacity="${p.opaca}"><g filter="url(#longe)">${s}</g><g mask="url(#mPerto)"><g filter="url(#perto)">${s}</g></g></g>`;
};
// SOMBRA NA SALA: a mesma figura, deitada no chão para o lado contrário da luz; quando chega na parede, dobra e sobe por ela
// g desenhado com os pés em 0,0. o = { x, y: pés; parede: altura do rodapé; lado: -1 ou 1; abre: quanto anda para o lado; fundo: quanto deita; sobe, inclina: como cresce na parede; op, cor }
const projeta = (id, g, o) => { const { x, y, parede, lado, abre, fundo, sobe = 1, inclina = .1, op = .45, cor, borra = 4 } = o, h = (y - parede) / fundo, area = 'filterUnits="userSpaceOnUse" x="-600" y="-600" width="2800" height="2000"', f = (n, b) => `<filter id="${id}${n}" ${area}><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="${b}"/></filter>`;
  return `<defs>${f('a', borra * .7)}${f('b', borra * 1.3)}<clipPath id="${id}c"><rect x="-600" y="${parede}" width="2800" height="900"/></clipPath><clipPath id="${id}d"><rect x="-600" y="-600" width="2800" height="${parede + 600}"/></clipPath></defs><g opacity="${op}"><g clip-path="url(#${id}c)"><g filter="url(#${id}a)">${gr(`matrix(1 0 ${-lado * abre} ${fundo} ${x} ${y})`, g)}</g></g><g clip-path="url(#${id}d)"><g filter="url(#${id}b)">${gr(`matrix(1 0 ${-lado * inclina} ${sobe} ${x + lado * (abre - inclina) * h} ${parede + h * sobe})`, g)}</g></g></g>`; };
// o que a prancha do canvas deixa mexer; aqui, vazio, vale o padrão da cena
const opcoes = {};
const mult = (w, h, id) => `<rect width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:multiply"/>`, tela = (w, h, id) => `<rect width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
const poltrona = (c, c2, f) => f ? re(-40, -88, 74, 20, 10, c2) + re(-34, -76, 14, 50, 6, c2) + re(18, -76, 14, 50, 6, c2) : re(-34, -14, 8, 16, 3, '#8A5A3C') + re(34, -14, 8, 16, 3, '#8A5A3C') + re(-54, -156, 36, 142, 17, c) + re(-48, -62, 98, 48, 14, c);
const vaso = (x, y, s, c) => gr(tra(x, y, s), pt('M0 -38C-40 -60 -42 -104 -28 -124C-10 -104 0 -76 0 -38Z', '#7F9F8A') + pt('M0 -38C40 -56 46 -92 36 -116C14 -98 2 -72 0 -38Z', '#ABBEA8') + pt('M0 -38C-12 -84 -4 -126 6 -146C18 -118 14 -76 0 -38Z', '#6C8B77') + pt('M-20 -42H20L15 0H-15Z', c));
const sala = (w, h, y, parede, chao, roda) => re(0, 0, w, h, 0, parede) + re(0, y, w, h, 0, chao) + re(0, y - 10, w, 12, 0, roda);

// o emaranhado: sempre o mesmo desenho, porque o sorteio começa sempre do mesmo ponto; pula = quantos sorteios saltar para ter outro
// liga = [x, y, dx, dy]: gira o emaranhado até a ponta cair em x, y e entra na direção dx, dy, para o fio de fora continuar nele sem emenda; as pontas soltas terminam escondidas no miolo
const no = (cx, cy, r, k, pula = 0, liga) => { let s = 11; const alea = () => (s = (s * 16807) % 2147483647) / 2147483647; while (pula--) alea(); const p = []; let a = 0; for (let i = 0; i < k; i++) { a += 1.9 + alea() * 1.5; const q = r * (.7 + 1 * alea()); p.push([cx + q * Math.cos(a) * 1.1, cy + q * Math.sin(a) * .9]); } if (liga) { const [x, y, dx, dy] = liga, g = Math.atan2(y - cy, x - cx) - Math.atan2(p[0][1] - cy, p[0][0] - cx), C = Math.cos(g), S = Math.sin(g); p.forEach((q, i) => { const u = q[0] - cx, v = q[1] - cy; p[i] = [cx + u * C - v * S, cy + u * S + v * C]; }); const l = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) / Math.hypot(dx, dy); p[0] = [x, y]; p[1] = [x + dx * l, y + dy * l]; } else p[0] = [cx, cy]; p[k - 1] = [2 * cx - p[k - 2][0], 2 * cy - p[k - 2][1]]; p.forEach((q) => q.forEach((v, i) => { q[i] = Math.round(v * 10) / 10; })); let d = `M${p[0]}`; for (let i = 1; i < k - 1; i++) d += `Q${p[i]} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; return d; };
const pontos = (cx, cy, r, st, cor, f) => { let s = ''; for (let i = -9; i < 10; i++) for (let j = -9; j < 10; j++) { const x = cx + i * st, y = cy + j * st; if (Math.hypot(x - cx, y - cy) > r) continue; const d = Math.hypot(x - f[0], y - f[1]), g = Math.exp(-((d / (st * 2)) ** 2)); s += `<circle cx="${x}" cy="${y}" r="${(st * (.12 + .27 * g)).toFixed(1)}" opacity="${(.55 + .45 * g).toFixed(2)}"/>`; } return `<g fill="${cor}">${s}</g>`; };
const busto = (c, x, y, s, v, o = {}) => gr(`translate(${x} ${y}) scale(${s * v} ${s})`, pessoa({ cor: c, ...o, y: 226 }));
const fio = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * 2}" stroke-linecap="round" opacity=".45" filter="url(#b10)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export { P, sil, contra, rad, svg, recorte, cai, molda, projeta, sombra, defsSombra, opcoes, mult, tela, poltrona, vaso, sala, no, pontos, busto, fio };
