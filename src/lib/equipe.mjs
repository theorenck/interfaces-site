import fonte from '../cenas/equipe.html?raw';
import { separa, valoresIniciais } from './compila-cena.mjs';
import { SITE, apelido } from './site.mjs';
const { script } = separa(fonte);
const total = valoresIniciais(script).equipe.length;
export const EQUIPE = Array.from({ length: total }, (_, i) => valoresIniciais(script, { i, quem: i }).q);
export const pessoas = EQUIPE.map((q) => ({
  '@type': 'Person', '@id': `${SITE}/equipe#${apelido(q.nome)}`, name: q.nome, jobTitle: q.papel,
  description: q.texto, image: SITE + q.foto.replace('.jpg', '.webp'), url: SITE + '/equipe',
  worksFor: { '@id': SITE + '/#clinica' }, identifier: q.regLinha,
}));
