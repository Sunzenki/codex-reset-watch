---
{
  "id": "codex-usage-dashboard-and-shared-limits",
  "slug": "codex-usage-dashboard-and-shared-limits",
  "title": "Codex 配額在哪裡看：用量週期、共享用量與額外 credits",
  "summary": "在網頁或 CLI 查看 Codex 剩餘配額與恢復時間，分清共用配額、儲備重置、額外 credits 與 API 計費。",
  "locale": "zh-TW",
  "category": "tutorials",
  "publishedAt": "2026-10-21T20:51:53Z",
  "status": "published",
  "sources": [
    {
      "label": "OpenAI：用量、方案與共享配額說明",
      "url": "https://learn.chatgpt.com/docs/pricing"
    },
    {
      "label": "Codex：帳號用量面板",
      "url": "https://chatgpt.com/codex/settings/usage"
    },
    {
      "label": "OpenAI: API credits for ChatGPT subscribers",
      "url": "https://developers.openai.com/api/docs/guides/chatgpt-api-credits"
    },
    {
      "label": "OpenAI: ChatGPT Pro tiers",
      "url": "https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers"
    },
    {
      "label": "OpenAI：ChatGPT 與 Codex 共用配額",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits"
    },
    {
      "label": "OpenAI：Codex 儲備重置說明",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI：額外 credits 說明",
      "url": "https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans"
    }
  ],
  "updatedAt": "2026-11-30T16:22:06.000Z",
  "featuredOrder": 2,
  "cover": "/images/guides-usage-dashboard.webp",
  "bannerCover": "/images/guides-usage-dashboard-banner.webp",
  "coverAlt": "放大鏡下是一條用量列，旁邊放著懷錶。",
  "coverWidth": 1500,
  "coverHeight": 600
}
---

想知道 Codex 還能用多少、何時恢復，可以開啟[帳戶用量面板](https://chatgpt.com/codex/settings/usage)，或在正在使用的 Codex CLI 工作階段輸入 `/status`。ChatGPT 的 **設定 → 用量** 會顯示所選帳戶或工作區的上限。要查儲備重置，請從桌面版的 **設定 → 用量與帳單** 進入。[OpenAI 用量說明](https://learn.chatgpt.com/docs/pricing)

## 先核對帳號、用量週期和時區

確認登入的是實際執行任務的帳號及工作區，再記錄頁面顯示的週期名稱、剩餘量和恢復時間。截圖要保留時間與時區，方便前後對照；不要只截一個百分比。

依 OpenAI 用量說明，Plus 和 Business Standard 有五小時週期，Pro 目前沒有五小時上限。如果面板同時顯示五小時和每週兩個週期，請分別確認剩餘量及恢復時間。兩個週期的用完時間與恢復時間可能不同。

## 哪些操作可能用同一份配額

ChatGPT Work 和 Codex 原先已共用配額，本機訊息與雲端任務也計入方案用量。自 2026 年 12 月起，OpenAI 分批向 Plus、Pro 和 Business 開放 [ChatGPT 與 Codex 共用配額](/zh-TW/guides/chatgpt-codex-shared-usage-december-2026/)。帳戶切換後，Thinking 的用量也會影響 Codex 剩下的配額。一般 Instant 對話不會扣這份配額。過渡期間，請以自己帳戶的用量面板為準。[OpenAI 共用配額說明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits)

比較任務消耗前，記下模型、速度模式和任務範圍，也確認這段時間是否有其他任務使用同一份配額。推理強度、上下文、工具和快取都會影響消耗量。

## 配額用完後的四種路徑

| 方式 | 在哪裡查 |
| --- | --- |
| 等待方案配額恢復 | 在**用量**面板找出已用完的週期，查看它的恢復時間。 |
| 使用儲備重置 | 在桌面版開啟**用量與帳單 → 用量限制重置 → 可用**，查看涵蓋範圍與到期時間。**歷史紀錄**可區分已收到和已使用。 |
| 使用額外購買的 credits | 確認方案支援的功能、帳戶或工作區餘額，以及管理員設定。用完方案內含配額後，符合條件的功能可以繼續使用 credits。 |
| 使用 API key 執行本機任務 | 確認 API 專案權限、用量上限和帳單。使用自己的金鑰送出的請求會按 API 費率個別計費。 |

收到的儲備會保留在帳戶裡，使用時才恢復涵蓋的配額。可以先到**可用**清單查看有效期限，使用後再回到用量面板核對更新後的恢復時間。[OpenAI 儲備重置說明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

訂閱附帶的 [API credits](/zh-TW/guides/chatgpt-pro-business-api-credits/) 是另一項權益：不能增加登入狀態下的 Codex 限制，也不能用於透過 API key 使用 Codex。Pro 200 使用者還可查看[取消降額後的額度說明](/zh-TW/guides/pro-200-grandfathered-allowance-october-2026/)。

## 為下一次比較留下可用記錄

用同一類小任務觀察一段時間：保留開始與結束的用量截圖、模型、速度檔位和同時執行的任務。不要為了比較而反覆重跑昂貴任務，也無需貼出 API key 或完整私人對話。

如果出現的是連線失敗或服務報錯，接著按[具體狀態事件](/zh-TW/guides/openai-2026-10-21-service-degradation/)中的元件與時間排查。把用量記錄和錯誤原文放在一起，比單看“今天掉得快”更容易找到原因。
