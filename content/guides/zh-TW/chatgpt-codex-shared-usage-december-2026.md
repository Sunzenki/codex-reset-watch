---
{
  "id": "chatgpt-codex-shared-usage-december-2026",
  "slug": "chatgpt-codex-shared-usage-december-2026",
  "title": "ChatGPT 與 Codex 共用配額後，哪些操作會扣用量？",
  "summary": "用 Instant 查網頁、讀檔案會占用 Codex 配額嗎？對照各方案的五小時和每週上限，確認帳號是否已切換。",
  "locale": "zh-TW",
  "category": "news",
  "publishedAt": "2026-11-30T16:22:06.000Z",
  "status": "published",
  "featuredOrder": 3,
  "cover": "/images/guides-shared-usage.webp",
  "bannerCover": "/images/guides-shared-usage-banner.webp",
  "coverAlt": "對話框和終端機圖示指向同一條用量列。",
  "coverWidth": 1500,
  "coverHeight": 600,
  "sources": [
    {
      "label": "OpenAI 說明中心：ChatGPT 與 Codex 共用配額",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI 支援團隊的試行說明",
      "url": "https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570"
    },
    {
      "label": "Tibo 的 Chat 與 Work 整合試行公告",
      "url": "https://x.com/thsottiaux/status/2125284868414394550"
    },
    {
      "label": "OpenAI 的 Chat 與 Work 合併說明",
      "url": "https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt"
    }
  ],
  "updatedAt": "2026-12-20T04:31:56.000Z"
}
---

OpenAI 自 2026 年 12 月起，向 **Plus、Pro 和 Business** 分批開放 ChatGPT 與 Codex 共用配額。Tibo 先前已於 11 月 25 日（UTC+8）宣布，少數 Pro 使用者會先收到整合後的 Chat 與 Work 體驗。實際切換進度以自己的帳戶或工作區為準。[OpenAI 共用配額說明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits) · [Tibo 的試行公告](https://x.com/thsottiaux/status/2125284868414394550)

## 切換後，哪些用量會一起計算

**Instant 文字對話**不會扣共用配額。用 Instant 搜尋網頁、詢問上傳檔案的內容或執行 Python 也一樣。文字對話不限次數，仍受防濫用規範約束，檔案上傳和儲存空間上限也照常適用。[OpenAI 共用配額說明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

**較高強度的推理、進階模型、語音、產生圖片和 Codex** 都會扣共用配額。即使從 Instant 開始，ChatGPT 也可能依工作內容自動使用較高強度的推理。假設先用 Instant 查產品資料，再用 Thinking 分析資料，最後用 Codex 寫程式，後兩步就會動用同一份配額。實際用量取決於模型和工作處理的 token 數量。[Chat 與 Work 合併說明](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)

## 每週配額還有，為何無法繼續使用

Plus 和 Business Standard 的五小時與每週配額都要有餘額。例如五小時剩 0%，本週還有 40%，仍要等五小時配額恢復才能繼續用 Codex。反過來，五小時配額恢復也不會補滿每週配額。Pro 100、200、500 和 Business Premium 只有共用的每週配額，遇到特定模型或功能限制時，請查看提示中列出的恢復時間。

## 怎麼確認自己的帳戶是否切換

1. 登入 ChatGPT，切到實際執行 Codex 任務的帳戶或 Business 工作區。
2. 開啟 **設定 → 用量**。OpenAI 說明，切換後這裡會顯示合併後的剩餘配額及重置時間。如果還是看到各自獨立的用量上限，就依目前面板安排工作。
3. 達到上限後，先確認是哪項配額用完、何時恢復，再看方案是否提供 credits 等繼續使用的選項。

[OpenAI 支援團隊](https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570)說明，尚未切換的帳號仍分開計算 ChatGPT 和 Codex 配額。網頁版面板、CLI `/status` 和可用儲備的查詢入口見[配額查詢指南](/zh-TW/guides/codex-usage-dashboard-and-shared-limits/)。

若用量面板突然恢復到 100%，可以對照[全域重置與儲備重置](/zh-TW/guides/codex-global-and-banked-resets/)查看哪些配額重新起算。
