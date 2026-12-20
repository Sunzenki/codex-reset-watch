---
{
  "id": "chatgpt-codex-shared-usage-december-2026",
  "slug": "chatgpt-codex-shared-usage-december-2026",
  "title": "ChatGPT 与 Codex 共享额度后，哪些操作会扣用量？",
  "summary": "Instant 查网页、读文件会占用 Codex 额度吗？对照不同套餐的五小时和每周上限，确认账号是否已切换。",
  "locale": "zh-CN",
  "category": "news",
  "publishedAt": "2026-11-30T16:22:06.000Z",
  "status": "published",
  "featuredOrder": 3,
  "cover": "/images/guides-shared-usage.webp",
  "bannerCover": "/images/guides-shared-usage-banner.webp",
  "coverAlt": "对话框和终端图标指向同一条用量条。",
  "coverWidth": 1500,
  "coverHeight": 600,
  "sources": [
    {
      "label": "OpenAI 帮助中心：ChatGPT 与 Codex 共享额度",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI 支持团队的试点说明",
      "url": "https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570"
    },
    {
      "label": "Tibo 的 Chat 与 Work 合并试点公告",
      "url": "https://x.com/thsottiaux/status/2125284868414394550"
    },
    {
      "label": "OpenAI 的 Chat 与 Work 合并说明",
      "url": "https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt"
    }
  ],
  "updatedAt": "2026-12-20T04:31:56.000Z"
}
---

OpenAI 从 2026 年 12 月起，为 **Plus、Pro 和 Business** 分批开放 ChatGPT 与 Codex 共享额度。此前，Tibo 已于 11 月 25 日（UTC+8）宣布向少量 Pro 用户试推整合后的 Chat 和 Work 体验。实际切换进度以自己的账号或工作区为准。[OpenAI 的共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits) · [Tibo 的试点公告](https://x.com/thsottiaux/status/2125284868414394550)

## 切换后，哪些用量会一起算

**Instant 文字聊天**不扣共享额度。用 Instant 搜网页、询问上传文件的内容或运行 Python 也是如此。文字聊天不限次数，仍需遵守防滥用规则，文件上传和存储上限也照常适用。[OpenAI 共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

**更高强度的推理、进阶模型、语音、生成图片和 Codex** 都会扣共享额度。即使从 Instant 开始，ChatGPT 也可能根据任务自动启用更高强度的推理。比如先用 Instant 查询产品资料，再用 Thinking 分析资料，最后用 Codex 写代码，后两步就会消耗同一份额度。实际消耗取决于模型和任务处理的 token 数量。[Chat 和 Work 合并说明](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)

## 周额度还有，为什么用不了

Plus 和 Business Standard 的五小时、每周两个窗口都要有余额。比如五小时还剩 0%，本周还剩 40%，要等五小时窗口恢复才能继续用 Codex。反过来，五小时窗口恢复也不会补满周额度。Pro 100、200、500 和 Business Premium 只有共享周额度，遇到特定模型或功能的限制时，要看提示里单列的恢复时间。

## 怎么看自己的账号是否切换

1. 登录 ChatGPT，切到你实际运行 Codex 任务的账号或 Business 工作区。
2. 打开 **设置 → 用量**。OpenAI 说明，切换后这里会显示合并后的剩余额度和恢复时间。如果仍显示各自独立的限额，就按当前面板安排任务。
3. 达到上限后，先确认是哪项额度用完、多久恢复，再看套餐是否提供 credits 等继续使用的选项。

[OpenAI 支持团队](https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570)说明，尚未切换的账号仍分别计算 ChatGPT 和 Codex 限额。网页版面板、CLI `/status` 和可用储备的查询入口见[额度查询指南](/zh-CN/guides/codex-usage-dashboard-and-shared-limits/)。

如果用量面板突然恢复到 100%，还可以对照[全局重置与储备重置](/zh-CN/guides/codex-global-and-banked-resets/)查看哪些额度重新计时。
