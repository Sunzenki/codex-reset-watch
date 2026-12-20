---
{
  "id": "codex-usage-dashboard-and-shared-limits",
  "slug": "codex-usage-dashboard-and-shared-limits",
  "title": "Codex 配額在哪裡看？用 Analytics 查個別對話的用量",
  "summary": "從用量面板和 CLI 查餘額，用 Top chats 找出用量較高的對話，分清方案配額、儲備重置與 credits。",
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
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI：Codex 儲備重置說明",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI：額外 credits 說明",
      "url": "https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans"
    },
    {
      "label": "OpenAI 的 Codex 用量與分析指南",
      "url": "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"
    }
  ],
  "updatedAt": "2026-12-20T04:32:31.000Z",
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

Plus 和 Business Standard 要同時查看五小時與每週配額。其中一項恢復時，另一項仍可能用盡。Pro 100、200、500 和 Business Premium 的共用配額按週計算。

## 用 Analytics 找出用量較高的對話

個人方案使用者可以在 ChatGPT 桌面版選取 **Codex → Settings → Usage & billing → Analytics**。先把圖表日期調到想查的那一天，再依照問題選擇檢視方式。[OpenAI 用量分析指南](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)

- **Credits history** 按產品查看這段期間用了多少 credits。
- **Usage history → By model** 按模型查看用量，涵蓋方案配額與 credits。
- 若有 **Top chats**，按 **Credits used** 排序，展開對話查看模型、推理強度和速度模式（如有）。

例如，週一開始的對話到了週五還在用。即使圖表只選週五，Top chats 仍會顯示整段對話的累計值，包含子代理的工作。這裡只列出這台裝置上的近期對話，不能把各列加總當成整個帳號當天的用量。

## 哪些操作可能用同一份配額

ChatGPT Work 和 Codex 原先已共用配額，本機訊息與雲端任務也計入方案用量。自 2026 年 12 月起，OpenAI 分批向 Plus、Pro 和 Business 開放 [ChatGPT 與 Codex 共用配額](/zh-TW/guides/chatgpt-codex-shared-usage-december-2026/)。帳戶切換後，Thinking 的用量也會影響 Codex 剩下的配額。一般 Instant 對話不會扣這份配額。過渡期間，請以自己帳戶的用量面板為準。[OpenAI 共用配額說明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

比較任務消耗前，記下模型、速度模式和任務範圍，也確認這段時間是否有其他任務使用同一份配額。推理強度、上下文、工具和快取都會影響消耗量。

## 配額用完後的四種路徑

| 方式 | 在哪裡查 |
| --- | --- |
| 等待方案配額恢復 | 在**用量**面板找出已用完的週期，查看它的恢復時間。 |
| 使用儲備重置 | 在桌面版開啟**用量與帳單 → 用量限制重置 → 可用**，查看涵蓋範圍與到期時間。**歷史紀錄**可區分已收到和已使用。 |
| 使用額外購買的 credits | 確認方案支援的功能、帳戶或工作區餘額，以及管理員設定。用完方案內含配額後，符合條件的功能可以繼續使用 credits。 |
| 使用 API key 執行本機任務 | 確認 API 專案權限、用量上限和帳單。使用自己的金鑰送出的請求會按 API 費率個別計費。 |

在 Codex CLI 輸入 `/usage`，選取 **Redeem reset** 即可使用儲備。若沒有這個選項，可改用網頁版或桌面版。確認前查看到期時間與涵蓋範圍，兌換後重新核對恢復時間。全域重置不會列入儲備紀錄，詳見[重置機制與兌換門檻](/zh-TW/guides/codex-global-and-banked-resets/)。[OpenAI 操作說明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

訂閱附帶的 [API credits](/zh-TW/guides/chatgpt-pro-business-api-credits/) 是另一項權益：不能增加登入狀態下的 Codex 限制，也不能用於透過 API key 使用 Codex。Pro 200 使用者還可查看[取消降額後的額度說明](/zh-TW/guides/pro-200-grandfathered-allowance-october-2026/)。

## 為下一次比較留下可用記錄

用同一類小任務觀察一段時間：保留開始與結束的用量截圖、模型、速度檔位和同時執行的任務。不要為了比較而反覆重跑昂貴任務，也無需貼出 API key 或完整私人對話。

如果連線失敗或服務出錯，請記下時間和錯誤訊息，對照 [OpenAI 服務狀態歷史](https://status.openai.com/history)查看當時受影響的元件。
