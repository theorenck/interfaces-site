// Ajustes aplicados ao HTML e à lógica das cenas sem mudar texto visível nem desenho.
import { existsSync } from 'node:fs';
const TEM_PSICO = existsSync(new URL('../cenas/psicoterapia.html', import.meta.url));
// a página do CTA mantém o endereço do site antigo, que é o que mais traz gente
const rotas = (s) => s
  .replace(/(["'])\/centro-tdah-adulto(?=["'#])/g, '$1/centrodetdahadulto')
  .replace(/https:\/\/www\.interfacespsi\.com\.br\/psicoterapia-presencial/g, TEM_PSICO ? '/psicoterapia' : '/')
  .replace(/\.jpg\b/g, '.webp');
export const arrumaScript = rotas;
export function arruma(h) {
  h = rotas(h).replace(/\s*(<br\s*\/?>)?\s*\[Diretor técnico médico[^\]]*\]/g, '');
  return h.replace(/<img\b[^>]*>/g, (t) => {
    const m = t.match(/src="\/img\/([0-9a-f]{32})\.webp"/);
    if (!m) return t.replace('<img', '<img decoding="async"');
    const larga = existsSync(new URL(`../../public/img/${m[1]}-640.webp`, import.meta.url));
    const extra = ' loading="lazy" decoding="async"' + (larga ? ` srcset="/img/${m[1]}-640.webp 640w, /img/${m[1]}.webp 1200w" sizes="auto, (max-width: 860px) 100vw, 640px"` : '');
    return t.replace('<img', '<img' + extra);
  });
}
