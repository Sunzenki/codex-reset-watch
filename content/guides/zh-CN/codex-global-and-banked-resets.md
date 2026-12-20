---
{
  "id": "codex-global-and-banked-resets",
  "slug": "codex-global-and-banked-resets",
  "title": "Codex 全局重置和储备重置会叠加吗？",
  "summary": "刚用完储备就遇到全局重置，额度能加到多少？看懂兑换门槛、下次恢复时间和历史记录。",
  "locale": "zh-CN",
  "category": "tutorials",
  "publishedAt": "2026-12-20T04:33:11.000Z",
  "status": "published",
  "featuredOrder": 2,
  "cover": "/images/guides-reset-mechanics.webp",
  "bannerCover": "/images/guides-reset-mechanics-banner.webp",
  "coverAlt": "回转箭头指向用量条，信封里留着一张星标票券。",
  "coverWidth": 1500,
  "coverHeight": 600,
  "sources": [
    {
      "label": "OpenAI 的 Codex 重置规则",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI 共享额度说明",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI 的 Codex 用量与分析指南",
      "url": "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"
    }
  ]
}
---

**同一项额度最多恢复到 100%。** 假设你刚兑换了一次储备重置，随后跑任务用掉 12%，这时全局重置也覆盖了这项额度，剩余量就从 88% 回到 100%。已用的储备不会退回，没用的仍然保留，原到期时间不变。[OpenAI 重置规则](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

## 收到重置，要自己点吗

**全局重置**会自动恢复活动覆盖的账号和额度。每次范围可能不同。**储备重置**会先存入账号，收到时余额不变，你可以在有效期内选择何时兑换。如果已经看到全局重置预告，又有足够的额度继续工作，可以先等面板更新，再决定要不要动用储备。

## 一次完整的储备重置能恢复哪些额度

| 套餐或席位 | 覆盖范围 |
| --- | --- |
| Go | 月额度 |
| Plus、Business Standard | 五小时额度和周额度 |
| Pro 100、200、500 和 Business Premium | 共享周额度 |

只有低于 100% 的受覆盖额度才会重新计时。比如五小时还剩 15%，周额度刚恢复到 100%，这时兑换只会补满五小时额度，原来的周周期照常走。文件上传等独立限制不受影响。[共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

如果周额度原定周五恢复，周二重置后重新开始计算一周，下次就变成下周二。原来的周五不会再补一次，订阅扣款日也不变。请以[用量面板](/zh-CN/guides/codex-usage-dashboard-and-shared-limits/)显示的新时间为准。

## 什么时候可以兑换

- 在[网页版用量设置](https://chatgpt.com/codex/settings/usage)手动兑换时，至少一项受覆盖额度的**剩余量低于 80%**。恰好 80% 还不满足条件。
- 到期前最后 48 小时，任一受覆盖额度**低于 100%** 就能兑换。
- 桌面端另有允许助手使用储备的选项（Allow your assistant to use resets）。启用后，主要五小时或周额度的剩余量要**不超过 10%**，助手才能使用。

在 Codex CLI 输入 `/usage`，选择 **Redeem reset**，核对范围和有效期后再确认。旧版没有这个选项时，可改用网页或桌面端。

## 为什么全局重置没进历史记录

本站[重置历史](/zh-CN/history/#reset-2026-12-20-global-confirmed)记录公开消息。桌面端的 **设置 → 用量与账单 → 用量限制重置** 里，**Available** 列出可用储备，**History** 只显示最近 30 天收到和使用储备的记录。收到（Reset received）表示已存入，使用（Reset used）才表示已兑换。

全局和付费重置都不会出现在这份记录里。想确认自动重置是否生效，请核对剩余额度和下次恢复时间。手机端目前没有储备操作和历史入口。[OpenAI 查询说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
