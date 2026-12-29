// Só roda quando nenhum arquivo do site atende ao endereço pedido.
import { PERMANENTES, TEMPORARIOS } from './redirecionamentos.mjs';
const chave = (p) => { try { p = decodeURIComponent(p); } catch { /* endereço malformado: compara como veio */ } return p.normalize('NFC').toLowerCase().replace(/(.)\/+$/, '$1'); };
const mapa = (o) => new Map(Object.entries(o).map(([k, v]) => [chave(k), v]));
const fixos = mapa(PERMANENTES), provisorios = mapa(TEMPORARIOS);

export default {
  async fetch(pedido, env) {
    const url = new URL(pedido.url), k = chave(url.pathname);
    const destino = fixos.get(k) || provisorios.get(k);
    if (destino) return new Response(null, { status: fixos.has(k) ? 301 : 302, headers: { location: destino + url.search, 'cache-control': 'public, max-age=3600' } });
    if (k !== url.pathname && k !== '/') {
      // mesmo endereço escrito de outro jeito (maiúscula, acento decomposto): tenta o canônico
      const r = await env.ASSETS.fetch(new Request(new URL(encodeURI(k), url), pedido));
      if (r.status === 200) return url.pathname === encodeURI(k) ? r : Response.redirect(new URL(encodeURI(k) + url.search, url), 301);
    }
    const r = await env.ASSETS.fetch(new URL('/404', url));
    return new Response(r.body, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  },
};
