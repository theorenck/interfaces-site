// Ilustrações do índice do blog, uma por artigo (nome do arquivo em src/blog). Fundo na cor `cor`; o desenho cabe em 480 x 320.
const I = '#243336', C = '#FC7E5B', A = '#F7C848', B = '#F7F6EC', V = '#6B8F7A', S = '#C1D3BC';
const janela = (x, y, r, cor, k = '') => `<g class="${k}" transform="translate(${x} ${y}) rotate(${r})"><rect x="5" y="8" width="190" height="128" rx="12" fill="${I}" opacity=".18"/><rect width="190" height="128" rx="12" fill="${B}"/><path d="M12 0h166a12 12 0 0 1 12 12v16H0V12A12 12 0 0 1 12 0z" fill="${cor}"/><circle cx="16" cy="14" r="4" fill="${B}"/><circle cx="30" cy="14" r="4" fill="${B}"/><rect x="16" y="44" width="70" height="66" rx="8" fill="${cor}" opacity=".35"/><path d="M102 54h70M102 74h54M102 94h62" stroke="${I}" stroke-width="6" stroke-linecap="round" opacity=".75"/></g>`;
export const CAPAS = {
  'mitos-tdah-tea': { cor: '#F9E3A4', svg: `
<g class="mexe-e"><circle cx="186" cy="160" r="104" fill="${C}"/><path d="M112 168c22-62 52 46 74-8s-46-46-34 4 62 58 74 8-34-74-64-60-36 92 6 92 54-34 40-62" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/></g>
<g class="mexe-d"><circle cx="294" cy="160" r="104" fill="${V}" opacity=".88"/><g fill="${B}">${[0, 1, 2, 3, 4].map((l) => [0, 1, 2, 3, 4].map((c) => (Math.abs(l - 2) + Math.abs(c - 2) > 3 ? '' : `<circle cx="${250 + c * 26}" cy="${108 + l * 26}" r="${l === 2 && c === 2 ? 10 : 6}"${l === 2 && c === 2 ? ` fill="${A}"` : ''}/>`)).join('')).join('')}</g></g>` },
  'ciclo-emocional': { cor: '#E3ECDF', svg: `
<ellipse cx="240" cy="284" rx="150" ry="10" fill="${I}" opacity=".12"/>
<g class="pesa"><path d="M128 142l-14-44 34-50 62-24 78 6 52 34 20 48-20 34-70 8-92-2z" fill="${I}"/><path d="M148 48l62-24 78 6-54 34zM234 64l54-34 52 34-34 26z" fill="#4A6166"/><path d="M148 48l86 16-26 52-94-18z" fill="#354A4F"/></g>
<path d="M206 170v-10a10 10 0 0 1 10-10h48a10 10 0 0 1 10 10v10" fill="none" stroke="#8A5A3C" stroke-width="10"/>
<path d="M142 172a14 14 0 0 1 14-14c56 9 112 9 168 0a14 14 0 0 1 14 14l8 98a14 14 0 0 1-14 14H148a14 14 0 0 1-14-14z" fill="${C}"/><path d="M139 208c66 24 136 24 202 0" fill="none" stroke="${I}" stroke-width="5"/><rect x="224" y="212" width="32" height="26" rx="6" fill="${A}" stroke="${I}" stroke-width="5"/>` },
  'viver-com-tdah': { cor: '#FC7E5B', svg: janela(64, 72, -9, V) + janela(230, 48, 8, '#F2A93B') + janela(80, 156, 5, I, 'mexe-e') + janela(222, 150, -5, A, 'mexe-d') + `<path d="M356 232l0 46 12-11 9 19 11-5-9-19 16-2z" fill="${I}" stroke="${B}" stroke-width="4" stroke-linejoin="round"/>` },
  'terapia-do-esquema': { cor: '#F7C848', svg: `
<g fill="none" stroke-linecap="round"><path id="volta" d="M240 160c-34-62-140-78-140 0s106 62 140 0 140-78 140 0-106 62-140 0z" stroke="${I}" stroke-width="46"/><path d="M240 160c-34-62-140-78-140 0s106 62 140 0 140-78 140 0-106 62-140 0z" stroke="${B}" stroke-width="4" stroke-dasharray="14 16"/></g>
<g class="anda"><circle r="17" fill="${C}" stroke="${B}" stroke-width="5"/></g>` },
  'altas-habilidades': { cor: '#C1D3BC', svg: `
<path d="M84 84l104-28v190L84 274z" fill="${B}"/><path d="M188 56l104 28v190l-104-28z" fill="#E9E6D2"/><path d="M292 84l104-28v190l-104 28z" fill="${B}"/>
<path d="M84 196c40-20 66 18 104 4v46L84 274z" fill="${V}" opacity=".55"/><path d="M292 84l104-28v62c-40 22-66-10-104 6z" fill="${A}"/><path d="M188 120c36 6 66 34 104 22v42c-40 10-70-18-104-24z" fill="#9CC3C9" opacity=".7"/>
<path d="M118 232c14-54 48-20 62-66s52-40 74-8 46 40 82-12" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 15"/><circle cx="118" cy="232" r="10" fill="${I}"/>
<g class="pula"><path d="M344 146c-24-30-34-44-34-62a34 34 0 0 1 68 0c0 18-10 32-34 62z" fill="${C}"/><circle cx="344" cy="84" r="13" fill="${B}"/></g>` },
  procrastinar: { cor: '#243336', svg: `
<g class="treme"><path d="M172 252l-22 30M308 252l22 30" stroke="${A}" stroke-width="14" stroke-linecap="round"/><path d="M132 112a42 42 0 0 1 64-50z" fill="${C}"/><path d="M348 112a42 42 0 0 0-64-50z" fill="${C}"/><path d="M240 58V38M222 36h36" stroke="${A}" stroke-width="10" stroke-linecap="round"/><circle cx="240" cy="164" r="106" fill="${A}"/><circle cx="240" cy="164" r="84" fill="${B}"/><path d="M240 94v12M240 222v12M170 164h12M298 164h12" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M240 164v-46M240 164l34 20" stroke="${I}" stroke-width="9" stroke-linecap="round"/><circle cx="240" cy="164" r="9" fill="${C}"/></g>
<g fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M376 96h26l-26 32h26"/><path d="M416 46h34l-34 42h34"/></g>` },
  'tea-adultos': { cor: '#FBE7DC', svg: `
<g fill="none" stroke-width="7" stroke-linecap="round"><path d="M70 130c-14 26-14 54 0 80M44 112c-22 38-22 78 0 116" stroke="${C}"/><path d="M410 130c14 26 14 54 0 80M436 112c22 38 22 78 0 116" stroke="${C}"/></g>
<path d="M124 184v-22a116 116 0 0 1 232 0v22" fill="none" stroke="${I}" stroke-width="20" stroke-linecap="round"/><path d="M150 92a116 116 0 0 1 180 0" fill="none" stroke="${V}" stroke-width="32" stroke-linecap="round"/>
<rect x="96" y="160" width="62" height="106" rx="30" fill="${V}"/><rect x="322" y="160" width="62" height="106" rx="30" fill="${V}"/><rect x="140" y="170" width="32" height="86" rx="16" fill="${A}"/><rect x="308" y="170" width="32" height="86" rx="16" fill="${A}"/>
<path class="onda" d="M194 214c10 0 10-14 20-14s10 28 22 28 10-28 22-28 10 14 28 14" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>` },
  burnout: { cor: '#CFE0E2', svg: `
<rect x="92" y="96" width="270" height="136" rx="28" fill="${B}" stroke="${I}" stroke-width="12"/><path d="M380 138h8a14 14 0 0 1 14 14v24a14 14 0 0 1-14 14h-8z" fill="${I}"/><rect class="pisca" x="114" y="118" width="34" height="92" rx="10" fill="${C}"/>
<g stroke="${I}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M212 156c6 7 18 7 24 0M268 156c6 7 18 7 24 0M236 192c10-10 22-10 32 0"/></g>` },
};
