const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const REPO = 'https://api.github.com/repos/GhostSmash/anti-webslop';
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

// GitHub allows 60 anonymous requests an hour, so cache for 10 minutes
async function api(url, html) {
  const c = store.get(url);
  if (c && Date.now() - c.t < 6e5) return c.d;
  try {
    const r = await fetch(url, html ? { headers: { Accept: 'application/vnd.github.html+json' } } : {});
    if (!r.ok) throw 0;
    const d = await (html ? r.text() : r.json());
    store.set(url, { t: Date.now(), d });
    return d;
  } catch (e) { if (c) return c.d; throw e; }
}

const root = document.documentElement;
const setTheme = t => root.dataset.theme = t;
setTheme(store.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
$('#theme').onclick = () => { setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); store.set('theme', root.dataset.theme); };

// hash routing: each tab is its own page, and Back works
function underline() {
  const a = $('.tabs [aria-current]');
  $('.tabs i').style.transform = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth})`;
}
function route() {
  const views = $$('[data-view]');
  const name = views.some(v => '#' + v.dataset.view === location.hash) ? location.hash.slice(1) : 'code';
  views.forEach(v => v.hidden = v.dataset.view !== name);
  $$('.tabs a').forEach(a => a.hash === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  underline();
}
addEventListener('hashchange', () => { route(); const top = $('.mast').offsetHeight; if (scrollY > top) scrollTo(0, top); });
addEventListener('resize', underline);
document.fonts.ready.then(underline);
route();

$$('[data-copy]').forEach(b => {
  const label = b.textContent;
  b.onclick = async () => {
    try { await navigator.clipboard.writeText($(b.dataset.copy).textContent); b.textContent = $('#status').textContent = 'Copied'; }
    catch { b.textContent = $('#status').textContent = 'Select the text'; }
    setTimeout(() => { b.textContent = label; $('#status').textContent = ''; }, 2000);
  };
});

$$('[data-s]').forEach(b => b.onclick = () => {
  const fix = b.dataset.s === 'fix';
  $('#demo').classList.toggle('fix', fix);
  $$('#demo [data-fix]').forEach(n => { n.dataset.slop ??= n.textContent; n.textContent = fix ? n.dataset.fix : n.dataset.slop; });
  $$('[data-s]').forEach(x => x.setAttribute('aria-pressed', x === b));
  const card = $('#demo article'); card.style.animation = 'none'; card.offsetWidth; card.style.animation = '';
});

$('#skills').append(...[
  ['anti-webslop', 'Routes each task and rescues existing CSS'], ['gemini-frontend-design', 'Builds new interfaces: layout, type, color'],
  ['emil-design-eng', 'Motion and micro-interactions'], ['web-design-guidelines', 'Audits accessibility and UX'],
  ['unslop', 'Redlines and rewrites generic UI'], ['design-taste-frontend', 'Art direction and browser checks'], ['impeccable-lite', 'Shared design laws for full redesigns']
].map(([n, d]) => el('li', {}, el('b', { textContent: n }), el('span', { textContent: d }))));

const person = (login, name, note) => el('li', {}, el('a', { href: 'https://github.com/' + login },
  el('img', { src: `https://github.com/${login}.png?size=128`, alt: '', loading: 'lazy' }), name, el('small', { textContent: note })));
$('#authors').append(...[
  ['emilkowalski', 'Emil Kowalski', 'MIT'], ['vercel-labs', 'Vercel Labs', 'MIT'], ['google-gemini', 'Google Gemini', 'Apache-2.0'],
  ['heydamir', 'Damir Sokolovsky', 'CC BY 4.0'], ['Leonxlnx', 'Leonxlnx', 'MIT'], ['pbakaus', 'Paul Bakaus', 'Apache-2.0'], ['EliasOulkadi', 'Elias Oulkadi', 'Adaptation']
].map(p => person(...p)));

const icon = dir => { const s = el('span'); s.innerHTML = dir
  ? '<svg class="dir" viewBox="0 0 16 16"><path d="M1 3h5l2 2h7v9H1z"/></svg>'
  : '<svg viewBox="0 0 16 16"><path d="M3 1h7l3 3v11H3zm1 1v12h8V5H9V2z"/></svg>'; return s.firstChild; };
function drawFiles(items) {
  // folders first; only skills/ is shown one level deeper
  const shown = items.filter(f => !f.path.includes('/') || /^skills\/[^/]+$/.test(f.path));
  const key = f => f.path.split('/').map((p, i, a) => (i < a.length - 1 || f.type === 'tree' ? '0' : '1') + p).join('/');
  shown.sort((a, b) => key(a).localeCompare(key(b)));
  $('#files').replaceChildren(...shown.map((f, i) => {
    const li = el('li', { className: 'row' }, icon(f.type === 'tree'), el('span', { textContent: f.path.split('/').pop() }));
    li.style.setProperty('--i', i); if (f.path.includes('/')) li.style.paddingLeft = '46px';
    return li;
  }));
}
// used only when GitHub is unreachable
const offline = ['.github', 'assets', 'evals', 'skills'].map(path => ({ path, type: 'tree' }))
  .concat(['CHANGELOG.md', 'LICENSE', 'NOTICE', 'README.md'].map(path => ({ path, type: 'blob' })));
api(REPO + '/git/trees/HEAD?recursive=1').then(d => drawFiles(d.tree)).catch(() => drawFiles(offline));

const commitRow = c => el('li', { className: 'row' },
  el('img', { src: c.author?.avatar_url || 'assets/mark.svg', alt: '' }),
  el('span', { textContent: c.commit.message.split('\n')[0] }),
  el('span', { className: 'meta', textContent: c.sha.slice(0, 7) + ', ' + new Date(c.commit.author.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }) }));
api(REPO + '/commits?per_page=15').then(list => {
  $('#last').replaceChildren(...commitRow(list[0]).childNodes);
  $('#log').replaceChildren(...list.map(commitRow));
}).catch(() => {
  $('#last').textContent = 'Latest commit unavailable right now';
  $('#log').replaceChildren(el('li', { className: 'row', textContent: 'GitHub did not respond. Reload in a few minutes.' }));
});
api(REPO + '/contributors').then(list => $('#others').append(...list.filter(u => u.login !== 'GhostSmash')
  .map(u => person(u.login, u.login, u.contributions + ' commits')))).catch(() => {});
api('https://api.github.com/users/GhostSmash').then(u => $('#bio').textContent = u.bio || '').catch(() => {});

// GitHub renders the Markdown itself; we only fix relative links and restyle it
const FILES = 'GhostSmash/anti-webslop';
api(REPO + '/readme', true).then(html => {
  const box = $('#readme');
  box.innerHTML = html;
  const fix = (attr, base) => box.querySelectorAll(`[${attr}]`).forEach(n => {
    const v = n.getAttribute(attr);
    if (!/^(https?:|data:|mailto:|#)/.test(v)) n.setAttribute(attr, new URL(v, v.startsWith('/') ? 'https://github.com' : base).href);
  });
  fix('src', `https://raw.githubusercontent.com/${FILES}/HEAD/`);
  fix('href', `https://github.com/${FILES}/blob/HEAD/`);
  // README anchors must not be mistaken for site tabs
  box.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    document.getElementById('user-content-' + a.hash.slice(1))?.scrollIntoView();
  });
}).catch(() => $('#readme').replaceChildren(
  el('img', { src: 'assets/banner.svg', alt: 'anti-webslop' }),
  el('p', {}, 'README could not be loaded. ', el('a', { href: `https://github.com/${FILES}#readme`, textContent: 'Read it on GitHub' }))));
