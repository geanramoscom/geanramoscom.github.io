document.addEventListener('DOMContentLoaded', () => {
  if (typeof Plyr !== 'function') return; // mantém o iframe original
  document.querySelectorAll('.e-content .plyr__video-embed').forEach((el) => {
    try {
      new Plyr(el, { ratio: '16:9', youtube: { noCookie: true, rel: 0, playsinline: 1 } });
    } catch (e) {
      console.warn('Falha ao iniciar o Plyr:', e);
    }
  });
});
