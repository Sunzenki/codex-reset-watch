---
{
  "id": "chatgpt-pro-business-api-credits",
  "slug": "chatgpt-pro-business-api-credits",
  "title": "ChatGPT Pro and Business API credits: eligibility, amounts and limits",
  "summary": "Check the grant amount, eligibility and expiry for Pro and Business. Find out when to switch API organizations and what happens to unused credits.",
  "locale": "en",
  "category": "updates",
  "publishedAt": "2026-10-29T08:38:44.182Z",
  "status": "published",
  "sources": [
    {
      "label": "OpenAI: API credits for ChatGPT subscribers",
      "url": "https://developers.openai.com/api/docs/guides/chatgpt-api-credits"
    },
    {
      "label": "OpenAI Developers: announcement",
      "url": "https://x.com/OpenAIDevs/status/2115583698074755078"
    },
    {
      "label": "OpenAI guide to grants and switching organizations",
      "url": "https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions"
    }
  ],
  "corrections": [
    {
      "date": "2026-12-20T04:54:37.000Z",
      "text": "The earlier article directed readers to support. OpenAI now documents self-service switching, forfeiture of unused grants and the waiting period."
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

[OpenAI’s subscriber benefit](https://developers.openai.com/api/docs/guides/chatgpt-api-credits) lets eligible paid ChatGPT Pro and Business subscribers claim API credits for an API organization they own. The advertised maximum of **$500 per month is not the amount every subscriber receives**.

| Subscription | Monthly API credits |
| --- | --- |
| Pro $100 / $200 / $500 | $100 / $200 / $500 respectively |
| Business Standard | $20 per paid Standard seat |
| Business Premium | $100 per paid Premium seat |

Business credits are pooled and capped at $500 per workspace per month. For Business subscriptions paid annually upfront, the full year’s grant is issued together and expires at the end of the annual billing cycle; the annual cap is $6,000. The first grant is prorated for the time remaining in the current billing cycle. Unused credits expire at the end of that cycle and do not roll over. Renewals continue only while the subscription and benefit remain eligible.

## Who can claim and where

The paid subscription must have been active for at least seven days; trials and complimentary subscriptions do not qualify. You must own both the Pro subscription or Business workspace and the receiving API organization, using the same email for ChatGPT and the API account. Free, Go, Plus and Enterprise are not eligible for this benefit. You also need billing permissions for the API organization. If switching Pro tiers created a new subscription with your payment provider, count seven days from its verified start. Availability also depends on country and rollout.

For Pro, open ChatGPT **Settings → Billing**. Business owners can use workspace billing or the Admin Console. You can also start in API Platform Billing. Find **API credits benefit** and confirm the organization name, ID and amount. Active grants work without adding an API payment method.

Select the linked organization in API Platform and check **Billing → Credit grants**. Claim a $100 monthly benefit halfway through the cycle and the first grant will be about $50. Grants renew automatically while the link, eligibility and benefit remain active. [How to check your grant](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)

## How to switch organizations at renewal

**Unlinking immediately forfeits unused promotional credits.** You can’t transfer them. Purchased API credits remain intact. If a grant was issued, both sides must wait until its period ends to link again, even if you’ve spent it all. For prepaid annual Business plans, that can mean waiting until annual renewal. [OpenAI’s switching instructions](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions)

1. Check your renewal date and the old organization’s Credit grants. If a renewal grant has already posted, the switch must wait another cycle.
2. Verify that you own the new organization and can manage its billing. If you decide to switch, choose **Cancel benefit** under **API credits benefit** in Billing before renewal. Keep the ChatGPT subscription active.
3. Claim promptly after renewal, selecting the new organization and checking its ID. The new grant is prorated for the time left.

## API credits are separate from Codex allowance

The grant covers eligible API Platform usage such as Responses, Agents, image generation and built-in tools. **It does not support Codex usage authenticated with an API key, and does not increase ChatGPT or signed-in Codex usage limits.** Those are different from purchased credits for eligible usage; see the [usage guide](/guides/codex-usage-dashboard-and-shared-limits/).

Free API credits are used before purchased API credits. If the free balance runs out, requests may use a purchased API balance; if no credits remain, the API returns HTTP 429 with `credit_balance_exhausted`. Check your linked organization and balances before sending requests. This is an account benefit, not a reset.
