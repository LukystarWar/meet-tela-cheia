(() => {
  if (window.__meetTelaCheia) return;
  window.__meetTelaCheia = true;

  let caixa = null;

  const avisar = (texto) => {
    const aviso = document.createElement('div');
    aviso.textContent = texto;
    aviso.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#202124;color:#fff;padding:10px 16px;border-radius:8px;font:14px sans-serif';
    (document.fullscreenElement || document.body).appendChild(aviso);
    setTimeout(() => aviso.remove(), 2500);
  };

  const maiorVideo = () =>
    [...document.querySelectorAll('video')]
      .filter((v) => v.srcObject && v.videoWidth && v.offsetWidth)
      .sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight)[0];

  document.addEventListener('dblclick', (e) => {
    if (e.target.closest('button, input, textarea, [role="button"], [role="dialog"]')) return;
    if (document.fullscreenElement) return document.exitFullscreen();

    const original = maiorVideo();
    if (!original) return avisar('Nenhum vídeo encontrado. Fixe a pessoa ou a apresentação.');

    // Cópia do vídeo numa caixa própria: o Meet limita o vídeo original a ~1150 px de largura.
    caixa = document.createElement('div');
    caixa.style.cssText = 'background:#000;width:100vw;height:100vh';
    const copia = document.createElement('video');
    copia.srcObject = original.srcObject;
    copia.muted = true; // o áudio segue no vídeo original
    copia.autoplay = true;
    copia.style.cssText = 'width:100%;height:100%;object-fit:contain';
    caixa.appendChild(copia);
    document.body.appendChild(caixa);
    caixa.requestFullscreen().catch(() => { caixa.remove(); caixa = null; });
  }, true);

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && caixa) {
      caixa.remove();
      caixa = null;
    }
  });
})();
