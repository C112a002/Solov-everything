import { escape } from "../model.js";
import { fold, searchTerms } from "../search-fold.js";
import { addTranslations, plural, t, language } from "../i18n.js";
import {
  createAuthoredField,
  trimmedFieldContent,
} from "../facilitation/authored-field.js";

// Role-based guides available offline in English and Traditional Chinese.
// Each entry is [English, Traditional Chinese]; the interface language chooses which one is shown.
export const GUIDES = [
  {
    role: "start",
    title: ["Create your first board", "建立你的第一個白板"],
    body: [
      "Choose New board or a template from the library. Add sticky notes (N), text (T), shapes (S), arrows (A), and frames (F) from the toolbar, or drop images and files onto the board. Everything saves automatically; the status next to the board name shows when changes are saved.",
      "從資料庫選擇「新增白板」或一個範本。用工具列加入便利貼（N）、文字（T）、形狀（S）、箭頭（A）和框架（F），或把圖片與檔案拖放到白板上。所有內容都會自動儲存；白板名稱旁的狀態會顯示變更何時已儲存。",
    ],
  },
  {
    role: "start",
    title: ["Move around large boards", "在大型白板中移動"],
    body: [
      "Pan with Space and drag, the Pan tool (H), or two fingers. Zoom with Ctrl/Cmd and the wheel, pinch, or the zoom controls. Frames and navigation works like a table of contents, the minimap (M) shows the whole board, and Find on board (Ctrl/Cmd F) searches text, tables, links, and files.",
      "用空白鍵拖曳、「平移」工具（H）或兩指平移。用 Ctrl/Cmd 加滾輪、捏合手勢或縮放控制項縮放。「框架與導覽」像目錄一樣運作，小地圖（M）顯示整個白板，「在白板中尋找」（Ctrl/Cmd F）可搜尋文字、表格、連結與檔案。",
    ],
  },
  {
    role: "start",
    title: ["Use the keyboard", "使用鍵盤"],
    body: [
      "Every tool has a shortcut, and Ctrl/Cmd K opens the command palette. Board objects lists every object so you can select and edit without a mouse. Tab moves between controls; Enter edits the selected object; arrow keys nudge it; Escape cancels.",
      "每個工具都有快捷鍵，Ctrl/Cmd K 開啟命令面板。「白板物件」列出所有物件，讓你不用滑鼠也能選取與編輯。Tab 在控制項間移動；Enter 編輯選取的物件；方向鍵微調位置；Escape 取消。",
    ],
  },
  {
    role: "participant",
    title: [
      "Join a board and collaborate live",
      "加入白板即時協作",
    ],
    body: [
      "Open the invitation link and sign in with Puter. You see other people's cursors, selections, and edits as they happen. Your role decides what you can do: editors change content, commenters add comments, reactions, and votes, and viewers follow along, send live reactions, and raise their hand.",
      "開啟邀請連結並用 Puter 登入。你會即時看到其他人的游標、選取範圍與編輯。你的角色決定你能做什麼：編輯者可變更內容，留言者可加留言、反應與投票，檢視者可跟隨、傳送即時反應與舉手。",
    ],
  },
  {
    role: "participant",
    title: [
      "Comment, mention, and get notified",
      "留言、提及與接收通知",
    ],
    body: [
      "Choose Comment (C) and click an object or empty space. Reply in the thread, resolve it when done, and type @ followed by a name to mention someone. Mentions and replies appear under Notifications in the library and, if you verified your email, by email.",
      "選擇「留言」（C）並點選物件或空白處。在討論串中回覆、完成後標記解決，輸入 @ 加名字可提及某人。提及與回覆會出現在資料庫的「通知」中，若你已驗證電子郵件，也會寄到信箱。",
    ],
  },
  {
    role: "participant",
    title: [
      "Vote, react, and raise your hand",
      "投票、反應與舉手",
    ],
    body: [
      "During a dot vote, a banner shows how many votes you have left. Click an object in the vote, or its Vote button, to vote, and the ✓ button under it to take a vote back; with the keyboard, choose the banner or open Facilitation, then Voting, and use the list. Answer polls in Facilitation, then Poll. To react to an object, select it and choose Add a reaction under it; choosing the same reaction again removes it. On a shared board, Live reactions and raise hand, in the row above the board, sends a reaction that floats up for everyone, and Raise hand puts your hand up for the facilitator until you choose it again. Commenters and editors vote, answer polls, and react to objects; viewers can send live reactions and raise their hand.",
      "點點投票期間，橫幅會顯示你還剩幾票。點選投票中的物件或其「投票」按鈕投票，點其下方的 ✓ 按鈕收回一票；用鍵盤時，選擇橫幅或開啟「引導活動」→「投票」並使用清單。在「引導活動」→「民調」回答問題。想對物件反應，選取它並選擇其下方的「新增反應」；再次選擇相同反應即可移除。在共用白板上，白板上方列的「即時反應與舉手」會傳送一個飄給所有人看的反應，「舉手」會向引導者舉手，直到你再次選擇它。留言者與編輯者可投票、回答民調與對物件反應；檢視者可傳送即時反應與舉手。",
    ],
  },
  {
    role: "participant",
    title: [
      "Work offline or on a weak connection",
      "離線或連線不佳時工作",
    ],
    body: [
      "Your changes are kept on this device first and sent when the connection returns. The status beside the board name tells you when changes are waiting, live, or saved. Do not clear browser storage while changes are waiting.",
      "你的變更會先保存在這台裝置上，連線恢復後再傳送。白板名稱旁的狀態會告訴你變更正在等待、即時同步或已儲存。變更等待傳送時，請勿清除瀏覽器儲存空間。",
    ],
  },
  {
    role: "participant",
    title: ["Recover earlier work", "復原先前的工作"],
    body: [
      "Open More tools, then Version history. Restore a whole version, open it as a copy, restore selected objects or one frame, or recover objects deleted since. Restoring saves a new version, so nothing is lost.",
      "開啟「更多工具」→「版本歷程」。還原整個版本、以副本開啟、還原選取的物件或單一框架，或復原之後刪除的物件。還原會儲存一個新版本，因此不會遺失任何內容。",
    ],
  },
  {
    role: "facilitator",
    title: ["Prepare a workshop", "準備工作坊"],
    body: [
      "Start from a facilitation playbook or template. Each step is a frame in order, so Frames and navigation and presentation mode walk through the agenda. Lock the frames and instructions you do not want moved, and add a timer.",
      "從引導活動劇本或範本開始。每個步驟都是一個依序排列的框架，因此「框架與導覽」與簡報模式會依議程進行。鎖定你不想被移動的框架與說明，並加上計時器。",
    ],
  },
  {
    role: "facilitator",
    title: [
      "Guide attention during a session",
      "在活動中引導注意力",
    ],
    body: [
      "From Participants, bring one person or everyone to your view, or follow someone. Presentation mode shows selected frames without exposing the rest of the board. The shared timer keeps everyone on time.",
      "從「參與者」把一個人或所有人帶到你的畫面，或跟隨某人。簡報模式只顯示選取的框架，不會露出白板的其餘部分。共用計時器讓所有人掌握時間。",
    ],
  },
  {
    role: "facilitator",
    title: ["Invite people with the right role", "以正確角色邀請他人"],
    body: [
      "Share board creates invitations as facilitator, editor, commenter, or viewer. Guests from outside your organization are marked in the participant list, and their access can expire. Link opens can point to one section. Board settings let you open the board to your organization or to anyone with the link, when your organization allows it.",
      "「分享白板」可建立引導者、編輯者、留言者或檢視者的邀請。組織外的訪客會在參與者清單中標示，其存取權可以到期。連結開啟時可指向某個區段。當組織允許時，白板設定可讓你把白板開放給組織或任何持有連結的人。",
    ],
  },
  {
    role: "facilitator",
    title: ["Capture and share results", "記錄與分享結果"],
    body: [
      "Group sticky notes by color, tag, or AI themes. Export frames as PDF, PowerPoint slides, images, SVG, or spreadsheets. PDF exports of large boards split across pages with an overview of the page grid.",
      "依顏色、標籤或 AI 主題將便利貼分組。把框架匯出為 PDF、PowerPoint 投影片、圖片、SVG 或試算表。大型白板的 PDF 匯出會分頁，並附上頁面格線總覽。",
    ],
  },
  {
    role: "facilitator",
    title: [
      "Run a dot vote or a poll",
      "進行點點投票或民調",
    ],
    body: [
      "Open Facilitation, then Voting. Choose the votable objects (all sticky notes, the selection, or the objects in chosen frames), votes per person, and a time limit, and whether votes are anonymous or results stay hidden until you reveal them, then choose Start voting. Participants select Vote on highlighted objects or use the list. For a question with set answers, use Poll. End voting to see the results, select the top results, or export them as CSV or JSON.",
      "開啟「引導活動」→「投票」。選擇可投票的物件（所有便利貼、選取範圍或所選框架中的物件）、每人票數與時間限制，以及投票是否匿名或結果在你揭曉前保持隱藏，然後選擇「開始投票」。參與者在醒目標示的物件上選擇「投票」或使用清單。若問題有固定答案，請使用「民調」。結束投票查看結果、選取最高票結果，或匯出為 CSV 或 JSON。",
    ],
  },
  {
    role: "facilitator",
    title: [
      "Collect ideas privately or anonymously",
      "私下或匿名收集想法",
    ],
    body: [
      "In Facilitation, Session, turn on Private mode so each person sees only their own new sticky notes until you choose Reveal all contributions. Turn on Anonymous input so new sticky notes, reactions, and editing indicators do not show who made them. Names are hidden in the app, not encrypted: board owners and organization audit logs still record who made each change.",
      "在「引導活動」→「活動階段」開啟「私人模式」，讓每個人只看到自己的新便利貼，直到你選擇「揭曉所有貢獻」。開啟「匿名輸入」，讓新便利貼、反應與編輯指示不顯示作者。名稱只是在應用程式中隱藏，並未加密：白板擁有者與組織稽核記錄仍會記錄每項變更的作者。",
    ],
  },
  {
    role: "facilitator",
    title: [
      "Control what participants change and see",
      "控制參與者能變更與看到的內容",
    ],
    body: [
      "In Facilitation, Session, Participant access keeps the board Open, Locked (participants add sticky notes, vote, and react, but do not change others' work), or Frozen (no content changes; voting, reactions, and comments continue). Stage frames hides chosen frames and reveals them one at a time. Lock objects, or hide them from participants, from the selection toolbar.",
      "在「引導活動」→「活動階段」，「參與者存取權」可讓白板保持「開放」、「鎖定」（參與者可加便利貼、投票與反應，但不能變更他人的作品）或「凍結」（不能變更內容；投票、反應與留言照常）。「分階段框架」會隱藏所選框架並逐一揭曉。用選取工具列鎖定物件，或對參與者隱藏物件。",
    ],
  },
  {
    role: "facilitator",
    title: [
      "Follow an agenda and review the workshop",
      "依議程進行並回顧工作坊",
    ],
    body: [
      "In Facilitation, Agenda, each frame becomes a step, in frame order; Edit agenda steps sets each step's duration and instructions. Start agenda, then move with Next step and Previous step. Start workshop session in Session to record attendance and contributions; Summary then shows participation, activity over time, and the most reacted and voted objects, and Export summary as CSV saves them.",
      "在「引導活動」→「議程」中，每個框架依框架順序成為一個步驟；「編輯議程步驟」可設定每步的時長與說明。開始議程後，用「下一步」與「上一步」移動。在「活動階段」開始工作坊活動以記錄出席與貢獻；「摘要」接著顯示參與情形、隨時間的活動，以及反應與投票最多的物件，「將摘要匯出為 CSV」可儲存這些資料。",
    ],
  },
  {
    role: "admin",
    title: ["Set up your organization", "設定你的組織"],
    body: [
      "Choose Set up an organization in the library. Your Puter account becomes the account owner. In Organization settings, add your email domains and turn on domain capture so colleagues who verify a work email join automatically, or send invitation links.",
      "在資料庫中選擇「設定組織」。你的 Puter 帳戶會成為帳戶擁有者。在「組織設定」中加入你的電子郵件網域並開啟網域擷取，讓驗證工作電子郵件的同事自動加入，或傳送邀請連結。",
    ],
  },
  {
    role: "admin",
    title: [
      "Provision people from Google Workspace",
      "從 Google Workspace 布建人員",
    ],
    body: [
      "Create an API key with the scim scope on the Security tab and give the SCIM base URL to your identity provider or automation. Provisioned people appear as pending until they sign in and verify that email; deactivating them ends their sessions everywhere. The REST API reference lists every endpoint.",
      "在「安全性」索引標籤建立具有 scim 範圍的 API 金鑰，並把 SCIM 基礎 URL 交給你的身分提供者或自動化工具。已布建的人員在登入並驗證該電子郵件前會顯示為待處理；停用他們會結束其所有工作階段。REST API 參考列出每個端點。",
    ],
  },
  {
    role: "admin",
    title: [
      "Send audit logs to Microsoft Sentinel",
      "把稽核記錄傳送到 Microsoft Sentinel",
    ],
    body: [
      "Create a data collection endpoint and rule with a custom table in Azure Monitor, register an application with the Monitoring Metrics Publisher role on the rule, then enter the tenant, application, secret, endpoint, rule ID, and stream on the Security tab. Send a test event to confirm delivery. Alerts for public sharing, guest access, and permission changes can go to email and Slack.",
      "在 Azure Monitor 建立資料收集端點與規則及自訂資料表，註冊一個在該規則上具有 Monitoring Metrics Publisher 角色的應用程式，然後在「安全性」索引標籤輸入租用戶、應用程式、密碼、端點、規則 ID 與串流。傳送測試事件確認送達。公開分享、訪客存取與權限變更的警示可傳送到電子郵件與 Slack。",
    ],
  },
  {
    role: "admin",
    title: [
      "Govern sharing, AI, and retention",
      "管理分享、AI 與保留",
    ],
    body: [
      "Policies control sharing outside the organization, guest access and expiry, public links, which AI features are available, how long audit logs and deleted boards are kept, and an organization-wide legal hold. The worker enforces every policy, not only the interface.",
      "政策控制組織外分享、訪客存取與到期、公開連結、哪些 AI 功能可用、稽核記錄與已刪除白板保留多久，以及全組織的法律保留。由 worker 執行每項政策，不只是介面。",
    ],
  },
  {
    role: "admin",
    title: ["Monitor adoption", "監控採用情形"],
    body: [
      "The Overview tab reports active and inactive people, daily use, boards created, stale and duplicate boards, external sharing, and the largest sessions. Export reports as CSV or JSON, or schedule them by email.",
      "「總覽」索引標籤報告活躍與非活躍人員、每日使用量、已建立白板、過時與重複白板、外部共用，以及最大的活動階段。把報告匯出為 CSV 或 JSON，或排程以電子郵件傳送。",
    ],
  },
  {
    role: "admin",
    title: ["Migrate from Miro", "從 Miro 遷移"],
    body: [
      "On the Boards tab, choose Migrate from Miro. Load your Miro boards with an access token, review a dry run, and migrate in phases. Owners and member roles carry over by email, a report lists every board's result, and a phase can be rolled back.",
      "在「白板」索引標籤選擇「從 Miro 遷移」。用存取權杖載入你的 Miro 白板、檢視試運行，並分階段遷移。擁有者與成員角色依電子郵件延續，報告列出每個白板的結果，階段可以回復。",
    ],
  },
  {
    role: "start",
    title: ["Accessibility features", "無障礙功能"],
    body: [
      "The interface works with a keyboard and screen readers, supports light, dark, and high-contrast system themes, respects reduced motion, and is available in English and French. Board objects gives a text list of the canvas, Find on board reads object text, and frames give large boards a navigable structure.",
      "介面可用鍵盤與螢幕閱讀器操作，支援淺色、深色與高對比系統主題，尊重減少動態效果設定，並提供英文與繁體中文。「白板物件」提供畫布的文字清單，「在白板中尋找」讀取物件文字，框架讓大型白板具有可導覽的結構。",
    ],
  },
];
const ROLES = [
  ["all", "All guides"],
  ["start", "Getting started"],
  ["participant", "Participants"],
  ["facilitator", "Facilitators"],
  ["admin", "Administrators"],
];
// Guides are found by the language they are shown in, so every guide found
// shows what was typed. Case, accents, and the kind of apostrophe typed do
// not matter.
export function searchGuides(query = "", role = "all", lang = language) {
  const l = lang === "zh-TW" ? 1 : 0;
  const words = searchTerms(query);
  return GUIDES.filter((g) => role === "all" || g.role === role)
    .filter((g) => {
      const hay = fold(`${g.title[l]} ${g.body[l]}`);
      return words.every((w) => hay.includes(w));
    })
    .map((g) => ({ role: g.role, title: g.title[l], body: g.body[l] }));
}
export function createHelpCenter({
  modal,
  icon,
  tour,
  shortcuts,
  refresh = () => {},
  org = null,
  toast = () => {},
  feedback = null,
}) {
  return {
    open(role = "all") {
      modal(
        "Help and training",
        `<div class="help-top"><label class="search">${icon("search")}<input id="help-search" type="search" aria-label="${t("Search help")}" placeholder="${t("Search help")}"></label><label class="field">${t("Guides for")}<select id="help-role">${ROLES.map(([v, l]) => `<option value="${v}" ${v === role ? "selected" : ""}>${t(l)}</option>`).join("")}</select></label></div><div class="dialog-footer help-actions"><button class="secondary" id="help-tour">${icon("map")}${t("Take the tour")}</button><button class="secondary" id="help-keys">${icon("keyboard")}${t("Keyboard shortcuts")}</button>${feedback?.available() ? `<button class="secondary" id="help-app-feedback" title="${t("Tell the people who make Whiteboard what to improve")}">${icon("message-square-heart")}${t("Send feedback")}</button>` : ""}</div><p id="help-count" class="sr-only" role="status"></p><div id="help-results" class="help-results"></div>${org?.info?.role ? `<form id="help-feedback" class="policy-form"><fieldset><legend>${t("Rate your experience")}</legend><div class="rating" role="radiogroup" aria-label="${t("How easy is Whiteboard to use?")}">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="help-ease" value="${n}" required> ${n}</label>`).join("")}</div><small>${t("1 is very hard, 5 is very easy. Ratings are anonymous.")}</small><div class="field"><span id="help-comment-label">${t("What would make it better? (optional)")}</span><div id="help-comment"></div></div><div class="dialog-footer"><button class="primary">${t("Send rating")}</button></div></fieldset></form>` : ""}`,
        (d) => {
          d.classList.add("help-dialog");
          const placeholder = d.querySelector("#help-comment");
          const comment =
            placeholder &&
            createAuthoredField(
              placeholder,
              { text: "", lang: language },
              { maxLength: 1000 },
            );
          if (comment) {
            comment.style.minHeight = "3em";
            d.addEventListener("close", () => comment.destroy(), {
              once: true,
            });
          }
          const render = () => {
            const results = searchGuides(
              d.querySelector("#help-search").value,
              d.querySelector("#help-role").value,
            );
            d.querySelector("#help-results").innerHTML = results.length
              ? results
                  .map(
                    (g) =>
                      `<details class="help-guide"><summary>${escape(g.title)}</summary><p data-user-content>${escape(g.body)}</p></details>`,
                  )
                  .join("")
              : `<p>${t("No guides match your search.")}</p>`;
            // The count is announced, not every guide in the list.
            d.querySelector("#help-count").textContent = results.length
              ? plural(results.length, "{count} guide", "{count} guides")
              : t("No guides match your search.");
            refresh();
          };
          d.querySelector("#help-search").oninput = render;
          d.querySelector("#help-role").onchange = render;
          d.querySelector("#help-tour").onclick = () => {
            d.close();
            tour();
          };
          d.querySelector("#help-keys").onclick = () => {
            d.close();
            shortcuts();
          };
          d.querySelector("#help-app-feedback")?.addEventListener(
            "click",
            () => {
              d.close();
              feedback.send();
            },
          );
          d.querySelector("#help-feedback")?.addEventListener(
            "submit",
            async (e) => {
              e.preventDefault();
              // A second press while sending would store the rating twice.
              if (e.target.dataset.busy) return;
              e.target.dataset.busy = "true";
              try {
                const content = trimmedFieldContent(comment);
                await org.request("feedback.submit", {
                  ease: Number(
                    d.querySelector('[name="help-ease"]:checked')?.value,
                  ),
                  comment: content.text,
                  ...(content.text && content.lang
                    ? { lang: content.lang }
                    : {}),
                  ...(content.textRuns?.length
                    ? { textRuns: content.textRuns }
                    : {}),
                  context: "help",
                });
                // The form gives way to a thank-you that keeps focus.
                const thanks = document.createElement("p");
                thanks.className = "dialog-copy";
                thanks.tabIndex = -1;
                thanks.textContent = t("Thank you for your feedback.");
                comment.destroy();
                e.target.replaceWith(thanks);
                thanks.focus();
                toast("Thank you for your feedback.");
              } catch (error) {
                toast(error.message);
              } finally {
                delete e.target.dataset.busy;
              }
            },
          );
          render();
        },
      );
    },
  };
}

addTranslations({
  "Help and training": "說明與訓練",
  "Rate your experience": "為您的體驗評分",
  "How easy is Whiteboard to use?": "Whiteboard 使用起來有多容易？",
  "1 is very hard, 5 is very easy. Ratings are anonymous.":
    "1 為非常困難，5 為非常容易。評分採匿名方式。",
  "What would make it better? (optional)":
    "有什麼可以改進的地方？（選填）",
  "Send feedback": "傳送意見反應",
  "Send rating": "傳送評分",
  "Tell the people who make Whiteboard what to improve":
    "告訴 Whiteboard 的開發團隊哪些地方可以改進",
  "Invalid feedback language.": "意見回饋語言無效。",
  "Thank you for your feedback.": "感謝您的意見回饋。",
  "Search help": "搜尋說明",
  guide: "指南",
  guides: "指南",
  "Guides for": "指南：",
  "All guides": "所有指南",
  "Getting started": "開始使用",
  Participants: "參與者",
  Facilitators: "引導者",
  Administrators: "管理員",
  "Take the tour": "開始導覽",
  "Keyboard shortcuts": "鍵盤快速鍵",
  "No guides match your search.":
    "沒有符合搜尋的指南。",
});
