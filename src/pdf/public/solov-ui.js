/* Solov 索洛夫 — brand + motion layer.
   Vanilla equivalents of the user's animation-library skills:
   liquid-glass (glassmorphism pill), Motion (spring-feel entrance,
   whileTap scale), Magic UI (spotlight hover), bezier-easing house curves.
   Visible branding only: the Puter SDK (js.puter.com, puter.* identifiers)
   is the storage backend and is intentionally untouched. */
(() => {
  'use strict';
  const APP_ZH = 'PDF 編輯器';
  const APP_EN = 'PDF';
  const TITLE = 'Solov 索洛夫 · ' + APP_ZH;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICON = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">'
    + '<defs><linearGradient id="solov-g" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0" stop-color="#e0684f"/><stop offset="1" stop-color="#bf3f3f"/>'
    + '</linearGradient></defs>'
    + '<rect width="64" height="64" rx="15" fill="url(#solov-g)"/>'
    + '<text x="32" y="45" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif"'
    + ' font-size="38" font-weight="800" fill="#fff">S</text></svg>';

  /* ---- brand pill + about popover ---- */
  function mountBrand() {
    if (document.querySelector('.solov-brand')) return;
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'solov-brand';
    pill.setAttribute('aria-haspopup', 'dialog');
    pill.setAttribute('aria-expanded', 'false');
    pill.innerHTML = ICON + '<span>Solov 索洛夫</span>'
      + '<span class="solov-brand-app">' + APP_ZH + '</span>';

    const about = document.createElement('div');
    about.className = 'solov-about';
    about.setAttribute('role', 'dialog');
    about.setAttribute('aria-label', '關於 Solov 索洛夫');
    about.hidden = true;
    about.innerHTML = '<h2>' + ICON + 'Solov 索洛夫 · ' + APP_ZH + '</h2>'
      + '<p>Solov ' + APP_EN + ' — 索洛夫辦公套件的一員。'
      + '介面以繁體中文呈現，檔案儲存在你自己的雲端。</p>';

    pill.addEventListener('click', () => {
      about.hidden = !about.hidden;
      pill.setAttribute('aria-expanded', String(!about.hidden));
    });
    document.addEventListener('click', (e) => {
      if (!about.hidden && !about.contains(e.target) && !pill.contains(e.target)) {
        about.hidden = true;
        pill.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !about.hidden) {
        about.hidden = true;
        pill.setAttribute('aria-expanded', 'false');
        pill.focus();
      }
    });
    if (!reduced) {
      pill.addEventListener('pointermove', (e) => {
        const r = pill.getBoundingClientRect();
        pill.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        pill.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    }
    document.body.append(pill, about);
  }

  /* ---- visible-brand text replacement (never SDK identifiers/URLs) ---- */
  const SKIP = 'script, style, code, pre, textarea, input, select, '
    + '[contenteditable="true"], [data-no-solov], .solov-brand, .solov-about';
  function rebrandText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        const t = node.nodeValue;
        if (!t || !/\bPuter\b/.test(t)) return NodeFilter.FILTER_REJECT;
        if (/puter\.com|js\.puter|https?:\/\//.test(t)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      n.nodeValue = n.nodeValue
        .replace(/\bPuter cloud\b/g, 'Solov 索洛夫雲端')
        .replace(/\bPuter\b/g, 'Solov 索洛夫');
    }
    for (const el of root.querySelectorAll?.('[title],[aria-label],[placeholder]') || []) {
      if (el.closest(SKIP)) continue;
      for (const attr of ['title', 'aria-label', 'placeholder']) {
        const v = el.getAttribute(attr);
        if (v && /\bPuter\b/.test(v) && !/puter\.com/.test(v)) {
          el.setAttribute(attr, v.replace(/\bPuter\b/g, 'Solov 索洛夫'));
        }
      }
    }
  }

  /* ---- title ---- */
  function fixTitle() {
    if (document.title !== TITLE && /puter/i.test(document.title)) document.title = TITLE;
    else if (!document.title) document.title = TITLE;
  }

  /* ---- entrance animation for dialogs/menus/popovers ---- */
  const ENTER_SEL = '[role="dialog"], [role="menu"], [role="listbox"], dialog, '
    + '.menu, .popover, .modal, .dialog, [class*="popover"], [class*="dropdown"]';
  function markEnter(el) {
    if (reduced || el.classList.contains('solov-enter')
        || el.classList.contains('solov-brand') || el.classList.contains('solov-about')) return;
    el.classList.add('solov-enter');
    el.addEventListener('animationend', () => el.classList.remove('solov-enter'), { once: true });
  }

  function init() {
    mountBrand();
    fixTitle();
    rebrandText(document.body);
    new MutationObserver((muts) => {
      for (const m of muts) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches?.(ENTER_SEL)) markEnter(node);
          node.querySelectorAll?.(ENTER_SEL).forEach(markEnter);
          rebrandText(node);
        }
      }
      fixTitle();
    }).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(fixTitle).observe(document.head, { childList: true, subtree: true });
    if (!reduced) {
      document.addEventListener('pointermove', (e) => {
        const card = e.target.closest?.('[data-solov-spotlight]');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      }, { passive: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
