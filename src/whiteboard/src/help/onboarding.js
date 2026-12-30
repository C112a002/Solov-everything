import { addTranslations, t } from "../i18n.js";

// A guided tour of the editor and one-time contextual tips. Progress is a
// per-device preference; nothing here changes boards or history.
export const TOUR_KEY = "whiteboard-tour-v1";
export const TIPS_KEY = "whiteboard-tips-v1";
export const EDITOR_TOUR = [
  {
    target: '[data-action="tool-note"]',
    edits: true,
    title: "Add sticky notes",
    text: "Press N, or choose Sticky note and click the board. Type right away; Tab goes on to the next note, and clicking outside finishes.",
    touch:
      "Choose Sticky note and tap the board. Type right away; tapping outside finishes.",
  },
  {
    target: '.tools [data-action="tool-select"]',
    edits: true,
    title: "Select, move, and connect",
    text: "Drag objects to move them. Hover a selected shape or note and use its blue handles to connect it to another object.",
    touch:
      "Drag objects to move them. Tap a shape or note, then tap one of its blue handles to add a connected object, or drag a handle onto another object to connect them.",
  },
  {
    target: '[data-action="tool-frame"]',
    edits: true,
    title: "Organize with frames",
    text: "Frames group content into sections. They power navigation, presentation, section links, and exports.",
  },
  {
    target: '[data-action="frames"]',
    title: "Navigate large boards",
    text: "Frames and navigation lists every section like a table of contents. The minimap (M) and Find on board (Ctrl/Cmd F) help too.",
    touch:
      "Frames and navigation lists every section like a table of contents. The minimap and Find on board, in the same row, help too.",
  },
  {
    target: '[data-action="comments"]',
    comments: true,
    title: "Discuss asynchronously",
    text: "Pin comments to objects, reply in threads, and mention people with @name so they are notified.",
  },
  {
    target: '[data-action="share"]',
    edits: true,
    title: "Share and collaborate",
    text: "Invite people to edit, comment, or view. Everyone sees live cursors and changes as they happen.",
  },
  {
    target: "[data-timer-access]",
    edits: true,
    title: "Run workshops",
    text: "Use the timer, bring everyone to your view from Participants, and present frames one at a time.",
  },
  {
    target: '[data-action="commands"]',
    title: "Find any command",
    text: "Press Ctrl/Cmd K to search every tool, template, and setting. Open Help and training at any time for guides.",
    touch:
      "Tap the command palette to search every tool, template, and setting. Help and training has guides at any time, beside the zoom controls or under More tools on small screens.",
  },
];
export const TIPS = {
  frame:
    "Tip: drag across the board to draw a frame. Objects inside it move with it.",
  arrow:
    "Tip: start the arrow on an object and end it on another to connect them.",
  pen: "Tip: drawings can be selected, moved, and recolored like any other object.",
  eraser: "Tip: the eraser removes whole drawings. Undo brings them back.",
  comment:
    "Tip: click an object to pin a comment to it, or empty space for a board comment.",
  text: "Tip: text grows as you type. Select words to format them or add links.",
};
function read(key, storage) {
  try {
    return JSON.parse(storage?.getItem(key) || "null");
  } catch {
    return null;
  }
}
function write(key, value, storage) {
  try {
    storage?.setItem(key, JSON.stringify(value));
  } catch {
    /* Preferences are optional. */
  }
}
// Reading localStorage itself throws where the browser blocks storage.
function localStore() {
  try {
    return globalThis.localStorage;
  } catch {
    return null;
  }
}
export function createOnboarding({
  root = () => document,
  storage = localStore(),
  focusCanvas = () => {},
}) {
  let bubble = null,
    step = 0,
    steps = [],
    previous = null;
  // The tour and tips seen this session, for when storage is unavailable.
  const seenNow = new Set();
  function done() {
    seenNow.add(TOUR_KEY);
    write(TOUR_KEY, { done: true, at: Date.now() }, storage);
  }
  // Escape ends the tour from the canvas or the page too, not only from
  // inside the bubble; a dialog open over the tour takes its own Escape.
  function escapeAnywhere(e) {
    if (e.key !== "Escape" || !bubble || e.defaultPrevented) return;
    const doc = root();
    if (doc.querySelector("dialog[open]") || bubble.contains(e.target)) return;
    if (e.target !== doc.body && e.target.id !== "canvas") return;
    e.preventDefault();
    close(true);
  }
  function close(finished = true) {
    if (!bubble) return;
    root().removeEventListener("keydown", escapeAnywhere, true);
    bubble.remove();
    bubble = null;
    root().querySelector(".tour-target")?.classList.remove("tour-target");
    if (finished) done();
    if (previous?.isConnected) previous.focus();
    else focusCanvas();
  }
  function place({ focus = true, announce = false } = {}) {
    const doc = root();
    doc.querySelector(".tour-target")?.classList.remove("tour-target");
    const current = steps[step];
    const target = doc.querySelector(current.target);
    // Touch screens are told to tap, not given keys and hovering.
    const text = t(
      (current.touch &&
        doc.defaultView.matchMedia?.("(pointer: coarse)").matches &&
        current.touch) ||
        current.text,
    );
    bubble.querySelector("#tour-title").textContent = t(current.title);
    bubble.querySelector("#tour-text").textContent = text;
    bubble.querySelector("#tour-count").textContent =
      `${step + 1} / ${steps.length}`;
    bubble.querySelector("#tour-back").disabled = step === 0;
    bubble.querySelector("#tour-next").textContent = t(
      step === steps.length - 1 ? "Finish" : "Next",
    );
    const view = doc.defaultView;
    const width = Math.min(340, view.innerWidth - 32);
    bubble.style.width = `${width}px`;
    if (target) target.classList.add("tour-target");
    if (target && target.getClientRects().length) {
      // A button in a scrolling strip, such as the canvas navigation on a
      // phone, is brought into view before the bubble points at it.
      target.scrollIntoView?.({ block: "nearest", inline: "nearest" });
      const r = target.getBoundingClientRect();
      const below = r.bottom + 12 + 220 < view.innerHeight;
      bubble.style.left = `${Math.max(16, Math.min(view.innerWidth - width - 16, r.left + r.width / 2 - width / 2))}px`;
      bubble.style.top = below ? `${r.bottom + 12}px` : "";
      bubble.style.bottom = below
        ? ""
        : `${Math.max(16, view.innerHeight - r.top + 12)}px`;
    } else {
      bubble.style.left = `${Math.max(16, view.innerWidth / 2 - width / 2)}px`;
      bubble.style.top = "30%";
      bubble.style.bottom = "";
    }
    if (focus) bubble.querySelector("#tour-next").focus();
    // Focus stays on Next, so the new step is announced.
    if (announce)
      bubble.querySelector("#tour-live").textContent =
        `${step + 1} / ${steps.length}. ${t(current.title)}. ${text}`;
  }
  const api = {
    get active() {
      return !!bubble;
    },
    shouldStart() {
      return !seenNow.has(TOUR_KEY) && !read(TOUR_KEY, storage)?.done;
    },
    // Viewers and commenters are shown only what they can do: steps about
    // editing, or commenting for viewers, and controls that are disabled
    // or hidden for them, are left out. When the roles are given, steps
    // about editing and commenting follow them rather than whether their
    // controls are disabled for now, as they are while a shared board
    // connects.
    start(list = EDITOR_TOUR, roles) {
      close(false);
      const { canEdit = true, canComment = true } = roles || {};
      const doc = root();
      steps = list.filter((s) => {
        const el = doc.querySelector(s.target);
        return (
          el &&
          (!el.disabled || (roles && (s.edits || s.comments))) &&
          !el.closest("[hidden]") &&
          (canEdit || !s.edits) &&
          (canComment || !s.comments)
        );
      });
      if (!steps.length) return;
      step = 0;
      // Started from the offer that goes away, focus was on the page; the
      // canvas takes it back when the tour ends.
      previous = doc.activeElement === doc.body ? null : doc.activeElement;
      bubble = doc.createElement("div");
      bubble.className = "tour-bubble panel";
      bubble.setAttribute("role", "dialog");
      bubble.setAttribute("aria-modal", "false");
      bubble.setAttribute("aria-labelledby", "tour-title");
      bubble.setAttribute("aria-describedby", "tour-text");
      bubble.innerHTML = `<div class="tour-head"><h2 id="tour-title"></h2><span id="tour-count" class="tour-count"></span></div><p id="tour-text"></p><div class="tour-actions"><button class="text-btn" id="tour-skip">${t("Skip tour")}</button><button class="secondary" id="tour-back">${t("Back")}</button><button class="primary" id="tour-next">${t("Next")}</button></div><p id="tour-live" class="sr-only" role="status"></p>`;
      doc.body.append(bubble);
      doc.addEventListener("keydown", escapeAnywhere, true);
      bubble.querySelector("#tour-skip").onclick = () => close(true);
      bubble.querySelector("#tour-back").onclick = () => {
        step = Math.max(0, step - 1);
        place({ announce: true });
      };
      bubble.querySelector("#tour-next").onclick = () => {
        if (step === steps.length - 1) close(true);
        else {
          step++;
          place({ announce: true });
        }
      };
      bubble.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close(true);
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          // The arrows step through the tour; they must not also move the
          // selected objects on the canvas.
          e.preventDefault();
          e.stopPropagation();
          if (e.key === "ArrowRight")
            bubble.querySelector("#tour-next").click();
          else if (step) bubble.querySelector("#tour-back").click();
        }
      });
      place();
    },
    close,
    // Follow layout changes without taking focus from where it is.
    reposition() {
      if (bubble) place({ focus: false });
    },
    // Show a one-time contextual tip the first time a tool is chosen.
    tip(key, toast) {
      if (!TIPS[key] || api.active || seenNow.has(key)) return;
      const seen = read(TIPS_KEY, storage) || {};
      if (seen[key]) return;
      seenNow.add(key);
      seen[key] = Date.now();
      write(TIPS_KEY, seen, storage);
      toast(TIPS[key]);
    },
    dismiss: done,
    reset() {
      seenNow.clear();
      write(TOUR_KEY, null, storage);
      write(TIPS_KEY, null, storage);
    },
  };
  return api;
}

addTranslations({
  "Add sticky notes": "新增便利貼",
  "Press N, or choose Sticky note and click the board. Type right away; Tab goes on to the next note, and clicking outside finishes.":
    "按 N，或選擇「便利貼」並點按白板。立即輸入；Tab 可前往下一張便利貼，點按外部即可完成。",
  "Select, move, and connect": "選取、移動與連接",
  "Drag objects to move them. Hover a selected shape or note and use its blue handles to connect it to another object.":
    "拖曳物件即可移動。將游標停留在已選取的形狀或便利貼上，使用藍色控制點將其連接到另一個物件。",
  "Choose Sticky note and tap the board. Type right away; tapping outside finishes.":
    "選擇「便利貼」並點按白板，即可立即輸入；點按外部即可完成。",
  "Drag objects to move them. Tap a shape or note, then tap one of its blue handles to add a connected object, or drag a handle onto another object to connect them.":
    "拖曳物件即可移動。點按形狀或筆記，再點按其藍色控制點之一，即可新增已連接的物件；或將控制點拖曳到另一個物件上以連接兩者。",
  "Organize with frames": "使用框架整理",
  "Frames group content into sections. They power navigation, presentation, section links, and exports.":
    "框架會將內容分組為區段，並支援導覽、簡報、區段連結與匯出功能。",
  "Navigate large boards": "瀏覽大型白板",
  "Frames and navigation lists every section like a table of contents. The minimap (M) and Find on board (Ctrl/Cmd F) help too.":
    "「框架與導覽」會像目錄一樣列出每個區段。迷你地圖（M）與「在白板上尋找」（Ctrl/Cmd F）也很有幫助。",
  "Frames and navigation lists every section like a table of contents. The minimap and Find on board, in the same row, help too.":
    "「框架與導覽」會像目錄一樣列出每個區段。同一列的小地圖與「在白板上尋找」也有幫助。",
  "Discuss asynchronously": "非同步討論",
  "Pin comments to objects, reply in threads, and mention people with @name so they are notified.":
    "將留言釘選到物件、在討論串中回覆，並以 @name 提及人員，讓他們收到通知。",
  "Share and collaborate": "分享與協作",
  "Invite people to edit, comment, or view. Everyone sees live cursors and changes as they happen.":
    "邀請他人編輯、留言或檢視。所有人都能即時看到游標和變更。",
  "Run workshops": "舉辦工作坊",
  "Use the timer, bring everyone to your view from Participants, and present frames one at a time.":
    "使用計時器，從「參與者」將所有人帶到你的檢視畫面，並逐一呈現框架。",
  "Find any command": "尋找任何指令",
  "Press Ctrl/Cmd K to search every tool, template, and setting. Open Help and training at any time for guides.":
    "按下 Ctrl/Cmd K 搜尋所有工具、範本與設定。隨時開啟「說明與訓練」查看指南。",
  "Tip: drag across the board to draw a frame. Objects inside it move with it.":
    "提示：在白板上拖曳可繪製框架，框架內的物件會隨之移動。",
  "Tip: start the arrow on an object and end it on another to connect them.":
    "提示：讓箭頭從一個物件開始、結束於另一個物件，即可連接兩者。",
  "Tip: drawings can be selected, moved, and recolored like any other object.":
    "提示：繪圖可以像其他物件一樣選取、移動與變更顏色。",
  "Tip: the eraser removes whole drawings. Undo brings them back.":
    "提示：橡皮擦會移除整個繪圖。復原可將其帶回。",
  "Tip: click an object to pin a comment to it, or empty space for a board comment.":
    "提示：點按物件可將留言釘選到該物件，點按空白處則可新增白板留言。",
  "Tip: text grows as you type. Select words to format them or add links.":
    "提示：文字會隨著輸入而放大。選取文字即可設定格式或新增連結。",
  "Tap the command palette to search every tool, template, and setting. Help and training has guides at any time, beside the zoom controls or under More tools on small screens.":
    "點按指令面板以搜尋所有工具、範本與設定。「說明與訓練」隨時提供指南，位於縮放控制項旁，或在小螢幕上的「更多工具」中。",
  "Skip tour": "略過導覽",
  "Getting started": "開始使用",
  "New here?": "第一次來嗎？",
  "Take a one-minute tour": "進行一分鐘導覽",
  Dismiss: "關閉",
  "Open a board to take the tour.": "開啟白板以開始導覽。",
  "The tour starts once the board connects.":
    "白板連線後，導覽就會開始。",
  "AI assistant": "AI 助理",
  "Help and training": "說明與訓練",
  "Take the tour": "開始導覽",
  "Migrate from Miro": "從 Miro 遷移",
  Back: "返回",
  Next: "下一個",
  Finish: "完成",
});
