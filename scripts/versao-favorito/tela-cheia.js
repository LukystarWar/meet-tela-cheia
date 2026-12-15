(() => {
  const avisar = (texto) => {
    const aviso = document.createElement('div');
    aviso.textContent = texto;
    aviso.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#202124;color:#fff;padding:10px 16px;border-radius:8px;font:14px sans-serif';
    document.body.appendChild(aviso);
    setTimeout(() => aviso.remove(), 3000);
  };

  if (window.__meetTelaCheia) return avisar('Tela cheia já está ativa: dê duplo clique.');
  window.__meetTelaCheia = true;

  document.addEventListener('dblclick', () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    const video = [...document.querySelectorAll('video')]
      .filter((v) => v.videoWidth && v.offsetWidth)
      .sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight)[0];
    if (!video) return avisar('Nenhum vídeo encontrado.');
    console.log('Resolução recebida:', video.videoWidth + 'x' + video.videoHeight);
    video.style.objectFit = 'contain';
    video.requestFullscreen();
  }, true);

  avisar('Tela cheia ativada: dê duplo clique no vídeo.');
})();
