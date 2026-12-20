---
{
  "id": "chat-work-merge-codex-reset-reports",
  "slug": "chat-work-merge-codex-reset-reports",
  "title": "Chat 和 Work 合并后，Codex 额度会自动重置吗？",
  "summary": "部分用户反馈额度已恢复，也有人合并后仍看到原来的用量。看懂新版 ChatGPT 的用量面板，确认自己还有多少额度。",
  "locale": "zh-CN",
  "category": "updates",
  "publishedAt": "2026-12-15T05:34:09.000Z",
  "status": "published",
  "sources": [
    {
      "label": "Tibo 的合并公告",
      "url": "https://x.com/thsottiaux/status/2132540349994438860"
    },
    {
      "label": "Tibo 说明开放顺序",
      "url": "https://x.com/thsottiaux/status/2132540379354513494"
    },
    {
      "label": "OpenAI 的合并与用量说明",
      "url": "https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt"
    },
    {
      "label": "OpenAI 的重置说明",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "宝玉的用量反馈",
      "url": "https://x.com/dotey/status/2132594896355705027"
    },
    {
      "label": "马里奥的用量反馈",
      "url": "https://x.com/itsMarioJJ/status/2132664682385408081"
    },
    {
      "label": "相宁的用量反馈",
      "url": "https://x.com/xiangning0/status/2132657795518640459"
    },
    {
      "label": "OpenAI 合并范围及工具说明",
      "url": "https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt"
    }
  ],
  "corrections": [
    {
      "date": "2026-12-20T04:54:37.000Z",
      "text": "已按最新帮助文档更新各套餐的合并进度。界面变化不能单独证明账号发生了重置。"
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

**Chat 和 Work 两个标签合并了，额度却没变？** 12 月 15 日，已有用户反馈 Codex 额度自动恢复，也有用户看到新界面后仍未重置。Tibo 宣布了分批合并的安排，未承诺每个账号切换时都会重置。[Tibo 原帖](https://x.com/thsottiaux/status/2132540349994438860)

## 这次合并改了什么

[ChatGPT 公告](https://x.com/ChatGPT/status/2132537083780825269)和[Tibo 的跟帖](https://x.com/thsottiaux/status/2132540379354513494)当时宣布从 Pro 开始分批合并。按[最新适用范围](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt)，Pro 和符合条件的自助购买型 Business 工作区已合并。Plus 正在网页、手机和桌面端逐步开放。符合条件的 Enterprise 工作区可由所有者选择加入测试并分配权限。

在已启用共享额度的账号里，Instant 文字聊天不扣这份额度。比如，你先请 ChatGPT 概括一份报告，再请它做成幻灯片。如果第二步自动切换到更高推理强度，这一步就会和 Codex 一起消耗共享额度。[OpenAI 合并说明](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)

做完幻灯片想继续普通问答，可以在下一条消息前把推理滑块调回 **Instant**。若有 **设置 → 通用 → Higher Intelligence**，关闭它可阻止自动切换到更高推理强度，Chat 和 Work 仍保持合并。选模型的具体步骤见 [GPT-6.3 Astra 指南](/zh-CN/guides/gpt-6-3-astra-codex-usage-and-reset/)。

## 有人重置了，为什么我还没有

[宝玉](https://x.com/dotey/status/2132594896355705027)和[马里奥](https://x.com/itsMarioJJ/status/2132664682385408081)都反馈自己的额度已重置。[相宁](https://x.com/xiangning0/status/2132657795518640459)则表示，Chat 和 Work 已经合并，额度却没有恢复。目前无法从这些反馈确定重置的触发条件或覆盖范围。

OpenAI 把直接恢复指定账号额度的操作称为自动重置，也叫全局重置。它无需手动兑换，也不会增加储备重置次数。看到储备数量没变时，仍要查看剩余额度。[OpenAI 重置说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

## 到哪里确认

1. 切到平时使用 Codex 的账号和工作区，打开 **设置 → 用量**，查看剩余比例和下次恢复时间。网页版也可以直接打开[用量面板](https://chatgpt.com/codex/settings/usage)。
2. 已共享额度的 **Pro 和 Business Premium** 看周额度。**Plus 和 Business Standard** 要同时看 5 小时窗口和周额度。5 小时窗口恢复后，周额度可能仍然用完。
3. 如果没记下切换前的用量，单看现在的百分比无法判断是否额外重置过。安排下一项任务时，以面板当前显示为准。

更多查询方式见[额度查询指南](/zh-CN/guides/codex-usage-dashboard-and-shared-limits/)。
