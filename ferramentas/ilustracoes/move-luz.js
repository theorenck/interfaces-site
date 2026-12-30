/* Micro animações das cenas com luz da página inicial. A luz, a sala e o grão ficam prontos no SVG; aqui só se mexe a peça marcada com data-m.
   historia: v vai de 0 a 1 com a rolagem, os quadros chegam um a um e a cabeça se inclina no fim. mesa: v é a hora, em horas. */
const moveLuz = (el, tipo, v) => {
  const lim = (x) => Math.min(1, Math.max(0, x)), sua = (x) => { x = lim(x); return x * x * (3 - 2 * x); }, n = (x) => Math.round(x * 100) / 100;
  for (const g of el.querySelectorAll('[data-m]')) {
    const [m, i, x, y] = g.dataset.m.split(' ');
    if (m === 'hora') g.setAttribute('transform', `rotate(${n(v * 30)})`);
    if (m === 'minuto') g.setAttribute('transform', `rotate(${n(v * 360)})`);
    if (m === 'cabeca') g.setAttribute('transform', `translate(0 -65) scale(1.544) rotate(${n(9 * sua((v - .66) / .3))} 0 33)`);
    if (m === 'chega') {
      const k = sua((lim(v / .72) - i / 3 * .8) / .2), f = 1 - k, s = g.firstElementChild;
      g.style.display = k > 0 ? '' : 'none';
      g.setAttribute('opacity', n(sua(k / .7)));
      g.setAttribute('transform', `translate(${x} ${n(y - f * 26)}) rotate(${n(f * 9)}) scale(${n(1 - .2 * f)}) translate(${-x} ${-y})`);
      // longe da parede a sombra é comprida; quando o quadro encosta, ela fica rente
      const [a, b] = (s.dataset.r = s.dataset.r || s.getAttribute('transform').match(/-?[\d.]+/g).join(' ')).split(' ').map(Number);
      s.setAttribute('transform', `translate(${n(a * (1 + 3 * f))} ${n(b * (1 + 3 * f))})`);
    }
  }
};
