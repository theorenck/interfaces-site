// Ajustes aplicados ao HTML e à lógica das cenas sem mudar texto visível nem desenho.
import { existsSync } from 'node:fs';
const TEM_PSICO = existsSync(new URL('../cenas/psicoterapia.html', import.meta.url));
// proporção dos logos: reserva o espaço antes de o arquivo chegar (o tamanho na tela continua no style)
const LOGOS = { 'logo-interfaces': [764, 255], 'logo-cta': [614, 217] };
// a página do CTA mantém o endereço do site antigo, que é o que mais traz gente
const rotas = (s) => s
  .replace(/(["'])\/centro-tdah-adulto(?=["'#])/g, '$1/centrodetdahadulto')
  .replace(/https:\/\/www\.interfacespsi\.com\.br\/psicoterapia-presencial/g, TEM_PSICO ? '/psicoterapia' : '/')
  .replace(/\.jpg\b/g, '.webp');
export const arrumaScript = rotas;
export function arruma(h) {
  h = rotas(h).replace(/\s*(<br\s*\/?>)?\s*\[Diretor técnico médico[^\]]*\]/g, '');
  // conversa do WhatsApp abre em outra aba: a pessoa não perde a página
  h = h.replace(/<a\b(?=[^>]*href="https:\/\/wa\.me\/)(?![^>]*\btarget=)/g, '<a target="_blank" rel="noopener"');
  return h.replace(/<img\b[^>]*>/g, (t) => {
    const m = t.match(/src="\/img\/([0-9a-f]{32})\.webp"/);
    const logo = LOGOS[t.match(/src="\/img\/(logo-[a-z]+)\.svg"/)?.[1]];
    if (!m) return t.replace('<img', '<img decoding="async"' + (logo && !/\swidth=/.test(t) ? ` width="${logo[0]}" height="${logo[1]}"` : ''));
    const larga = existsSync(new URL(`../../public/img/${m[1]}-640.webp`, import.meta.url));
    const extra = ' loading="lazy" decoding="async"' + (larga ? ` srcset="/img/${m[1]}-640.webp 640w, /img/${m[1]}.webp 1200w" sizes="auto, (max-width: 860px) 100vw, 640px"` : '');
    return t.replace('<img', '<img' + extra);
  });
}
