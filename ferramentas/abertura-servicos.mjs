/* Filma as aberturas de serviço, desenhadas por ilustracoes/cenas-servicos.mjs, e grava em public/img, para cada página:
   abertura-<página>.webp (o fim da cena), abertura-<página>-0.webp (o primeiro quadro) e abertura-<página>.mp4, cada um também em -640.
   Uso, na raiz do repositório: node ferramentas/abertura-servicos.mjs <pasta de rascunho> [páginas]. Sem páginas, refaz as quatro. Precisa de ffmpeg, playwright-core e Chrome (variáveis FFMPEG e CHROME, se estiverem fora do lugar comum), porque os filtros de luz dependem do navegador. */
import { execFile, execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { promisify } from 'node:util';
import { createRequire } from 'node:module';
import sharp from 'sharp';
const { chromium } = createRequire(process.cwd() + '/')(process.env.PLAYWRIGHT || 'playwright-core');
const QPS = 25, pasta = process.argv[2], roda = promisify(execFile), ffmpeg = process.env.FFMPEG || 'ffmpeg';
const paginas = process.argv[3] ? process.argv.slice(3) : ['avaliacao-neuropsicologica', 'psicoterapia', 'psiquiatria', 'tutoria'];
for (const p of paginas) rmSync(`${pasta}/${p}`, { recursive: true, force: true });
mkdirSync(pasta, { recursive: true });
execFileSync('node', ['ferramentas/ilustracoes/cenas-servicos.mjs', pasta, QPS]);
const fonte = readFileSync('public/fontes/exo-2-latin-wght-normal.woff2').toString('base64');
await Promise.all(paginas.map(async (p) => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' }), g = await b.newPage({ viewport: { width: 1120, height: 1120 } }), dir = `${pasta}/${p}`;
  await g.setContent(`<style>@font-face{font-family:'Exo 2 Variable';src:url(data:font/woff2;base64,${fonte});font-weight:100 900}body{margin:0;font-family:'Exo 2 Variable'}svg{display:block}</style><div>S</div>`);
  await g.evaluate(() => document.fonts.load("600 19px 'Exo 2 Variable'"));
  const quadros = readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  for (const f of quadros) {
    await g.evaluate((h) => { document.querySelector('div').innerHTML = h; }, readFileSync(`${dir}/${f}`, 'utf8'));
    await g.screenshot({ path: `${dir}/${f.replace('.svg', '.png')}` });
  }
  await b.close();
  const png = (f) => `${dir}/${f.replace('.svg', '.png')}`, sai = `public/img/abertura-${p}`;
  await Promise.all([[1120, '', 21], [640, '-640', 22]].flatMap(([w, s, crf]) => [
    sharp(png(quadros.at(-1))).resize({ width: w }).webp({ quality: 90, effort: 6 }).toFile(`${sai}${s}.webp`),
    sharp(png(quadros[0])).resize({ width: w }).webp({ quality: 90, effort: 6 }).toFile(`${sai}-0${s}.webp`),
    roda(ffmpeg, ['-y', '-loglevel', 'error', '-framerate', QPS, '-i', `${dir}/%03d.png`, '-vf', `scale=${w}:${w}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p`, '-c:v', 'libx264', '-preset', 'slower', '-crf', crf, '-g', 250, '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', '-an', `${sai}${s}.mp4`]),
  ]));
}));
