import { addTranslations, language } from "./i18n.js";
import { SHAPES, SHAPE_FAMILIES } from "./shapes.js";
import { fold } from "./search-fold.js";
// Traditional Chinese (Taiwan) labels for the specialist shape families and the content library.
// Kept locally too, so search matches both languages in either interface.
const TRANSLATIONS = {
  Rectangle: "矩形",
  Ellipse: "橢圓形",
  Diamond: "菱形",
  Triangle: "三角形",
  Parallelogram: "平行四邊形",
  Hexagon: "六邊形",
  Star: "星形",
  Cylinder: "圓柱體",
  Terminator: "終端符號",
  Process: "程序",
  "Start or end": "開始或結束",
  Decision: "決策",
  "Input or output": "輸入或輸出",
  Database: "資料庫",
  Preparation: "準備",
  "Basic shape": "基本形狀",
  "Sticky note": "便利貼",
  Text: "文字",
  Document: "文件",
  "Multiple documents": "多份文件",
  "Predefined process": "預先定義的程序",
  "Manual input": "手動輸入",
  "Manual operation": "手動操作",
  Delay: "延遲",
  Display: "顯示",
  "Off-page connector": "跨頁連接符",
  Or: "或",
  "Summing junction": "加總接點",
  "Internal storage": "內部儲存空間",
  Merge: "合併",
  Cloud: "雲端",
  Server: "伺服器",
  Queue: "佇列",
  "User or actor": "使用者或執行者",
  "Mobile device": "行動裝置",
  Laptop: "筆記型電腦",
  "Browser window": "瀏覽器視窗",
  Firewall: "防火牆",
  "Load balancer": "負載平衡器",
  API: "API",
  Container: "容器",
  "Data store": "資料儲存區",
  Touchpoint: "接觸點",
  "Pain point": "痛點",
  "Positive emotion": "正面情緒",
  "Neutral emotion": "中性情緒",
  "Negative emotion": "負面情緒",
  "Lane header": "泳道標題",
  "Start event": "開始事件",
  "Intermediate event": "中間事件",
  "End event": "結束事件",
  Task: "任務",
  Subprocess: "子流程",
  "Exclusive gateway": "排他閘道",
  "Parallel gateway": "平行閘道",
  "Inclusive gateway": "包含閘道",
  "Data object": "資料物件",
  Class: "類別",
  Note: "備註",
  Package: "套件",
  Button: "按鈕",
  "Text input": "文字輸入",
  Checkbox: "核取方塊",
  "Radio button": "選項按鈕",
  "Selected radio button": "已選取的單選按鈕",
  Toggle: "切換開關",
  Dropdown: "下拉式選單",
  "Search bar": "搜尋列",
  "Navigation bar": "導覽列",
  "Tab bar": "分頁列",
  Card: "卡片",
  "Image placeholder": "圖片預留位置",
  Avatar: "頭像",
  "Modal dialog": "模態對話框",
  "Mobile phone frame": "手機框架",
  "Tablet frame": "平板框架",
  Slider: "滑桿",
  "Progress bar": "進度列",
  Pagination: "分頁",
  "Text placeholder": "文字預留位置",
  Flowchart: "流程圖",
  Architecture: "架構",
  "Data flow": "資料流程",
  "Service blueprint": "服務藍圖",
  "Journey map": "旅程地圖",
  BPMN: "BPMN",
  UML: "UML",
  Wireframe: "線框圖",
  "Basic shapes": "基本形狀",
  "Architecture and data flow": "架構與資料流程",
  "Service blueprint and journey": "服務藍圖與旅程",
  "Data (input or output)": "資料（輸入或輸出）",
  Extract: "擷取",
  Actor: "角色",
  "Text and notes": "文字與筆記",
  "Search shapes": "搜尋形狀",
  "Shape families": "形狀類別",
  "No shapes found.": "找不到形狀。",
  All: "全部",
  Templates: "範本",
  Components: "元件",
  "Icons and stickers": "圖示與貼圖",
  "Library sections": "資料庫區段",
  "Template categories": "範本類別",
  Playbooks: "引導手冊",
  Playbook: "引導手冊",
  "Search components": "搜尋元件",
  "Component groups": "元件群組",
  "No components found.": "找不到元件。",
  "Search icons": "搜尋圖示",
  "Icon categories": "圖示分類",
  "Icon color": "圖示顏色",
  "No icons found.": "找不到圖示。",
  "Insert component": "插入元件",
  "Insert icon": "插入圖示",
  "Insert sticker": "插入貼圖",
  "Open a board to insert components and icons.":
    "開啟白板以插入元件與圖示。",
  "Template library, components, and icons":
    "範本庫、元件與圖示",
  "Saved {date}": "已於 {date} 儲存",
  "No templates found in this category.":
    "此分類中找不到範本。",
  "Search all categories": "搜尋所有分類",
};
addTranslations(TRANSLATIONS);
// Search matching ignores case and accents, and treats typed and curly
// apostrophes and accented ligatures alike, as accented text uses them.
export { fold };
// Library search: hyphens and slashes separate words, so "mind-map" reads
// as "mind map", and each text is also kept without spaces, so "mindmap"
// or "kickoff" finds "mind map" or "kick-off".
const searchable = (value) => fold(value).replace(/[-‐‑/_]+/g, " ");
export const searchIndex = (value) => {
  const text = searchable(value);
  return { text, joined: text.replace(/\s+/g, "") };
};
export const searchWords = (query) =>
  searchable(query).split(/\s+/).filter(Boolean);
// A word matches as typed, run together, or without a plural ending
// ("retrospectives", "user stories", "mind maps", "boards"). Words of one or two
// letters, such as "PI" or "UX", match only at the start of a word, not
// inside "prioritization".
export function matchesWord({ text, joined }, word) {
  if (word.length <= 2) return ` ${text}`.includes(` ${word}`);
  if (text.includes(word) || (word.length >= 6 && joined.includes(word)))
    return true;
  if (word.length <= 3) return false;
  // "stories" and "activities" end in -y once singular.
  const singular = [
    word.replace(/(?<=[^s])[sx]$/, ""),
    word.replace(/ies$/, "y"),
  ];
  return singular.some((form) => form !== word && text.includes(form));
}
// Names sort as people read them: "Board 2" before "Board 10", with the
// interface language's collation.
// One collator per language: comparing with options builds one each time.
const collators = new Map();
export const compareNames = (a, b) => {
  if (!collators.has(language))
    collators.set(language, new Intl.Collator(language, { numeric: true }));
  return collators.get(language).compare(String(a), String(b));
};
const names = new Map(SHAPES.map((s) => [s.key, s]));
// Library entries with display names; the same key can appear in several
// families under a domain name.
export function shapeFamilies(change = false) {
  const families = SHAPE_FAMILIES.map((family) => ({
    ...family,
    shapes: family.shapes.map(({ key, name }) => ({
      key,
      name: name || names.get(key).name,
      hint: names.get(key).hint,
    })),
  }));
  if (change)
    families.unshift({
      id: "text",
      name: "Text and notes",
      shapes: [
        { key: "note", name: "Sticky note" },
        { key: "text", name: "Text" },
      ],
    });
  return families;
}
// Matches every word in English or Traditional Chinese names, hints and family names.
export function searchShapes(query = "", family = "", change = false) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return shapeFamilies(change)
    .filter((f) => !family || f.id === family)
    .map((f) => ({
      ...f,
      shapes: f.shapes.filter((s) => {
        const text = fold(
          [s.key, s.name, s.hint || "", f.name]
            .flatMap((v) => [v, translate(v)])
            .join(" "),
        );
        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((f) => f.shapes.length);
}
const translate = (value) => TRANSLATIONS[value] || value;
// Inline SVG for an icon library entry, drawn like the interface icons.
export function iconSvg(node) {
  const body = node
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${String(v).replace(/"/g, "")}"`)
          .join(" ")}/>`,
    )
    .join("");
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}
