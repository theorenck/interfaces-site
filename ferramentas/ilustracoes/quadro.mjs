// Cena larga: node cenas-capas.mjs <pasta> "x y largura altura" desenha as capas com mais parede em volta, para a abertura dos artigos
import { Q } from './luz.mjs';
const [x, y, w, h] = (process.argv[3] || '0 0 960 600').split(' ').map(Number);
Object.assign(Q, { x, y, w, h });
