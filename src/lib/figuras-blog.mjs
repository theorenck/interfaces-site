// Figuras de dentro dos artigos. No texto, entram com [[nome]]. As palavras são as das artes antigas; o desenho é o nosso.
// As ilustrações saem de ferramentas/ilustracoes/cenas-explica.mjs.
import { versao } from './capas-blog.mjs';
const A = '#F7C848', img = (n, alt, h = 720) => `<img src="${versao(`/blog/artigos/${n}.webp`)}" alt="${alt}" width="960" height="${h}" loading="lazy">`;
const passos = [
  ['a tarefa parece <b>enorme</b>', img('ciclo-1', 'Um homem olha para cima, na sombra de uma pilha de pastas que passa do teto')],
  ['vem a sensação de <b>bloqueio</b>', img('ciclo-2', 'Ele encosta a mão em um muro de tijolos. A mesa e a luz ficam do outro lado')],
  ['a <b>culpa</b> aumenta', img('ciclo-3', 'Ele anda curvado, com uma pedra enorme nas costas')],
  ['e o ciclo se <b>repete</b>', img('ciclo-4', 'Ele caminha dentro de uma roda feita de duas setas')],
];
const seta = (k) => `<svg class="seta s${k}" viewBox="0 0 34 34" aria-hidden="true"><path d="M4 17h24M19 8l9 9-9 9" fill="none" stroke="${A}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const FIGURAS = {
  'ciclo-da-procrastinacao': `<figure class="fig-artigo ciclo"><p class="tit">O ciclo funciona mais ou menos assim:</p><ol>${passos.map(([t, s], k) => `<li>${s}<span>${t}</span>${seta(k + 1)}</li>`).join('')}</ol><figcaption>Muitas vezes, a pessoa quer muito fazer, mas não consegue iniciar. E isso desgasta emocionalmente.</figcaption></figure>`,
  'cerebro-e-motivacao': `<figure class="fig-artigo cerebro">${img('cerebro', 'Perfil do mesmo homem. Dentro da cabeça aparece o cérebro, e na frente dele brilha uma faísca', 960)}<div><p class="tit">E o que isso tem a ver com o cérebro?</p><p>Algumas pessoas têm um funcionamento cerebral com menor regulação dopaminérgica — ou seja, o cérebro tem dificuldade em manter motivação em tarefas que não oferecem estímulo imediato.</p><p><b>Não é questão de simples escolha. É uma questão de como o cérebro reage.</b></p></div></figure>`,
  'pensa-diferente': `<blockquote class="citada">Está tudo bem se a sua mente <em>pensa diferente</em>, age diferente e enxerga o mundo de outra forma.</blockquote>`,
  tapete: `<blockquote class="citada">Sem querer, às vezes <em>puxamos o nosso próprio tapete</em>. Parece que nenhuma escolha é boa o suficiente — você é 8 ou 80?</blockquote>`,
};
