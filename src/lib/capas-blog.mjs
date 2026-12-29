import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
// endereço com a versão do arquivo: imagem trocada com o mesmo nome chega na hora a quem já visitou
const visto = {};
export const versao = (u) => (visto[u] ??= u + '?v=' + createHash('md5').update(readFileSync(process.cwd() + '/public' + u)).digest('hex').slice(0, 8));
// Capas do blog: a imagem de cada artigo é public/blog/capas/<arquivo>.webp (e -720.webp), feita por ferramentas/ilustracoes/cenas-capas.mjs.
// Aqui fica só a cor de fundo do topo do artigo.
export const CORES = { 'mitos-tdah-tea': '#F9E3A4', 'ciclo-emocional': '#E3ECDF', 'viver-com-tdah': '#FBE7DC', 'terapia-do-esquema': '#F9E3A4', 'altas-habilidades': '#E3ECDF', procrastinar: '#243336', 'tea-adultos': '#FBE7DC', burnout: '#CFE0E2' };
export const capa = (id) => ({ cor: CORES[id] || '#E3ECDF', src: versao(`/blog/capas/${id}.webp`), srcset: `${versao(`/blog/capas/${id}-720.webp`)} 720w, ${versao(`/blog/capas/${id}.webp`)} 1280w` });
