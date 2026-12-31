// Medição com aceite. Nada do Google ou da Meta carrega antes de a pessoa aceitar.
// Fora do www, os envios só aparecem no console: o endereço de teste não suja os números.
// Equipe: abrir qualquer página com ?equipe=sim marca este navegador, e as visitas dele ficam fora dos
// relatórios (traffic_type internal). Fora do www, essa marca manda os eventos só para o DebugView. ?equipe=nao desfaz.
const GA = 'G-RD2495CHTM', ADS = 'AW-16657376009', META = '726176503072055';
const SITE = 'https://www.interfacespsi.com.br', CHAVE = 'ifx-aceite';
const valendo = location.origin === SITE;
const SERVICOS = { '/': 'inicio', '/servicos': 'servicos', '/centrodetdahadulto': 'tdah-adulto', '/avaliacao-neuropsicologica': 'avaliacao', '/psiquiatria': 'psiquiatria', '/psicoterapia': 'psicoterapia', '/tutoria-tdah': 'tutoria', '/equipe': 'equipe', '/quem-somos': 'quem-somos', '/contato': 'contato', '/avaliacao-tdah-adultos': 'guia-tdah', '/avaliacao-autismo-adultos': 'guia-autismo', '/como-funciona-avaliacao-neuropsicologica': 'guia-etapas', '/psicologo-neuropsicologo-ou-psiquiatra': 'guia-quem-procurar' };
const pagina = SERVICOS[location.pathname] || (/^\/(blog|post\/)/.test(location.pathname) ? 'blog' : 'outra');
const le = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
const guarda = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* navegação privada: pergunta de novo na próxima página */ } };
const equipe = (() => {
  const u = new URL(location.href), pedido = u.searchParams.get('equipe');
  if (pedido) { u.searchParams.delete('equipe'); history.replaceState(history.state, '', u); }
  try {
    if (pedido === 'sim') localStorage.setItem('ifx-equipe', '1');
    if (pedido === 'nao') localStorage.removeItem('ifx-equipe');
    return localStorage.getItem('ifx-equipe') === '1';
  } catch { return pedido === 'sim'; }
})();
const anuncios = valendo && !equipe, envia = valendo || equipe;
let ligado = false, lido = 0;

function google(...a) { if (envia) window.gtag(...a); if (!valendo) console.info('[medição]', ...a); }
// Página, cena e pergunta vão só para o Analytics. Sem send_to, a etiqueta do Google Ads receberia junto.
const evento = (nome, dados) => google('event', nome, { send_to: GA, pagina, ...dados });
const cenaDe = (el) => { const s = el.closest('section'); return el.closest('header') ? 'topo' : el.closest('footer') ? 'rodape' : (s && (s.id || s.getAttribute('aria-labelledby'))) || 'pagina'; };
const texto = (el) => (el.textContent.trim() || el.getAttribute('aria-label') || 'sem texto').replace(/\s+/g, ' ').slice(0, 90);


// A Meta recebe só o endereço do site e o clique em conversar, nunca a página nem o serviço.
function meta(evento) {
  if (!anuncios) { console.info('[medição] meta', evento); return; }
  const q = new URLSearchParams({ id: META, ev: evento, dl: SITE + '/', rl: '', if: 'false', ts: Date.now() });
  const c = new URLSearchParams(location.search).get('fbclid'); let fbc = null;
  try { if (c) sessionStorage.setItem('ifx-fbc', `fb.1.${Date.now()}.${c}`); fbc = sessionStorage.getItem('ifx-fbc'); } catch { /* sem armazenamento */ }
  if (fbc) q.set('fbc', fbc);
  const i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = 'https://www.facebook.com/tr/?' + q;
}

function liga() {
  if (ligado) return; ligado = true;
  if (envia) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.append(s);
  }
  google('js', new Date());
  // saúde é tema sensível no Google: sem lista de visitantes e sem anúncio personalizado
  google('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  google('config', GA, { pagina, ...(equipe && { traffic_type: 'internal' }), ...(!valendo && { debug_mode: true }) });
  if (anuncios) google('config', ADS);
  meta('PageView');
  const cenas = [...document.querySelectorAll('section[id]:not(#aceite), section[aria-labelledby]')], vistas = new Set();
  const olho = new IntersectionObserver((es) => es.forEach((e) => {
    const cena = e.target.id || e.target.getAttribute('aria-labelledby');
    if (e.isIntersecting && !vistas.has(cena)) { vistas.add(cena); evento('cena_vista', { cena, ordem: cenas.indexOf(e.target) + 1 }); }
  }), { rootMargin: '-45% 0px -45% 0px' });
  cenas.forEach((s) => olho.observe(s));
  // Quanto da página a pessoa percorreu. As cenas longas, como a da avaliação, precisam disso.
  addEventListener('scroll', () => {
    const p = 100 * (scrollY + innerHeight) / document.documentElement.scrollHeight;
    for (const marco of [25, 50, 75, 95]) if (p >= marco && lido < marco) { lido = marco; evento('leitura', { percentual: marco }); }
  }, { passive: true });
  document.addEventListener('toggle', (e) => {
    if (e.target.tagName !== 'DETAILS' || !e.target.open) return;
    evento('pergunta_aberta', { cena: cenaDe(e.target), pergunta: texto(e.target.querySelector('summary')) });
  }, true);
}

document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || !ligado) return;
  const dados = () => ({ cena: cenaDe(a), botao: texto(a), percentual: lido, transport_type: 'beacon' });
  if (a.href.startsWith('https://wa.me/')) { evento('contato_whatsapp', dados()); meta('Contact'); }
  else if (/^https:\/\/(www\.google\.com\/maps|waze\.com)\//.test(a.href)) evento('rota_aberta', dados());
}, true);

function pergunta() {
  if (document.getElementById('aceite')) return;
  const d = document.createElement('section'); d.id = 'aceite'; d.setAttribute('aria-label', 'Cookies');
  d.innerHTML = '<p>A gente usa cookies para saber quais páginas ajudam quem chega aqui. Tudo bem por você? <a href="/privacidade">Ver como funciona</a></p><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div>';
  d.addEventListener('click', (e) => {
    const v = e.target.dataset && e.target.dataset.v; if (!v) return;
    guarda(v); d.remove();
    if (v === 'sim') liga(); else if (ligado) location.reload();
  });
  document.body.append(d);
}

// Apaga o que o Google gravou quando a pessoa muda de ideia.
function esquece() {
  document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => /^(_ga|_gcl|_gid)/.test(n)).forEach((n) => {
    for (const dom of ['', '; domain=.interfacespsi.com.br', '; domain=' + location.hostname]) document.cookie = n + '=; path=/; max-age=0' + dom;
  });
}
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-aceite]')) { try { localStorage.removeItem(CHAVE); } catch { /* nada guardado */ } esquece(); pergunta(); } });

const v = le();
if (v === 'sim') (window.requestIdleCallback || setTimeout)(liga); else if (v !== 'nao') pergunta();
