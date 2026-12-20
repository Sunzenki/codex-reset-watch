---
{
  "id": "codex-usage-dashboard-and-shared-limits",
  "slug": "codex-usage-dashboard-and-shared-limits",
  "title": "How to check Codex limits and trace usage in Analytics",
  "summary": "Read your remaining allowance, check Top chats, and use the CLI to find a saved reset. Learn why chat totals can differ from the chart.",
  "locale": "en",
  "category": "tutorials",
  "publishedAt": "2026-10-21T20:51:53Z",
  "status": "published",
  "sources": [
    {
      "label": "OpenAI: pricing, limits and shared usage",
      "url": "https://learn.chatgpt.com/docs/pricing"
    },
    {
      "label": "Codex: account usage dashboard",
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
      "label": "OpenAI: shared ChatGPT and Codex usage",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI: how Codex resets work",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI: flexible usage credits",
      "url": "https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans"
    },
    {
      "label": "OpenAI guide to Codex usage and analytics",
      "url": "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"
    }
  ],
  "updatedAt": "2026-12-20T04:32:31.000Z",
  "cover": "/images/guides-usage-dashboard.webp",
  "bannerCover": "/images/guides-usage-dashboard-banner.webp",
  "coverAlt": "A magnifying glass over a usage meter beside a pocket watch.",
  "coverWidth": 1500,
  "coverHeight": 600
}
---

To check remaining Codex usage and reset times, open the [account usage dashboard](https://chatgpt.com/codex/settings/usage) or enter `/status` in an active Codex CLI session. In ChatGPT, **Settings → Usage** shows the limits for the selected account or workspace. On desktop, **Settings → Usage & billing** is also where you check saved resets. [OpenAI’s usage and pricing guide](https://learn.chatgpt.com/docs/pricing)

## Record the account, window and time zone

Confirm the account and workspace running the task, then record the window label, remaining amount and reset time shown. Include the timestamp and time zone in screenshots so comparisons retain their context.

On Plus and Business Standard, check both the five-hour and weekly limits. One can be empty even when the other has just refilled. Pro 100, 200 and 500 and Business Premium have a weekly shared allowance.

## Find high-usage conversations in Analytics

On a personal plan, open the ChatGPT desktop app and choose **Codex → Settings → Usage & billing → Analytics**. Set the charts to include the day you’re investigating. [OpenAI’s analytics guide](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)

- **Credits history** breaks down credit spending by product over time.
- **Usage history → By model** covers model usage across your included allowance and credits.
- If **Top chats** appears, sort by **Credits used**. Expand a chat to see its model, reasoning effort and speed when available.

A chat you started on Monday and reopened on Friday shows its lifetime total, including subagent work, even if the chart covers Friday alone. Top chats only lists recent chats on this device. Adding the rows won’t give you an account-wide daily total.

## Which work can share the allowance?

ChatGPT Work and Codex already share plan usage, including local messages and cloud tasks. Starting in December 2026, OpenAI is also moving Plus, Pro, and Business accounts to [shared usage for ChatGPT and Codex](/guides/chatgpt-codex-shared-usage-december-2026/). After an account switches, its Thinking activity can affect the usage left for Codex. Ordinary Instant chats do not draw from the shared allowance. Follow the limits displayed for your account during the rollout. [OpenAI’s shared usage explanation](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

Before comparing two tasks, record the model, speed, scope and other activity drawing from the same allowance. Reasoning, context, tools and caching affect how much each task uses.

## Options after reaching a limit

| Option | What to check |
| --- | --- |
| Wait for the allowance to reset | In **Usage**, find the window you’ve hit and check when it resets. |
| Use a banked reset | In the desktop app, go to **Usage & billing → Usage limit resets → Available**. Review what it restores and its expiry. **History** distinguishes received and used resets. |
| Use purchased credits | Check eligible features, the account or workspace balance, and any administrator limits. These credits cover eligible use after the included allowance runs out. |
| Use an API key for local work | Check your API project permissions, limits and API billing. Requests with your own key are charged at API rates. |

To redeem a saved reset in Codex CLI, enter `/usage` and select **Redeem reset**. If that option is missing, use the web or desktop app. Check expiry and coverage before confirming, then review your new refresh time. Global resets won’t appear in banked history. See [reset rules and thresholds](/guides/codex-global-and-banked-resets/) and [OpenAI’s instructions](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex).

Subscriber [API credits](/guides/chatgpt-pro-business-api-credits/) are a separate benefit: they do not increase signed-in Codex limits and cannot pay for Codex usage through API keys. Pro 200 users should also check the [canceled allowance reduction](/guides/pro-200-grandfathered-allowance-october-2026/).

## Keep a useful comparison record

Observe comparable small tasks over time. Keep before-and-after usage screenshots, model, speed setting and concurrent work. Avoid expensive repeated runs solely to measure consumption, and do not include API keys or private conversation contents in reports.

For connection failures or service errors, note the time and exact message, then check the affected components in [OpenAI’s status history](https://status.openai.com/history).
