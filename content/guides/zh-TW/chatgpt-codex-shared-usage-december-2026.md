---
{
  "id": "chatgpt-codex-shared-usage-december-2026",
  "slug": "chatgpt-codex-shared-usage-december-2026",
  "title": "12 月起 ChatGPT 與 Codex 共用配額，怎麼確認已切換",
  "summary": "新規則分批開放給 Plus、Pro 和 Business。了解哪些用量會合併，以及如何在用量設定確認自己的帳戶狀態。",
  "locale": "zh-TW",
  "category": "news",
  "publishedAt": "2026-11-30T16:22:06.000Z",
  "status": "published",
  "featuredOrder": 1,
  "cover": "/images/guides-shared-usage.webp",
  "bannerCover": "/images/guides-shared-usage-banner.webp",
  "coverAlt": "對話框和終端機圖示指向同一條用量列。",
  "coverWidth": 1500,
  "coverHeight": 600,
  "sources": [
    {
      "label": "OpenAI 說明中心：ChatGPT 與 Codex 共用配額",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits"
    },
    {
      "label": "OpenAI 支援團隊的試行說明",
      "url": "https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570"
    },
    {
      "label": "Tibo 的 Chat 與 Work 整合試行公告",
      "url": "https://x.com/thsottiaux/status/2125284868414394550"
    }
  ]
}
---

OpenAI 自 2026 年 12 月起，向 **Plus、Pro 和 Business** 分批開放 ChatGPT 與 Codex 共用配額。Tibo 先前已於 11 月 25 日（UTC+8）宣布，少數 Pro 使用者會先收到整合後的 Chat 與 Work 體驗。實際切換進度以自己的帳戶或工作區為準。[OpenAI 共用配額說明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits) · [Tibo 的試行公告](https://x.com/thsottiaux/status/2125284868414394550)

## 切換後，哪些用量會一起計算

帳戶切換後，**ChatGPT Thinking 和 Codex 會消耗同一份配額**。一般 Instant 對話不會扣這份配額。用量以 token 計算，消耗量會隨模型與任務而異。OpenAI 支援團隊也說明，尚未切換的帳戶會繼續使用彼此獨立的 ChatGPT 與 Codex 用量上限。[OpenAI 支援團隊的說明](https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570)

例如下午用 Thinking 分析資料，晚上再用 Codex 修改程式。切換後，兩項任務都會計入同一份用量。安排接下來的工作時，可直接查看還剩多少配額、何時恢復。

## 怎麼確認自己的帳戶是否切換

1. 登入 ChatGPT，切到實際執行 Codex 任務的帳戶或 Business 工作區。
2. 開啟 **設定 → 用量**。OpenAI 說明，切換後這裡會顯示合併後的剩餘配額及重置時間。如果還是看到各自獨立的用量上限，就依目前面板安排工作。
3. 達到上限後，先確認是哪項配額用完、何時恢復，再看方案是否提供 credits 等繼續使用的選項。

網頁版面板、CLI `/status` 和可用儲備的查詢入口見[配額查詢指南](/zh-TW/guides/codex-usage-dashboard-and-shared-limits/)。
