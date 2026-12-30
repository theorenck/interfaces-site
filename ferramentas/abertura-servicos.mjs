/* Grava em public/img as ilustrações das aberturas de serviço, desenhadas por ilustracoes/cenas-servicos.mjs.
   Uso: node ferramentas/abertura-servicos.mjs <pasta com os PNG de 1120 x 1120>. O SVG vira PNG no Chrome, porque os filtros de luz dependem do navegador. */
import sharp from 'sharp';
const pasta = process.argv[2];
await Promise.all(['avaliacao-neuropsicologica', 'psicoterapia', 'psiquiatria', 'tutoria'].flatMap((p) => [[1120, ''], [640, '-640']].map(([w, s]) => sharp(`${pasta}/${p}.png`).resize({ width: w }).webp({ quality: 90, effort: 6 }).toFile(`public/img/abertura-${p}${s}.webp`))));
