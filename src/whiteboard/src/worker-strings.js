// Traditional Chinese (Taiwan) for messages the collaboration and organization workers
// return. Screens show them as they arrive, so they load with the app.
// Messages only the SCIM and REST APIs return stay in English for the
// machines that read them.
import { addTranslations } from "./i18n.js";

addTranslations({
  // Access and sign-in
  "Could not verify this collaboration request.":
    "無法驗證此協作請求。",
  "Request too large": "請求過大",
  "A JSON request body is required.": "需要 JSON 請求主體。",
  "Invalid JSON request.": "JSON 請求無效。",
  "The board could not synchronize. Please retry.":
    "白板無法同步，請再試一次。",
  "The shared board's storage is busy. Try again shortly.":
    "共用白板的儲存空間忙碌中，請稍後再試。",
  "This change adds a file that was not uploaded.":
    "這項變更新增了一個尚未上傳的檔案。",
  "Too much feedback at once. Try again in an hour.":
    "一次收到的意見回饋太多。請一小時後再試。",
  "Sign in with Puter to continue.":
    "使用 Puter 登入以繼續。",
  "Board not found.": "找不到白板。",
  "You no longer have access to this board.":
    "你已無法存取此白板。",
  "Your board access was removed.": "你對此白板的存取權限已被移除。",
  "Your guest access to this board has expired.":
    "您以訪客身分存取此白板的權限已到期。",
  "Your organization account is deactivated.":
    "你的組織帳戶已停用。",
  "Your organization does not allow guest access.":
    "您的組織不允許訪客存取。",
  "Your organization only allows its own members on this board.":
    "您的組織只允許其成員使用此白板。",
  "Only members of the organization can change who can open this board.":
    "只有組織成員可以變更誰能開啟此白板。",
  "This invitation has expired or was revoked.":
    "此邀請已過期或已被撤銷。",
  "This link is only for members of the organization. Ask the person who shared it for a guest invitation.":
    "此連結僅供組織成員使用。請向分享此連結的人索取訪客邀請。",
  "This organization invitation has expired or was revoked.":
    "此組織邀請已過期或已被撤銷。",
  "This board has reached its participant limit.":
    "此白板已達到參與者人數上限。",
  "This board has reached its 1 GB limit for images and files.":
    "此白板已達到圖片與檔案的 1 GB 上限。",
  "This board is archived and read-only.":
    "此白板已封存，為唯讀狀態。",
  "This board is under a legal hold and cannot be deleted.":
    "此白板受法律保留約束，無法刪除。",
  "This board is being permanently deleted.":
    "此白板正在被永久刪除。",
  "This board is already being created. Please retry sharing.":
    "此白板已在建立中。請重新嘗試分享。",
  "Commenters can add comments but cannot change board content.":
    "可留言者可以新增留言，但無法變更白板內容。",
  "This change continues another participant's edits.":
    "此變更延續了另一位參與者的編輯。",
  "This change spans too many editing sessions.":
    "此變更涵蓋太多編輯工作階段。",
  "Invalid collaboration update.": "協作更新無效。",
  "Only organization members can file boards into spaces.":
    "只有組織成員可以將白板歸類到空間中。",
  "Choose a space or team that exists.":
    "請選擇存在的空間或團隊。",
  "Choose a team for this board first.":
    "請先為此白板選擇一個團隊。",
  "Member not found.": "找不到成員。",
  "Your organization does not let guests facilitate boards.":
    "您的組織不允許訪客引導白板活動。",
  "Your organization lets guests view and comment on boards, not edit them.":
    "你的組織允許訪客檢視白板並留言，但不能編輯。",
  "Your organization lets guests only view boards.":
    "你的組織僅允許訪客檢視白板。",
  "Choose a role an invitation can give.":
    "請選擇邀請可授予的角色。",
  "Only a guest's access can be renewed.":
    "只有訪客的存取權可以續期。",
  "Invalid role change.": "角色變更無效。",
  "Invalid visibility.": "可見性無效。",
  "Invalid default role.": "預設角色無效。",
  "Only the board owner can manage access.":
    "只有白板擁有者可以管理存取權。",
  "Only the board owner can invite facilitators.":
    "只有白板擁有者可以邀請引導者。",
  "Only the board owner can change facilitators.":
    "只有白板擁有者可以變更引導者。",
  "Only the board owner can finish creating this board.":
    "只有白板擁有者可以完成建立此白板。",
  "Only the board owner or an administrator can do this.":
    "只有白板擁有者或管理員可以執行此操作。",
  "Only the board owner or an administrator can transfer ownership.":
    "只有白板擁有者或管理員可以轉移擁有權。",
  "Only the account owner can transfer boards owned by the account owner or an administrator.":
    "只有帳戶擁有者可以轉移由帳戶擁有者或管理員擁有的白板。",
  "Only the board owner or an administrator can connect Slack.":
    "只有白板擁有者或管理員可以連接 Slack。",
  "Your organization has turned off Slack.":
    "您的組織已停用 Slack。",
  "Only the server owner can create boards.":
    "只有伺服器擁有者可以建立白板。",
  // Saving and sharing
  "Collaboration request is too large.":
    "協作請求過大。",
  "This change depends on edits that have not arrived yet.":
    "此變更取決於尚未送達的編輯。",
  "Update checksum does not match.":
    "更新的校驗碼不相符。",
  "Invalid asset.": "資產無效。",
  "Invalid shared asset.": "共用資產無效。",
  "Invalid peer key.": "對等節點金鑰無效。",
  "Invalid identifier.": "識別碼無效。",
  "Session belongs to another participant.":
    "此工作階段屬於另一位參與者。",
  "Unknown collaboration operation.": "未知的協作作業。",
  "This change was rejected.": "此變更已被拒絕。",
  "This board could not be shared.": "無法分享此白板。",
  "Choose a version.": "請選擇一個版本。",
  "Choose someone in your organization.":
    "請選擇你組織中的某個人。",
  // Organization membership and email
  "Only organization members can do this.":
    "只有組織成員可以執行此操作。",
  "Only organization administrators can do this.":
    "只有組織管理員可以執行此操作。",
  "Only organization administrators can place legal holds.":
    "只有組織管理員可以設定法律保留。",
  "Only the account owner can set up the organization.":
    "只有帳戶擁有者可以設定組織。",
  "Only the account owner can appoint administrators.":
    "只有帳戶擁有者可以指定管理員。",
  "Only the account owner can change an administrator.":
    "只有帳戶擁有者可以變更管理員。",
  "Only the account owner can invite administrators.":
    "只有帳戶擁有者可以邀請管理員。",
  "The account owner's role cannot change.":
    "帳號擁有者的角色無法變更。",
  "Invalid organization role.": "組織角色無效。",
  "Invalid account status.": "帳戶狀態無效。",
  "This user has not signed in yet.":
    "此使用者尚未登入。",
  "User not found.": "找不到使用者。",
  "Team not found.": "找不到團隊。",
  "This team is being changed. Please try again.":
    "此團隊正在變更中，請再試一次。",
  "Unknown organization operation.": "未知的組織操作。",
  "Join the organization to save preferences.":
    "加入組織後即可儲存偏好設定。",
  "Enter a valid email address.": "請輸入有效的電子郵件地址。",
  "That code is not correct.": "該代碼不正確。",
  "This code expired. Request a new one.":
    "此代碼已過期。請索取新的代碼。",
  "Too many requests. Try again in a minute.":
    "請求過多。請在一分鐘後再試。",
  "Too many attempts. Request a new code.":
    "嘗試次數過多，請索取新代碼。",
  "Too many attempts. Try again in an hour.":
    "嘗試次數過多。請在一小時後再試。",
  "Too many verification emails. Try again in an hour.":
    "驗證電子郵件過多。請在一小時後再試。",
  "This email address is already linked to another account.":
    "此電子郵件地址已連結至另一個帳號。",
  "Your identity provider manages your email address. Ask your administrator to change it.":
    "你的電子郵件地址由身分識別提供者管理，請向管理員要求變更。",
  "The verification email could not be sent. Ask your administrator to check the organization's Puter plan.":
    "無法寄送驗證電子郵件。請要求管理員檢查組織的 Puter 方案。",
  "Use an email address in your organization's domain, or ask an administrator for an invitation.":
    "請使用組織網域內的電子郵件地址，或向管理員索取邀請。",
  "Verify an email address in your organization's domain, or ask an administrator for an invitation.":
    "請驗證您組織網域中的電子郵件地址，或向管理員索取邀請。",
  // Organization settings
  "Enter valid email domains, such as example.ca.":
    "輸入有效的電子郵件網域，例如 example.ca。",
  "A domain anyone can register under, such as co.uk, cannot be the organization's. Enter its own domain.":
    "任何人都能在其下註冊的網域（例如 co.uk）不能作為組織的網域。請輸入組織自己的網域。",
  "Public email domains such as gmail.com cannot be the organization's: anyone can have an address there.":
    "gmail.com 等公開電子郵件網域不能作為組織網域：任何人都可以在那裡擁有地址。",
  "Enter up to ten valid alert email addresses.":
    "請輸入最多十個有效的警示電子郵件地址。",
  "Enter up to ten valid report email addresses.":
    "最多輸入十個有效的報告電子郵件地址。",
  "Enter at least one recipient for scheduled reports.":
    "請為排程報告輸入至少一位收件者。",
  "Enter a valid HTTPS address.": "請輸入有效的 HTTPS 位址。",
  "Enter a valid HTTPS webhook URL.": "請輸入有效的 HTTPS webhook URL。",
  "Webhooks must use a public internet address.":
    "Webhook 必須使用公開的網際網路位址。",
  "This administrator invitation was already used.":
    "此管理員邀請已被使用。",
  "Choose an active member of your organization.":
    "請選擇你組織中一位使用中的成員。",
  "This change is too large to save.":
    "此變更過大，無法儲存。",
  "The webhook secret is not available yet.":
    "Webhook 密鑰尚未提供。",
  "The SIEM endpoint must use a public internet address.":
    "SIEM 端點必須使用公開的網際網路位址。",
  "Webhook not found.": "找不到 Webhook。",
  "Enter a Slack incoming webhook URL.":
    "請輸入 Slack 傳入 webhook URL。",
  "Enter your Jira Cloud site, such as team.atlassian.net.":
    "輸入您的 Jira Cloud 網站，例如 team.atlassian.net。",
  "Enter a Jira project key, such as OPS.":
    "輸入 Jira 專案金鑰，例如 OPS。",
  "Enter the Microsoft Entra tenant ID.":
    "輸入 Microsoft Entra 租用戶 ID。",
  "Enter the application (client) ID.": "請輸入應用程式 (用戶端) ID。",
  "Enter the data collection endpoint logs ingestion URL.":
    "請輸入資料收集端點的日誌擷取 URL。",
  "Enter the data collection rule immutable ID.":
    "請輸入資料收集規則的不可變更 ID。",
  "Enter the stream name, such as Custom-WhiteboardAudit.":
    "請輸入串流名稱，例如 Custom-WhiteboardAudit。",
  "Enter the bearer token again for the new endpoint.":
    "請為新端點再次輸入 Bearer 權杖。",
  "Unknown integration secret.": "未知的整合密鑰。",
  "Add the SIEM HTTPS endpoint.":
    "新增 SIEM HTTPS 端點。",
  "Add the Sentinel client secret.": "請新增 Sentinel 用戶端密鑰。",
  "Complete the Sentinel connection settings.":
    "完成 Sentinel 連線設定。",
  "The SIEM test failed.": "SIEM 測試失敗。",
  "Choose a SIEM destination to send a test event.":
    "請選擇要傳送測試事件的 SIEM 目的地。",
  "The webhook test failed.": "webhook 測試失敗。",
  "Could not reach Slack.": "無法連線至 Slack。",
  "Puter enforces multifactor authentication at sign-in, so there is nothing to turn on here.":
    "Puter 在登入時強制執行多重要素驗證，因此這裡沒有需要開啟的設定。",
  "Choose at least one scope.": "請至少選擇一個範圍。",
  "Choose a whole number of days for the key to expire.":
    "請選擇金鑰到期前的整數天數。",
  "API key not found.": "找不到 API 金鑰。",
  "Invalid date range.": "日期範圍無效。",
  // Spaces, library, feedback and AI
  "Only organization members can manage spaces.":
    "只有組織成員可以管理空間。",
  "A space with this name already exists.": "已有同名空間。",
  "Only organization members can share library content.":
    "只有組織成員可以分享資料庫內容。",
  "Library item not found.": "找不到資料庫項目。",
  "Invalid library description language.":
    "資料庫說明語言無效。",
  "This item is awaiting approval.": "此項目正在等待核准。",
  "This content is too large for the library.":
    "此內容過大，無法放入資料庫。",
  "Your library items awaiting approval have reached 250 MB. Share more once an administrator has reviewed them.":
    "您等待核准的資料庫項目已達 250 MB。請待管理員審核後再分享更多項目。",
  "Library items awaiting approval have reached the organization's 1 GB limit. Share this once an administrator has reviewed them.":
    "等待核准的資料庫項目已達到組織的 1 GB 上限。請等管理員審查後再分享此項目。",
  "Choose a rating from 1 to 5.": "請選擇 1 到 5 的評分。",
  "Only people in the organization can send feedback.":
    "只有組織內的人員可以傳送意見回饋。",
  "Choose a PNG, JPEG, or WebP photo.":
    "選擇 PNG、JPEG 或 WebP 照片。",
  "AI features are available to organization members.":
    "AI 功能供組織成員使用。",
  "Nothing to send to AI.": "沒有內容可傳送給 AI。",
  "Unknown AI task.": "未知的 AI 任務。",
  "Choose events by audit action or prefix, such as board or user.role, or * for every event.":
    "依稽核動作或前置詞選擇事件，例如 board 或 user.role，或使用 * 代表所有事件。",
});
