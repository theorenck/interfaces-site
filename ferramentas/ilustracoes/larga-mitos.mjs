// O mito 1 do artigo: node larga-mitos.mjs <pasta> "x y largura altura" desenha a cena da sombra com mais parede à esquerda, para o título caber sem encostar na sombra
import { Q } from './luz.mjs';
const [x, y, w, h] = (process.argv[3] || '-346 -50 1826 1130').split(' ').map(Number);
Object.assign(Q, { x, y, w, h });
await import('./cenas-mitos.mjs');
