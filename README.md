# Site da Interfaces

Site da Interfaces Clínica de Psicologia, em Astro. Sai como arquivos estáticos, servidos pela Cloudflare.

```
npm install
npm run dev                                  # desenvolvimento
npm run build && npm run servir              # como em produção, com os redirecionamentos
npm run enderecos http://127.0.0.1:8787      # confere todos os endereços antigos e novos
```

## Onde fica cada coisa

- `src/cenas/*.html`: as páginas desenhadas, no formato do protótipo (`x-dc`, `sc-if`, `sc-for`, `{{ }}`). Para atualizar uma página, copie o arquivo de `interfaces-site-preview/public` por cima.
- `src/lib/compila-cena.mjs`: na construção, transforma cada cena em HTML completo. `src/lib/cena-runtime.js` (3,5 KB) faz a parte viva no navegador, no lugar do React.
- As cenas com luz da página inicial e do Centro de TDAH Adulto saem de `ferramentas/ilustracoes/cenas-inicio.mjs` e entram nas páginas com `pagina-inicial.mjs`; só as peças com `data-m` se mexem.
- Avaliação, Psicoterapia, Psiquiatria e Tutoria abrem no formato do CTA: texto, botão primário e ilustração quadrada sobre marfim. As quatro ilustrações saem de `ferramentas/ilustracoes/cenas-servicos.mjs`, com as posições da cena original de cada página, e viram vídeo curto e imagens com `ferramentas/abertura-servicos.mjs`. `src/lib/abertura.js` toca o vídeo uma vez e para no último quadro.
- Guias para quem busca no Google (avaliação de TDAH, avaliação de autismo, como funciona, quem procurar): quatro cenas fora do menu, com links no rodapé, em Avaliação, em Serviços, nas perguntas frequentes e no fim de três artigos. As ilustrações `guia-*.webp` saem de `ferramentas/ilustracoes/cenas-google.mjs`.
- `src/lib/arruma.mjs`: ajustes automáticos nas cenas (endereço do CTA, imagens WebP).
- `src/lib/site.mjs`: título, descrição e dados estruturados de cada página.
- `src/blog/*.md`: os artigos. O campo `slug` é o endereço, e os oito primeiros vêm do site antigo: não mude.
- Artigo com direção de arte própria: `src/materias/<arquivo>.astro`, ligado em `src/pages/post/[slug].astro`. As palavras repetem as do `.md`; ao mudar um, mude o outro. As cenas saem de `ferramentas/ilustracoes/cenas-mitos.mjs`, e as capas do índice de `cenas-capas.mjs`, com os personagens do site (`personagens.mjs`) mais luz, sombra e grão (`luz.mjs`). Títulos grandes no máximo do tamanho dos títulos do site, e uma frase de destaque por trecho. O processo da sombra está em `ferramentas/ilustracoes/SOMBRA.md`. O `canvas.mjs` leva cada cena para o canvas do redesign como código que se desenha, não como imagem.
- Todos os artigos são assinados pela equipe da Interfaces, com link para `/equipe`. Figuras entram no texto com `[[nome]]` e ficam em `src/lib/figuras-blog.mjs`; a ilustração de capa, em `src/lib/capas-blog.mjs`; a imagem de compartilhamento, em `public/blog/<arquivo>.jpg`.
- `src/redirecionamentos.mjs`: endereços antigos e para onde vão.
- `src/lib/medicao.js`: o que o site mede, sempre depois do aceite. Eventos: `cena_vista`, `leitura` (25, 50, 75 e 95% da página), `pergunta_aberta`, `rota_aberta` e `contato_whatsapp`. Só o www envia dados. Quem é da equipe abre o site uma vez com `?equipe=sim` e deixa de contar nos relatórios.
- `fotos/`: originais. Depois de mexer, rode `npm run imagens`.

## Regras

- O texto visível das páginas só muda com a aprovação do Theo.
- `/centrodetdahadulto` é o endereço que mais traz gente do Google. Não mude.
- Nada de depoimento de paciente nem de preço como propaganda (regras do CFP).
- Cada busca tem uma única página responsável.
