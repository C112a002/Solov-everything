import { createKit, PALETTE } from "./template-library/kit.js";
import { searchIndex, searchWords, matchesWord } from "./libraries.js";
import { updateConnectors } from "./scene.js";
import { SHAPE_COLORS } from "./shape-specs.js";
// Reusable composite components are ordinary objects inserted as one group,
// so they can be moved together, ungrouped, restyled, and edited in place.
export const COMPONENT_GROUPS = [
  { id: "web", name: ["Web design system", "網頁設計系統"] },
  { id: "wireframe", name: ["Wireframe kits", "線框圖套件"] },
  {
    id: "diagram",
    name: ["Diagram building blocks", "圖表建構元件"],
  },
  {
    id: "facilitation",
    name: ["Facilitation kits", "引導活動套件"],
  },
  {
    id: "delivery",
    name: [
      "Service design and delivery kits",
      "服務設計與交付套件",
    ],
  },
];
// Colors for a plain, accessible website look. Components use neutral text
// placeholders in place of logos.
const WEB = {
  text: "#333333",
  navy: "#26374a",
  link: "#284162",
  focus: "#0535d2",
  white: "#ffffff",
  light: "#f8f8f8",
  secondary: "#eaebed",
  hint: "#5c5c5c",
  green: "#278400",
  danger: "#bc3331",
  error: "#d3080c",
};
const ALERTS = {
  info: ["#269abc", "#d7faff"],
  success: ["#278400", "#d8eeca"],
  warning: ["#ee7100", "#f9f4d4"],
  danger: ["#d3080c", "#f3e9e8"],
};
// Shared building helpers. Text carries the design system's colors; on the
// bare board, `themeInk` lets the dark ones follow the theme instead.
const label = (k, x, y, w, text, extra = {}) =>
  k.text(x, y, w, text, { fontSize: 16, textColor: WEB.text, ...extra });
const strong = (k, x, y, w, text, extra = {}) =>
  label(k, x, y, w, text, { bold: true, ...extra });
const link = (k, x, y, w, text, extra = {}) =>
  label(k, x, y, w, text, { textColor: WEB.link, underline: true, ...extra });
const hint = (k, x, y, w, text, extra = {}) =>
  label(k, x, y, w, text, { fontSize: 14, textColor: WEB.hint, ...extra });
const panel = (k, x, y, w, h, color = WEB.white, extra = {}) =>
  k.card(x, y, w, h, "", { color, ...extra });
const widget = (k, key, x, y, w, h, text = "", extra = {}) =>
  k.shape(key, x, y, w, h, text, {
    fontSize: 15,
    autoFontSize: false,
    textColor: WEB.text,
    ...extra,
  });
const field = (k, x, y, w, h, text = "", extra = {}) =>
  widget(k, "wf-input", x, y, w, h, text, { textAlign: "left", ...extra });
const button = (k, x, y, w, h, text, kind = "primary", extra = {}) =>
  widget(k, "wf-button", x, y, w, h, text, {
    color:
      kind === "primary"
        ? WEB.navy
        : kind === "danger"
          ? WEB.danger
          : kind === "cta"
            ? WEB.green
            : WEB.secondary,
    textColor: ["primary", "danger", "cta"].includes(kind)
      ? WEB.white
      : WEB.navy,
    fontSize: 16,
    ...extra,
  });
function alert(kind, heading, body) {
  return (k) => {
    const [border, background] = ALERTS[kind];
    panel(k, 0, 0, 640, 110, background);
    panel(k, 0, 0, 10, 110, border);
    strong(k, 30, 18, 590, k.t(...heading), { fontSize: 18 });
    label(k, 30, 54, 590, k.t(...body));
  };
}
// Numbered progress steps; states are "done", "current", or "next".
function stepper(k, steps, { done, current, next, width = 200 }) {
  const nodes = steps.map(([name, state], n) => {
    const x = n * width + (width - 40) / 2;
    const [fill, text] =
      state === "done" ? done : state === "current" ? current : next;
    const node = widget(k, "terminator", x, 0, 40, 40, String(n + 1), {
      color: fill,
      textColor: text,
      fontSize: 16,
      bold: true,
    });
    label(k, n * width + 10, 56, width - 20, k.t(...name), {
      fontSize: 14,
      textAlign: "center",
      bold: state === "current",
    });
    return node;
  });
  for (let n = 1; n < nodes.length; n++)
    k.connect(nodes[n - 1], nodes[n], {
      endCap: "none",
      color: PALETTE.muted,
    });
}
const wire = {
  primary: PALETTE.blue,
  surface: PALETTE.white,
  muted: PALETTE.grey,
  ink: PALETTE.ink,
};
export const COMPONENTS = [
  // Web design system blocks.
  {
    id: "web-header",
    group: "web",
    name: ["Page header", "頁首"],
    description: [
      "Logo placeholder, language toggle, search, menu, and breadcrumb.",
      "Logo 預留位置、語言切換、搜尋、選單與麵包屑導覽。",
    ],
    keywords: ["website header banner", "網站 頁首 橫幅"],
    build(k) {
      panel(k, 0, 0, 960, 240);
      k.card(
        20,
        20,
        340,
        50,
        k.t("[Organization logo]", "[組織標誌]"),
        {
          color: WEB.light,
          fontSize: 14,
          autoFontSize: false,
          textColor: WEB.hint,
        },
      );
      link(k, 780, 20, 160, k.t("繁體中文", "English"), {
        textAlign: "right",
      });
      field(
        k,
        500,
        80,
        320,
        44,
        k.t("Search the site", "搜尋網站"),
        { textColor: WEB.hint },
      );
      button(k, 820, 80, 120, 44, k.t("Search", "搜尋"));
      panel(k, 0, 140, 960, 50, WEB.light);
      button(k, 20, 146, 120, 38, k.t("Menu", "選單"), "primary", {
        fontSize: 15,
      });
      link(
        k,
        20,
        200,
        920,
        k.t(
          "Home  >  Services  >  Memberships",
          "首頁  >  服務  >  會員資格",
        ),
        { fontSize: 15 },
      );
    },
  },
  {
    id: "web-footer",
    group: "web",
    name: ["Page footer", "頁尾"],
    description: [
      "Navy link band with a sub-footer and a logo placeholder.",
      "深藍色連結帶，含次頁尾與 Logo 預留位置。",
    ],
    keywords: ["website footer links", "網站 頁尾 連結"],
    build(k) {
      panel(k, 0, 0, 960, 210, WEB.navy);
      strong(k, 30, 24, 600, k.t("About us", "關於我們"), {
        fontSize: 20,
        textColor: WEB.white,
      });
      const columns = [
        [
          ["Contact us", "聯絡我們"],
          ["Locations", "據點"],
          ["Careers", "職缺"],
        ],
        [
          ["News", "最新消息"],
          ["Policies and terms", "政策與條款"],
          ["Annual reports", "年度報告"],
        ],
        [
          ["Leadership", "領導團隊"],
          ["How we work", "我們的工作方式"],
          ["Open data", "開放資料"],
        ],
      ];
      columns.forEach((links, c) =>
        links.forEach((text, r) =>
          link(k, 30 + c * 310, 76 + r * 40, 290, k.t(...text), {
            fontSize: 15,
            textColor: WEB.white,
          }),
        ),
      );
      panel(k, 0, 210, 960, 80, WEB.light);
      link(
        k,
        30,
        236,
        680,
        k.t(
          "Social media · Mobile applications · About this site · Terms and conditions · Privacy",
          "社群媒體 · 行動應用程式 · 關於本網站 · 條款與條件 · 隱私",
        ),
        { fontSize: 14, underline: false },
      );
      k.card(
        740,
        225,
        190,
        50,
        k.t("[Organization logo]", "[組織標誌]"),
        {
          color: WEB.white,
          fontSize: 14,
          autoFontSize: false,
          textColor: WEB.hint,
        },
      );
    },
  },
  {
    id: "web-alert-info",
    group: "web",
    name: ["Information alert", "資訊提醒"],
    description: [
      "Blue accent banner for helpful context.",
      "藍色強調橫幅，提供實用背景資訊。",
    ],
    keywords: ["alert banner notice info", "提醒 橫幅 通知 資訊"],
    build: alert(
      "info",
      ["Applications open on May 1", "申請於 5 月 1 日開放"],
      [
        "Prepare your documents in advance to apply faster.",
        "請提前備妥文件，以便更快完成申請。",
      ],
    ),
  },
  {
    id: "web-alert-success",
    group: "web",
    name: ["Success alert", "成功提醒"],
    description: [
      "Green accent banner confirming a completed action.",
      "綠色強調橫幅，確認動作已完成。",
    ],
    keywords: ["alert banner confirmation", "提醒 橫幅 確認"],
    build: alert(
      "success",
      ["Your application was submitted", "您的申請已送出"],
      [
        "Your reference number is A-2026-0412. Keep it for your records.",
        "您的參考編號是 A-2026-0412。請保留以供查考。",
      ],
    ),
  },
  {
    id: "web-alert-warning",
    group: "web",
    name: ["Warning alert", "警告提醒"],
    description: [
      "Orange accent banner for important cautions.",
      "橘色強調橫幅，提示重要注意事項。",
    ],
    keywords: ["alert banner caution", "提醒 橫幅 注意"],
    build: alert(
      "warning",
      ["Your session will expire soon", "您的連線工作階段即將到期"],
      [
        "Save your progress to avoid losing your answers.",
        "請儲存進度，以免遺失您的答案。",
      ],
    ),
  },
  {
    id: "web-alert-danger",
    group: "web",
    name: ["Danger alert", "危險提醒"],
    description: [
      "Red accent banner for errors that block progress.",
      "紅色強調橫幅，提示阻礙進度的錯誤。",
    ],
    keywords: ["alert banner error", "提醒 橫幅 錯誤"],
    build: alert(
      "danger",
      ["There are 2 errors on this page", "此頁面有 2 處錯誤"],
      [
        "Correct the highlighted fields before you continue.",
        "請修正標示的欄位後再繼續。",
      ],
    ),
  },
  {
    id: "web-buttons",
    group: "web",
    name: ["Buttons", "按鈕"],
    description: [
      "Primary, secondary, danger, and link-style buttons.",
      "主要、次要、危險與連結樣式按鈕。",
    ],
    keywords: ["button action", "按鈕 動作"],
    build(k) {
      button(k, 0, 0, 160, 48, k.t("Continue", "繼續"));
      button(k, 180, 0, 160, 48, k.t("Cancel", "取消"), "secondary");
      button(k, 360, 0, 160, 48, k.t("Delete", "刪除"), "danger");
      link(k, 540, 12, 160, k.t("Go back", "返回"));
    },
  },
  {
    id: "web-call-to-action",
    group: "web",
    name: ["Start now button", "立即開始按鈕"],
    description: [
      "Prominent call to action that starts a service task.",
      "醒目的行動呼籲，用於開始服務任務。",
    ],
    keywords: [
      "call to action supertask start",
      "行動呼籲 核心任務 開始",
    ],
    build(k) {
      button(k, 0, 0, 240, 60, k.t("Start now  ›", "立即開始  ›"), "cta", {
        fontSize: 18,
        bold: true,
      });
      hint(
        k,
        0,
        76,
        360,
        k.t("It takes about 20 minutes.", "大約需要 20 分鐘。"),
      );
    },
  },
  {
    id: "web-text-field",
    group: "web",
    name: ["Text field", "文字欄位"],
    description: [
      "Label, hint, and input for a single answer.",
      "單一答案的標籤、提示與輸入框。",
    ],
    keywords: ["form input label hint", "表單 輸入 標籤 提示"],
    build(k) {
      strong(k, 0, 0, 460, k.t("Full name", "全名"));
      hint(
        k,
        0,
        30,
        460,
        k.t(
          "Enter your name as it appears on your ID.",
          "請輸入身分證件上的姓名。",
        ),
      );
      field(k, 0, 60, 460, 48);
    },
  },
  {
    id: "web-error-field",
    group: "web",
    name: ["Field with error", "含錯誤的欄位"],
    description: [
      "Error message and accent that explain how to fix an answer.",
      "錯誤訊息與強調標示，說明如何修正答案。",
    ],
    keywords: ["form validation error", "表單 驗證 錯誤"],
    build(k) {
      panel(k, 0, 0, 10, 134, WEB.error);
      strong(k, 30, 0, 440, k.t("Date of birth", "出生日期"));
      // White on red reads on either theme's board; red text alone cannot.
      k.card(
        30,
        32,
        440,
        42,
        k.t(
          "Error: Enter a real date of birth",
          "錯誤：請輸入真實的出生日期",
        ),
        {
          color: WEB.error,
          textColor: WEB.white,
          bold: true,
          fontSize: 15,
          autoFontSize: false,
          textAlign: "left",
        },
      );
      field(k, 30, 86, 440, 48, "31/02/1990");
    },
  },
  {
    id: "web-radio-group",
    group: "web",
    name: ["Radio buttons", "單選按鈕"],
    description: [
      "A question with one answer to choose.",
      "只能選擇一個答案的問題。",
    ],
    keywords: ["form radio choice", "表單 單選 選擇"],
    build(k) {
      strong(
        k,
        0,
        0,
        480,
        k.t("Do you already have an account?", "你已經有帳戶了嗎？"),
      );
      [
        ["Yes", "是"],
        ["No", "否"],
      ].forEach((text, n) =>
        widget(k, "wf-radio", 0, 40 + n * 44, 300, 36, k.t(...text), {
          textAlign: "left",
        }),
      );
    },
  },
  {
    id: "web-checkbox-group",
    group: "web",
    name: ["Checkboxes", "核取方塊"],
    description: [
      "A question with several answers to choose.",
      "可選擇多個答案的問題。",
    ],
    keywords: ["form checkbox multiple", "表單 核取方塊 多選"],
    build(k) {
      strong(
        k,
        0,
        0,
        480,
        k.t(
          "Which services are you interested in?",
          "你對哪些服務有興趣？",
        ),
      );
      [
        ["Home delivery", "宅配到府"],
        ["Online support", "線上支援"],
        ["Newsletter", "電子報"],
      ].forEach((text, n) =>
        widget(k, "wf-checkbox", 0, 40 + n * 44, 340, 36, k.t(...text), {
          textAlign: "left",
        }),
      );
    },
  },
  {
    id: "web-select",
    group: "web",
    name: ["Select field", "下拉選單欄位"],
    description: [
      "Label and dropdown for a long list of options.",
      "標籤與下拉選單，適用於較長的選項清單。",
    ],
    keywords: ["form select dropdown", "表單 選取 下拉選單"],
    build(k) {
      strong(k, 0, 0, 400, k.t("Region", "地區"));
      widget(
        k,
        "wf-dropdown",
        0,
        32,
        400,
        48,
        k.t("Select a region", "選擇地區"),
        { textAlign: "left" },
      );
    },
  },
  {
    id: "web-date-input",
    group: "web",
    name: ["Date input", "日期輸入"],
    description: [
      "Separate day, month, and year fields.",
      "分開的日、月、年欄位。",
    ],
    keywords: ["form date birth", "表單 日期 出生"],
    build(k) {
      strong(k, 0, 0, 400, k.t("Date of birth", "出生日期"));
      hint(
        k,
        0,
        28,
        400,
        k.t("For example, 27 3 2007", "例如，27 3 2007"),
      );
      [
        [0, 80, ["Day", "日"]],
        [100, 80, ["Month", "月"]],
        [200, 120, ["Year", "年"]],
      ].forEach(([x, w, name]) => {
        label(k, x, 60, w, k.t(...name), { fontSize: 14 });
        field(k, x, 90, w, 48);
      });
    },
  },
  {
    id: "web-file-upload",
    group: "web",
    name: ["File upload", "檔案上傳"],
    description: [
      "Label, accepted formats, and a choose file button.",
      "標籤、接受的格式與選擇檔案按鈕。",
    ],
    keywords: [
      "form upload attachment document",
      "表單 上傳 附件 文件",
    ],
    build(k) {
      strong(k, 0, 0, 480, k.t("Proof of address", "地址證明"));
      hint(
        k,
        0,
        30,
        480,
        k.t(
          "PDF, JPG or PNG, 10 MB maximum",
          "PDF、JPG 或 PNG，最大 10 MB",
        ),
      );
      button(
        k,
        0,
        64,
        200,
        44,
        k.t("Choose file", "選擇檔案"),
        "secondary",
        {
          fontSize: 15,
        },
      );
      hint(k, 220, 76, 260, k.t("No file chosen", "未選擇檔案"));
    },
  },
  {
    id: "web-breadcrumb",
    group: "web",
    name: ["Breadcrumb", "麵包屑導覽"],
    description: [
      "Trail of links showing where the page sits.",
      "顯示頁面所在位置的連結路徑。",
    ],
    keywords: ["breadcrumb navigation trail", "麵包屑導覽 導覽 路徑"],
    build(k) {
      panel(k, 0, 0, 720, 50, WEB.white);
      link(
        k,
        20,
        14,
        680,
        k.t(
          "Home  >  Services  >  Membership plans",
          "首頁  >  服務  >  會員方案",
        ),
        { fontSize: 15 },
      );
    },
  },
  {
    id: "web-card",
    group: "web",
    name: ["Service card", "服務卡片"],
    description: [
      "Image placeholder, linked title, and summary.",
      "圖片預留位置、連結標題與摘要。",
    ],
    keywords: ["card tile", "卡片 磚塊"],
    build(k) {
      panel(k, 0, 0, 300, 340);
      widget(k, "wf-image", 0, 0, 300, 160);
      link(k, 20, 180, 260, k.t("Membership plans", "會員方案"), {
        fontSize: 18,
        bold: true,
      });
      label(
        k,
        20,
        240,
        260,
        k.t(
          "Find out if you are eligible and how to apply.",
          "了解你是否符合資格，以及如何申請。",
        ),
        { fontSize: 15 },
      );
    },
  },
  {
    id: "web-page-details",
    group: "web",
    name: ["Page details", "頁面詳細資訊"],
    description: [
      "Report a problem button and date modified.",
      "回報問題按鈕與修改日期。",
    ],
    keywords: [
      "report problem date modified",
      "回報 問題 修改日期",
    ],
    build(k) {
      panel(k, 0, 0, 720, 130, WEB.light);
      button(
        k,
        20,
        20,
        400,
        44,
        k.t(
          "Report a problem or mistake on this page",
          "回報此頁面的問題或錯誤",
        ),
        "secondary",
        { fontSize: 14 },
      );
      label(
        k,
        20,
        84,
        680,
        k.t("Date modified: 2026-09-26", "修改日期：2026-09-26"),
        { fontSize: 14 },
      );
    },
  },
  {
    id: "web-stepper",
    group: "web",
    name: ["Progress stepper", "進度步驟指示器"],
    description: [
      "Numbered steps showing progress through a form.",
      "編號步驟，顯示表單填寫進度。",
    ],
    keywords: [
      "progress steps indicator form",
      "進度 步驟 指示器 表單",
    ],
    build(k) {
      stepper(
        k,
        [
          [["Eligibility", "資格"], "done"],
          [["Personal information", "個人資訊"], "current"],
          [["Review", "檢視"], "next"],
          [["Submit", "送出"], "next"],
        ],
        {
          done: [WEB.green, WEB.white],
          current: [WEB.navy, WEB.white],
          next: [WEB.white, WEB.text],
        },
      );
    },
  },
  {
    id: "web-details",
    group: "web",
    name: ["Expandable details", "可展開的詳細資訊"],
    description: [
      "A summary link that reveals more information.",
      "摘要連結，點擊可顯示更多資訊。",
    ],
    keywords: [
      "details disclosure accordion expand",
      "詳細資訊 揭露 手風琴 展開",
    ],
    build(k) {
      widget(k, "triangle", 0, 6, 16, 14, "", {
        color: WEB.link,
        rotation: 90,
      });
      link(
        k,
        26,
        0,
        560,
        k.t("Who can apply", "誰可以申請"),
      );
      panel(k, 0, 40, 600, 110, WEB.white);
      panel(k, 0, 40, 10, 110, "#cccccc");
      label(
        k,
        30,
        56,
        550,
        k.t(
          "You can apply if you are 18 or older and live in the service area.",
          "如果你年滿 18 歲且居住在服務地區，即可申請。",
        ),
        { fontSize: 15 },
      );
    },
  },
  {
    id: "web-data-table",
    group: "web",
    name: ["Data table", "資料表"],
    description: [
      "Captioned table with a header row.",
      "含標題與標題列的表格。",
    ],
    keywords: ["table data rows", "表格 資料 列"],
    build(k) {
      strong(
        k,
        0,
        0,
        720,
        k.t("Service centre hours", "服務中心營業時間"),
        {
          fontSize: 18,
        },
      );
      k.table(0, 40, 720, [
        [
          k.t("Office", "辦公據點"),
          k.t("Hours", "營業時間"),
          k.t("Appointments", "預約"),
        ],
        [
          k.t("Downtown", "市中心"),
          k.t("8:30 to 16:30", "8:30 至 16:30"),
          k.t("Recommended", "建議"),
        ],
        [
          k.t("North end", "北區"),
          k.t("8:30 to 16:00", "8:30 至 16:00"),
          k.t("Walk-in welcome", "歡迎直接到場"),
        ],
        [
          k.t("Riverside", "河濱區"),
          k.t("9:00 to 16:00", "9:00 至 16:00"),
          k.t("Required", "必須"),
        ],
      ]);
    },
  },
  // Wireframe kits.
  {
    id: "wf-login",
    group: "wireframe",
    name: ["Sign-in form", "登入表單"],
    description: [
      "Email, password, remember me, and sign-in button.",
      "電子郵件、密碼、記住我與登入按鈕。",
    ],
    keywords: [
      "login sign in authentication",
      "登入 登入頁 身分驗證",
    ],
    build(k) {
      panel(k, 0, 0, 360, 420, wire.surface);
      strong(k, 30, 24, 300, k.t("Sign in", "登入"), { fontSize: 24 });
      label(k, 30, 80, 300, k.t("Email", "電子郵件"), { fontSize: 14 });
      field(k, 30, 104, 300, 44, "name@example.com", { textColor: WEB.hint });
      label(k, 30, 164, 300, k.t("Password", "密碼"), { fontSize: 14 });
      field(k, 30, 188, 300, 44, "********");
      widget(
        k,
        "wf-checkbox",
        30,
        248,
        300,
        36,
        k.t("Remember me", "記住我"),
        {
          textAlign: "left",
        },
      );
      widget(k, "wf-button", 30, 300, 300, 48, k.t("Sign in", "登入"), {
        color: wire.primary,
        fontSize: 16,
      });
      link(
        k,
        30,
        368,
        300,
        k.t("Forgot your password?", "忘記密碼？"),
        {
          fontSize: 14,
          textAlign: "center",
        },
      );
    },
  },
  {
    id: "wf-signup",
    group: "wireframe",
    name: ["Sign-up form", "註冊表單"],
    description: [
      "Account creation with terms acceptance.",
      "建立帳號並接受條款。",
    ],
    keywords: ["register create account", "註冊 建立 帳號"],
    build(k) {
      panel(k, 0, 0, 360, 500, wire.surface);
      strong(k, 30, 24, 300, k.t("Create an account", "建立帳戶"), {
        fontSize: 24,
      });
      [
        ["Full name", "全名"],
        ["Email", "電子郵件"],
        ["Password", "密碼"],
      ].forEach((name, n) => {
        label(k, 30, 80 + n * 84, 300, k.t(...name), { fontSize: 14 });
        field(k, 30, 104 + n * 84, 300, 44);
      });
      widget(
        k,
        "wf-checkbox",
        30,
        340,
        300,
        36,
        k.t(
          "I accept the terms of use",
          "我接受使用條款",
        ),
        { textAlign: "left", fontSize: 14 },
      );
      widget(
        k,
        "wf-button",
        30,
        396,
        300,
        48,
        k.t("Create account", "建立帳戶"),
        {
          color: wire.primary,
          fontSize: 16,
        },
      );
      link(
        k,
        30,
        456,
        300,
        k.t("Already registered? Sign in", "已經註冊？登入"),
        {
          fontSize: 14,
          textAlign: "center",
        },
      );
    },
  },
  {
    id: "wf-site-header",
    group: "wireframe",
    name: ["Site header", "網站頁首"],
    description: [
      "Logo, navigation links, search, and sign in.",
      "Logo、導覽連結、搜尋與登入。",
    ],
    keywords: [
      "header navigation menu top bar",
      "頁首 導覽 選單 頂部列",
    ],
    build(k) {
      panel(k, 0, 0, 960, 72, wire.surface);
      // A labelled box: an image placeholder has no room for its label here.
      widget(k, "rectangle", 20, 12, 120, 48, k.t("Logo", "標誌"), {
        color: wire.muted,
        textAlign: "center",
      });
      [
        ["Home", "首頁"],
        ["Services", "服務"],
        ["About", "關於"],
        ["Contact", "聯絡方式"],
      ].forEach((name, n) =>
        label(k, 170 + n * 100, 24, 90, k.t(...name), { textColor: wire.ink }),
      );
      widget(k, "wf-search", 600, 14, 220, 44, k.t("Search", "搜尋"), {
        textAlign: "left",
        textColor: WEB.hint,
      });
      widget(k, "wf-button", 840, 14, 100, 44, k.t("Sign in", "登入"), {
        color: wire.primary,
        fontSize: 14,
      });
    },
  },
  {
    id: "wf-footer",
    group: "wireframe",
    name: ["Site footer", "網站頁尾"],
    description: [
      "Three link columns and a copyright line.",
      "三欄連結與一行版權聲明。",
    ],
    keywords: ["footer links bottom", "頁尾 連結 底部"],
    build(k) {
      panel(k, 0, 0, 960, 200, wire.muted);
      [
        [
          ["Services", "服務"],
          ["Apply", "申請"],
          ["Check status", "查詢狀態"],
        ],
        [
          ["Help", "說明"],
          ["Contact us", "聯絡我們"],
          ["Accessibility", "無障礙"],
        ],
        [
          ["About", "關於"],
          ["Privacy", "隱私"],
          ["Terms", "條款"],
        ],
      ].forEach(([heading, ...links], c) => {
        strong(k, 40 + c * 300, 24, 260, k.t(...heading), {
          textColor: wire.ink,
        });
        links.forEach((name, r) =>
          link(k, 40 + c * 300, 60 + r * 32, 260, k.t(...name), {
            fontSize: 15,
            textColor: wire.ink,
          }),
        );
      });
      hint(
        k,
        40,
        156,
        880,
        k.t("© 2026 Example service", "© 2026 範例服務"),
      );
    },
  },
  {
    id: "wf-hero",
    group: "wireframe",
    name: ["Hero section", "主視覺區"],
    description: [
      "Headline, summary, two actions, and an image.",
      "標題、摘要、兩個動作與一張圖片。",
    ],
    keywords: ["hero banner landing", "主視覺 橫幅 登陸頁"],
    build(k) {
      panel(k, 0, 0, 960, 360, wire.muted);
      strong(
        k,
        40,
        60,
        440,
        k.t(
          "Renew your membership online",
          "線上續辦會員資格",
        ),
        { fontSize: 34, textColor: wire.ink },
      );
      label(
        k,
        40,
        170,
        440,
        k.t(
          "Most people can apply in about 20 minutes.",
          "大多數人可在約 20 分鐘內完成申請。",
        ),
        { fontSize: 18, textColor: wire.ink },
      );
      widget(
        k,
        "wf-button",
        40,
        260,
        180,
        52,
        k.t("Get started", "開始使用"),
        {
          color: wire.primary,
          fontSize: 16,
        },
      );
      widget(
        k,
        "wf-button",
        240,
        260,
        180,
        52,
        k.t("Learn more", "了解更多"),
        {
          fontSize: 16,
        },
      );
      widget(k, "wf-image", 520, 40, 400, 280);
    },
  },
  {
    id: "wf-card-grid",
    group: "wireframe",
    name: ["Card grid", "卡片格線"],
    description: [
      "Three content cards in a row.",
      "一列三張內容卡片。",
    ],
    keywords: ["cards tiles grid", "卡片 磚塊 格線"],
    build(k) {
      [
        ["Apply", "申請"],
        ["Check status", "查詢狀態"],
        ["Get help", "取得協助"],
      ].forEach((name, n) =>
        widget(k, "wf-card", n * 300, 0, 280, 240, k.t(...name), {
          fontSize: 16,
        }),
      );
    },
  },
  {
    id: "wf-data-table",
    group: "wireframe",
    name: ["Data table with filters", "含篩選的資料表"],
    description: [
      "Search, filter, table, and pagination.",
      "搜尋、篩選、表格與分頁。",
    ],
    keywords: [
      "table grid list filter pagination",
      "表格 格線 清單 篩選 分頁",
    ],
    build(k) {
      widget(
        k,
        "wf-search",
        0,
        0,
        300,
        44,
        k.t("Search cases", "搜尋案件"),
        {
          textAlign: "left",
          textColor: WEB.hint,
        },
      );
      widget(
        k,
        "wf-dropdown",
        320,
        0,
        220,
        44,
        k.t("Status: all", "狀態：全部"),
        {
          textAlign: "left",
        },
      );
      k.table(0, 64, 760, [
        [
          k.t("Case", "案件"),
          k.t("Applicant", "申請人"),
          k.t("Status", "狀態"),
          k.t("Updated", "更新時間"),
        ],
        ["A-1024", "M. Tremblay", k.t("In review", "審查中"), "2026-09-21"],
        ["A-1025", "J. Singh", k.t("Approved", "已核准"), "2026-09-22"],
        [
          "A-1026",
          "L. Nguyen",
          k.t("Needs information", "需要補充資訊"),
          "2026-09-23",
        ],
        ["A-1027", "S. Okafor", k.t("Submitted", "已提交"), "2026-09-24"],
        ["A-1028", "É. Roy", k.t("In review", "審查中"), "2026-09-25"],
      ]);
      widget(k, "wf-pagination", 0, 324, 260, 40);
    },
  },
  {
    id: "wf-avatar-list",
    group: "wireframe",
    name: ["List with avatars", "含頭像的清單"],
    description: [
      "People or items with a name and supporting detail.",
      "人員或項目，含名稱與輔助詳細資訊。",
    ],
    keywords: [
      "list people contacts avatar",
      "清單 人員 聯絡人 頭像",
    ],
    build(k) {
      [
        ["Amira Haddad", ["Product owner", "產品負責人"]],
        ["Luc Gagnon", ["Service designer", "服務設計師"]],
        ["Priya Raman", ["Developer", "開發者"]],
        ["Tom Whitefeather", ["Policy advisor", "政策顧問"]],
      ].forEach(([name, role], n) => {
        const y = n * 80;
        panel(k, 0, y, 480, 72, wire.surface);
        widget(k, "wf-avatar", 12, y + 10, 52, 52);
        strong(k, 80, y + 12, 380, name, { textColor: wire.ink });
        hint(k, 80, y + 40, 380, k.t(...role));
      });
    },
  },
  {
    id: "wf-search-results",
    group: "wireframe",
    name: ["Search results", "搜尋結果"],
    description: [
      "Search field, result count, and three results.",
      "搜尋欄位、結果數量與三筆結果。",
    ],
    keywords: ["search results page", "搜尋 結果 頁面"],
    build(k) {
      widget(
        k,
        "wf-search",
        0,
        0,
        640,
        48,
        k.t("membership renewal", "會員續辦"),
        {
          textAlign: "left",
        },
      );
      hint(k, 0, 64, 640, k.t("3 results", "3 筆結果"));
      [
        ["Renew a membership", "續訂會員資格"],
        ["Membership fees", "會員費"],
        ["Check your application status", "查詢您的申請狀態"],
      ].forEach((title, n) => {
        const y = 100 + n * 110;
        link(k, 0, y, 640, k.t(...title), { fontSize: 18 });
        hint(k, 0, y + 28, 640, "example.org/membership", { fontSize: 13 });
        widget(k, "wf-paragraph", 0, y + 52, 640, 40);
      });
    },
  },
  {
    id: "wf-empty-state",
    group: "wireframe",
    name: ["Empty state", "空狀態"],
    description: [
      "Illustration, message, and first action.",
      "插圖、訊息與第一個動作。",
    ],
    keywords: ["empty no results zero state", "空 無結果 零 狀態"],
    build(k) {
      panel(k, 0, 0, 480, 330, wire.surface);
      widget(k, "wf-image", 170, 30, 140, 100);
      strong(
        k,
        40,
        150,
        400,
        k.t("No applications yet", "尚無申請"),
        {
          fontSize: 22,
          textAlign: "center",
          textColor: wire.ink,
        },
      );
      label(
        k,
        40,
        190,
        400,
        k.t(
          "Start an application and it will appear here.",
          "開始申請後，申請將顯示在這裡。",
        ),
        { fontSize: 15, textAlign: "center", textColor: wire.ink },
      );
      widget(
        k,
        "wf-button",
        130,
        250,
        220,
        48,
        k.t("Start an application", "開始申請"),
        {
          color: wire.primary,
          fontSize: 15,
        },
      );
    },
  },
  {
    id: "wf-stepper",
    group: "wireframe",
    name: ["Multi-step progress", "多步驟進度"],
    description: [
      "Wireframe progress indicator for a task flow.",
      "任務流程的線框圖進度指示器。",
    ],
    keywords: ["steps wizard progress", "步驟 精靈 進度"],
    build(k) {
      stepper(
        k,
        [
          [["Account", "帳號"], "done"],
          [["Details", "詳細資訊"], "current"],
          [["Documents", "文件"], "next"],
          [["Confirm", "確認"], "next"],
        ],
        {
          done: [wire.muted, wire.ink],
          current: [wire.primary, wire.ink],
          next: [wire.surface, wire.ink],
        },
      );
    },
  },
  {
    id: "wf-toast",
    group: "wireframe",
    name: ["Toast notification", "Toast 通知"],
    description: [
      "Short confirmation with an undo action.",
      "簡短確認訊息，含復原動作。",
    ],
    keywords: ["toast snackbar message notification", "Toast Snackbar 訊息 通知"],
    build(k) {
      panel(k, 0, 0, 400, 70, wire.ink);
      label(
        k,
        24,
        22,
        260,
        k.t("Changes saved", "變更已儲存"),
        {
          textColor: WEB.white,
        },
      );
      link(k, 290, 22, 90, k.t("Undo", "復原"), {
        textColor: WEB.white,
        textAlign: "right",
        bold: true,
      });
    },
  },
  {
    id: "wf-modal-dialog",
    group: "wireframe",
    name: ["Confirmation dialog", "確認對話框"],
    description: [
      "Modal with title, message, and two actions.",
      "含標題、訊息與兩個動作的模態視窗。",
    ],
    keywords: [
      "modal dialog popup confirm",
      "模態 對話框 彈出視窗 確認",
    ],
    build(k) {
      // Built from plain parts: the modal dialog shape draws placeholder
      // buttons and a title bar, which would show behind real ones.
      k.shape("rectangle", 0, 0, 420, 260, "", { color: wire.surface });
      k.line(0, 72, 420, 72, { color: SHAPE_COLORS.LINE, lineWidth: 1 });
      for (const [x1, y1, x2, y2] of [
        [384, 22, 400, 38],
        [400, 22, 384, 38],
      ])
        k.line(x1, y1, x2, y2, { color: wire.ink, lineWidth: 1.5 });
      strong(
        k,
        24,
        20,
        320,
        k.t("Delete this draft?", "要刪除這份草稿嗎？"),
        {
          fontSize: 20,
          textColor: wire.ink,
        },
      );
      label(
        k,
        24,
        90,
        372,
        k.t(
          "Your answers will be removed. This cannot be undone.",
          "你的回答將被移除，且無法復原。",
        ),
        { fontSize: 15, textColor: wire.ink },
      );
      widget(k, "wf-button", 120, 190, 130, 44, k.t("Cancel", "取消"), {
        fontSize: 15,
      });
      widget(k, "wf-button", 266, 190, 130, 44, k.t("Delete", "刪除"), {
        color: wire.primary,
        fontSize: 15,
      });
    },
  },
  {
    id: "wf-settings",
    group: "wireframe",
    name: ["Settings with toggles", "含切換開關的設定"],
    description: [
      "Preference list with on and off switches.",
      "偏好設定清單，含開啟與關閉開關。",
    ],
    keywords: [
      "settings preferences switch toggle",
      "設定 偏好設定 開關 切換",
    ],
    build(k) {
      panel(k, 0, 0, 420, 250, wire.surface);
      strong(k, 20, 16, 380, k.t("Notifications", "通知"), {
        fontSize: 20,
        textColor: wire.ink,
      });
      [
        ["Email updates", "電子郵件更新通知"],
        ["Text messages", "簡訊"],
        ["Appointment reminders", "預約提醒"],
        ["Newsletter", "電子報"],
      ].forEach((name, n) =>
        widget(k, "wf-toggle", 20, 60 + n * 44, 380, 36, k.t(...name), {
          textAlign: "left",
        }),
      );
    },
  },
  {
    id: "wf-mobile-header",
    group: "wireframe",
    name: ["Mobile app header", "行動應用程式頁首"],
    description: [
      "Status bar and title bar for a phone screen.",
      "手機畫面的狀態列與標題列。",
    ],
    keywords: ["mobile app bar header", "行動裝置 應用程式 列 頁首"],
    build(k) {
      panel(k, 0, 0, 360, 30, wire.muted);
      label(k, 16, 6, 100, "9:41", {
        fontSize: 12,
        bold: true,
        textColor: wire.ink,
      });
      widget(k, "wf-navbar", 0, 30, 360, 56, k.t("My account", "我的帳戶"), {
        fontSize: 17,
        bold: true,
      });
    },
  },
  {
    id: "wf-tab-bar",
    group: "wireframe",
    name: ["Mobile tab bar", "行動裝置分頁列"],
    description: [
      "Bottom navigation with four destinations.",
      "底部導覽，含四個目的地。",
    ],
    keywords: [
      "bottom navigation tabs mobile",
      "底部 導覽 分頁 行動裝置",
    ],
    build(k) {
      widget(k, "wf-tabbar", 0, 0, 360, 64);
      // One label under each of the bar's four tabs.
      [
        ["Home", "首頁"],
        ["Search", "搜尋"],
        ["Inbox", "收件匣"],
        ["Profile", "個人檔案"],
      ].forEach((text, n) =>
        label(k, n * 90, 34, 90, k.t(...text), {
          fontSize: 12,
          textAlign: "center",
        }),
      );
      k.shape("terminator", 130, 70, 100, 10, "", { color: wire.ink });
    },
  },
  {
    id: "wf-comments",
    group: "wireframe",
    name: ["Comment thread", "留言串"],
    description: [
      "Comments with avatars and a reply field.",
      "含頭像的留言與回覆欄位。",
    ],
    keywords: [
      "comments discussion thread reply",
      "留言 討論 串 回覆",
    ],
    build(k) {
      [
        [
          "Amira",
          ["Can we simplify step 2?", "我們可以簡化步驟 2 嗎？"],
          k.t("10:02", "10:02"),
        ],
        [
          "Luc",
          [
            "Yes, I will merge the two address fields.",
            "可以，我會合併兩個地址欄位。",
          ],
          k.t("10:15", "10:15"),
        ],
      ].forEach(([name, text, time], n) => {
        const y = n * 90;
        widget(k, "wf-avatar", 0, y, 48, 48);
        strong(k, 64, y, 300, name, { textColor: wire.ink, fontSize: 15 });
        hint(k, 380, y, 100, time, { textAlign: "right", fontSize: 13 });
        label(k, 64, y + 26, 416, k.t(...text), {
          fontSize: 15,
          textColor: wire.ink,
        });
      });
      field(k, 0, 190, 360, 44, k.t("Write a reply", "撰寫回覆"), {
        textColor: WEB.hint,
      });
      widget(k, "wf-button", 380, 190, 100, 44, k.t("Post", "發布"), {
        color: wire.primary,
        fontSize: 15,
      });
    },
  },
  // Diagram building blocks.
  {
    id: "uml-class-box",
    group: "diagram",
    name: ["UML class", "UML 類別"],
    description: [
      "Name, attributes, and operations compartments.",
      "名稱、屬性與操作區段。",
    ],
    keywords: ["uml class object model", "UML 類別 物件 模型"],
    build(k) {
      k.card(0, 0, 240, 50, k.t("Application", "申請"), {
        bold: true,
        textAlign: "center",
        autoFontSize: false,
      });
      k.card(
        0,
        50,
        240,
        100,
        k.t(
          "- id: UUID\n- status: Status\n- submitted: Date",
          "- id: UUID\n- 狀態: 狀態\n- 提交: 日期",
        ),
        {
          fontSize: 14,
          autoFontSize: false,
        },
      );
      k.card(
        0,
        150,
        240,
        80,
        k.t(
          "+ submit(): void\n+ withdraw(): void",
          "+ 提交(): void\n+ 撤回(): void",
        ),
        {
          fontSize: 14,
          autoFontSize: false,
        },
      );
    },
  },
  {
    id: "uml-sequence",
    group: "diagram",
    name: ["Sequence participants", "循序圖參與者"],
    description: [
      "Two lifelines with a request and a response.",
      "兩條生命線，含一項請求與一項回應。",
    ],
    keywords: [
      "uml sequence lifeline message",
      "UML 循序 生命線 訊息",
    ],
    build(k) {
      [
        ["Applicant portal", "申請人入口網站"],
        ["Case service", "案件服務"],
      ].forEach((name, n) => {
        const x = n * 300;
        // Longer translated names shrink to fit rather than being cut off.
        k.shape("rectangle", x, 0, 180, 50, k.t(...name), {
          textAlign: "center",
          autoFontSize: true,
          fontSize: 15,
        });
        k.line(x + 90, 50, x + 90, 360, { lineStyle: "dashed" });
        k.card(x + 80, 110, 20, 160, "", { color: PALETTE.grey });
      });
      k.line(100, 130, 380, 130, {
        endCap: "arrow",
        text: k.t("submit(application)", "提交(申請)"),
      });
      k.line(380, 250, 100, 250, {
        endCap: "arrow",
        lineStyle: "dashed",
        text: k.t("reference number", "參考編號"),
      });
    },
  },
  {
    id: "swimlanes",
    group: "diagram",
    name: ["Swimlane pair", "泳道對"],
    description: [
      "Two labelled lanes for cross-functional flows.",
      "兩條標示標籤的泳道，用於跨職能流程。",
    ],
    keywords: ["swimlane lane process", "泳道 通道 流程"],
    build(k) {
      [
        ["Applicant", "申請人"],
        ["Service agent", "服務人員"],
      ].forEach((name, n) => {
        k.shape("lane-header", 0, n * 120, 180, 120, k.t(...name), {
          color: n ? PALETTE.green : PALETTE.blue,
          autoFontSize: false,
        });
        k.card(180, n * 120, 780, 120, "", { color: PALETTE.white });
      });
    },
  },
  {
    id: "decision-branch",
    group: "diagram",
    name: ["Decision branch", "決策分支"],
    description: [
      "A decision with Yes and No outcomes.",
      "含「是」與「否」結果的決策。",
    ],
    keywords: ["flowchart decision yes no", "流程圖 決策 是 否"],
    build(k) {
      const choice = k.shape(
        "diamond",
        170,
        0,
        220,
        120,
        k.t("Eligible?", "符合資格？"),
        {
          color: PALETTE.yellow,
          autoFontSize: false,
          fontSize: 15,
        },
      );
      const yes = k.shape(
        "bpmn-task",
        0,
        240,
        200,
        80,
        k.t("Send approval", "送出核准"),
        {
          color: PALETTE.green,
        },
      );
      const no = k.shape(
        "bpmn-task",
        360,
        240,
        200,
        80,
        k.t("Ask for more information", "要求提供更多資訊"),
        {
          color: PALETTE.orange,
        },
      );
      k.connect(choice, yes, { lineType: "elbow", text: k.t("Yes", "是") });
      k.connect(choice, no, { lineType: "elbow", text: k.t("No", "否") });
    },
  },
  {
    id: "bpmn-mini",
    group: "diagram",
    name: ["BPMN mini process", "BPMN 小型流程"],
    description: [
      "Start, task, gateway, and end events connected.",
      "連接開始、任務、閘道與結束事件。",
    ],
    keywords: ["bpmn process flow gateway", "BPMN 流程圖 流程 閘道"],
    build(k) {
      const start = k.shape("start-event", 0, 15, 60, 60, "");
      const task = k.shape(
        "bpmn-task",
        120,
        0,
        160,
        90,
        k.t("Review application", "審查申請"),
      );
      const gate = k.shape("gateway-exclusive", 340, 10, 70, 70, "");
      const end = k.shape("end-event", 560, 15, 60, 60, "");
      k.connect(start, task);
      k.connect(task, gate);
      k.connect(gate, end, { text: k.t("Complete", "完整") });
    },
  },
  {
    id: "legend",
    group: "diagram",
    name: ["Legend", "圖例"],
    description: [
      "Color key explaining what each color means.",
      "色彩圖例，說明每種顏色的含義。",
    ],
    keywords: ["legend key colors", "圖例 說明 顏色"],
    build(k) {
      panel(k, 0, 0, 260, 220, PALETTE.white);
      strong(k, 20, 16, 220, k.t("Legend", "圖例"), {
        textColor: PALETTE.ink,
      });
      [
        [PALETTE.yellow, ["Customer action", "顧客動作"]],
        [PALETTE.blue, ["Frontstage", "前台"]],
        [PALETTE.green, ["Backstage", "後台"]],
        [PALETTE.orange, ["Pain point", "痛點"]],
      ].forEach(([color, name], n) => {
        k.card(20, 56 + n * 40, 30, 30, "", { color });
        label(k, 64, 60 + n * 40, 180, k.t(...name), {
          fontSize: 15,
          textColor: PALETTE.ink,
        });
      });
    },
  },
  {
    id: "architecture-tier",
    group: "diagram",
    name: ["Architecture tier", "架構層級"],
    description: [
      "API, application service, and database connected.",
      "連接 API、應用程式服務與資料庫。",
    ],
    keywords: [
      "architecture api database service",
      "架構 API 資料庫 服務",
    ],
    build(k) {
      const api = k.shape(
        "api",
        0,
        10,
        200,
        90,
        k.t("API gateway", "API 閘道"),
      );
      const app = k.shape(
        "container",
        280,
        10,
        200,
        90,
        k.t("Case service", "案件服務"),
      );
      const db = k.shape(
        "cylinder",
        560,
        0,
        160,
        110,
        k.t("Case database", "案件資料庫"),
      );
      k.connect(api, app);
      k.connect(app, db);
    },
  },
  {
    id: "blueprint-lanes",
    group: "diagram",
    name: ["Service blueprint lanes", "服務藍圖泳道"],
    description: [
      "Five labelled lanes with interaction and visibility lines.",
      "五條標示標籤的泳道，含互動線與可見線。",
    ],
    keywords: [
      "service blueprint lanes line of visibility",
      "服務 藍圖 泳道 可見線",
    ],
    build(k) {
      const lanes = [
        [["Physical evidence", "實體證據"], PALETTE.grey],
        [["Customer actions", "顧客行動"], PALETTE.yellow],
        [["Frontstage", "前台"], PALETTE.blue],
        [["Backstage", "後台"], PALETTE.green],
        [["Support processes", "支援流程"], PALETTE.purple],
      ];
      lanes.forEach(([name, color], n) => {
        k.shape("lane-header", 0, n * 120, 180, 100, k.t(...name), {
          color,
          autoFontSize: false,
        });
        k.card(190, n * 120, 770, 100, "", { color: PALETTE.white });
      });
      [
        [2, ["Line of interaction", "互動線"]],
        [3, ["Line of visibility", "可見線"]],
        [4, ["Line of internal interaction", "內部互動線"]],
      ].forEach(([n, text]) =>
        k.line(0, n * 120 - 10, 960, n * 120 - 10, {
          lineStyle: "dashed",
          text: k.t(...text),
          fontSize: 13,
        }),
      );
    },
  },
  // Facilitation kits.
  {
    id: "dot-voting",
    group: "facilitation",
    name: ["Dot voting set", "點投票組合"],
    description: [
      "Five voting dots for each participant.",
      "每位參與者有五個投票點。",
    ],
    keywords: ["dot vote voting prioritize", "點 投票 表決 優先順序"],
    build(k) {
      strong(k, 0, 0, 300, k.t("5 votes each", "每人 5 票"), {
        fontSize: 15,
        textColor: PALETTE.ink,
      });
      for (let n = 0; n < 5; n++)
        k.shape("ellipse", n * 40, 36, 30, 30, "", { color: "#2b4380" });
    },
  },
  {
    id: "timebox",
    group: "facilitation",
    name: ["Timebox card", "時間盒卡片"],
    description: [
      "Shows the time allowed for the current activity.",
      "顯示目前活動的可用時間。",
    ],
    keywords: ["timebox timer duration", "時間盒 計時器 時長"],
    build(k) {
      panel(k, 0, 0, 240, 150, PALETTE.white);
      label(k, 20, 16, 200, k.t("Timebox", "時間盒"), {
        fontSize: 15,
        textColor: PALETTE.muted,
      });
      strong(k, 20, 44, 200, "10:00", { fontSize: 44, textColor: PALETTE.ink });
      label(k, 20, 110, 200, k.t("Silent writing", "靜默書寫"), {
        fontSize: 15,
        textColor: PALETTE.ink,
      });
    },
  },
  {
    id: "parking-lot",
    group: "facilitation",
    name: ["Parking lot", "議題暫存區"],
    description: [
      "Space for important topics to revisit later.",
      "存放稍後要再討論的重要議題的空間。",
    ],
    keywords: ["parking lot later topics", "暫存區 稍後 議題"],
    build(k) {
      panel(k, 0, 0, 420, 320, PALETTE.white);
      strong(k, 20, 16, 380, k.t("Parking lot", "議題暫存區"), {
        fontSize: 22,
        textColor: PALETTE.ink,
      });
      hint(
        k,
        20,
        52,
        380,
        k.t(
          "Topics worth discussing after this session.",
          "值得在這場活動後討論的議題。",
        ),
      );
      k.note(
        20,
        110,
        k.t(
          "Budget for user research",
          "使用者研究預算",
        ),
        {
          w: 180,
          h: 180,
        },
      );
      k.note(220, 110, k.t("Add a topic", "新增議題"), {
        w: 180,
        h: 180,
      });
    },
  },
  {
    id: "how-might-we",
    group: "facilitation",
    name: ["How might we notes", "「我們可以如何」筆記"],
    description: [
      "Prompts that reframe problems as opportunities.",
      "將問題重新框架為機會的提示。",
    ],
    keywords: ["how might we hmw reframe", "我們可以如何 hmw 重新框架"],
    build(k) {
      [
        [
          "How might we reduce waiting time?",
          "我們可以如何縮短等待時間？",
        ],
        [
          "How might we make status clear?",
          "我們可以如何讓狀態更清楚？",
        ],
        ["How might we ...?", "我們可以如何 ...?"],
      ].forEach((text, n) =>
        k.note(n * 200, 0, k.t(...text), { color: PALETTE.blue }),
      );
    },
  },
  {
    id: "agenda-card",
    group: "facilitation",
    name: ["Agenda card", "議程卡片"],
    description: [
      "Timed agenda table for a session.",
      "一場活動的計時議程表。",
    ],
    keywords: ["agenda schedule session", "議程 排程 場次"],
    build(k) {
      strong(k, 0, 0, 560, k.t("Agenda", "議程"), {
        fontSize: 22,
        textColor: PALETTE.ink,
      });
      k.table(
        0,
        44,
        560,
        [
          [
            k.t("Time", "時間"),
            k.t("Activity", "活動"),
            k.t("Lead", "負責人"),
          ],
          [
            k.t("9:00", "9:00"),
            k.t("Welcome and check-in", "歡迎與簽到"),
            "Amira",
          ],
          [
            k.t("9:15", "9:15"),
            k.t("Explore the problem", "探索問題"),
            "Luc",
          ],
          [
            k.t("9:45", "9:45"),
            k.t("Generate ideas", "發想點子"),
            "Priya",
          ],
          [
            k.t("10:15", "10:15"),
            k.t("Decide next steps", "決定下一步"),
            "Amira",
          ],
        ],
        { columnWidths: [100, 320, 140] },
      );
    },
  },
  {
    id: "roles-card",
    group: "facilitation",
    name: ["Session roles", "活動角色"],
    description: [
      "Facilitator, timekeeper, and note taker duties.",
      "引導者、計時員與記錄者的職責。",
    ],
    keywords: [
      "roles facilitator timekeeper note taker",
      "角色 引導者 計時員 記錄者",
    ],
    build(k) {
      [
        [
          ["Facilitator", "引導者"],
          [
            "Guides the process and keeps everyone included.",
            "引導流程，並確保每個人都能參與。",
          ],
          PALETTE.blue,
        ],
        [
          ["Timekeeper", "計時員"],
          [
            "Tracks each timebox and signals the last minute.",
            "追蹤每個時間盒，並提醒最後一分鐘。",
          ],
          PALETTE.green,
        ],
        [
          ["Note taker", "記錄者"],
          [
            "Captures decisions, actions, and open questions.",
            "記錄決策、行動項目與待解問題。",
          ],
          PALETTE.purple,
        ],
      ].forEach(([role, duty, color], n) => {
        k.card(n * 220, 0, 200, 160, "", { color });
        strong(k, n * 220 + 16, 16, 168, k.t(...role), {
          textColor: PALETTE.ink,
        });
        label(k, n * 220 + 16, 50, 168, k.t(...duty), {
          fontSize: 14,
          textColor: PALETTE.ink,
        });
      });
    },
  },
  {
    id: "mood-meter",
    group: "facilitation",
    name: ["Check-in mood meter", "開場心情量表"],
    description: [
      "Participants mark how they are arriving.",
      "參與者標示自己到場時的心情狀態。",
    ],
    keywords: [
      "check-in mood emotion icebreaker",
      "簽到 心情 情緒 破冰",
    ],
    build(k) {
      strong(
        k,
        0,
        0,
        360,
        k.t("How are you arriving today?", "你今天到場時的心情如何？"),
        { fontSize: 18, textColor: PALETTE.ink },
      );
      [
        ["emotion-high", ["Energized", "精力充沛"], PALETTE.green],
        ["emotion-neutral", ["Okay", "還可以"], PALETTE.yellow],
        ["emotion-low", ["Tired", "疲倦"], PALETTE.orange],
      ].forEach(([key, name, color], n) => {
        k.shape(key, n * 130, 44, 90, 90, "", { color });
        label(k, n * 130 - 10, 144, 110, k.t(...name), {
          fontSize: 14,
          textAlign: "center",
          textColor: PALETTE.ink,
        });
      });
    },
  },
  {
    id: "decision-log",
    group: "facilitation",
    name: ["Decision log", "決策紀錄"],
    description: [
      "Record decisions with rationale and owner.",
      "記錄決策及其理由與負責人。",
    ],
    keywords: ["decision log record", "決策 紀錄 記錄"],
    build(k) {
      strong(k, 0, 0, 720, k.t("Decision log", "決策紀錄"), {
        fontSize: 22,
        textColor: PALETTE.ink,
      });
      k.table(
        0,
        44,
        720,
        [
          [
            k.t("Date", "日期"),
            k.t("Decision", "決策"),
            k.t("Rationale", "理由"),
            k.t("Owner", "負責人"),
          ],
          [
            "2026-09-26",
            k.t(
              "Pilot online renewal in two regions",
              "在兩個地區試行線上續辦",
            ),
            k.t(
              "Limits risk while we learn",
              "在學習過程中控制風險",
            ),
            "Amira",
          ],
          ["", "", "", ""],
          ["", "", "", ""],
        ],
        {
          columnWidths: [110, 260, 220, 130],
          rowHeights: [40, 70, 40, 40],
          h: 190,
        },
      );
    },
  },
  {
    id: "persona-card",
    group: "delivery",
    name: ["Persona card", "人物誌卡片"],
    description: [
      "A person to design for: context, goals, pain points, and a quote.",
      "設計所針對的人物：背景、目標、痛點與一句引言。",
    ],
    keywords: [
      "persona user profile service design research archetype",
      "人物誌 使用者 個人資料 服務設計 研究 原型",
    ],
    build(k) {
      panel(k, 0, 0, 380, 300, PALETTE.white);
      widget(k, "wf-avatar", 20, 20, 64, 64);
      strong(k, 100, 22, 260, k.t("Amira", "Amira"), {
        textColor: PALETTE.ink,
      });
      label(
        k,
        100,
        52,
        260,
        k.t(
          "First-time applicant, works shifts",
          "首次申請者，輪班工作",
        ),
        { fontSize: 14, textColor: PALETTE.muted },
      );
      [
        [
          104,
          ["Goals", "目標"],
          [
            "Finish the application on a break",
            "在休息時間完成申請",
          ],
        ],
        [
          176,
          ["Pain points", "痛點"],
          [
            "Unsure which documents to have ready",
            "不確定要準備哪些文件",
          ],
        ],
      ].forEach(([y, title, text]) => {
        strong(k, 20, y, 340, k.t(...title), {
          fontSize: 14,
          textColor: PALETTE.ink,
        });
        label(k, 20, y + 26, 340, k.t(...text), {
          fontSize: 15,
          textColor: PALETTE.ink,
        });
      });
      label(
        k,
        20,
        256,
        340,
        k.t("“I will finish this later.”", "“我稍後再完成。”"),
        { fontSize: 15, italic: true, textColor: PALETTE.muted },
      );
    },
  },
  {
    id: "journey-stage",
    group: "delivery",
    name: ["Journey stage", "旅程階段"],
    description: [
      "One stage of a journey map: doing, feeling, touchpoints, pain points, and opportunities.",
      "使用者旅程地圖的一個階段：行為、感受、接觸點、痛點與機會。",
    ],
    keywords: [
      "journey map stage column touchpoints pain points opportunities service design",
      "旅程 地圖 階段 欄位 接觸點 痛點 機會 服務設計",
    ],
    build(k) {
      k.card(0, 0, 280, 60, k.t("Stage: Apply", "階段：申請"), {
        color: PALETTE.navy,
        textColor: "#ffffff",
        bold: true,
        textAlign: "center",
        textValign: "middle",
      });
      [
        [
          ["Doing", "行為"],
          ["Fills in the online form", "填寫線上表單"],
          PALETTE.blue,
        ],
        [
          ["Thinking and feeling", "想法與感受"],
          ["Worried about mistakes", "擔心填錯"],
          PALETTE.purple,
        ],
        [
          ["Touchpoints", "接觸點"],
          ["Website, phone line", "網站、電話專線"],
          PALETTE.white,
        ],
        [
          ["Pain points", "痛點"],
          ["The session times out", "工作階段逾時"],
          PALETTE.red,
        ],
        [
          ["Opportunities", "機會"],
          [
            "Save progress automatically",
            "自動儲存進度",
          ],
          PALETTE.green,
        ],
      ].forEach(([title, text, color], n) => {
        const y = 76 + n * 96;
        panel(k, 0, y, 280, 84, color);
        strong(k, 14, y + 8, 252, k.t(...title), {
          fontSize: 13,
          textColor: PALETTE.ink,
        });
        label(k, 14, y + 34, 252, k.t(...text), {
          fontSize: 15,
          textColor: PALETTE.ink,
        });
      });
    },
  },
  {
    id: "user-story-card",
    group: "delivery",
    name: ["User story card", "使用者故事卡片"],
    description: [
      "A user story with acceptance criteria and an estimate.",
      "附有驗收標準與估算的使用者故事。",
    ],
    keywords: [
      "user story card agile backlog acceptance criteria estimate points",
      "使用者 故事 卡片 敏捷 待辦清單 驗收標準 估算 點數",
    ],
    build(k) {
      panel(k, 0, 0, 380, 300, PALETTE.yellow);
      strong(k, 20, 18, 260, "US-142", {
        fontSize: 14,
        textColor: PALETTE.muted,
      });
      k.shape("ellipse", 316, 14, 48, 48, "5", {
        color: PALETTE.white,
        textAlign: "center",
        bold: true,
        fontSize: 18,
      });
      label(
        k,
        20,
        66,
        340,
        k.t(
          "As a first-time applicant, I want to save my application so that I can finish it later.",
          "身為首次申請者，我希望能儲存申請，以便稍後完成。",
        ),
        { textColor: PALETTE.ink },
      );
      strong(
        k,
        20,
        170,
        340,
        k.t("Acceptance criteria", "驗收標準"),
        { fontSize: 14, textColor: PALETTE.ink },
      );
      label(
        k,
        20,
        196,
        340,
        k.t(
          "Given I am signed in, when I select Save, my answers are kept for 30 days.",
          "在我已登入的情況下，當我選擇「儲存」時，我的回答會保留 30 天。",
        ),
        { fontSize: 14, textColor: PALETTE.ink },
      );
    },
  },
  {
    id: "definition-of-done",
    group: "delivery",
    name: ["Definition of done", "完成定義"],
    description: [
      "A shared checklist every backlog item meets before it is done.",
      "每個待辦項目完成前都須符合的共同檢查清單。",
    ],
    keywords: [
      "definition of done checklist quality agile scrum",
      "完成定義 檢查清單 品質 敏捷 scrum",
    ],
    build(k) {
      panel(k, 0, 0, 380, 320, PALETTE.white);
      strong(
        k,
        20,
        18,
        340,
        k.t("Definition of done", "完成定義"),
        {
          textColor: PALETTE.ink,
        },
      );
      [
        ["Code reviewed by a teammate", "程式碼已由隊友審查"],
        ["Automated tests pass", "自動化測試通過"],
        ["Meets WCAG 2.1 AA", "符合 WCAG 2.1 AA"],
        ["Available in English and French", "提供英文與繁體中文版本"],
        [
          "Accepted by the product owner",
          "已由產品負責人驗收",
        ],
      ].forEach((text, n) =>
        widget(k, "wf-checkbox", 20, 64 + n * 48, 340, 36, k.t(...text), {
          textAlign: "left",
        }),
      );
    },
  },
  {
    id: "double-diamond",
    group: "delivery",
    name: ["Double diamond", "雙鑽模型"],
    description: [
      "The design process model: discover and define the problem, then develop and deliver the solution.",
      "設計流程模型：先探索並定義問題，再開發並交付解決方案。",
    ],
    keywords: [
      "double diamond design process model discover define develop deliver diverge converge service design",
      "雙鑽 設計 流程 模型 探索 定義 開發 交付 發散 收斂 服務設計",
    ],
    build(k) {
      [
        [0, PALETTE.blue, ["Discover", "探索"], ["Define", "定義"]],
        [380, PALETTE.green, ["Develop", "開發"], ["Deliver", "交付"]],
      ].forEach(([x, color, first, second]) => {
        k.shape("diamond", x, 0, 360, 220, "", { color });
        label(k, x + 30, 98, 140, k.t(...first), {
          bold: true,
          textAlign: "center",
          textColor: PALETTE.ink,
        });
        label(k, x + 190, 98, 140, k.t(...second), {
          bold: true,
          textAlign: "center",
          textColor: PALETTE.ink,
        });
      });
      [
        [0, ["The right problem", "正確的問題"]],
        [380, ["The right solution", "正確的解決方案"]],
      ].forEach(([x, text]) =>
        label(k, x, 236, 360, k.t(...text), {
          fontSize: 14,
          textAlign: "center",
          textColor: PALETTE.ink,
        }),
      );
    },
  },
  {
    id: "hypothesis-card",
    group: "delivery",
    name: ["Hypothesis card", "假設卡片"],
    description: [
      "A testable assumption with the result and the signal you expect.",
      "一個可驗證的假設，包含預期結果與訊號。",
    ],
    keywords: [
      "hypothesis assumption experiment lean test learn measure",
      "假設 前提 實驗 精實 測試 學習 量測",
    ],
    build(k) {
      panel(k, 0, 0, 380, 300, PALETTE.purple);
      strong(k, 20, 18, 340, k.t("Hypothesis", "假設"), {
        textColor: PALETTE.ink,
      });
      [
        [
          ["We believe", "我們相信"],
          ["a checklist before the form", "表單前的檢查清單"],
        ],
        [
          ["will result in", "將帶來"],
          [
            "more applications finished in one sitting",
            "更多申請能一次完成",
          ],
        ],
        [
          ["We will know when", "我們將在以下情況得知"],
          ["80% finish within a day", "80% 在一天內完成"],
        ],
      ].forEach(([lead, text], n) => {
        strong(k, 20, 60 + n * 78, 340, k.t(...lead), {
          fontSize: 14,
          textColor: PALETTE.ink,
        });
        label(k, 20, 84 + n * 78, 340, k.t(...text), {
          fontSize: 15,
          textColor: PALETTE.ink,
        });
      });
    },
  },
  {
    id: "working-agreement",
    group: "delivery",
    name: ["Team working agreement", "團隊工作協議"],
    description: [
      "How the team agrees to work together, ready to adapt.",
      "團隊約定的合作方式，可隨時調整。",
    ],
    keywords: [
      "working agreement team charter norms collaboration agile",
      "工作協議 團隊 章程 規範 協作 敏捷",
    ],
    build(k) {
      panel(k, 0, 0, 380, 300, PALETTE.green);
      strong(
        k,
        20,
        18,
        340,
        k.t("Team working agreement", "團隊工作協議"),
        { textColor: PALETTE.ink },
      );
      [
        [
          "Cameras optional, voices welcome",
          "鏡頭可開可不開，歡迎發言",
        ],
        ["Decisions go in the decision log", "決策都記錄在決策紀錄中"],
        ["Core hours 10:00 to 15:00", "核心時段 10:00 至 15:00"],
        ["Ask for help early", "及早求助"],
        [
          "Work in English or French, your choice",
          "以英文或繁體中文工作，由你選擇",
        ],
      ].forEach((text, n) =>
        label(k, 20, 62 + n * 44, 340, `• ${k.t(...text)}`, {
          fontSize: 15,
          textColor: PALETTE.ink,
        }),
      );
    },
  },
];
const groupNames = new Map(COMPONENT_GROUPS.map((g) => [g.id, g.name]));
const searchText = new Map(
  COMPONENTS.map((c) => [
    c.id,
    searchIndex(
      [
        ...c.name,
        ...c.description,
        ...c.keywords,
        ...groupNames.get(c.group),
      ].join(" "),
    ),
  ]),
);
// Every query word must match in either language, ignoring accents.
export function searchComponents(query = "", group = "") {
  const words = searchWords(query);
  return COMPONENTS.filter(
    (c) =>
      (!group || c.group === group) &&
      words.every((word) => matchesWord(searchText.get(c.id), word)),
  );
}
// Builds fresh objects for one component near the origin, grouped together.
// Text in a dark neutral or link color that sits on the bare board, not
// on a light shape, drops its color and follows the theme, so it stays
// readable on the dark theme's board. Status colors such as errors stay.
const DARK_INK = new Set(
  [WEB.text, WEB.hint, WEB.link, PALETTE.ink].map((c) => c.toLowerCase()),
);
function themeInk(items) {
  const fills = [];
  for (const i of items)
    if (["rect", "ellipse", "note", "table"].includes(i.type)) fills.push(i);
    else if (i.type === "text" && DARK_INK.has(i.textColor?.toLowerCase())) {
      const x = i.x + Math.min(i.w, 40) / 2,
        y = i.y + i.h / 2;
      if (
        !fills.some(
          (f) => x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.h,
        )
      )
        delete i.textColor;
    }
}
export function componentItems(id, lang = "en") {
  const component = COMPONENTS.find((c) => c.id === id);
  if (!component) throw Error("Unknown component.");
  const k = createKit(lang);
  component.build(k);
  // Like templates, the content keeps its language when the interface
  // changes, so it is read and exported in that language.
  for (const i of k.items)
    if (
      i.lang === undefined &&
      (i.text || i.alt || i.cells?.some((row) => row.some(Boolean)))
    )
      i.lang = lang === "zh-TW" ? "zh-TW" : "en";
  themeInk(k.items);
  if (k.items.length > 1) k.group(k.items);
  updateConnectors(k.items);
  return k.items;
}
