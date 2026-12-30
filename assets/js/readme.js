// The README button of a tool (docs/adr/0005): asks GitHub for the README as HTML and shows it over the map. Nothing is stored
// on our side. A README is a stranger's text, so it goes into a frame that cannot run scripts or send forms
// (sandbox without allow-scripts) and may load only pictures and video (its own CSP), on top of GitHub's own cleaning.
// gel:no-site-chrome the HTML here is the inside of a frame in a box, not a page of the site
{
  const T = document.documentElement.lang.startsWith('zh')
    ? { github: '在 GitHub 上查看', close: '关闭', loading: '加载中...', none: '这个仓库没有 README。', busy: 'GitHub 暂时限制了你所在网络的请求。请在 GitHub 上查看。', failed: 'README 无法加载。请在 GitHub 上查看。' }
    : { github: 'On GitHub', close: 'Close', loading: 'Loading...', none: 'This repository has no README.', busy: 'GitHub is limiting requests from your network right now. Try "On GitHub".', failed: 'The README could not be loaded. Try "On GitHub".' };
  const full = (u, base) => {
    if (!u || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(u)) return u;
    try { return new URL(u.replace(/^\//, ''), base).href; } catch { return u; }
  };
  // "a.png 1x, b.png 2x": only the address of each choice changes.
  const each = (set, fix) => set.split(/,\s+/).map((c) => { const [u, ...how] = c.trim().split(/\s+/); return [fix(u), ...how].join(' '); }).join(', ');
  const clean = (html, repo) => {
    const d = new DOMParser().parseFromString(html, 'text/html');
    const home = `https://github.com/${repo}`;
    // The README may sit in .github/ or docs/: its links start from its own folder.
    const path = d.querySelector('[data-path]')?.getAttribute('data-path') || '';
    const dir = path.slice(0, path.lastIndexOf('/') + 1);
    const rel = (u, kind) => full(u, `${home}/${kind}/HEAD/${u?.startsWith('/') ? '' : dir}`);
    d.querySelectorAll('script,style,link,meta,base,iframe,frame,object,embed,form').forEach((e) => e.remove());
    for (const e of d.querySelectorAll('*')) for (const a of [...e.attributes]) if (/^on/i.test(a.name)) e.removeAttribute(a.name);
    for (const e of d.querySelectorAll('img[src],source[src],video[src]')) e.setAttribute('src', rel(e.getAttribute('src'), 'raw'));
    for (const e of d.querySelectorAll('source[srcset],img[srcset]')) e.setAttribute('srcset', each(e.getAttribute('srcset'), (u) => rel(u, 'raw')));
    for (const e of d.querySelectorAll('a[href]')) {
      const h = e.getAttribute('href');
      e.setAttribute('href', h.startsWith('#') ? home + h : rel(h, 'blob'));
      e.setAttribute('target', '_blank');
      e.setAttribute('rel', 'nofollow noopener noreferrer ugc');
    }
    return d.body.innerHTML;
  };
    const box = document.createElement('dialog');
    box.className = 'reader';
    box.innerHTML = '<div class="head"><h2 class="lbl"></h2><a rel="nofollow noopener" target="_blank"></a><button type="button"></button></div><div class="body"></div>';
    document.body.append(box);
    const [title, link, close] = box.querySelector('.head').children;
    const body = box.querySelector('.body');
    link.textContent = T.github;
    close.textContent = T.close;
    close.addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); }); // a click beside the box
    const had = new Map();
    let now = '';
    const show = (html, repo) => {
      const f = document.createElement('iframe');
      f.title = `README of ${repo}`;
      f.setAttribute('sandbox', 'allow-popups allow-popups-to-escape-sandbox');
      f.setAttribute('referrerpolicy', 'no-referrer');
      const c = getComputedStyle(box);
      const css = `body{margin:0;padding:0 20px 20px;background:${c.backgroundColor};color:${c.color};font:14px/1.65 system-ui,sans-serif;overflow-wrap:break-word}a{color:inherit}img,video{max-width:100%;height:auto}pre{overflow:auto;padding:12px;border:1px solid #8884;border-radius:8px}table{display:block;overflow:auto;border-collapse:collapse}td,th{border:1px solid #8884;padding:6px 10px}blockquote{margin:0;padding-left:14px;border-left:3px solid #8884}.anchor,svg.octicon{display:none}`;
      f.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src https: data:; media-src https:; style-src 'unsafe-inline'"><style>${css}</style><body>${clean(html, repo)}`;
      body.replaceChildren(f);
    };
    const open = async (repo, name) => {
      now = repo;
      title.textContent = `${name} · README`;
      link.href = `https://github.com/${repo}#readme`;
      body.textContent = T.loading;
      box.showModal();
      if (had.has(repo)) { show(had.get(repo), repo); return; }
      let text;
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}/readme`, { headers: { Accept: 'application/vnd.github.html+json' } });
        if (!res.ok) throw res.status;
        const html = await res.text();
        had.set(repo, html);
        if (now === repo) show(html, repo);
        return;
      } catch (status) {
        if (status === 404) text = T.none;
        else if (status === 403 || status === 429) text = T.busy;
        else text = T.failed;
      }
      if (now === repo) body.textContent = text;
    };
    // The buttons come and go with the tooltip, so the page listens for them.
    document.addEventListener('click', (e) => {
      const b = e.target.closest?.('button.readme');
      if (b) void open(b.dataset.repo, b.dataset.name); // open() shows its own failures
    });
}
