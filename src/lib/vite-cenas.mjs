// import cena from '../cenas/equipe.html?cena'   -> { html, moldes, css, titulo } no servidor
// import '../cenas/equipe.html?cena-script'      -> lógica da cena no navegador
// import moldura from 'virtual:moldura'          -> cabeçalho e rodapé para páginas de texto
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compila } from './compila-cena.mjs';
import { arruma, arrumaScript } from './arruma.mjs';

const QUEM = fileURLToPath(new URL('../cenas/quem-somos.html', import.meta.url));
const RUNTIME = fileURLToPath(new URL('./cena-runtime.js', import.meta.url));

// a moldura sai da cena "Quem somos": quando o desenho de lá muda, blog e avisos mudam junto
function fazMoldura(fonte) {
  const i = fonte.indexOf('<section'), f = fonte.indexOf('<footer');
  const molde = (fonte.slice(0, i) + '<p id="miolo"></p>' + fonte.slice(f))
    .replace(/<a([^>]*?)href="#topo" aria-current="page" onClick="\{\{ \w+ \}\}"([^>]*)>Quem somos<\/a>/g, (_, a, b) => `<a${a}href="/quem-somos"${b.replace(/text-decoration: underline[^"]*/, 'text-decoration: none')}>Quem somos</a>`)
    .replaceAll('Vim%20pela%20p%C3%A1gina%20Quem%20somos', 'Vim%20pelo%20blog');
  const c = compila(molde, arruma);
  const [topo, pe] = c.html.split('<p id="miolo"></p>');
  return { ...c, topo, pe };
}
const logica = (r) => `import { DCLogic, montaCena } from ${JSON.stringify(RUNTIME)};\n${arrumaScript(r.script)}\nmontaCena(Component, ${JSON.stringify(r.lig)}, document.getElementById('cena'));`;

export default function cenas() {
  return {
    name: 'cenas', enforce: 'pre',
    async resolveId(id, de) {
      if (/^virtual:moldura(-script)?$/.test(id)) return '\0' + id + '.js';
      const m = id.match(/^(.*)\.html\?(cena|cena-script)$/); if (!m) return;
      const r = await this.resolve(m[1] + '.html', de, { skipSelf: true });
      return '\0' + m[2] + ':' + r.id + '.js';
    },
    load(id) {
      if (id.startsWith('\0virtual:moldura')) {
        this.addWatchFile(QUEM);
        const r = fazMoldura(readFileSync(QUEM, 'utf8'));
        if (id.includes('script')) return logica(r);
        const { topo, pe, moldes, css } = r;
        return 'export default ' + JSON.stringify({ topo, pe, moldes, css });
      }
      const m = id.match(/^\0(cena|cena-script):(.*)\.js$/); if (!m) return;
      this.addWatchFile(m[2]);
      const r = compila(readFileSync(m[2], 'utf8'), arruma);
      if (m[1] === 'cena-script') return logica(r);
      const { html, moldes, css, titulo } = r;
      return 'export default ' + JSON.stringify({ html, moldes, css, titulo });
    },
  };
}
