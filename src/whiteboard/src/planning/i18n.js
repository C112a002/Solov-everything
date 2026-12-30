import { addTranslations } from "../i18n.js";

// Traditional Chinese (Taiwan) for every planning string.
addTranslations({
  Tasks: "任務",
  tasks: "任務",
  task: "任務",
  Task: "任務",
  "Task card": "任務卡片",
  "Task details": "任務詳細資料",
  "Task timeline": "任務時間軸",
  "Sticky note with status, owner, and dates":
    "含狀態、負責人與日期的便利貼",
  "To do": "待辦",
  "In progress": "進行中",
  Blocked: "受阻",
  // Core strings already translate these for other uses; a task's status
  // and priority are feminine.
  "task|Done": "已完成",
  "priority|None": "無",
  "dependency|None": "無",
  "one|{count} done": "{count} 項已完成",
  "{count} done": "{count} 個已完成",
  Low: "低",
  Medium: "中等",
  High: "高",
  Status: "狀態",
  Assignee: "指派對象",
  Unassigned: "未指派",
  "On this board": "在此白板上",
  "Not on this board": "不在此白板上",
  "Not on this board, so they are not notified and cannot open it. Share the board with them first.":
    "不在此白板上，因此不會收到通知，也無法開啟。請先與他們分享白板。",
  Start: "起點",
  Due: "到期日",
  "Start date": "開始日期",
  "Due date": "到期日",
  Priority: "優先順序",
  Mixed: "混合",
  Frame: "框架",
  "No frame": "無框架",
  Close: "關閉",
  Jira: "Jira",
  "Jira status": "Jira 狀態",
  ID: "ID",
  Yes: "是",
  Overdue: "已逾期",
  "Blocked by": "受阻於",
  Predecessors: "前置任務",
  "Blocked by other tasks": "受其他任務阻擋",
  "Make task": "建立任務",
  "Remove task details": "移除任務詳細資訊",
  "Task details added.": "任務詳細資料已新增。",
  "Task details removed.": "已移除任務詳細資料。",
  "{count} selected object": "已選取 {count} 個物件",
  "{count} selected objects": "已選取 {count} 個物件",
  "{count} task": "{count} 項任務",
  "{count} tasks": "{count} 項任務",
  "Task details apply to every selected sticky note, shape, or text. Each change can be undone.":
    "任務詳細資料會套用到每張選取的便利貼、形狀或文字。每項變更都可以復原。",
  "You can view these task details but not change them.":
    "你可以檢視這些任務詳細資料，但不能變更。",
  "The start date must be on or before the due date.":
    "開始日期必須早於或等於到期日。",
  "Enter a valid date, with a year from 100 to 9999.":
    "請輸入有效日期，年份須介於 100 至 9999 之間。",
  "This selection is protected.": "此選取範圍受保護。",
  "Select sticky notes, shapes, or text to plan tasks.":
    "選取便利貼、形狀或文字來規劃任務。",
  "Send to Jira": "傳送至 Jira",
  "Send selected tasks to Jira": "將已選取的任務傳送至 Jira",
  "Refresh Jira status": "重新整理 Jira 狀態",
  "Jira issues created": "已建立 Jira 議題",
  "Not created": "未建立",
  "Not sent yet": "尚未傳送",
  "Send to Jira again to create them.":
    "再次傳送至 Jira 以建立它們。",
  "They are not linked to their tasks because the board was closed, locked, or became read-only.":
    "由於白板已關閉、鎖定或變為唯讀，他們未與其任務連結。",
  "Not linked because their tasks were deleted or linked by someone else meanwhile":
    "未連結，因為其任務已被刪除，或在此期間已由其他人連結",
  "Jira did not accept the request.": "Jira 未接受此請求。",
  "Jira refused the integration account. Check its email and API token in Organization settings.":
    "Jira 拒絕了整合帳戶。請在組織設定中檢查其電子郵件和 API 權杖。",
  "Jira says": "Jira 顯示",
  "Not found in Jira, so not updated":
    "在 Jira 中找不到，因此未更新",
  "The others are up to date.": "其他項目均為最新狀態。",
  "Jira status updated": "Jira 狀態已更新",
  "Jira status is up to date.": "Jira 狀態已是最新。",
  "No tasks are linked to Jira.": "沒有任務連結至 Jira。",
  "Could not reach Jira.": "無法連線至 Jira。",
  "Jira took too long. Send to Jira again to create the rest.":
    "Jira 回應時間過長。請再次傳送至 Jira 以建立其餘項目。",
  "Select tasks that are not linked to Jira yet.":
    "選取尚未連結至 Jira 的任務。",
  "Select tasks first.": "請先選取任務。",
  "Jira sync is available on organization boards. Share this board on your organization's server to use it.":
    "Jira 同步功能適用於組織白板。請在你組織的伺服器上分享此白板以使用此功能。",
  "Join an organization to send tasks to Jira.":
    "加入組織後即可將任務傳送至 Jira。",
  "Jira sync is available to organization members.":
    "Jira 同步功能供組織成員使用。",
  "This board is not on your organization's server, so it cannot use the organization's Jira connection.":
    "此白板不在您組織的伺服器上，因此無法使用組織的 Jira 連線。",
  "Jira is not set up for your organization. Ask an administrator to enable it in organization settings.":
    "你的組織尚未設定 Jira。請管理員在組織設定中啟用。",
  "Jira is not set up for your organization.":
    "您的組織尚未設定 Jira。",
  "Select items to send to Jira.":
    "選取要傳送至 Jira 的項目。",
  "Tasks are created in your organization's Jira project.":
    "任務會在你組織的 Jira 專案中建立。",
  "planning|Summary": "摘要",
  Completion: "完成度",
  "Completion (%)": "完成度 (%)",
  "Tasks per assignee": "每位受指派者的任務",
  Measure: "衡量方式",
  Value: "值",
  Assigned: "已指派",
  "All statuses": "所有狀態",
  Everyone: "所有人",
  "All frames": "所有框架",
  "All tasks": "所有任務",
  "Group by": "分組方式",
  "No grouping": "不分組",
  "Sort by": "排序方式",
  "Due date, earliest first": "依到期日排序（最早優先）",
  "Due date, latest first": "到期日，最晚的優先",
  "Task name": "任務名稱",
  "Overdue only": "僅逾期",
  "Blocked only": "僅顯示受阻任務",
  "{count} task shown": "顯示 {count} 項任務",
  "{count} tasks shown": "顯示 {count} 個任務",
  "Showing {shown} of {total} tasks.": "顯示 {total} 項任務中的 {shown} 項。",
  "Show more tasks": "顯示更多任務",
  "No tasks match these filters.": "沒有符合這些篩選條件的任務。",
  "No tasks yet. Select sticky notes, shapes, or text and choose Task details, or add a task card.":
    "尚無任務。選取便利貼、形狀或文字並選擇「任務詳細資訊」，或新增任務卡片。",
  "Show on board": "在白板上顯示",
  "Untitled task": "未命名任務",
  "Planning views": "規劃檢視",
  List: "清單",
  Timeline: "時間軸",
  "Timeline chart": "時間軸圖表",
  "Task preview": "任務預覽",
  Lanes: "泳道",
  Lane: "泳道",
  Days: "天",
  to: "至",
  Today: "今天",
  "Show as table": "以表格顯示",
  "Place on board as timeline": "以時間軸形式放置在白板上",
  "Timeline placed on the board. Bars link to their tasks.":
    "時間軸已放置在白板上。橫條會連結至其任務。",
  "It does not update by itself; select it and choose Refresh timeline when tasks change.":
    "它不會自行更新；當任務變更時，請選取它並選擇「重新整理時間軸」。",
  "Refresh timeline": "重新整理時間軸",
  "Timeline refreshed from the board’s tasks.":
    "已依白板任務更新時間軸。",
  "Select a timeline placed from the Tasks view.":
    "選取從「任務」檢視放置的時間軸。",
  "This dependency would make these tasks wait for each other in a loop, so none of them could start.":
    "此相依性會使這些任務互相等待形成循環，因此沒有任何任務可以開始。",
  "Tasks hidden from participants are left out.":
    "對參與者隱藏的任務不包含在內。",
  "These tasks are hidden from participants, so they are not placed on the board.":
    "這些任務已對參與者隱藏，因此不會放置在白板上。",
  "Add start or due dates to tasks first.":
    "請先為任務新增開始日期或到期日。",
  "Add start or due dates to tasks to see them on the timeline.":
    "為任務新增開始或到期日，即可在時間軸上查看。",
  "task has no dates and is not shown.":
    "任務沒有日期，因此未顯示。",
  "tasks have no dates and are not shown.":
    "個任務沒有日期，因此未顯示。",
  "Use the arrow keys to move between bars. Press Enter to show a task on the board.":
    "使用方向鍵在長條之間移動。按 Enter 在白板上顯示任務。",
  "Lines connect tasks to the tasks they block.":
    "線條會將任務連接到它們所阻擋的任務。",
  "This task is no longer on the board.":
    "此任務已不在白板上。",
  "Export CSV": "匯出 CSV",
  "Export Excel": "匯出 Excel",
  "Update task status when a task moves into a frame named after a status (Kanban)":
    "當任務移入以狀態命名的框架時更新任務狀態（Kanban）",
  "Kanban status sync is on for this board.":
    "此白板已開啟看板狀態同步。",
  "Kanban status sync is off.":
    "Kanban 狀態同步已關閉。",
  "Turn on Kanban status sync": "開啟 Kanban 狀態同步",
  "Turn off Kanban status sync":
    "關閉 Kanban 狀態同步",
  "Status updated": "狀態已更新",
  "Statuses updated": "狀態已更新",
  Dependency: "相依性",
  "Start blocks end": "「開始」阻擋「結束」",
  "Start depends on end": "開始取決於結束",
  "Invalid task details.": "任務詳細資訊無效。",
  "Invalid task dependency.": "任務相依性無效。",
  "Invalid planning settings.": "規劃設定無效。",
});
