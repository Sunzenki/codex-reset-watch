---
{
  "id": "codex-usage-dashboard-and-shared-limits",
  "slug": "codex-usage-dashboard-and-shared-limits",
  "title": "Codex 额度在哪里看：窗口、共享用量与额外 credits",
  "summary": "在网页或 CLI 查看 Codex 剩余额度和恢复时间，分清共享用量、储备重置、额外 credits 与 API 计费。",
  "locale": "zh-CN",
  "category": "tutorials",
  "publishedAt": "2026-10-21T20:51:53Z",
  "status": "published",
  "sources": [
    {
      "label": "OpenAI：用量、套餐与共享额度说明",
      "url": "https://learn.chatgpt.com/docs/pricing"
    },
    {
      "label": "Codex：账号用量面板",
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
      "label": "OpenAI：ChatGPT 与 Codex 共享额度",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits"
    },
    {
      "label": "OpenAI：Codex 储备重置说明",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI：额外 credits 说明",
      "url": "https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans"
    }
  ],
  "updatedAt": "2026-11-30T16:22:06.000Z",
  "featuredOrder": 2,
  "cover": "/images/guides-usage-dashboard.webp",
  "bannerCover": "/images/guides-usage-dashboard-banner.webp",
  "coverAlt": "放大镜下是一条用量条，旁边放着怀表。",
  "coverWidth": 1500,
  "coverHeight": 600
}
---

想知道 Codex 还能用多少、何时恢复，可以打开[账号用量面板](https://chatgpt.com/codex/settings/usage)，或在正在使用的 Codex CLI 会话里输入 `/status`。ChatGPT 的 **设置 → 用量** 会显示所选账号或工作区的限额。要查储备重置，桌面端从 **设置 → 用量与账单** 进入。[OpenAI 用量说明](https://learn.chatgpt.com/docs/pricing)

## 先核对账号、窗口和时区

确认登录的是实际运行任务的账号及工作区，再记录页面显示的窗口名称、剩余量和恢复时间。截图要保留时间与时区，方便前后对照；不要只截一个百分比。

按 OpenAI 用量说明，Plus 和 Business Standard 有五小时窗口，Pro 目前没有五小时限制。如果面板同时显示五小时和每周两个窗口，就分别看剩余量和恢复时间。两个窗口可能在不同时间用完或恢复。

## 哪些操作可能用同一份额度

ChatGPT Work 和 Codex 原本就共享用量，本地消息与云端任务也计入套餐。自 2026 年 12 月起，OpenAI 分批向 Plus、Pro 和 Business 开放 [ChatGPT 与 Codex 共享额度](/zh-CN/guides/chatgpt-codex-shared-usage-december-2026/)。账号切换后，Thinking 的用量也会影响 Codex 的剩余额度。普通 Instant 对话不扣这份额度。过渡期间，以自己账号的用量面板为准。[OpenAI 共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits)

比较任务消耗前，记下模型、速度档位和任务范围，也看看这段时间是否有别的任务在用同一份额度。推理强度、上下文、工具和缓存都会影响消耗。

## 额度用完后的四种路径

| 路径 | 在哪里查 |
| --- | --- |
| 等待套餐窗口恢复 | 在**用量**面板找出用完的窗口，查看它的恢复时间。 |
| 使用储备重置 | 桌面端打开**用量与账单 → 用量限制重置 → 可用**，查看覆盖范围和到期时间。**历史记录**能区分已收到与已使用。 |
| 使用额外购买的 credits | 核对套餐支持的功能、账号或工作区余额及管理员设置。用完套餐内额度后，符合条件的功能可以继续用 credits。 |
| 使用 API key 运行本地任务 | 核对 API 项目的权限、限额和账单。使用自己密钥发出的请求按 API 费率单独计费。 |

收到的储备会留在账号里，使用时才恢复覆盖的额度。可以先在**可用**列表看有效期，使用后回到用量面板核对更新后的恢复时间。[OpenAI 的储备重置说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

订阅附带的 [API credits](/zh-CN/guides/chatgpt-pro-business-api-credits/) 是另一项权益：不能增加登录状态下的 Codex 限制，也不能用于通过 API key 使用 Codex。Pro 200 用户还可查看[取消降额后的额度说明](/zh-CN/guides/pro-200-grandfathered-allowance-october-2026/)。

## 为下一次比较留下可用记录

用同一类小任务观察一段时间：保留开始与结束的用量截图、模型、速度档位和同时运行的任务。不要为了比较而反复重跑昂贵任务，也无需贴出 API key 或完整私人对话。

如果出现的是连接失败或服务报错，接着按[具体状态事件](/zh-CN/guides/openai-2026-10-21-service-degradation/)中的组件与时间排查。把用量记录和错误原文放在一起，比单看“今天掉得快”更容易找到原因。
