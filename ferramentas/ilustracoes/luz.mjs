// O estilo do blog: personagens do site + luz e sombra mais fortes + grão
import { writeFileSync } from 'node:fs';
import P from './personagens.mjs';
const { pessoa, CABECA, SENT, EMPE, LUANA, EU, CINCO, gr, tra, pt, tr, ci, re, el, n } = P, S = process.argv[2] || '.';
// quadro: o pedaço da cena que aparece. As cenas largas de abertura usam o mesmo desenho com mais parede em volta
const Q = { x: 0, y: 0 };
// contraluz: a figura inteira escurece e só o lado da luz fica aceso
const contra = (id, lx, ly, r, cor, op, reg = '-500" y="-500" width="2600" height="2000') => `<filter id="${id}" filterUnits="userSpaceOnUse" x="${reg}" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="${-lx * r}" dy="${-ly * r}"/><feGaussianBlur stdDeviation="${r * .45}" result="a"/><feFlood flood-color="${cor}" flood-opacity="${op}"/><feComposite in2="a" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="b"/></feMerge></filter>`;
const sil = (id, cor, b) => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="${b}"/></filter>`;
// na cena larga, a sombra dos cantos demora mais para chegar, senão a borda dela aparece
const rad = (id, x, y, r, ...p) => (id === 'esc' && Q.w > 1000 && (p = p.map(([o, ...c], i) => [i === p.length - 1 ? 1 : o / 1.6, ...c]), r *= 1.6), `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}">${p.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`);
const GR = '<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><filter id="b40" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="40"/></filter><filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.5"/></filter><filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter><filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>';
const svg = (nome, w, h, defs, c, g = .5) => (ult = defs) && writeFileSync(`${S}/${nome}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${Q.x} ${Q.y} ${w} ${h}" width="${w}" height="${h}" style="isolation:isolate"><defs>${GR}${defs}</defs>${c}<rect x="${Q.x}" y="${Q.y}" width="${w}" height="${h}" filter="url(#grao)" opacity="${g}" style="mix-blend-mode:soft-light"/></svg>`);
// peça solta com fundo transparente, para o kit do Canva; usa as definições da última cena
let ult = '';
const recorte = (nome, w, h, c) => writeFileSync(`${S}/r-${nome}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-300 -300 ${w + 600} ${h + 600}" width="${w + 600}" height="${h + 600}"><defs>${GR}${ult}</defs>${c}</svg>`);
// cabelo solto articulado: a parte que cai do pescoço para baixo gira no próprio eixo, para pender com a gravidade quando a cabeça inclina
const cai = (s, ang, cor = '#1E1F22') => s.replace(/<path d="(M[-\d. L]+Z)" fill="(#\w+)"/g, (m, d, c) => { if (c !== cor || !/ 4\d/.test(d)) return m; return `<path d="${d.replace(/([ML])(-?[\d.]+) (-?[\d.]+)/g, (_, l, x, y) => { x = +x + 21; y = +y - 2; const k = Math.max(0, Math.min(1, x > 17 && y < 6 ? 0 : (y + 4) / 26)), a = ang * k * Math.PI / 180; return `${l}${(x * Math.cos(a) - y * Math.sin(a) - 21).toFixed(2)} ${(x * Math.sin(a) + y * Math.cos(a) + 2).toFixed(2)}`; })}" fill="${c}"`; });
// MOLDA: pega a pessoa() pronta e só aumenta ou encolhe cada parte dela. O traço continua o mesmo: espessura constante, junta redonda, mão em círculo.
// braços e pernas: comprimento [osso de cima, osso de baixo], largura, mao (tamanho), raiz [x, y] = de onde o membro sai
// tronco: largo, alto. cabeca: raio (círculo nunca deforma, só aumenta ou diminui), x e y
const molda = (s, m = {}) => {
  const nomes = ['pernaT', 'pernaF', 'bracoT', 'bracoF']; let i = 0;
  s = s.replace(/(<circle cx="[-\d.]+" cy="[-\d.]+" r="10" fill="(#\w+)"><\/circle>)?<path d="(M[-\d. ]+L[-\d. ]+L[-\d. ]+)" fill="none" stroke="(#\w+)" stroke-width="(2[15])"[^>]*><\/path>/g, (tudo, mao, pele, d, cor, w) => {
    const o = m[nomes[i++]]; if (!o) return tudo;
    const [x0, y0, x1, y1, x2, y2] = d.match(/-?[\d.]+/g).map(Number), [e, g] = o.comprimento || [1, 1], [rx, ry] = o.raiz || [0, 0], k = o.mao ?? 1;
    const A = [x0 + rx, y0 + ry], B = [A[0] + (x1 - x0) * e, A[1] + (y1 - y0) * e], C = [B[0] + (x2 - x1) * g, B[1] + (y2 - y1) * g], u = Math.hypot(C[0] - B[0], C[1] - B[1]) || 1;
    return (mao ? ci(C[0] + (C[0] - B[0]) / u * 9, C[1] + (C[1] - B[1]) / u * 9, 10 * k, pele) : '') + tr('M' + [A, B, C].map((p) => p.map(n).join(' ')).join('L'), cor, w * (o.largura ?? 1));
  });
  if (m.tronco) s = s.replace(/<path d="M-34 -70C[^>]*><\/path>/, (p) => gr(`translate(0 -42) scale(${m.tronco.largo ?? 1} ${m.tronco.alto ?? 1}) translate(0 42)`, p));
  if (m.cabeca) s = s.replace(/translate\(4 -126\) rotate\((-?[\d.]+)\)/, (_, r) => `translate(${4 + (m.cabeca.x || 0)} ${-126 + (m.cabeca.y || 0)}) rotate(${r}) scale(${m.cabeca.raio ?? 1})`);
  return s;
};
// alcanca: dobra um braço como a gente dobra. Dado o ponto onde a mão tem que chegar, acha o cotovelo; os dois ossos têm sempre o mesmo tamanho. dobra = 1 ou -1, o lado do cotovelo
const alcanca = (ombro, { q, inc }, [mx, my], osso, dobra) => { const a = -inc * Math.PI / 180, X = mx * Math.cos(a) - (my - q) * Math.sin(a) - ombro, Y = mx * Math.sin(a) + (my - q) * Math.cos(a) + 76, D = Math.hypot(X, Y), d = Math.min(D, 2 * osso - .1), h = Math.sqrt(osso * osso - d * d / 4) * dobra, u = X / D, v = Y / D; return [u * d / 2 - v * h, v * d / 2 + u * h, u * d, v * d]; };
// A SOMBRA. Sai de uma pessoa() da cena e do que ela carrega, uma etapa por cima da outra:
// 1 a pessoa na pose  2 as partes aumentadas ou encolhidas  3 a projeção na parede  4 a cor única da sombra  5 o desfoque e a luz da parede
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
// A FONTE DE LUZ manda em tudo: luz = [x, y, z], na medida da cena; z é o quanto ela está para a frente da figura. Mudou a luz, mudam o lado aceso e a sombra.
// ilumina: mantém o desenho chapado. Para cada parte da pessoa (perna, sapato, tronco, braço, mão, cabeça) mede para que lado e a que distância está a luz:
// a parte escurece e só a borda virada para a luz fica acesa; quanto mais a luz está de frente, menos escurece
// o = { x, y, e, vira: onde a pessoa está na cena; q, inc: quadril e inclinação da pose; escuro: cor do lado sem luz; forca: quanto escurece; borda: largura do lado aceso }
const filhos = (s) => { const r = []; let n = 0, i = 0; for (const m of s.matchAll(/<(\/?)\w+[^>]*?(\/?)>/g)) { if (m[1]) n--; else if (!m[2]) n++; if (!n) { r.push(s.slice(i, m.index + m[0].length)); i = m.index + m[0].length; } } return r; };
const centro = (p) => { let m = p.match(/^<g transform="translate\((-?[\d.]+) (-?[\d.]+)\)/); if (m) return [+m[1], +m[2]]; m = p.match(/^<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/); if (m) return [+m[1], +m[2]]; m = p.match(/^<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/); if (m) return [+m[1] + m[3] / 2, +m[2] + m[4] / 2]; if (/d="M-34 -70C/.test(p)) return [0, -42]; const v = (p.match(/ d="([^"]*)"/)?.[1].match(/-?[\d.]+/g) || [0, 0]).map(Number); let a = 0, b = 0; for (let i = 0; i + 1 < v.length; i += 2) { a += v[i]; b += v[i + 1]; } const k = Math.floor(v.length / 2) || 1; return [a / k, b / k]; };
const ilumina = (id, figura, luz, o) => {
  const { x, y, e, vira = 1, q, inc = 0, escuro = '#16242E', forca = .8, borda = 6 } = o, lx = (luz[0] - x) / (e * vira), ly = (luz[1] - y) / e, lz = luz[2] / e, a = -inc * Math.PI / 180, defs = [];
  const veste = (X, Y) => (p) => { const [cx, cy] = centro(p), dx = X - cx, dy = Y - cy, h = Math.hypot(dx, dy) || 1, d = Math.hypot(h, lz), n = id + defs.length, w = (v) => (-v / h * borda * h / d).toFixed(1);
    defs.push(`<filter id="${n}" filterUnits="userSpaceOnUse" x="-220" y="-340" width="440" height="430" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="${w(dx)}" dy="${w(dy)}"/><feGaussianBlur stdDeviation="${(borda * .35).toFixed(1)}" result="a"/><feFlood flood-color="${escuro}" flood-opacity="${(forca * (1 - lz / d)).toFixed(2)}"/><feComposite in2="a" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="b"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="b"/></feMerge></filter>`); return `<g filter="url(#${n})">${p}</g>`; };
  const abre = figura.slice(0, figura.indexOf('>') + 1), partes = filhos(figura.slice(abre.length, -4)), corpo = partes.pop(), abreC = corpo.slice(0, corpo.indexOf('>') + 1);
  const s = abre + partes.map(veste(lx, ly)).join('') + abreC + filhos(corpo.slice(abreC.length, -4)).map(veste(lx * Math.cos(a) - (ly - q) * Math.sin(a), lx * Math.sin(a) + (ly - q) * Math.cos(a))).join('') + '</g></g>';
  return `<defs>${defs.join('')}</defs>${s}`;
};
// projeta: a sombra é a figura vista da luz. Na parede, que fica a "longe" de distância atrás, ela cresce e se afasta da luz; no chão, ela liga os pés até ali
// g desenhado com os pés em 0,0. o = { x, y: pés; parede: altura do rodapé; longe; op, cor, borra; vista: [ponto de fuga x, y, escala], quando a parede anda para trás }
const projeta = (id, g, luz, o) => { const { x, y, parede, longe, op = .45, cor, borra = 4, vista: [fx, fy, z] = [0, 0, 1] } = o, [lx, ly, lz] = luz, k = (lz + longe) / lz, v = (parede - ly) / k + ly - y, area = 'filterUnits="userSpaceOnUse" x="-900" y="-900" width="3200" height="2600"', f = (n, b) => `<filter id="${id}${n}" ${area}><feFlood flood-color="${cor}"/><feComposite in2="SourceAlpha" operator="in"/><feGaussianBlur stdDeviation="${b}"/></filter>`;
  const r = (m) => +m.toFixed(3), pe = fy + (parede - fy) * z;
  return `<defs>${f('a', borra * .7)}${f('b', borra * 1.3)}<clipPath id="${id}c"><rect x="-900" y="${r(pe)}" width="2800" height="900"/></clipPath><clipPath id="${id}d"><rect x="-900" y="-600" width="2800" height="${r(pe + 600)}"/></clipPath></defs><g opacity="${op}"><g clip-path="url(#${id}c)"><g filter="url(#${id}a)">${gr(`matrix(${r((1 + k * z) / 2)} 0 ${r((fx + (lx + (x - lx) * k - fx) * z - x) / v)} ${r((pe - y) / v)} ${x} ${y})`, g)}</g></g><g clip-path="url(#${id}d)"><g filter="url(#${id}b)">${gr(`matrix(${r(k * z)} 0 0 ${r(k * z)} ${r(fx + (lx + (x - lx) * k - fx) * z)} ${r(fy + (ly + (y - ly) * k - fy) * z)})`, g)}</g></g></g>`; };
// o que a prancha do canvas deixa mexer; aqui, vazio, vale o padrão da cena
const opcoes = {};
const mult = (w, h, id) => `<rect x="${Q.x}" y="${Q.y}" width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:multiply"/>`, tela = (w, h, id) => `<rect x="${Q.x}" y="${Q.y}" width="${w}" height="${h}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
const poltrona = (c, c2, f) => f ? re(-40, -88, 74, 20, 10, c2) + re(-34, -76, 14, 50, 6, c2) + re(18, -76, 14, 50, 6, c2) : re(-34, -14, 8, 16, 3, '#8A5A3C') + re(34, -14, 8, 16, 3, '#8A5A3C') + re(-54, -156, 36, 142, 17, c) + re(-48, -62, 98, 48, 14, c);
const vaso = (x, y, s, c) => gr(tra(x, y, s), pt('M0 -38C-40 -60 -42 -104 -28 -124C-10 -104 0 -76 0 -38Z', '#7F9F8A') + pt('M0 -38C40 -56 46 -92 36 -116C14 -98 2 -72 0 -38Z', '#ABBEA8') + pt('M0 -38C-12 -84 -4 -126 6 -146C18 -118 14 -76 0 -38Z', '#6C8B77') + pt('M-20 -42H20L15 0H-15Z', c));
// monstera: folha em coração com os rasgos calculados; a metade virada para a luz é mais clara. folha(giro, tamanho, claro, escuro, lado da luz)
const folhaM = (gira, s, c, c2, luzDir = 1) => { const meia = (d, cor) => { const B = (k) => { const a = Math.PI * (1 - k); return [d * (1 - k * .18) * 74 * Math.sin(a) ** .72, 52 - 74 * Math.cos(a) - 14 * Math.sin(a) + (k < .12 ? (1 - k / .12) * 22 : 0)]; }, eixo = (y) => [0, y], pts = ['0 0']; const rasgos = [.33, .52, .7]; let k = 0;
    for (const r of [...rasgos, 1.01]) { for (; k < r - .036 && k <= 1; k += .02) pts.push(B(k).map((v) => v.toFixed(1)).join(' ')); if (r > 1) break; const p = B(r), y = p[1] * .8, x = p[0] * .3; pts.push(`${(x + p[0] * .04).toFixed(1)} ${(y - 4).toFixed(1)}`, `${(x - d * 1.5).toFixed(1)} ${y.toFixed(1)}`, `${(x + p[0] * .04).toFixed(1)} ${(y + 4).toFixed(1)}`); k = r + .036; }
    return pt('M' + pts.join('L') + 'L0 126Z', cor, ' stroke="' + cor + '" stroke-width="3" stroke-linejoin="round"'); };
  return gr(`rotate(${gira}) scale(${s})`, meia(1, luzDir > 0 ? c : c2) + meia(-1, luzDir > 0 ? c2 : c) + tr('M0 0V118', c2, 2.2)); };
const monstera = (folhas) => folhas.map(([x, y, g, s, c, c2]) => tr(`M0 -70Q${x * .25} ${y * .75} ${x} ${y}`, '#6C8B77', 5)).join('') + folhas.map(([x, y, g, s, c, c2]) => gr(`translate(${x} ${y})`, folhaM(g, s, c, c2))).join('') + pt('M-44 -84H44L34 0H-34Z', '#C9724F') + re(-50, -96, 100, 20, 6, '#E58A66');
const sala = (w, h, y, parede, chao, roda) => re(Q.x, Q.y, w, h, 0, parede) + re(Q.x, y, w, h, 0, chao) + re(Q.x, y - 10, w, 12, 0, roda);

// o emaranhado: sempre o mesmo desenho, porque o sorteio começa sempre do mesmo ponto; pula = quantos sorteios saltar para ter outro
// liga = [x, y, dx, dy]: gira o emaranhado até a ponta cair em x, y e entra na direção dx, dy, para o fio de fora continuar nele sem emenda; as pontas soltas terminam escondidas no miolo
const no = (cx, cy, r, k, pula = 0, liga) => { let s = 11; const alea = () => (s = (s * 16807) % 2147483647) / 2147483647; while (pula--) alea(); const p = []; let a = 0; for (let i = 0; i < k; i++) { a += 1.9 + alea() * 1.5; const q = r * (.7 + 1 * alea()); p.push([cx + q * Math.cos(a) * 1.1, cy + q * Math.sin(a) * .9]); } if (liga) { const [x, y, dx, dy] = liga, g = Math.atan2(y - cy, x - cx) - Math.atan2(p[0][1] - cy, p[0][0] - cx), C = Math.cos(g), S = Math.sin(g); p.forEach((q, i) => { const u = q[0] - cx, v = q[1] - cy; p[i] = [cx + u * C - v * S, cy + u * S + v * C]; }); const l = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) / Math.hypot(dx, dy); p[0] = [x, y]; p[1] = [x + dx * l, y + dy * l]; } else p[0] = [cx, cy]; p[k - 1] = [2 * cx - p[k - 2][0], 2 * cy - p[k - 2][1]]; p.forEach((q) => q.forEach((v, i) => { q[i] = Math.round(v * 10) / 10; })); let d = `M${p[0]}`; for (let i = 1; i < k - 1; i++) d += `Q${p[i]} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; return d; };
const pontos = (cx, cy, r, st, cor, f) => { let s = ''; for (let i = -9; i < 10; i++) for (let j = -9; j < 10; j++) { const x = cx + i * st, y = cy + j * st; if (Math.hypot(x - cx, y - cy) > r) continue; const d = Math.hypot(x - f[0], y - f[1]), g = Math.exp(-((d / (st * 2)) ** 2)); s += `<circle cx="${x}" cy="${y}" r="${(st * (.12 + .27 * g)).toFixed(1)}" opacity="${(.55 + .45 * g).toFixed(2)}"/>`; } return `<g fill="${cor}">${s}</g>`; };
const busto = (c, x, y, s, v, o = {}) => gr(`translate(${x} ${y}) scale(${s * v} ${s})`, pessoa({ cor: c, ...o, y: 226 }));
const fio = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * 2}" stroke-linecap="round" opacity=".45" filter="url(#b10)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export { Q, P, sil, contra, rad, svg, recorte, cai, molda, alcanca, ilumina, projeta, sombra, defsSombra, opcoes, mult, tela, poltrona, vaso, monstera, sala, no, pontos, busto, fio };
