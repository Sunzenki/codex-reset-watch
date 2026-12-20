---
{
  "id": "tibo-day-04",
  "slug": "tibo-day-04-steering-ultrafast",
  "title": "Tibo's Day 4｜任务可即时转向，GPT-6.1 Sol 推出 Ultrafast",
  "summary": "Steering 更快响应执行中的新要求；Ultrafast 同日向 API、Codex 与 Work 推出，套餐是否可用仍需分别确认。",
  "locale": "zh-CN",
  "category": "updates",
  "publishedAt": "2026-10-21T20:51:53Z",
  "status": "published",
  "seriesId": "tibo-28-days",
  "seriesDay": 4,
  "seriesKinds": [
    "feature"
  ],
  "announcedAt": "2026-10-08T19:15:14Z",
  "sources": [
    {
      "label": "Tibo：Day 4 与 @OpenAIDevs 的 Ultrafast 公告引用",
      "url": "https://x.com/thsottiaux/status/2108275041276420573"
    },
    {
      "label": "评论：Ultrafast 可用套餐疑问",
      "url": "https://x.com/kimmonismus/status/2108276204759347310"
    },
    {
      "label": "OpenAI Pro 速度与套餐",
      "url": "https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers"
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

任务已经开始，却发现修改范围不对或漏了一条约束，及时补充要求能减少无效工作。[Day 4 更新](https://x.com/thsottiaux/status/2108275041276420573)针对这一过程：Tibo 称 steering 已改为即时响应，模型可以更快接收任务中途的方向调整。

## Steering 影响正在进行的任务

例如，模型正在改多个文件时，可以补充“先只处理登录页”，或纠正它对需求的理解。这是对原帖所述交互的使用举例；已经完成的文件修改或外部动作，仍要另行检查。

这项更新和[Day 14 的编辑旧消息](/zh-CN/guides/tibo-day-14-edit-messages/)解决不同问题：steering 在执行途中补充方向，编辑旧消息则回到此前的提示位置。

## Ultrafast 的比较对象与适用范围

同帖引用 @OpenAIDevs 的公告：GPT-6.1 Sol Ultrafast 当日开始向 API、Codex 和 ChatGPT Work 推出。官方给出的速度宣称是最高达到 **Sol Standard 的 8 倍**，完整任务仍会受到工具执行和工作负载影响。

12 月再看 [Pro 各档的速度选项](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)，GPT-6.1 Sol 的 Ultrafast 仅列在 **Pro 500** 下。Pro 200 的 Ultrafast 适用于 GPT-6.2 Sol Work（Codex 里叫 GPT-6.2 Sol）。Pro 100 不含 Ultrafast，另购 credits 也不会解锁。

用 GPT-6.1 Sol 时，还要看用量成本。Ultrafast 消耗套餐额度的费率是 Standard 的 8 倍，消耗另购 credits 的费率是 6 倍。这里的倍率说的是用量，和公告里的最高提速是两个指标。
