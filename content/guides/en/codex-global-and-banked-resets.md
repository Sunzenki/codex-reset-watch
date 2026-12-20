---
{
  "id": "codex-global-and-banked-resets",
  "slug": "codex-global-and-banked-resets",
  "title": "Do global and banked Codex resets stack?",
  "summary": "What happens to your balance, saved resets and weekly refresh date when a global reset follows a banked one? Learn which entries appear in History.",
  "locale": "en",
  "category": "tutorials",
  "publishedAt": "2026-12-20T04:33:11.000Z",
  "status": "published",
  "featuredOrder": 2,
  "cover": "/images/guides-reset-mechanics.webp",
  "bannerCover": "/images/guides-reset-mechanics-banner.webp",
  "coverAlt": "A refill arrow over a usage bar and a star ticket saved in an envelope.",
  "coverWidth": 1500,
  "coverHeight": 600,
  "sources": [
    {
      "label": "How Codex resets work",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "How shared usage works",
      "url": "https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
    },
    {
      "label": "OpenAI guide to Codex usage and analytics",
      "url": "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"
    }
  ]
}
---

**The same allowance can only refill to 100%.** Say you redeem a banked reset and spend 12% on a task. If a global reset then covers that allowance, you go from 88% back to 100%. You don’t get the spent reset back. Any unused resets stay in your account with their original expiry dates. [OpenAI’s reset rules](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

## Do I need to take action?

A **global reset** applies automatically to the accounts and limits included in that offer. Coverage can vary. A **banked reset** sits in your account until you redeem it or it expires. Receiving one leaves your usage balance unchanged. If a global reset is coming and you have enough usage to keep working, check your balance again after it lands before spending a saved reset.

## What does a full banked reset cover?

| Plan or seat | Allowances covered |
| --- | --- |
| Go | Monthly |
| Plus and Business Standard | Five-hour and weekly |
| Pro 100, 200 and 500, and Business Premium | Shared weekly |

Only covered allowances below 100% restart. If you have 15% left for five hours and your week just refreshed to 100%, redeeming fills the five-hour allowance and leaves your weekly schedule alone. Separate limits such as file uploads still apply. [Shared usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

Suppose your week normally refreshes on Friday. If a reset restarts that week on Tuesday, your next refresh moves to the following Tuesday. You won’t get another refill that Friday. Your subscription billing date stays the same. Check the [usage dashboard](/guides/codex-usage-dashboard-and-shared-limits/) for the new schedule.

## When can I redeem one?

- In [Usage settings](https://chatgpt.com/codex/settings/usage), at least one covered allowance must have **less than 80% left**. Exactly 80% is too early.
- In the final 48 hours before expiry, any covered allowance **below 100%** qualifies.
- The optional desktop setting **Allow your assistant to use resets** has its own threshold. Your main five-hour or weekly allowance must have **10% or less left** for the assistant to use a reset.

In Codex CLI, enter `/usage` and choose **Redeem reset**. Check coverage and expiry before confirming. If your version lacks that option, use the web or desktop app.

## Why is a global reset missing from History?

Our [reset history](/history/#reset-2026-12-20-global-confirmed) tracks public announcements. In the desktop app, open **Settings → Usage & billing → Usage limit resets**. **Available** lists your saved resets. **History** shows the past 30 days of banked activity. “Reset received” means one was saved. “Reset used” means one was redeemed.

Global and paid resets don’t appear there. Check your remaining allowance and next refresh time to verify an automatic reset. The mobile app currently lacks reset controls and history. [OpenAI’s guide to reset history](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
