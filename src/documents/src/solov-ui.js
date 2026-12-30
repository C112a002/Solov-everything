// Solov 索洛夫 branding + animated UI layer (vanilla equivalent of the
// liquid-glass / motion / spotlight animation-library patterns).
// Visible branding only: the Puter SDK (js.puter.com, global `puter`) is untouched.
const ACCENT = '#375f91';
const ACCENT2 = '#6ea8d8';
const APP_ZH = '文件';
const APP_EN = 'Documents';
const BRAND = 'Solov 索洛夫';
const SKIP_SELECTOR = 'script,style,code,pre,textarea,input,select,[contenteditable="true"],[data-no-solov],.page,.document-page,.editor-surface';
const ENTER_SELECTOR = '[role="dialog"],[role="menu"],dialog,.menu,.popover,.modal,.dialog';

const css = `
.solov-brand-pill{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:8px;
 padding:7px 14px 7px 8px;border-radius:999px;cursor:pointer;user-select:none;
 font:600 13px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;color:inherit;
 background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,.18));
 -webkit-backdrop-filter:blur(14px) saturate(1.5);backdrop-filter:blur(14px) saturate(1.5);
 border:1px solid rgba(255,255,255,.55);box-shadow:0 8px 28px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.7);
 animation:solov-pill-in .7s cubic-bezier(.22,1,.36,1) both;transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s}
.solov-brand-pill::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .25s;
 background:radial-gradient(120px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.65),transparent 65%)}
.solov-brand-pill:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 14px 36px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.8)}
.solov-brand-pill:hover::before{opacity:1}
.solov-brand-pill:active{transform:scale(.97)}
.solov-brand-pill svg{width:24px;height:24px;border-radius:7px;flex:none}
.solov-brand-pill .solov-app{opacity:.65;font-weight:500}
@keyframes solov-pill-in{from{opacity:0;transform:translateY(18px) scale(.9)}to{opacity:1;transform:none}}
.solov-about{position:fixed;left:14px;bottom:64px;z-index:2147483001;max-width:280px;padding:16px 18px;border-radius:18px;
 font:400 13px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;color:inherit;
 background:linear-gradient(135deg,rgba(255,255,255,.72),rgba(255,255,255,.38));
 -webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);
 border:1px solid rgba(255,255,255,.6);box-shadow:0 18px 48px rgba(0,0,0,.24);
 animation:solov-pop-in .45s cubic-bezier(.22,1,.36,1) both;transform-origin:bottom left}
.solov-about h2{margin:0 0 6px;font-size:15px}
.solov-about p{margin:0;opacity:.8}
@keyframes solov-pop-in{from{opacity:0;transform:translateY(10px) scale(.94)}to{opacity:1;transform:none}}
button,[role="button"],[role="tab"]{transition:transform .18s cubic-bezier(.22,1,.36,1),background-color .18s,box-shadow .18s,opacity .18s}
button:active,[role="button"]:active,[role="tab"]:active{transform:scale(.97)}
input[type="checkbox"],input[type="radio"],[role="switch"]{transition:transform .3s cubic-bezier(.34,1.56,.64,1),background-color .2s}
input[type="checkbox"]:checked,[role="switch"][aria-checked="true"]{transform:scale(1.12)}
.solov-enter{animation:solov-pop-in .38s cubic-bezier(.22,1,.36,1) both}
.card,[class*="-card"]{position:relative}
.card::after,[class*="-card"]::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;
 background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%),${ACCENT}22,transparent 65%)}
.card:hover::after,[class*="-card"]:hover::after{opacity:1}
:focus-visible{outline:2px solid ${ACCENT};outline-offset:2px}
@media (prefers-reduced-motion:reduce){
 .solov-brand-pill,.solov-about,.solov-enter{animation:none}
 button,[role="button"],[role="tab"],input[type="checkbox"],input[type="radio"],[role="switch"],.solov-brand-pill{transition:none}
 button:active,[role="button"]:active,[role="tab"]:active,.solov-brand-pill:hover{transform:none}
}
`;

function logoSvg() {
  return `<svg viewBox="0 0 512 512" aria-hidden="true"><defs><linearGradient id="solov-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${ACCENT2}"/><stop offset="1" stop-color="${ACCENT}"/></linearGradient></defs><rect x="16" y="16" width="480" height="480" rx="112" fill="url(#solov-g)"/><text x="256" y="356" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="300" font-weight="700" fill="#fff">S</text></svg>`;
}

function inject() {
  if (document.getElementById('solov-ui-style')) return;
  const style = document.createElement('style');
  style.id = 'solov-ui-style';
  style.textContent = css;
  document.head.appendChild(style);

  const pill = document.createElement('div');
  pill.className = 'solov-brand-pill';
  pill.setAttribute('role', 'button');
  pill.setAttribute('tabindex', '0');
  pill.setAttribute('aria-label', `關於 ${BRAND} ${APP_ZH}`);
  pill.innerHTML = `${logoSvg()}<span>${BRAND}</span><span class="solov-app">${APP_ZH}</span>`;
  pill.addEventListener('pointermove', (e) => {
    const r = pill.getBoundingClientRect();
    pill.style.setProperty('--mx', `${e.clientX - r.left}px`);
    pill.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
  let about = null;
  const toggleAbout = () => {
    if (about) { about.remove(); about = null; return; }
    about = document.createElement('div');
    about.className = 'solov-about';
    about.innerHTML = `<h2>${BRAND} · ${APP_ZH}</h2><p>Solov 索洛夫辦公套件的一部分。</p>`;
    document.body.appendChild(about);
  };
  pill.addEventListener('click', toggleAbout);
  pill.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAbout(); } });
  document.body.appendChild(pill);
}

const URL_RE = /(https?:\/\/|www\.|puter\.com)/i;
function rebrandText(text) {
  if (!text || !/Puter/.test(text) || URL_RE.test(text)) return text;
  return text.replace(/\bPuter\b/g, BRAND);
}
function skipped(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  return !el || el.closest(SKIP_SELECTOR) || el.closest('.solov-brand-pill,.solov-about');
}
function process(root) {
  if (!root || skipped(root)) return;
  if (root.nodeType === 3) {
    const next = rebrandText(root.nodeValue);
    if (next !== root.nodeValue) root.nodeValue = next;
    return;
  }
  if (root.nodeType !== 1) return;
  for (const attr of ['title', 'aria-label', 'placeholder', 'alt']) {
    const v = root.getAttribute && root.getAttribute(attr);
    if (v) { const next = rebrandText(v); if (next !== v) root.setAttribute(attr, next); }
  }
  if (root.matches && root.matches(ENTER_SELECTOR)) root.classList.add('solov-enter');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  for (const t of texts) if (!skipped(t)) process(t);
  root.querySelectorAll && root.querySelectorAll(ENTER_SELECTOR).forEach((el) => el.classList.add('solov-enter'));
}

function fixTitle() {
  const t = document.title;
  if (!t || t === APP_EN) document.title = `${BRAND} · ${APP_ZH}`;
  else if (/Puter/.test(t)) document.title = rebrandText(t);
}

function start() {
  inject();
  fixTitle();
  process(document.body);
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'characterData') process(m.target);
      for (const n of m.addedNodes || []) process(n);
    }
    fixTitle();
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.card,[class*="-card"]');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
