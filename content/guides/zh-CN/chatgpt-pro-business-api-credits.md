---
{
  "id": "chatgpt-pro-business-api-credits",
  "slug": "chatgpt-pro-business-api-credits",
  "title": "ChatGPT Pro 和 Business 赠送 API credits：资格、金额与使用限制",
  "summary": "核对 Pro 和 Business 的 API 赠额、到账时间和适用范围。更换接收组织前，先看剩余赠额和续费日。",
  "locale": "zh-CN",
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
      "label": "OpenAI 赠额到账与更换组织步骤",
      "url": "https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions"
    }
  ],
  "corrections": [
    {
      "date": "2026-12-20T04:54:37.000Z",
      "text": "原文称更换组织需要联系支持。OpenAI 现已提供自行更换流程，并明确了解绑后的余额损失与等待期。"
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

[OpenAI 的订阅权益](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)允许符合条件的付费 ChatGPT Pro 和 Business 用户，为自己拥有的 API 组织领取 credits。宣传中的**每月最高 500 美元不是每位订阅者都能领取 500 美元**。

| 订阅 | 每月 API credits |
| --- | --- |
| Pro 100 / 200 / 500 美元档 | 分别为 100 / 200 / 500 美元 |
| Business Standard | 每个付费 Standard 席位 20 美元 |
| Business Premium | 每个付费 Premium 席位 100 美元 |

Business 赠额由工作区共享，每月每个工作区上限 500 美元。一次性预付年费的 Business 工作区会一次收到全年赠额，并在年度账单周期结束时过期，年周期上限为 6,000 美元。首次发放按当前账单周期剩余时间折算；未使用的赠额在账单周期结束时过期，不结转。后续发放以订阅和权益仍符合条件为前提。

## 谁能领取，入口在哪里

付费订阅须已持续生效至少七天，免费试用和赠送订阅不符合条件。领取人既要拥有 Pro 订阅或 Business 工作区，也要拥有接收赠额的 API 组织；ChatGPT 与 API 账号须使用相同邮箱。Free、Go、Plus 和 Enterprise 不适用这项权益。领取人还要有 API 组织的账单管理权限。刚换过 Pro 档位时，若付款平台建立了新订阅，七天要从新订阅的生效时间算起。开放范围也与地区和账号批次有关。

Pro 用户打开 ChatGPT **设置 → 账单**，Business 所有者进入工作区账单设置或 Admin Console。也可以从 API Platform 的 Billing 开始。找到 **API credits benefit**，核对组织名称、ID 和金额再确认。使用有效赠额无需预先添加 API 付款方式。

领取后，在 API Platform 选中刚才关联的组织，打开 **Billing → Credit grants** 核对到账。比如每月可领 100 美元，首次领取时账单周期已过一半，这期约能拿到 50 美元。权益仍有效、订阅符合条件且关联未变时，续费会自动发放下一期赠额。[领取与核账说明](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)

## 怎样把下期赠额换到另一个组织

**解除关联会立即清除本期未用赠额。** 赠额无法转移，另购的 API credits 不受影响。本期只要已发过赠额，即使用完了，双方也要等本期结束才能重新关联。预付年费的 Business 可能要等到年度续费日。[OpenAI 更换组织说明](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions)

1. 先查续费日和旧组织的 Credit grants。若已续费，新一期赠额可能已发给旧组织，此时解绑要等到下一期才能换。
2. 确认自己拥有新组织并能管理账单。决定换到新组织后，在续费前从账单页的 **API credits benefit** 选择 **Cancel benefit**，保留 ChatGPT 订阅。
3. 续费后尽快重新领取，选择新组织并核对 ID。新赠额按当期剩余时间折算。

## API 赠额与 Codex 用量是两回事

赠额可覆盖符合条件的 API Platform 用量，例如 Responses、Agents、图像生成和内置工具。**它不支持通过 API key 使用 Codex，也不会增加 ChatGPT 或登录状态下 Codex 的用量限制。**这与购买用于合资格用量的 credits 不同，参见[用量指南](/zh-CN/guides/codex-usage-dashboard-and-shared-limits/)。

免费 API credits 先于已购买的 API credits 消耗。免费余额用完后，若有已购余额会继续使用；若没有余额，API 请求会返回 HTTP 429 和 `credit_balance_exhausted`。使用前应核对所选组织与余额。这是订阅权益，不是一次额度重置。
