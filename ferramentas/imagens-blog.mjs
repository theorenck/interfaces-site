// Imagens dos artigos: node ferramentas/imagens-blog.mjs <pasta com os originais>
import sharp from 'sharp';
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
const de = process.argv[2]; mkdirSync('public/blog', { recursive: true });
await Promise.all(readdirSync('src/blog').flatMap((f) => {
  const t = readFileSync('src/blog/' + f, 'utf8'), capa = t.match(/^capa: (.*)$/m)[1];
  const faz = (n, fim, g) => g(sharp(`${de}/${n}`)).toFile('public/blog/' + n.replace(/~.*/, '') + fim);
  return [faz(capa, '-capa.jpg', (s) => s.resize(1200, 630, { fit: 'contain', background: '#FBE7DC' }).jpeg({ quality: 82 })),
    ...[...t.matchAll(/\[\[(.*?) \| .*?\]\]/g)].map((m) => faz(m[1], '.webp', (s) => s.resize({ width: 880, withoutEnlargement: true }).webp({ quality: 80 })))];
}));
