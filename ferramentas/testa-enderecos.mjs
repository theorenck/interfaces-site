// Confere todos os endereços antigos e novos contra um servidor: node ferramentas/testa-enderecos.mjs http://127.0.0.1:8787
import { PERMANENTES, TEMPORARIOS } from '../src/redirecionamentos.mjs';
import { readdirSync } from 'node:fs';
const base = process.argv[2]; let ruins = 0, total = 0;
const ve = async (rota, quer, vai) => { total++; const r = await fetch(base + rota, { redirect: 'manual' }); let l = r.headers.get('location'); if (l) l = l.replace(base, '');
  let fim = r.status; if (l) fim = (await fetch(new URL(l, base), { redirect: 'manual' })).status;
  if (r.status !== quer || (vai && l !== vai) || (quer !== 404 && fim !== 200)) { ruins++; console.log('RUIM', rota, r.status, l, fim); } };
for (const [o, st] of [[PERMANENTES, 301], [TEMPORARIOS, 302]]) for (const [de, para] of Object.entries(o)) { await ve(encodeURI(de), st, para); await ve(encodeURI(de).toLowerCase() + '/', st, para); }
const paginas = [...readdirSync('dist').filter((f) => f.endsWith('.html') && f !== '404.html').map((f) => '/' + f.replace(/(index)?\.html$/, '')), ...readdirSync('dist/post').map((f) => '/post/' + f.replace('.html', ''))];
for (const p of paginas) await ve(encodeURI(p), 200);
await ve('/nao-existe', 404);
console.log(`${total - ruins} de ${total} certos`); process.exit(ruins ? 1 : 0);
