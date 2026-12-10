(() => {
  const root = document.documentElement;

  /* ---------- Tema claro / escuro ---------- */
  const themeButtons = [...document.querySelectorAll('[data-set-theme]')];
  const metaColor = document.getElementById('meta-theme-color');
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (metaColor) metaColor.content = theme === 'dark' ? '#17110e' : '#faf5ef';
    themeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === theme)));
  };
  themeButtons.forEach((b) => b.addEventListener('click', () => {
    const theme = b.dataset.setTheme;
    try { localStorage.setItem('gr-theme', theme); } catch (e) {}
    applyTheme(theme);
  }));
  // Segue o sistema enquanto o leitor não escolher um tema
  const media = window.matchMedia && matchMedia('(prefers-color-scheme: dark)');
  media?.addEventListener?.('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem('gr-theme'); } catch (err) {}
    if (!saved) applyTheme(e.matches ? 'dark' : 'light');
  });
  applyTheme(root.dataset.theme || 'light');

  /* ---------- Menu móvel ---------- */
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('menu-mobile');
  const setMenu = (open) => {
    if (!menuBtn || !menu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuBtn.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    menu.hidden = !open;
  };
  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  // Fecha o menu ao escolher um link (ex.: "Newsletter", que rola até o rodapé)
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  /* ---------- Link "Newsletter": rola até o formulário e foca o e-mail ---------- */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href="#newsletter"]');
    const box = document.getElementById('newsletter');
    if (!link || !box) return;
    e.preventDefault();
    history.replaceState(null, '', '#newsletter');
    box.scrollIntoView({ block: 'center' });
    document.getElementById('newsletter-email')?.focus({ preventScroll: true });
  });

  /* ---------- Compartilhar ---------- */
  const nativeBtn = document.querySelector('[data-share-native]');
  if (nativeBtn && typeof navigator.share === 'function') nativeBtn.hidden = false;
  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-share-native],[data-share-copy]');
    if (!btn) return;
    const feedback = btn.closest('.post-share')?.querySelector('.share-feedback');
    const say = (t) => { if (feedback) feedback.textContent = t; };
    if (btn.hasAttribute('data-share-native')) {
      try { await navigator.share({ title: btn.dataset.shareTitle, url: btn.dataset.shareUrl }); say(''); }
      catch (e) { if (e.name !== 'AbortError') say('Não foi possível abrir o compartilhamento.'); }
      return;
    }
    try { await navigator.clipboard.writeText(btn.dataset.shareUrl); say('Link copiado!'); }
    catch (e) { say('Não foi possível copiar automaticamente. Copie o endereço da página.'); }
  });

  /* ---------- Copiar código ---------- */
  document.querySelectorAll('.prose div.highlighter-rouge, .prose figure.highlight').forEach((block) => {
    const code = block.querySelector('pre');
    if (!code) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-code';
    b.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i> Copiar';
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Copiado';
      } catch (e) { b.textContent = 'Erro'; }
      setTimeout(() => { b.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i> Copiar'; }, 1800);
    });
    block.style.position = 'relative';
    block.append(b);
  });

  /* ---------- Progresso de leitura e voltar ao topo ---------- */
  const bar = document.querySelector('[data-reading-progress]');
  const article = document.querySelector('.e-content');
  const topBtn = document.querySelector('[data-back-to-top]');
  const onScroll = () => {
    if (bar && article) {
      const r = article.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (-r.top / total) * 100)) : 100;
      bar.style.width = pct + '%';
    }
    if (topBtn) topBtn.hidden = window.scrollY < 600;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  topBtn?.addEventListener('click', () => window.scrollTo({ top: 0 }));

  /* ---------- Busca (página Arquivo) ---------- */
  const field = document.getElementById('site-search-input');
  const results = document.getElementById('site-search-results');
  const form = document.getElementById('busca');
  if (field && results) {
    form?.addEventListener('submit', (e) => { e.preventDefault(); field.dispatchEvent(new Event('input')); });
    if (location.hash === '#busca') setTimeout(() => field.focus(), 50);
    const norm = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    let cache = null, job = 0;
    field.addEventListener('input', async () => {
      const q = norm(field.value.trim()), ticket = ++job;
      results.replaceChildren();
      if (q.length < 2) return;
      try {
        if (!cache) {
          const r = await fetch('/search.json');
          if (!r.ok) throw Error('index');
          cache = await r.json();
        }
        if (ticket !== job) return;
        const found = cache.filter((p) => norm([p.title, p.text, ...(p.tags || [])].join(' ')).includes(q)).slice(0, 12);
        if (!found.length) { results.textContent = 'Nenhuma publicação encontrada.'; return; }
        const ul = document.createElement('ul');
        for (const p of found) {
          const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('small');
          a.href = p.url; a.textContent = p.title;
          if (p.date) { s.textContent = p.date; a.append(s); }
          li.append(a); ul.append(li);
        }
        results.append(ul);
      } catch (e) { if (ticket === job) results.textContent = 'Busca indisponível neste momento.'; }
    });
  }
})();
