// Transforma o texto do artigo na página de leitura: listas que vinham com emoji, frases de destaque, mitos numerados e referências. As palavras não mudam.
import { FIGURAS } from './figuras-blog.mjs';
const MARCAS = { '🔸': 'ponto', '🆗': 'sim', '❌': 'nao', '➡': 'fala' };
const SOLTOS = /(🧠|📌|📲|📍|🟠)\s*/gu;
const marca = (t) => MARCAS[[...t.replace(/^(<strong>)?/, '')][0]];
export function artigo(html) {
  const blocos = html.replace(/\uFE0F/g, '').split(/\n(?=<(?:p|h2|h3|ul|ol)[ >])/), sai = [];
  let lista = null, refs = false;
  const fecha = () => { if (lista) sai.push(`<ul class="${lista.tipo}">${lista.itens.map((x) => `<li>${x}</li>`).join('')}</ul>`); lista = null; };
  for (const bloco of blocos) {
    const p = bloco.trim().match(/^<p>([\s\S]*)<\/p>$/);
    if (!p) { fecha(); sai.push(bloco.replace(/(<h2[^>]*>)(\d) - /, (_, h, n) => h.replace('<h2', '<h2 class="mito"') + `<span>${n}</span>`)); continue; }
    const linhas = p[1].split(/<br\s*\/?>\s*/), tipo = marca(linhas[0]);
    if (tipo && linhas.every((l) => marca(l) === tipo)) {
      if (lista && lista.tipo !== tipo) fecha();
      lista = lista || { tipo, itens: [] };
      lista.itens.push(...linhas.map((l) => l.replace(/<\/?strong>/g, '').replace(/^\S+\s*/u, ''))); continue;
    }
    fecha();
    const fig = p[1].match(/^\[\[([^\]]+)\]\]$/); if (fig) { if (!FIGURAS[fig[1]]) throw new Error('Figura do blog não encontrada: ' + fig[1]); sai.push(FIGURAS[fig[1]]); continue; }
    if (/^<em><strong>Referências|^<strong><em>Referências/.test(p[1])) { refs = true; sai.push('<section class="refs"><h2>Referências</h2>'); continue; }
    const t = p[1].replace(SOLTOS, ''), so = t.match(/^<strong>([^]*)<\/strong>$/);
    if (so && !so[1].includes('<strong>')) sai.push(/:$/.test(so[1]) ? `<p class="puxa">${so[1]}</p>` : `<p class="frisa">${so[1]}</p>`);
    else sai.push(`<p>${t}</p>`);
  }
  fecha(); if (refs) sai.push('</section>');
  return sai.join('\n');
}
