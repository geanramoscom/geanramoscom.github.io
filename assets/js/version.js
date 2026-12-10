// Mostra no rodapé a versão MAJOR.MINOR.<nº de commits>, lida do GitHub.
// Se a API não responder, fica a versão fixa do _config.yml.
(() => {
  const node = document.getElementById('blog-version');
  if (!node || !node.dataset.repo) return;
  const [major, minor] = (node.dataset.baseVersion || '3.0.0').split('.').map(Number);
  if (!Number.isInteger(major) || !Number.isInteger(minor)) return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  fetch(`https://api.github.com/repos/${node.dataset.repo}/commits?sha=main&per_page=1`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: controller.signal
  })
    .then((r) => {
      if (!r.ok) throw new Error('GitHub');
      const m = (r.headers.get('Link') || '').match(/[?&]page=(\d+)>; rel="last"/);
      return m ? Number(m[1]) : r.json().then((c) => (Array.isArray(c) ? c.length : 0));
    })
    .then((rev) => { if (Number.isSafeInteger(rev) && rev > 0) node.textContent = `${major}.${minor}.${rev}`; })
    .catch(() => {})
    .finally(() => clearTimeout(timeout));
})();
