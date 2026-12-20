---
{
  "id": "codex-usage-dashboard-and-shared-limits",
  "slug": "codex-usage-dashboard-and-shared-limits",
  "title": "Codex 额度在哪里看？用 Analytics 查到具体对话",
  "summary": "从用量面板和 CLI 查余额，用 Top chats 找出消耗较多的对话，分清套餐额度、储备重置和 credits。",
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
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI：Codex 储备重置说明",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI：额外 credits 说明",
      "url": "https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans"
    },
    {
      "label": "OpenAI 的 Codex 用量与分析指南",
      "url": "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"
    }
  ],
  "updatedAt": "2026-12-20T04:32:31.000Z",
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

Plus 和 Business Standard 要同时查看五小时和每周两个窗口。一个窗口已经恢复时，另一个仍可能用完。Pro 100、200、500 和 Business Premium 的共享额度按周计算。

## 用 Analytics 找出用量较高的对话

个人套餐用户可以在 ChatGPT 桌面端选择 **Codex → Settings → Usage & billing → Analytics**。先把图表日期调到要查的那一天，再按问题选择视图。[OpenAI 用量分析指南](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)

- **Credits history** 按产品查看这段时间花了多少 credits。
- **Usage history → By model** 按模型查看用量，涵盖套餐额度和 credits。
- 如果有 **Top chats**，点 **Credits used** 排序，展开对话查看模型、推理强度和速度档位（如有）。

例如，周一开的对话到周五还在用。即使图表只选周五，Top chats 仍显示整段对话的累计值，包括子代理的工作。它只列出这台设备上的近期对话，不能把各行相加当成当天整个账号的用量。

## 哪些操作可能用同一份额度

ChatGPT Work 和 Codex 原本就共享用量，本地消息与云端任务也计入套餐。自 2026 年 12 月起，OpenAI 分批向 Plus、Pro 和 Business 开放 [ChatGPT 与 Codex 共享额度](/zh-CN/guides/chatgpt-codex-shared-usage-december-2026/)。账号切换后，Thinking 的用量也会影响 Codex 的剩余额度。普通 Instant 对话不扣这份额度。过渡期间，以自己账号的用量面板为准。[OpenAI 共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

比较任务消耗前，记下模型、速度档位和任务范围，也看看这段时间是否有别的任务在用同一份额度。推理强度、上下文、工具和缓存都会影响消耗。

## 额度用完后的四种路径

| 路径 | 在哪里查 |
| --- | --- |
| 等待套餐窗口恢复 | 在**用量**面板找出用完的窗口，查看它的恢复时间。 |
| 使用储备重置 | 桌面端打开**用量与账单 → 用量限制重置 → 可用**，查看覆盖范围和到期时间。**历史记录**能区分已收到与已使用。 |
| 使用额外购买的 credits | 核对套餐支持的功能、账号或工作区余额及管理员设置。用完套餐内额度后，符合条件的功能可以继续用 credits。 |
| 使用 API key 运行本地任务 | 核对 API 项目的权限、限额和账单。使用自己密钥发出的请求按 API 费率单独计费。 |

要在终端使用储备，在 Codex CLI 输入 `/usage`，选择 **Redeem reset**。若没有该选项，就用网页或桌面端。确认前看清到期时间和覆盖范围，兑换后重新核对恢复时间。全局重置不会出现在储备历史中，详见[重置机制与兑换门槛](/zh-CN/guides/codex-global-and-banked-resets/)。[OpenAI 操作说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

订阅附带的 [API credits](/zh-CN/guides/chatgpt-pro-business-api-credits/) 是另一项权益：不能增加登录状态下的 Codex 限制，也不能用于通过 API key 使用 Codex。Pro 200 用户还可查看[取消降额后的额度说明](/zh-CN/guides/pro-200-grandfathered-allowance-october-2026/)。

## 为下一次比较留下可用记录

用同一类小任务观察一段时间：保留开始与结束的用量截图、模型、速度档位和同时运行的任务。不要为了比较而反复重跑昂贵任务，也无需贴出 API key 或完整私人对话。

如果遇到连接失败或服务报错，记下时间和报错原文，对照 [OpenAI 服务状态历史](https://status.openai.com/history)查看相应时段受影响的组件。
