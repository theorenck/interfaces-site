// Medição com aceite. Nada do Google ou da Meta carrega antes de a pessoa aceitar.
// Fora do www, os envios só aparecem no console: o endereço de teste não suja os números.
const GA = 'G-749B7WJ1W2', ADS = 'AW-16657376009', META = '726176503072055';
const SITE = 'https://www.interfacespsi.com.br', CHAVE = 'ifx-aceite';
const valendo = location.origin === SITE;
const SERVICOS = { '/': 'inicio', '/servicos': 'servicos', '/centrodetdahadulto': 'tdah-adulto', '/avaliacao-neuropsicologica': 'avaliacao', '/psiquiatria': 'psiquiatria', '/psicoterapia': 'psicoterapia', '/tutoria': 'tutoria', '/equipe': 'equipe', '/quem-somos': 'quem-somos', '/contato': 'contato' };
const pagina = SERVICOS[location.pathname] || (/^\/(blog|post\/)/.test(location.pathname) ? 'blog' : 'outra');
const le = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
const guarda = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* navegação privada: pergunta de novo na próxima página */ } };
let ligado = false;

function google(...a) { if (valendo) window.gtag(...a); else console.info('[medição]', ...a); }

// A Meta recebe só o endereço do site e o clique em conversar, nunca a página nem o serviço.
function meta(evento) {
  if (!valendo) { console.info('[medição] meta', evento); return; }
  const q = new URLSearchParams({ id: META, ev: evento, dl: SITE + '/', rl: '', if: 'false', ts: Date.now() });
  const c = new URLSearchParams(location.search).get('fbclid'); let fbc = null;
  try { if (c) sessionStorage.setItem('ifx-fbc', `fb.1.${Date.now()}.${c}`); fbc = sessionStorage.getItem('ifx-fbc'); } catch { /* sem armazenamento */ }
  if (fbc) q.set('fbc', fbc);
  const i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = 'https://www.facebook.com/tr/?' + q;
}

function liga() {
  if (ligado) return; ligado = true;
  if (valendo) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.append(s);
  }
  google('js', new Date());
  // saúde é tema sensível no Google: sem lista de visitantes e sem anúncio personalizado
  google('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  google('config', GA, { pagina });
  google('config', ADS);
  meta('PageView');
  const vistas = new Set();
  const olho = new IntersectionObserver((es) => es.forEach((e) => {
    const nome = e.target.id || e.target.getAttribute('aria-labelledby');
    if (e.isIntersecting && nome && !vistas.has(nome)) { vistas.add(nome); google('event', 'cena_vista', { pagina, cena: nome }); }
  }), { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('section[id], section[aria-labelledby]').forEach((s) => olho.observe(s));
}

document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
  if (!a || !ligado) return;
  const s = a.closest('section'), cena = a.closest('header') ? 'topo' : a.closest('footer') ? 'rodape' : (s && (s.id || s.getAttribute('aria-labelledby'))) || 'pagina';
  google('event', 'contato_whatsapp', { pagina, cena, transport_type: 'beacon' });
  meta('Contact');
}, true);

function pergunta() {
  if (document.getElementById('aceite')) return;
  const d = document.createElement('section'); d.id = 'aceite'; d.setAttribute('aria-label', 'Cookies');
  d.innerHTML = '<p>A gente usa cookies para saber quais páginas e anúncios ajudam quem chega aqui. Tudo bem por você? <a href="/privacidade">Ver como funciona</a></p><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div>';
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
