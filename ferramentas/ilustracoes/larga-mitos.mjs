// O mito 1 do artigo: node larga-mitos.mjs <pasta> "x y largura altura" desenha sombra-base com mais parede à esquerda, para o título caber sem encostar na sombra
import { Q } from './luz.mjs';
const [x, y, w, h] = (process.argv[3] || '-430 -80 2030 1200').split(' ').map(Number);
Object.assign(Q, { x, y, w, h });
await import('./cenas-mitos.mjs');
