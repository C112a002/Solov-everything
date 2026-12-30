import { fold } from "../libraries.js";
import { escape } from "../model.js";
import {
  t as translate,
  addTranslations,
  singular,
  language,
} from "../i18n.js";
import { createMiroClient } from "./miro-client.js";
import { formatIssue, reportTotals } from "./miro-convert.js";
import {
  loadInventory,
  summarizeInventory,
  planPhases,
  createLog,
  parseLog,
  parseDomains,
  parseEmailMap,
  runMigration,
  rollbackBoards,
  rollbackTargets,
  logEntry,
  logToCSV,
  logToJSON,
  inventoryToCSV,
} from "./miro-plan.js";

addTranslations({
  "Migrate from Miro": "從 Miro 遷移",
  "Copy boards, frames, sticky notes, shapes, connectors, images, docs, mind maps, groups, tags, and member roles from Miro. Miro's API does not provide comments or the cells of tables: tables are kept as links to the Miro board, and each report says what was not copied. Start with a dry run to review the report; nothing is saved until you migrate.":
    "複製 Miro 的白板、框架、便利貼、形狀、連接線、圖片、文件、心智圖、群組、標籤與成員角色。Miro 的 API 不提供留言或表格儲存格：表格會保留為指向 Miro 白板的連結，每份報告都會說明未複製的內容。請先進行試執行以檢視報告；在你執行遷移之前，不會儲存任何內容。",
  "Miro access token": "Miro 存取權杖",
  "Use a token with boards:read access (and organizations:read for directory data). It stays in this browser tab and is never saved.":
    "請使用具有 boards:read 存取權的權杖（如需目錄資料，還需 organizations:read）。權杖只會保留在此瀏覽器分頁中，絕不會儲存。",
  "Keep the token in memory until this page is closed":
    "將權杖保留在記憶體中，直到關閉此頁面",
  "Miro organization ID (optional)":
    "Miro 組織 ID（選填）",
  "Enterprise plans only. Adds teams and member email addresses.":
    "僅限 Enterprise 方案。新增團隊與成員電子郵件地址。",
  "Organization email domains": "組織電子郵件網域",
  "Separate domains with commas. People with other addresses are marked as guests.":
    "以逗號分隔網域。使用其他地址的人員會標示為訪客。",
  "Owner and email options": "擁有者與電子郵件選項",
  "User email mapping (optional)":
    "使用者電子郵件對應（選填）",
  "One person per line: Miro user ID, email address.":
    "每行一人：Miro 使用者 ID、電子郵件地址。",
  "Fallback owner email": "備用擁有者電子郵件",
  "Used when a board owner’s email address is unknown.":
    "當白板擁有者的電子郵件地址不明時使用。",
  "Load boards": "載入白板",
  "Miro boards": "Miro 白板",
  "Group phases by": "依下列方式分組階段",
  Team: "團隊",
  Owner: "擁有者",
  "Board count": "白板數量",
  "Boards per phase": "每個階段的白板",
  Phase: "階段",
  "All boards ({count})": "所有白板 ({count})",
  "Phase {n}: {label} ({count})": "階段 {n}：{label}（{count}）",
  "No team": "無團隊",
  "Unknown owner": "未知擁有者",
  Batch: "批次",
  "Filter boards": "篩選白板",
  "Select shown": "選取已顯示的項目",
  "Clear selection": "清除選取",
  "{selected} of {total} boards selected":
    "已選取 {total} 個白板中的 {selected} 個",
  "Showing {shown} of {total} boards. Refine the filter to see more.":
    "顯示 {shown} 個白板，共 {total} 個。請縮小篩選條件以查看更多。",
  "No boards match this filter.": "沒有符合此篩選條件的白板。",
  "Import as template": "匯入為範本",
  "unsupported resource URL": "不支援的資源 URL",
  "missing resource URL": "缺少資源 URL",
  "file too large": "檔案過大",
  "too many redirects": "重新導向次數過多",
  "empty download": "空的下載",
  "larger than 5 MB": "大於 5 MB",
  "larger than 10 MB": "大於 10 MB",
  "board over 100 MB": "超過 100 MB 的白板",
  "unsupported format": "不支援的格式",
  "unreadable image": "無法讀取的圖片",
  "more than 40 million pixels": "超過 4,000 萬像素",
  "no downloader": "沒有下載器",
  "missing image URL": "缺少圖片 URL",
  "Migration stopped. Boards already migrated are kept in the log.":
    "遷移已停止。已遷移的白板會保留在記錄中。",
  "Rollback stopped. Boards not rolled back yet are kept in the log.":
    "復原已停止。尚未復原的白板會保留在記錄中。",
  "The migration log could not be loaded from your Puter drive. Close and reopen this dialog to try again before migrating or rolling back.":
    "無法從您的 Puter 雲端硬碟載入遷移紀錄。請關閉並重新開啟此對話框再試一次，然後再進行遷移或回復。",
  "Templates are saved to an organization library.":
    "範本會儲存至組織資料庫。",
  "Migrate again even if already migrated":
    "即使已遷移也再次遷移",
  "Dry run": "試執行",
  "Migrate selected": "遷移所選項目",
  "Confirm migration of {count} board":
    "確認遷移 {count} 個白板",
  "Confirm migration of {count} boards":
    "確認遷移 {count} 個白板",
  "Roll back phase": "復原此階段",
  "Confirm rollback of {count} board":
    "確認復原 {count} 個白板",
  "Confirm rollback of {count} boards":
    "確認復原 {count} 個白板",
  "Download CSV report": "下載 CSV 報告",
  "Download JSON report": "下載 JSON 報告",
  "Download inventory": "下載清單",
  "Migration progress": "遷移進度",
  "Migration results": "遷移結果",
  "Enter a Miro access token.": "請輸入 Miro 存取權杖。",
  "Check email mapping lines: {lines}":
    "請檢查電子郵件對應行：{lines}",
  "Without organization domains, guest users cannot be identified.":
    "沒有組織網域時，無法識別訪客使用者。",
  "Listing boards: {loaded} found": "正在列出白板：找到 {loaded} 個",
  "Reading the organization directory…":
    "正在讀取組織目錄…",
  "Reading members: {loaded} of {total} boards":
    "正在讀取成員：{total} 個白板中的 {loaded} 個",
  "{boards}, {users} ({guests}, {unresolved}), {teams}, {items}.":
    "{boards}, {users} ({guests}, {unresolved}), {teams}, {items}.",
  "{count} board": "{count} 塊白板",
  "{count} boards": "{count} 個白板",
  "{count} person": "{count} 人",
  "{count} people": "{count} 人",
  "{count} without email": "{count} 個沒有電子郵件",
  "{count} team": "{count} 個團隊",
  "{count} teams": "{count} 個團隊",
  "The organization directory is unavailable (Enterprise plan and organizations:read are required). Some owner emails may be missing.":
    "組織目錄無法使用（需要 Enterprise 方案與 organizations:read 權限）。部分擁有者的電子郵件可能缺失。",
  "The board's members could not be read from Miro. Load the boards again, then migrate it.":
    "無法從 Miro 讀取此白板的成員。請重新載入白板，然後再遷移。",
  "Members could not be read": "無法讀取成員",
  "Finishing the migration that was stopped…":
    "正在完成已停止的遷移…",
  "{count} board could not be read completely.":
    "{count} 個白板無法完整讀取。",
  "{count} boards could not be read completely.":
    "{count} 個白板無法完整讀取。",
  "Miro asked to slow down. Retrying in {seconds} s.":
    "Miro 要求放慢速度。將在 {seconds} 秒後重試。",
  "Miro could not be reached. Retrying in {seconds} s.":
    "無法連線至 Miro。將在 {seconds} 秒後重試。",
  "Board {index} of {total}": "第 {index} 個白板，共 {total} 個",
  "Reading board content": "正在讀取白板內容",
  "Converting and copying images": "正在轉換並複製圖片",
  "Saving board": "正在儲存白板",
  "Select at least one board.": "請至少選取一塊白板。",
  "Migration cancelled. Completed boards remain in the log.":
    "遷移已取消。已完成的白板仍保留在記錄中。",
  "Dry run complete: {ok} ready, {failed} with errors.":
    "試運行完成：{ok} 項就緒，{failed} 項有錯誤。",
  "Migration complete: {migrated} migrated, {failed} failed, {skipped} already migrated.":
    "遷移完成：已遷移 {migrated} 個、失敗 {failed} 個、已遷移而略過 {skipped} 個。",
  "Rollback complete: {done} board removed, {failed} failed.":
    "復原完成：已移除 {done} 個白板，{failed} 個失敗。",
  "Rollback complete: {done} boards removed, {failed} failed.":
    "復原完成：已移除 {done} 個白板，{failed} 個失敗。",
  "Nothing to roll back in this phase.":
    "此階段沒有可復原的內容。",
  "Rolling back {index} of {total}": "正在回復第 {index} 個，共 {total} 個",
  "The saved migration log could not be read. A new log will be started.":
    "無法讀取已儲存的遷移記錄，將開始新的記錄。",
  "Ready to migrate": "準備遷移",
  Migrated: "已遷移",
  Failed: "失敗",
  "Rolled back": "已回復",
  Pending: "待處理",
  "Already migrated": "已遷移",
  "Not migrated": "未遷移",
  "Owner email unknown": "擁有者電子郵件不明",
  "{count} item": "{count} 個項目",
  "{count} items": "{count} 個項目",
  "{count} guest": "{count} 位訪客",
  "{count} guests": "{count} 位訪客",
  "{converted} of {source} objects converted, {skipped} skipped, {warnings} warnings":
    "已轉換 {source} 個物件中的 {converted} 個，略過 {skipped} 個，{warnings} 個警告",
  "Report details": "報告詳細資訊",
  Warnings: "警告",
  "Owner email unresolved; ownership assigned to {email}.":
    "無法解析擁有者的電子郵件；擁有權已指派給 {email}。",
  "Owner email unresolved; assign an owner after migration.":
    "無法解析擁有者電子郵件；遷移後請指派擁有者。",
  "Saved only on this device, so its Miro owner and members were not added. An organization administrator can migrate it to a shared board that keeps their roles.":
    "僅儲存在此裝置上，因此未新增其 Miro 擁有者與成員。組織管理員可將其遷移至共用白板，並保留他們的角色。",
  "{count} Miro member has no email address and was not added. Map their Miro user IDs to email addresses and migrate the board again to include them.":
    "{count} 位 Miro 成員沒有電子郵件地址，因此未被加入。請將其 Miro 使用者 ID 對應至電子郵件地址，並再次遷移白板以納入他們。",
  "{count} Miro members have no email address and were not added. Map their Miro user IDs to email addresses and migrate the board again to include them.":
    "{count} 位 Miro 成員沒有電子郵件地址，因此未被加入。請將其 Miro 使用者 ID 對應至電子郵件地址，並再次遷移白板以納入他們。",
  "The Miro owner {email} is a guest here, so they are a facilitator and ownership stays with you until you transfer it to a member.":
    "Miro 擁有者 {email} 在此為訪客，因此其身分為引導者；在你將擁有權轉移給成員之前，擁有權仍屬於你。",
  "The Miro owner {email} is deactivated here, so they are a facilitator and ownership stays with you until you transfer it to a member.":
    "Miro 擁有者 {email} 在此已被停用，因此其身分為引導者，擁有權仍歸您所有，直到您將其轉移給某位成員。",
  "In Miro, everyone in the board's team could view it. Share it with those people here if they still need it.":
    "在 Miro 中，白板所屬團隊的所有人都可以檢視它。如果他們仍需要存取，請在此與他們分享。",
  "In Miro, everyone in the board's team could comment on it. Share it with those people here if they still need it.":
    "在 Miro 中，白板團隊的每位成員都可以留言。如果他們仍需要，請在此與他們分享。",
  "In Miro, everyone in the board's team could edit it. Share it with those people here if they still need it.":
    "在 Miro 中，白板團隊的每個人都可以編輯它。如果這些人仍需要，請在此與他們分享。",
  "In Miro, anyone with the link could view it. It is not shared by link here; turn link sharing on if it is still needed.":
    "在 Miro 中，任何擁有連結的人都能檢視。在此並未透過連結分享；如仍需要，請開啟連結分享。",
  "In Miro, anyone with the link could comment on it. It is not shared by link here; turn link sharing on if it is still needed.":
    "在 Miro 中，任何持有連結的人都可以留言。此處未透過連結分享；若仍有需要，請開啟連結分享。",
  "In Miro, anyone with the link could edit it. It is not shared by link here; turn link sharing on if it is still needed.":
    "在 Miro 中，任何擁有連結的人都可以編輯。在此並未透過連結分享；如仍需要，請開啟連結分享。",
  "Object type": "物件類型",
  "In Miro": "在 Miro 中",
  Converted: "已轉換",
  "…and {count} more": "…以及其他 {count} 項",
  "Sticky notes": "便利貼",
  Shapes: "形狀",
  Frames: "框架",
  Images: "圖片",
  Cards: "卡片",
  "App cards": "應用程式卡片",
  Documents: "文件",
  Embeds: "嵌入內容",
  "Link previews": "連結預覽",
  Connectors: "連接線",
  Tags: "標籤",
  Docs: "文件",
  "Mind map nodes": "心智圖節點",
  "Not copied from Miro. Open the link to see it on the Miro board.":
    "未從 Miro 複製。開啟連結以在 Miro 白板上檢視。",
  Assignee: "指派對象",
  Due: "到期日",
  Status: "狀態",
  "Image not migrated": "圖片未遷移",
  Document: "文件",
  "Miro could not be reached. Check the connection.":
    "無法連線至 Miro，請檢查連線。",
  "The Miro access token was rejected. Create a new token and try again.":
    "Miro 存取權杖已被拒絕。請建立新權杖後再試一次。",
  "The Miro token does not have permission for this request.":
    "Miro 權杖沒有執行此請求的權限。",
  "The Miro resource was not found.": "找不到 Miro 資源。",
  "Miro rate limits were exceeded. Try again later.":
    "已超過 Miro 的速率限制。請稍後再試。",
  "Miro returned an error ({status}).": "Miro 傳回錯誤（{status}）。",
  "The board could not be created.": "無法建立白板。",
  "The migration log could not be saved. The run was stopped so no board is left untracked.":
    "無法儲存遷移記錄。作業已停止，以免有白板未被追蹤。",
  "The board could not be migrated ({reason}), and the shared board created for it ({room}) could not be removed. Remove it from Organization boards.":
    "白板無法遷移（{reason}），且為其建立的共用白板（{room}）無法移除。請從「組織白板」中移除它。",
  "The migration log could not be saved, so the run was stopped. The board copied from {name} ({id}) is not in the saved log; download the report to keep a record of it.":
    "無法儲存遷移記錄，因此執行已停止。從 {name}（{id}）複製的白板不在已儲存的記錄中；請下載報告以保留其記錄。",
  "The migration log could not be saved. The rollback was stopped so no board is left untracked.":
    "無法儲存遷移紀錄。回復已停止，以免任何白板失去追蹤。",
  "The migration log could not be read.":
    "無法讀取遷移日誌。",
  "Miro item type {type} could not be copied. A placeholder linking to it on the Miro board was added in its place.":
    "無法複製 Miro 項目類型 {type}。已在其位置新增一個連到 Miro 白板上該項目的預留位置。",
  "Miro's API does not provide the cells of tables, so a table was not copied. A placeholder linking to it on the Miro board was added in its place.":
    "Miro API 不提供表格儲存格，因此未複製表格，改為加入連結至 Miro 白板上該表格的預留位置。",
  "Miro's API does not provide comments, so comments on this board were not copied. Review them in Miro.":
    "Miro 的 API 不提供留言，因此此白板上的留言未被複製。請在 Miro 中查看。",
  "Miro did not list this board's groups, so its objects were copied ungrouped.":
    "Miro 未列出此白板的群組，因此其物件已在未分組的狀態下複製。",
  "Miro did not list this board's mind maps, so they were not copied.":
    "Miro 未列出此白板的心智圖，因此未複製這些內容。",
  "Miro did not list which objects carry some tags, so those tags may be missing from objects.":
    "Miro 未列出哪些物件帶有某些標籤，因此物件上可能缺少那些標籤。",
  "Part of a group was not copied; the objects that were copied stay grouped.":
    "群組的一部分未複製；已複製的物件仍保持群組狀態。",
  "An object belonged to more than one group and was kept in the first.":
    "有一個物件屬於多個群組，已保留在第一個群組中。",
  "A mind map node's parent was not found, so the node starts its own mind map.":
    "找不到心智圖節點的父節點，因此該節點會開始自己的心智圖。",
  "Miro gave no position for a mind map, so it was laid out automatically.":
    "Miro 未提供心智圖的位置，因此已自動排版。",
  "The object is outside the supported board area.":
    "物件位於支援的白板範圍之外。",
  "The object could not be converted: {reason}":
    "無法轉換物件：{reason}",
  "Shape {shape} was approximated as {target}.":
    "形狀 {shape} 已近似為 {target}。",
  "Unknown shape {shape} became a rectangle.":
    "未知形狀 {shape} 已變成矩形。",
  "Text was shortened to 20,000 characters.":
    "文字已縮短為 20,000 個字元。",
  "Rotation is not supported for this object type.":
    "此物件類型不支援旋轉。",
  "This board was migrated to another device. Roll it back on that device.":
    "此白板已遷移到另一台裝置。請在該裝置上復原遷移。",
  "A shape without a fill became white and was placed behind other objects.":
    "一個沒有填滿的形狀變成白色，並置於其他物件後方。",
  "Image {title} could not be copied ({reason}). A placeholder was added.":
    "無法複製圖片 {title} ({reason})。已新增預留位置。",
  "Document {title} was added as a link; its file was not copied.":
    "文件 {title} 已以連結形式新增；其檔案未被複製。",
  "Document {title} could not be copied ({reason}). A link was added instead.":
    "無法複製文件 {title}（{reason}），已改為加入連結。",
  "Link {url} is not a web address. A text card was added.":
    "連結 {url} 不是網址。已新增一張文字卡片。",
  "Only the first 8 tags were kept on an object.":
    "物件上僅保留前 8 個標籤。",
  "Tags are kept only on sticky notes, so this object's tags were added to its text.":
    "標籤只會保留在便利貼上，因此此物件的標籤已加入其文字中。",
  "An object referenced a tag that is not on the board.":
    "某個物件參照了不在白板上的標籤。",
  "Only the first 1,000 board tags were kept.":
    "僅保留前 1,000 個白板標籤。",
  "Tag {name} duplicated another tag and was merged.":
    "標籤 {name} 與另一個標籤重複，已合併。",
  "A tag without a usable name was skipped.":
    "已略過一個沒有可用名稱的標籤。",
  "A frame inside another frame kept its position but is no longer nested.":
    "位於另一框架內的框架保留了其位置，但不再巢狀嵌套。",
  "Frames here have no background color, so this frame's background ({color}) is not shown.":
    "此處的框架沒有背景顏色，因此不會顯示此框架的背景 ({color})。",
  "An object's parent was not found; its position may be approximate.":
    "找不到物件的上層；其位置可能為近似值。",
  "A connector attached to a frame now has a free endpoint.":
    "連接到框架的連接器現在有一個自由端點。",
  "A connector endpoint was not migrated and is now free.":
    "一個連接器端點未遷移，現在處於未連接狀態。",
  "Connectors from an object to itself are not supported.":
    "不支援從物件連到自身的連接器。",
  "Neither connector endpoint could be placed.":
    "連接線的兩個端點都無法放置。",
  "Several connector captions were combined into one.":
    "多個連接線標題已合併為一個。",
  "Line end {cap} was approximated.":
    "線條端點 {cap} 已近似處理。",
  "This board has {count} objects after conversion, more than 20 boards of 5,000 objects hold. Split it in Miro (for example by frame) and migrate the parts.":
    "此白板轉換後有 {count} 個物件，超過 20 個各含 5,000 個物件的白板所能容納的數量。請在 Miro 中分割（例如依框架），然後遷移各部分。",
  "This board has {count} objects, more than the 5,000 a board holds, so it was migrated as {parts} boards. Each frame, group and mind map is kept whole on one of them.":
    "此白板有 {count} 個物件，超過一塊白板可容納的 5,000 個，因此已遷移為 {parts} 塊白板。每個框架、群組和心智圖都會完整保留在其中一塊白板上。",
  "{count} connectors joined objects now on different boards; each stays on the board of its start, with a free end.":
    "{count} 條連接線連接的物件現在位於不同白板上；每條連接線會保留在其起點所在的白板上，另一端為自由端。",
  "{title} ({n} of {total})": "{title}（{n} / {total}）",
  "as {parts} boards": "分為 {parts} 個白板",
  "The converted board is about {size} MB; boards over 100 MB may not open or export.":
    "轉換後的白板約為 {size} MB；超過 100 MB 的白板可能無法開啟或匯出。",
  "The converted board failed validation: {reason}":
    "轉換後的白板未通過驗證：{reason}",
});

const TYPE_LABELS = {
  sticky_note: "Sticky notes",
  text: "Text",
  shape: "Shapes",
  frame: "Frames",
  image: "Images",
  card: "Cards",
  app_card: "App cards",
  document: "Documents",
  embed: "Embeds",
  preview: "Link previews",
  connector: "Connectors",
  tag: "Tags",
  doc_format: "Docs",
  mindmap_node: "Mind map nodes",
  group: "Groups",
  table: "Tables",
  data_table_format: "Tables",
};
const STATUS_LABELS = {
  pending: "Pending",
  migrated: "Migrated",
  failed: "Failed",
  "rolled-back": "Rolled back",
  skipped: "Already migrated",
  "dry-run": "Ready to migrate",
};
const ROW_LIMIT = 200;
const ISSUE_LIMIT = 20;

function browserDownload(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Dependencies (all functions are supplied by the host; none call Puter here):
//   modal(title, html, onReady), toast(message), t(text), fetch(url, init)
//   createBoard(board, { ownerEmail, members, source, asTemplate, signal })
//     resolves to { id }; deleteBoard(id); saveLog(json); loadLog() resolves
//   to the saved JSON text or object (or null); optional download(name, text,
//   type) and sleep(ms, signal).
const LOG_UNAVAILABLE =
  "The migration log could not be loaded from your Puter drive. Close and reopen this dialog to try again before migrating or rolling back.";
// A count in the language's digit grouping.
const num = (count) =>
  Number(count || 0).toLocaleString(language === "zh-TW" ? "zh-TW" : "en-CA");
// The one-line summary of a loaded inventory, as "3 boards, 5 people (2
// guests, 0 without email), 2 teams, 3,702 items."
export function inventorySummaryText(summary) {
  const t = translate;
  const counted = (count, one, many) =>
    t(singular(count) ? one : many).replace("{count}", num(count));
  return t("{boards}, {users} ({guests}, {unresolved}), {teams}, {items}.")
    .replace(
      "{boards}",
      counted(summary.boards, "{count} board", "{count} boards"),
    )
    .replace(
      "{users}",
      counted(summary.users, "{count} person", "{count} people"),
    )
    .replace(
      "{guests}",
      counted(summary.guests, "{count} guest", "{count} guests"),
    )
    .replace(
      "{unresolved}",
      t("{count} without email").replace("{count}", num(summary.unresolved)),
    )
    .replace("{teams}", counted(summary.teams, "{count} team", "{count} teams"))
    .replace(
      "{items}",
      counted(summary.items, "{count} item", "{count} items"),
    );
}
export function createMiroMigration(deps) {
  const t = deps.t || translate;
  // A message with its {placeholders} filled; counts group their digits
  // for the language, as in "Confirm migration of 2,500 boards".
  const fmt = (text, params = {}) =>
    t(text).replace(/\{(\w+)\}/g, (_, key) =>
      typeof params[key] === "number" ? num(params[key]) : (params[key] ?? ""),
    );
  // The singular message where the language takes it: 1, and 0 in French.
  const counted = (count, one, many) =>
    fmt(singular(count) ? one : many, { count });
  const download = deps.download || browserDownload;
  // Held only for this page when the user opts in; never written to storage.
  let rememberedToken = "";
  // A run keeps going briefly after its dialog closes, until the board it
  // is saving is created and logged. A dialog opened meanwhile reads the log
  // only after that, so it never copies the board again or loses its entry.
  let running = null;
  const track = (work) => {
    const settled = work.then(
      () => {},
      () => {},
    );
    running = settled;
    settled.then(() => {
      if (running === settled) running = null;
    });
    return work;
  };

  // Translates a message, including Miro errors that name a status code and
  // a stopped run that names the board it could not log. Report issues use
  // it too, so their reasons read in the same language.
  function messageText(message) {
    const m = /^Miro returned an error \((\d+)\)\.$/.exec(message);
    if (m) return fmt("Miro returned an error ({status}).", { status: m[1] });
    const left =
      /^The board could not be migrated \((.*)\), and the shared board created for it \(([^()]*)\) could not be removed\. Remove it from Organization boards\.$/s.exec(
        message,
      );
    if (left)
      return fmt(
        "The board could not be migrated ({reason}), and the shared board created for it ({room}) could not be removed. Remove it from Organization boards.",
        { reason: t(`${left[1]}.`).replace(/\.$/, ""), room: left[2] },
      );
    // Warnings about a saved board's owner and members name a person or a
    // count.
    const owner =
      /^Owner email unresolved; ownership assigned to (.+)\.$/s.exec(message);
    if (owner)
      return fmt("Owner email unresolved; ownership assigned to {email}.", {
        email: owner[1],
      });
    const host =
      /^The Miro owner (.+) is (a guest|deactivated) here, so they are a facilitator and ownership stays with you until you transfer it to a member\.$/s.exec(
        message,
      );
    if (host)
      return fmt(
        host[2] === "a guest"
          ? "The Miro owner {email} is a guest here, so they are a facilitator and ownership stays with you until you transfer it to a member."
          : "The Miro owner {email} is deactivated here, so they are a facilitator and ownership stays with you until you transfer it to a member.",
        { email: host[1] },
      );
    const unnamed =
      /^(\d+) Miro members? (?:has|have) no email address and (?:was|were) not added\./.exec(
        message,
      );
    if (unnamed)
      return counted(
        Number(unnamed[1]),
        "{count} Miro member has no email address and was not added. Map their Miro user IDs to email addresses and migrate the board again to include them.",
        "{count} Miro members have no email address and were not added. Map their Miro user IDs to email addresses and migrate the board again to include them.",
      );
    const u =
      /^The migration log could not be saved, so the run was stopped\. The board copied from (.*) \(([^()]*)\) is not in the saved log; download the report to keep a record of it\.$/s.exec(
        message,
      );
    return u
      ? fmt(
          "The migration log could not be saved, so the run was stopped. The board copied from {name} ({id}) is not in the saved log; download the report to keep a record of it.",
          { name: u[1], id: u[2] },
        )
      : t(message);
  }
  const errorText = (error) => messageText(error?.message || String(error));

  function open() {
    deps.modal(
      t("Migrate from Miro"),
      `<form id="miro-connect" class="miro-migration">
        <p class="dialog-copy">${t("Copy boards, frames, sticky notes, shapes, connectors, images, docs, mind maps, groups, tags, and member roles from Miro. Miro's API does not provide comments or the cells of tables: tables are kept as links to the Miro board, and each report says what was not copied. Start with a dry run to review the report; nothing is saved until you migrate.")}</p>
        <label class="field">${t("Miro access token")}<input id="miro-token" type="password" autocomplete="off" spellcheck="false" aria-describedby="miro-token-help" required></label>
        <p class="dialog-copy" id="miro-token-help">${t("Use a token with boards:read access (and organizations:read for directory data). It stays in this browser tab and is never saved.")}</p>
        <label class="check-field"><input type="checkbox" id="miro-remember">${t("Keep the token in memory until this page is closed")}</label>
        <div class="field-row"><label class="field">${t("Miro organization ID (optional)")}<input id="miro-org" autocomplete="off" aria-describedby="miro-org-help"></label>
        <label class="field">${t("Organization email domains")}<input id="miro-domains" placeholder="example.com, example.org" autocomplete="off" aria-describedby="miro-domains-help" value="${escape((deps.domains?.() || []).join(", "))}"></label></div>
        <p class="dialog-copy" id="miro-org-help">${t("Enterprise plans only. Adds teams and member email addresses.")}</p>
        <p class="dialog-copy" id="miro-domains-help">${t("Separate domains with commas. People with other addresses are marked as guests.")}</p>
        <details><summary>${t("Owner and email options")}</summary>
          <label class="field">${t("User email mapping (optional)")}<textarea id="miro-email-map" rows="3" spellcheck="false" aria-describedby="miro-email-map-help"></textarea></label>
          <p class="dialog-copy" id="miro-email-map-help">${t("One person per line: Miro user ID, email address.")}</p>
          <label class="field">${t("Fallback owner email")}<input id="miro-fallback-owner" type="email" autocomplete="off" aria-describedby="miro-fallback-help"></label>
          <p class="dialog-copy" id="miro-fallback-help">${t("Used when a board owner’s email address is unknown.")}</p>
        </details>
        <div class="dialog-footer"><button class="primary" type="submit" id="miro-load">${t("Load boards")}</button></div>
      </form>
      <section id="miro-inventory" aria-labelledby="miro-inventory-heading" hidden>
        <h3 id="miro-inventory-heading" tabindex="-1">${t("Miro boards")}</h3>
        <p class="dialog-copy" id="miro-summary"></p>
        <div class="field-row">
          <label class="field">${t("Group phases by")}<select id="miro-phase-by"><option value="team">${t("Team")}</option><option value="owner">${t("Owner")}</option><option value="count">${t("Board count")}</option></select></label>
          <label class="field">${t("Boards per phase")}<input id="miro-phase-size" type="number" min="1" max="1000" value="50"></label>
          <label class="field">${t("Phase")}<select id="miro-phase"></select></label>
        </div>
        <label class="field">${t("Filter boards")}<input id="miro-filter" type="search" autocomplete="off"></label>
        <div class="dialog-footer"><button type="button" class="secondary" id="miro-select-all">${t("Select shown")}</button><button type="button" class="secondary" id="miro-select-none">${t("Clear selection")}</button></div>
        <p class="dialog-copy" id="miro-selection" role="status" aria-live="polite"></p>
        <div id="miro-board-list" class="slide-choices" role="group" aria-label="${escape(t("Miro boards"))}"></div>
        ${deps.canTemplate?.() === false ? "" : `<label class="check-field"><input type="checkbox" id="miro-template">${t("Import as template")}</label>`}
        <label class="check-field"><input type="checkbox" id="miro-force">${t("Migrate again even if already migrated")}</label>
        <div class="dialog-footer">
          <button type="button" class="secondary" id="miro-dry-run">${t("Dry run")}</button>
          <button type="button" class="primary" id="miro-run">${t("Migrate selected")}</button>
        </div>
        <div class="dialog-footer">
          <button type="button" class="secondary" id="miro-inventory-csv">${t("Download inventory")}</button>
          <button type="button" class="secondary" id="miro-csv">${t("Download CSV report")}</button>
          <button type="button" class="secondary" id="miro-json">${t("Download JSON report")}</button>
          <button type="button" class="secondary" id="miro-rollback">${t("Roll back phase")}</button>
        </div>
      </section>
      <progress id="miro-progress" max="1" value="0" aria-label="${escape(t("Migration progress"))}" hidden></progress>
      <p class="dialog-copy" id="miro-status" role="status" aria-live="polite"></p>
      <p class="dialog-copy" id="miro-error" role="alert"></p>
      <div class="dialog-footer"><button type="button" class="secondary" id="miro-cancel" hidden>${t("Cancel")}</button></div>
      <ul id="miro-results" class="revision-list" aria-label="${escape(t("Migration results"))}"></ul>`,
      (d) => setup(d),
    );
  }

  function setup(d) {
    const $ = (selector) => d.querySelector(selector);
    const state = {
      client: null,
      inventory: null,
      phases: [],
      phaseId: "all",
      selected: new Set(),
      controller: null,
      task: "",
      log: createLog(deps.now),
    };
    const status = (text) => ($("#miro-status").textContent = text);
    const fail = (text) => ($("#miro-error").textContent = text);
    const unreadable = () =>
      fail(
        t(
          "The saved migration log could not be read. A new log will be started.",
        ),
      );
    const waiting = !!running;
    if (waiting) status(t("Finishing the migration that was stopped…"));
    const logReady = Promise.resolve(running)
      .then(() => {
        if (waiting) status("");
        return deps.loadLog?.();
      })
      .then(
        (saved) => {
          if (!saved) return;
          try {
            state.log = parseLog(saved);
          } catch {
            unreadable();
          }
        },
        () => {
          // Migrating now would copy boards again and replace the saved log.
          state.logUnavailable = true;
          fail(t(LOG_UNAVAILABLE));
        },
      )
      .then(() => state.inventory && renderBoards());
    // Unticking the box forgets the token straight away.
    $("#miro-remember").addEventListener("change", (e) => {
      if (!e.target.checked) rememberedToken = "";
    });
    if (rememberedToken) {
      $("#miro-token").value = rememberedToken;
      $("#miro-remember").checked = true;
    }

    const actions = [
      "#miro-load",
      "#miro-dry-run",
      "#miro-run",
      "#miro-rollback",
      "#miro-phase-by",
      "#miro-phase-size",
      "#miro-phase",
    ];
    // The task names a migration or rollback, which change boards; loading
    // boards and dry runs change nothing and pass none.
    function busy(on, max = 1, task = "") {
      state.task = on ? task : "";
      for (const s of actions) if ($(s)) $(s).disabled = on;
      $("#miro-cancel").hidden = !on;
      const progress = $("#miro-progress");
      progress.hidden = !on;
      progress.max = Math.max(1, max);
      progress.value = 0;
      if (on) {
        state.controller = new AbortController();
        fail("");
        $("#miro-cancel").focus();
      } else {
        state.controller = null;
        // Keep focus inside the dialog when the Cancel button disappears.
        if (
          !d.contains(document.activeElement) ||
          !document.activeElement?.offsetParent
        )
          $(state.inventory ? "#miro-run" : "#miro-load")?.focus();
      }
      return state.controller?.signal;
    }
    const progress = (value, max) => {
      const bar = $("#miro-progress");
      if (max) bar.max = Math.max(1, max);
      bar.value = value;
    };
    $("#miro-cancel").onclick = () => state.controller?.abort();
    // A running migration or rollback is stopped only on purpose: Escape
    // and clicks outside the dialog are ignored, and closing it says what
    // happened. Other work simply stops when the dialog closes.
    d.addEventListener?.("cancel", (e) => {
      if (state.task) e.preventDefault();
    });
    d.addEventListener?.(
      "click",
      (e) => {
        if (state.task && e.target === d) e.stopImmediatePropagation();
      },
      true,
    );
    d.addEventListener?.("close", () => {
      state.controller?.abort();
      if (state.task === "migrate")
        deps.toast?.(
          t("Migration stopped. Boards already migrated are kept in the log."),
        );
      else if (state.task === "rollback")
        deps.toast?.(
          t(
            "Rollback stopped. Boards not rolled back yet are kept in the log.",
          ),
        );
      state.client = null;
    });

    const phaseBoards = () => {
      if (!state.inventory) return [];
      const phase = state.phases.find((p) => p.id === state.phaseId);
      if (!phase) return state.inventory.boards;
      const ids = new Set(phase.boardIds);
      return state.inventory.boards.filter((b) => ids.has(b.id));
    };
    const phaseName = (phase) =>
      phase.label ||
      t(
        phase.by === "owner"
          ? "Unknown owner"
          : phase.by === "count"
            ? "Batch"
            : "No team",
      );
    const phaseOf = (id) => {
      const phase = state.phases.find((p) => p.boardIds.includes(id));
      return phase
        ? `${phase.id}: ${phase.label || phase.by}${phase.parts > 1 ? ` (${phase.part}/${phase.parts})` : ""}`
        : "";
    };

    function renderPhases() {
      state.phases = planPhases(state.inventory.boards, {
        by: $("#miro-phase-by").value,
        size: $("#miro-phase-size").value,
      });
      if (!state.phases.some((p) => p.id === state.phaseId))
        state.phaseId = "all";
      $("#miro-phase").innerHTML = [
        `<option value="all">${escape(fmt("All boards ({count})", { count: state.inventory.boards.length }))}</option>`,
        ...state.phases.map(
          (p) =>
            `<option value="${p.id}">${escape(
              fmt("Phase {n}: {label} ({count})", {
                n: p.index,
                label: `${phaseName(p)}${p.parts > 1 ? ` ${p.part}/${p.parts}` : ""}`,
                count: p.boardIds.length,
              }),
            )}</option>`,
        ),
      ].join("");
      $("#miro-phase").value = state.phaseId;
      selectPhase();
    }
    function selectPhase() {
      state.phaseId = $("#miro-phase").value;
      state.selected = new Set(phaseBoards().map((b) => b.id));
      resetRollback();
      renderBoards();
    }
    function shownBoards() {
      const query = fold($("#miro-filter").value.trim());
      return phaseBoards().filter(
        (b) =>
          !query ||
          [b.name, b.ownerEmail, b.owner?.name, b.teamName]
            .filter(Boolean)
            .some((v) => fold(v).includes(query)),
      );
    }
    function renderBoards() {
      const boards = shownBoards(),
        rows = boards.slice(0, ROW_LIMIT);
      $("#miro-board-list").innerHTML = rows.length
        ? rows
            .map((b) => {
              const entry = logEntry(state.log, b.id);
              const meta = [
                b.ownerEmail || t("Owner email unknown"),
                b.teamName,
                b.itemCount != null &&
                  counted(b.itemCount, "{count} item", "{count} items"),
                b.guests &&
                  counted(b.guests, "{count} guest", "{count} guests"),
                b.error && t("Members could not be read"),
                t(STATUS_LABELS[entry?.status] || "Not migrated"),
              ]
                .filter(Boolean)
                .join(" · ");
              return `<label><input type="checkbox" data-board="${escape(b.id)}" ${state.selected.has(b.id) ? "checked" : ""}><span><span data-user-content>${escape(b.name)}</span> <small data-user-content>${escape(meta)}</small></span></label>`;
            })
            .join("") +
          (boards.length > rows.length
            ? `<p class="dialog-copy">${escape(fmt("Showing {shown} of {total} boards. Refine the filter to see more.", { shown: rows.length, total: boards.length }))}</p>`
            : "")
        : `<p class="dialog-copy">${t("No boards match this filter.")}</p>`;
      d.querySelectorAll("[data-board]").forEach((box) => {
        box.onchange = () => {
          if (box.checked) state.selected.add(box.dataset.board);
          else state.selected.delete(box.dataset.board);
          countSelection();
        };
      });
      countSelection();
    }
    function countSelection() {
      // A changed selection asks again with its new count.
      resetRun();
      $("#miro-selection").textContent = fmt(
        "{selected} of {total} boards selected",
        { selected: state.selected.size, total: phaseBoards().length },
      );
    }
    $("#miro-phase-by").onchange = renderPhases;
    $("#miro-phase-size").onchange = renderPhases;
    $("#miro-phase").onchange = selectPhase;
    $("#miro-filter").oninput = renderBoards;
    $("#miro-select-all").onclick = () => {
      // Only the rows on screen: a board past the row limit has no box to
      // untick it with.
      for (const b of shownBoards().slice(0, ROW_LIMIT))
        state.selected.add(b.id);
      renderBoards();
    };
    $("#miro-select-none").onclick = () => {
      state.selected.clear();
      renderBoards();
    };

    $("#miro-connect").onsubmit = async (event) => {
      event.preventDefault();
      fail("");
      const token = $("#miro-token").value.trim();
      if (!token) return fail(t("Enter a Miro access token."));
      const domains = parseDomains($("#miro-domains").value);
      const mapping = parseEmailMap($("#miro-email-map").value);
      if (mapping.invalid.length)
        return fail(
          fmt("Check email mapping lines: {lines}", {
            lines: mapping.invalid.join(", "),
          }),
        );
      rememberedToken = $("#miro-remember").checked ? token : "";
      state.client = createMiroClient({
        fetch: deps.fetch,
        token,
        sleep: deps.sleep,
        // Only a 429 is Miro asking to slow down; a dropped connection or a
        // server error is not.
        onRetry: ({ status: code, delay }) =>
          status(
            fmt(
              code === 429
                ? "Miro asked to slow down. Retrying in {seconds} s."
                : "Miro could not be reached. Retrying in {seconds} s.",
              { seconds: Math.ceil(delay / 1000) },
            ),
          ),
      });
      const signal = busy(true);
      try {
        const inventory = await loadInventory(state.client, {
          orgId: $("#miro-org").value.trim(),
          domains,
          emailMap: mapping.map,
          signal,
          onProgress: (p) => {
            if (p.stage === "boards")
              status(fmt("Listing boards: {loaded} found", p));
            else if (p.stage === "organization")
              status(t("Reading the organization directory…"));
            else {
              progress(p.loaded, p.total);
              status(fmt("Reading members: {loaded} of {total} boards", p));
            }
          },
        });
        await logReady;
        state.inventory = inventory;
        const summary = summarizeInventory(inventory);
        const notes = [inventorySummaryText(summary)];
        if (inventory.orgId && !inventory.org.members)
          notes.push(
            t(
              "The organization directory is unavailable (Enterprise plan and organizations:read are required). Some owner emails may be missing.",
            ),
          );
        if (!domains.length)
          notes.push(
            t(
              "Without organization domains, guest users cannot be identified.",
            ),
          );
        if (summary.errors)
          notes.push(
            counted(
              summary.errors,
              "{count} board could not be read completely.",
              "{count} boards could not be read completely.",
            ),
          );
        $("#miro-summary").textContent = notes.join(" ");
        $("#miro-inventory").hidden = false;
        busy(false);
        renderPhases();
        status(notes[0]);
        $("#miro-inventory-heading").focus();
      } catch (error) {
        busy(false);
        status("");
        if (!signal.aborted) fail(errorText(error));
      }
    };

    const labels = () => ({
      untitled: t("Untitled board"),
      part: t("{title} ({n} of {total})"),
      assignee: t("Assignee"),
      due: t("Due"),
      status: t("Status"),
      imageUnavailable: t("Image not migrated"),
      document: t("Document"),
      tags: t("Tags"),
      table: t("Table"),
      notCopied: t(
        "Not copied from Miro. Open the link to see it on the Miro board.",
      ),
    });
    const users = () => {
      const result = {};
      for (const b of state.inventory.boards)
        for (const m of b.members)
          result[m.id] = { name: m.name, email: m.email };
      return result;
    };
    function renderResult(result) {
      const li = document.createElement("li");
      li.className = "revision-row";
      const parts = [t(STATUS_LABELS[result.status] || result.status)];
      // A board too large for one becomes several.
      if (result.report?.parts > 1)
        parts.push(fmt("as {parts} boards", { parts: result.report.parts }));
      if (result.report) {
        const totals = reportTotals(result.report);
        parts.push(
          fmt(
            "{converted} of {source} objects converted, {skipped} skipped, {warnings} warnings",
            totals,
          ),
        );
      }
      // A conversion error is worded from its report entry, whose values
      // would otherwise keep the whole message out of translation.
      const first = result.report?.errors?.[0];
      if (result.error)
        parts.push(
          first?.message === result.error
            ? formatIssue(first, messageText)
            : errorText({ message: result.error }),
        );
      // What the person still has to do for a saved board (an owner to
      // assign, people to share it with) is shown here, not only in the log.
      const warnings = result.warnings || [];
      let html = `<div><strong data-user-content>${escape(result.name)}</strong><small data-user-content>${escape(parts.join(" · "))}</small>${
        warnings.length
          ? `<ul class="migration-warnings" aria-label="${escape(t("Warnings"))}" data-user-content>${warnings
              .map((warning) => `<li>${escape(messageText(warning))}</li>`)
              .join("")}</ul>`
          : ""
      }</div>`;
      const report = result.report;
      if (report) {
        const types = Object.keys(report.source);
        const issues = [
          ...report.errors,
          ...(report.notices || []),
          ...report.skipped,
          ...report.warnings,
        ];
        html += `<details><summary>${t("Report details")}</summary><table><thead><tr><th scope="col">${t("Object type")}</th><th scope="col">${t("In Miro")}</th><th scope="col">${t("Converted")}</th></tr></thead><tbody>${types
          .map(
            (type) =>
              `<tr><th scope="row">${escape(TYPE_LABELS[type] ? t(TYPE_LABELS[type]) : type)}</th><td>${report.source[type]}</td><td>${report.converted[type] || 0}</td></tr>`,
          )
          .join("")}</tbody></table>${
          issues.length
            ? `<ul data-user-content>${issues
                .slice(0, ISSUE_LIMIT)
                .map(
                  (issue) =>
                    `<li>${escape(formatIssue(issue, messageText))}</li>`,
                )
                .join("")}${
                issues.length > ISSUE_LIMIT
                  ? `<li>${escape(fmt("…and {count} more", { count: issues.length - ISSUE_LIMIT }))}</li>`
                  : ""
              }</ul>`
            : ""
        }</details>`;
      }
      li.innerHTML = html;
      $("#miro-results").append(li);
    }

    async function migrate(dryRun) {
      const boards = phaseBoards().filter((b) => state.selected.has(b.id));
      if (!boards.length) return fail(t("Select at least one board."));
      await logReady;
      if (!dryRun && state.logUnavailable) return fail(t(LOG_UNAVAILABLE));
      $("#miro-results").innerHTML = "";
      const signal = busy(true, boards.length, dryRun ? "" : "migrate");
      const stages = {
        fetch: "Reading board content",
        items: "Reading board content",
        connectors: "Reading board content",
        convert: "Converting and copying images",
        save: "Saving board",
      };
      try {
        const outcome = await track(
          runMigration({
            client: state.client,
            boards,
            log: state.log,
            createBoard: deps.createBoard,
            deleteBoard: deps.deleteBoard,
            saveLog: deps.saveLog,
            sleep: deps.sleep,
            signal,
            dryRun,
            force: $("#miro-force").checked,
            asTemplate: !!$("#miro-template")?.checked,
            fallbackOwnerEmail: $("#miro-fallback-owner").value.trim(),
            phaseOf,
            users: users(),
            convertOptions: { labels: labels() },
            now: deps.now,
            onProgress: (p) => {
              // Item pages report their own `total`; the bar counts boards.
              progress(p.index - (p.done ? 0 : 1), boards.length);
              if (p.stage)
                status(
                  `${fmt("Board {index} of {total}", p)}: ${p.board.name} · ${t(stages[p.stage] || "Reading board content")}`,
                );
            },
          }),
        );
        outcome.results.forEach(renderResult);
        const n = (s) => outcome.results.filter((r) => r.status === s).length;
        busy(false);
        if (outcome.fatal) {
          fail(messageText(outcome.fatal));
          status(
            t(
              "Migration stopped. Boards already migrated are kept in the log.",
            ),
          );
        } else if (outcome.cancelled)
          status(t("Migration cancelled. Completed boards remain in the log."));
        else if (dryRun)
          status(
            fmt("Dry run complete: {ok} ready, {failed} with errors.", {
              ok: n("dry-run"),
              failed: n("failed"),
            }),
          );
        else {
          const message = fmt(
            "Migration complete: {migrated} migrated, {failed} failed, {skipped} already migrated.",
            {
              migrated: n("migrated"),
              failed: n("failed"),
              skipped: n("skipped"),
            },
          );
          status(message);
          deps.toast?.(message);
        }
      } catch (error) {
        busy(false);
        fail(errorText(error));
      }
      renderBoards();
    }
    $("#miro-dry-run").onclick = () => migrate(true);
    // Every board of the phase starts selected, so one press would copy a
    // whole account: migrating takes a second press that names the count,
    // as rolling back does. A dry run changes nothing and runs at once.
    const run = $("#miro-run");
    function resetRun() {
      delete run.dataset.confirm;
      run.textContent = t("Migrate selected");
    }
    run.onclick = () => {
      const named = phaseBoards()
        .filter((b) => state.selected.has(b.id))
        .map((b) => b.id)
        .join("\n");
      if (named && run.dataset.confirm !== named) {
        run.dataset.confirm = named;
        run.textContent = counted(
          state.selected.size,
          "Confirm migration of {count} board",
          "Confirm migration of {count} boards",
        );
        // A focused button's new name is often not read out, so the
        // confirmation it asks for is announced.
        return status(run.textContent);
      }
      resetRun();
      return migrate(false);
    };

    // Rollback deletes created boards, so it takes a second click.
    const rollback = $("#miro-rollback");
    function resetRollback() {
      delete rollback.dataset.confirm;
      rollback.textContent = t("Roll back phase");
      rollback.classList.remove("danger");
    }
    rollback.onclick = async () => {
      await logReady;
      if (state.logUnavailable) return fail(t(LOG_UNAVAILABLE));
      // All boards covers every migrated row in the log, including boards
      // Miro no longer lists.
      const boardIds =
        state.phaseId === "all" ? undefined : phaseBoards().map((b) => b.id);
      const targets = rollbackTargets(state.log, { boardIds });
      if (!targets.length) {
        resetRollback();
        return status(t("Nothing to roll back in this phase."));
      }
      // The confirmation covers the boards it named; if the phase gained or
      // lost boards since, ask again with the new count.
      const named = targets.join("\n");
      if (rollback.dataset.confirm !== named) {
        rollback.dataset.confirm = named;
        rollback.textContent = counted(
          targets.length,
          "Confirm rollback of {count} board",
          "Confirm rollback of {count} boards",
        );
        rollback.classList.add("danger");
        // A focused button's new name is often not read out, so the
        // confirmation it asks for is announced.
        return status(rollback.textContent);
      }
      resetRollback();
      $("#miro-results").innerHTML = "";
      const signal = busy(true, targets.length, "rollback");
      try {
        const outcome = await track(
          rollbackBoards({
            log: state.log,
            deleteBoard: deps.deleteBoard,
            saveLog: deps.saveLog,
            boardIds,
            signal,
            now: deps.now,
            onProgress: (p) => {
              progress(p.index - 1, p.total);
              status(fmt("Rolling back {index} of {total}", p));
            },
          }),
        );
        outcome.results.forEach(renderResult);
        busy(false);
        if (outcome.fatal) fail(t(outcome.fatal));
        const n = (s) => outcome.results.filter((r) => r.status === s).length;
        status(
          outcome.cancelled || outcome.fatal
            ? t(
                "Rollback stopped. Boards not rolled back yet are kept in the log.",
              )
            : fmt(
                singular(n("rolled-back"))
                  ? "Rollback complete: {done} board removed, {failed} failed."
                  : "Rollback complete: {done} boards removed, {failed} failed.",
                {
                  done: n("rolled-back"),
                  failed: n("failed"),
                },
              ),
        );
      } catch (error) {
        busy(false);
        fail(errorText(error));
      }
      renderBoards();
    };

    const stamp = () =>
      new Date(deps.now?.() ?? Date.now()).toISOString().slice(0, 10);
    $("#miro-csv").onclick = async () => {
      await logReady;
      download(
        `miro-migration-${stamp()}.csv`,
        logToCSV(state.log),
        "text/csv",
      );
    };
    $("#miro-json").onclick = async () => {
      await logReady;
      download(
        `miro-migration-${stamp()}.json`,
        logToJSON(state.log),
        "application/json",
      );
    };
    $("#miro-inventory-csv").onclick = () =>
      state.inventory &&
      download(
        `miro-inventory-${stamp()}.csv`,
        inventoryToCSV(state.inventory),
        "text/csv",
      );
    $("#miro-token").focus();
  }

  // How a message reads in the interface language, as the dialog shows it.
  return { open, messageText };
}
