// Abertura das páginas de serviço: a ilustração quadrada toca uma vez, quando aparece na tela, e para no último quadro.
// Sem JavaScript fica o primeiro quadro; com movimento reduzido, economia de dados ou vídeo recusado, fica o último.
// O vídeo é baixado inteiro (até 600 KB) antes de tocar, porque o Safari só aceita vídeo em pedaços e nem todo servidor entrega assim.
const caixa = document.querySelector('[data-abertura]'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (caixa && !calmo) {
  const base = '/img/abertura-' + caixa.dataset.abertura, img = caixa.querySelector('img');
  const fim = () => { caixa.querySelector('video')?.remove(); img.srcset = `${base}-640.webp 640w, ${base}.webp 1120w`; };
  const abre = async () => {
    try {
      const r = await fetch(base + (caixa.clientWidth * devicePixelRatio > 800 ? '' : '-640') + '.mp4');
      if (!r.ok) throw 0;
      const v = document.createElement('video');
      v.muted = v.playsInline = true;
      v.setAttribute('aria-hidden', 'true');
      v.disablePictureInPicture = true;
      v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border-radius:inherit;pointer-events:none';
      v.src = URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'video/mp4' }));
      v.onerror = fim;
      // só entra por cima da imagem quando já tem quadro para mostrar
      v.addEventListener('playing', () => caixa.append(v), { once: true });
      await v.play();
    } catch { fim(); }
  };
  if (navigator.connection?.saveData) fim();
  else new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); abre(); } }, { threshold: .35 }).observe(caixa);
}
