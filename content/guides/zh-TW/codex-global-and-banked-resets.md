---
{
  "id": "codex-global-and-banked-resets",
  "slug": "codex-global-and-banked-resets",
  "title": "Codex 全域重置和儲備重置會疊加嗎？",
  "summary": "剛用完儲備就遇到全域重置，配額會增加多少？了解兌換門檻、下次恢復時間和歷史紀錄。",
  "locale": "zh-TW",
  "category": "tutorials",
  "publishedAt": "2026-12-20T04:33:11.000Z",
  "status": "published",
  "featuredOrder": 2,
  "cover": "/images/guides-reset-mechanics.webp",
  "bannerCover": "/images/guides-reset-mechanics-banner.webp",
  "coverAlt": "迴轉箭頭指向用量條，信封裡留著一張星號票券。",
  "coverWidth": 1500,
  "coverHeight": 600,
  "sources": [
    {
      "label": "OpenAI 的 Codex 重置規則",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI 共用配額說明",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI 的 Codex 用量與分析指南",
      "url": "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"
    }
  ]
}
---

**同一項配額最多恢復到 100%。** 假設你剛兌換一次儲備重置，接著執行工作用掉 12%，這時全域重置也涵蓋這項配額，餘額就從 88% 回到 100%。已用的儲備不會退回，未用的仍會保留，原到期時間不變。[OpenAI 重置規則](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

## 收到重置，需要自己按嗎

**全域重置**會自動套用到活動涵蓋的帳號和配額，每次範圍可能不同。**儲備重置**會先存入帳號，收到時餘額不變，你可以在有效期限內決定何時兌換。如果已看到全域重置預告，手上的配額又足以繼續工作，可以先等面板更新，再決定要不要用掉儲備。

## 一次完整的儲備重置能恢復哪些配額

| 方案或席次 | 涵蓋範圍 |
| --- | --- |
| Go | 每月配額 |
| Plus、Business Standard | 五小時配額與每週配額 |
| Pro 100、200、500 與 Business Premium | 共用的每週配額 |

只有低於 100% 且在涵蓋範圍內的配額才會重新起算。例如五小時還剩 15%，每週配額剛恢復到 100%，這時兌換只會補滿五小時配額，每週週期仍照原定時間計算。檔案上傳等獨立限制不受影響。[共用配額說明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

假如每週配額原定週五恢復，週二重置後重新起算一週，下次就改為下週二。原定的週五不會再補一次，訂閱扣款日也不變。請以[用量面板](/zh-TW/guides/codex-usage-dashboard-and-shared-limits/)顯示的新時間為準。

## 什麼時候可以兌換

- 在[網頁版用量設定](https://chatgpt.com/codex/settings/usage)手動兌換時，至少一項涵蓋的配額要**剩下不到 80%**。剛好 80% 還不符合條件。
- 到期前最後 48 小時，只要其中一項**低於 100%** 就能兌換。
- 桌面版另有允許助理使用儲備的選項（Allow your assistant to use resets）。啟用後，主要五小時或每週配額的餘額要**不超過 10%**，助理才能使用。

在 Codex CLI 輸入 `/usage`，選取 **Redeem reset**，核對範圍和期限再確認。舊版若沒有這個選項，可改用網頁版或桌面版。

## 為什麼歷史紀錄裡找不到全域重置

本站的[重置歷史](/zh-TW/history/#reset-2026-12-20-global-confirmed)整理公開消息。桌面版的 **設定 → 用量與帳單 → 用量限制重置** 中，**Available** 列出可用儲備，**History** 只顯示最近 30 天收到和使用儲備的紀錄。收到（Reset received）代表已存入，使用（Reset used）才代表已兌換。

全域與付費重置都不會列在這裡。想確認自動重置是否生效，請核對剩餘配額及下次恢復時間。手機版目前無法操作儲備或查看歷史紀錄。[OpenAI 查詢說明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
