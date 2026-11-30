---
{
  "id": "codex-usage-dashboard-and-shared-limits",
  "slug": "codex-usage-dashboard-and-shared-limits",
  "title": "Check Codex limits: windows, shared usage and extra credits",
  "summary": "Find remaining usage and reset times on the web or in the CLI. Check shared limits, banked resets, extra credits, and API billing for your account.",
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
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits"
    },
    {
      "label": "OpenAI: how Codex resets work",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "OpenAI: flexible usage credits",
      "url": "https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans"
    }
  ],
  "updatedAt": "2026-11-30T16:22:06.000Z",
  "featuredOrder": 2,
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

OpenAI’s pricing guide describes five-hour windows for Plus and Business Standard and says that Pro plans currently have no five-hour limit. If you see both a five-hour and a weekly window, check both. They can reach their limits and reset at different times.

## Which work can share the allowance?

ChatGPT Work and Codex already share plan usage, including local messages and cloud tasks. Starting in December 2026, OpenAI is also moving Plus, Pro, and Business accounts to [shared usage for ChatGPT and Codex](/guides/chatgpt-codex-shared-usage-december-2026/). After an account switches, its Thinking activity can affect the usage left for Codex. Ordinary Instant chats do not draw from the shared allowance. Follow the limits displayed for your account during the rollout. [OpenAI’s shared usage explanation](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits)

Before comparing two tasks, record the model, speed, scope and other activity drawing from the same allowance. Reasoning, context, tools and caching affect how much each task uses.

## Options after reaching a limit

| Option | What to check |
| --- | --- |
| Wait for the allowance to reset | In **Usage**, find the window you’ve hit and check when it resets. |
| Use a banked reset | In the desktop app, go to **Usage & billing → Usage limit resets → Available**. Review what it restores and its expiry. **History** distinguishes received and used resets. |
| Use purchased credits | Check eligible features, the account or workspace balance, and any administrator limits. These credits cover eligible use after the included allowance runs out. |
| Use an API key for local work | Check your API project permissions, limits and API billing. Requests with your own key are charged at API rates. |

A received reset stays available until you redeem it or it expires. After redemption, check the dashboard for the updated reset times. [OpenAI’s reset guide](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

Subscriber [API credits](/guides/chatgpt-pro-business-api-credits/) are a separate benefit: they do not increase signed-in Codex limits and cannot pay for Codex usage through API keys. Pro 200 users should also check the [canceled allowance reduction](/guides/pro-200-grandfathered-allowance-october-2026/).

## Keep a useful comparison record

Observe comparable small tasks over time. Keep before-and-after usage screenshots, model, speed setting and concurrent work. Avoid expensive repeated runs solely to measure consumption, and do not include API keys or private conversation contents in reports.

For connection failures or service errors, compare components and timestamps with a [specific status incident](/guides/openai-2026-10-21-service-degradation/). Usage records plus the exact error are more useful than a remaining percentage alone.
