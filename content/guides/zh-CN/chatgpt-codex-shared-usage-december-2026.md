---
{
  "id": "chatgpt-codex-shared-usage-december-2026",
  "slug": "chatgpt-codex-shared-usage-december-2026",
  "title": "12 月起 ChatGPT 与 Codex 共享额度，怎么确认已切换",
  "summary": "新规则分批覆盖 Plus、Pro 和 Business。看哪些用量会合并，以及如何在用量设置确认自己的账号状态。",
  "locale": "zh-CN",
  "category": "news",
  "publishedAt": "2026-11-30T16:22:06.000Z",
  "status": "published",
  "featuredOrder": 1,
  "cover": "/images/guides-shared-usage.webp",
  "bannerCover": "/images/guides-shared-usage-banner.webp",
  "coverAlt": "对话框和终端图标指向同一条用量条。",
  "coverWidth": 1500,
  "coverHeight": 600,
  "sources": [
    {
      "label": "OpenAI 帮助中心：ChatGPT 与 Codex 共享额度",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits"
    },
    {
      "label": "OpenAI 支持团队的试点说明",
      "url": "https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570"
    },
    {
      "label": "Tibo 的 Chat 与 Work 合并试点公告",
      "url": "https://x.com/thsottiaux/status/2125284868414394550"
    }
  ]
}
---

OpenAI 从 2026 年 12 月起，为 **Plus、Pro 和 Business** 分批开放 ChatGPT 与 Codex 共享额度。此前，Tibo 已于 11 月 25 日（UTC+8）宣布向少量 Pro 用户试推整合后的 Chat 和 Work 体验。实际切换进度以自己的账号或工作区为准。[OpenAI 的共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits) · [Tibo 的试点公告](https://x.com/thsottiaux/status/2125284868414394550)

## 切换后，哪些用量会一起算

已切换的账号里，**ChatGPT Thinking 和 Codex 消耗同一份额度**。普通 Instant 对话不扣这份额度。用量按 token 计，具体消耗随模型和任务变化。OpenAI 支持团队同时说明，尚未切换的账号继续使用各自独立的 ChatGPT 和 Codex 限额。[OpenAI 支持团队的答复](https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570)

比如下午用 Thinking 做资料分析，晚上再用 Codex 改代码。账号切换后，两项任务都计入同一份用量。安排下一项任务时，直接看面板上还能用多少、何时恢复，比数自己发了几条消息更有用。

## 怎么看自己的账号是否切换

1. 登录 ChatGPT，切到你实际运行 Codex 任务的账号或 Business 工作区。
2. 打开 **设置 → 用量**。OpenAI 说明，切换后这里会显示合并后的剩余额度和恢复时间。如果仍显示各自独立的限额，就按当前面板安排任务。
3. 达到上限后，先确认是哪项额度用完、多久恢复，再看套餐是否提供 credits 等继续使用的选项。

网页版面板、CLI `/status` 和可用储备的查询入口见[额度查询指南](/zh-CN/guides/codex-usage-dashboard-and-shared-limits/)。
