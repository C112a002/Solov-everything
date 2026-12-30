/* Solov 索洛夫 interface layer for Spreadsheet.
   Brand pill + about popover, visible-brand rename, dialog/menu entrance
   animation, spotlight hover. The Puter SDK (js.puter.com, window.puter)
   is the account/cloud backend and is intentionally left untouched; only
   visible branding text is renamed. */
(() => {
  "use strict";
  const APP_ZH = "試算表";
  const APP_EN = "Spreadsheet";
  const BRAND = "Solov 索洛夫";
  const TITLE = "Solov 索洛夫 · 試算表";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICON_SVG = `<svg viewBox="0 0 512 512" aria-hidden="true"><defs><linearGradient id="solov-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5aa469"/><stop offset="1" stop-color="#356d49"/></linearGradient></defs><rect x="16" y="16" width="480" height="480" rx="112" fill="url(#solov-g)"/><path d="M340 176c-14-34-46-54-88-54-50 0-86 30-86 74 0 96 182 62 182 140 0 34-32 56-82 56-46 0-84-24-100-62" fill="none" stroke="#fff" stroke-width="52" stroke-linecap="round"/><circle cx="372" cy="372" r="26" fill="#fff" opacity=".92"/></svg>`;

  function spotlight(el) {
    if (reduced || el.dataset.solovSpot) return;
    el.dataset.solovSpot = "1";
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    }, { passive: true });
  }

  let about = null;
  function toggleAbout(anchor) {
    if (about) { about.remove(); about = null; anchor.setAttribute("aria-expanded", "false"); return; }
    about = document.createElement("div");
    about.className = "solov-about";
    about.setAttribute("role", "dialog");
    about.setAttribute("aria-label", BRAND + " " + APP_ZH);
    about.innerHTML = `<h2>${BRAND} · ${APP_ZH}</h2><p>Solov ${APP_EN}（索洛夫${APP_ZH}）— 繁體中文介面，帳號與雲端儲存由後端服務提供。</p>`;
    const close = document.createElement("button");
    close.className = "solov-about-close";
    close.type = "button";
    close.textContent = "關閉";
    close.addEventListener("click", () => toggleAbout(anchor));
    about.appendChild(close);
    document.body.appendChild(about);
    anchor.setAttribute("aria-expanded", "true");
    close.focus({ preventScroll: true });
  }

  function mountBrand() {
    if (document.querySelector(".solov-brand")) return;
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "solov-brand";
    pill.setAttribute("aria-haspopup", "dialog");
    pill.setAttribute("aria-expanded", "false");
    pill.setAttribute("aria-label", BRAND + " " + APP_ZH);
    pill.innerHTML = `${ICON_SVG}<span>${BRAND}</span><span class="solov-brand-app">${APP_ZH}</span>`;
    pill.addEventListener("click", () => toggleAbout(pill));
    document.body.appendChild(pill);
    spotlight(pill);
  }

  /* Rename visible standalone "Puter" branding. Skips code, editable areas,
     form fields, and anything containing a URL or domain (SDK/backend
     references stay accurate). */
  const SKIP = "script,style,code,pre,textarea,input,select,[contenteditable='true'],[contenteditable=''],.solov-brand,.solov-about";
  function renameText(node) {
    const t = node.nodeValue;
    if (!t || !/\bPuter\b/.test(t)) return;
    if (/puter\.com|https?:\/\/|www\./i.test(t)) return;
    const parent = node.parentElement;
    if (!parent || parent.closest(SKIP)) return;
    node.nodeValue = t.replace(/\bPuter Technologies Inc\./g, BRAND).replace(/\bPuter\b/g, BRAND);
  }
  function renameTree(root) {
    if (root.nodeType === 3) { renameText(root); return; }
    if (root.nodeType !== 1 || root.closest?.(SKIP)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(renameText);
    root.querySelectorAll?.("[title],[aria-label]").forEach((el) => {
      if (el.closest(SKIP)) return;
      for (const attr of ["title", "aria-label"]) {
        const v = el.getAttribute(attr);
        if (v && /\bPuter\b/.test(v) && !/puter\.com/i.test(v))
          el.setAttribute(attr, v.replace(/\bPuter\b/g, BRAND));
      }
    });
  }

  function fixTitle() {
    if (/\bPuter\b/.test(document.title)) document.title = document.title.replace(/\bPuter\b/g, BRAND);
    else if (!document.title.includes("Solov") && /^(Spreadsheet|Whiteboard)\b/.test(document.title))
      document.title = TITLE;
  }

  const ENTER_SEL = "[role='dialog'],[role='menu'],[role='listbox'],dialog,.modal,.popover,.menu,.context-menu,.dropdown";
  const CARD_SEL = ".card,[class*='card-'],[class*='-card'],.template-card,.file-card,.board-card,.doc-card";
  function enhance(root) {
    if (root.nodeType !== 1) return;
    if (!reduced) {
      if (root.matches?.(ENTER_SEL)) root.classList.add("solov-enter");
      root.querySelectorAll?.(ENTER_SEL).forEach((el) => el.classList.add("solov-enter"));
    }
    if (root.matches?.(CARD_SEL)) { root.classList.add("solov-spotlight"); spotlight(root); }
    root.querySelectorAll?.(CARD_SEL).forEach((el) => { el.classList.add("solov-spotlight"); spotlight(el); });
  }

  function start() {
    mountBrand();
    fixTitle();
    renameTree(document.body);
    enhance(document.body);
    const titleEl = document.querySelector("title");
    if (titleEl) new MutationObserver(fixTitle).observe(titleEl, { childList: true, characterData: true, subtree: true });
    let queued = false;
    const pending = new Set();
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === "characterData") pending.add(r.target);
        r.addedNodes.forEach((n) => pending.add(n));
      }
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        pending.forEach((n) => { renameTree(n); enhance(n); });
        pending.clear();
        if (!document.querySelector(".solov-brand")) mountBrand();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
