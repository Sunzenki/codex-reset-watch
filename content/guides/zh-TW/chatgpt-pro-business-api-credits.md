---
{
  "id": "chatgpt-pro-business-api-credits",
  "slug": "chatgpt-pro-business-api-credits",
  "title": "ChatGPT Pro 與 Business 贈送 API credits：資格、金額與使用限制",
  "summary": "核對 Pro 與 Business 的 API 贈額、入帳時間與適用範圍。更換接收組織前，先看剩餘贈額和續訂日。",
  "locale": "zh-TW",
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
      "label": "OpenAI 贈額入帳與更換組織步驟",
      "url": "https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions"
    }
  ],
  "corrections": [
    {
      "date": "2026-12-20T04:54:37.000Z",
      "text": "原文稱更換組織須聯絡支援。OpenAI 現已提供自行更換流程，並說明解除連結後的餘額損失與等待期。"
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

[OpenAI 的訂閱權益](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)允許符合條件的付費 ChatGPT Pro 與 Business 使用者，為自己擁有的 API 組織領取 credits。宣傳中的**每月最高 500 美元不代表每位訂閱者都能領取 500 美元**。

| 訂閱 | 每月 API credits |
| --- | --- |
| Pro 100 / 200 / 500 美元方案 | 分別為 100 / 200 / 500 美元 |
| Business Standard | 每個付費 Standard 席位 20 美元 |
| Business Premium | 每個付費 Premium 席位 100 美元 |

Business 贈額由工作區共享，每月每個工作區上限 500 美元。一次預付年費的 Business 工作區會一次收到全年贈額，並在年度帳單週期結束時到期，年週期上限為 6,000 美元。首次發放依目前帳單週期剩餘時間按比例計算；未使用的贈額在帳單週期結束時到期，不會結轉。後續發放以訂閱和權益仍符合條件為前提。

## 誰能領取，入口在哪裡

付費訂閱須已持續生效至少七天，免費試用和贈送訂閱不符合條件。領取者既要擁有 Pro 訂閱或 Business 工作區，也要擁有接收贈額的 API 組織；ChatGPT 與 API 帳戶須使用相同電子郵件。Free、Go、Plus 和 Enterprise 不適用這項權益。領取人也須具備 API 組織的帳單管理權限。剛變更 Pro 等級時，若付款平台建立了新訂閱，七天就要從新訂閱生效時算起。開放範圍也和地區與帳號批次有關。

Pro 使用者開啟 ChatGPT **設定 → 帳單**，Business 擁有者進入工作區帳單設定或 Admin Console。也可以從 API Platform 的 Billing 開始。找到 **API credits benefit**，核對組織名稱、ID 與金額再確認。使用有效贈額不必事先新增 API 付款方式。

領取後，在 API Platform 選擇剛才連結的組織，開啟 **Billing → Credit grants** 核對入帳。假設每月可領 100 美元，首次領取時帳單週期已過一半，這期約能拿到 50 美元。權益仍有效、訂閱符合資格且連結未變時，續訂會自動發放下一期贈額。[領取與查帳說明](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)

## 如何讓另一個組織領取下期贈額

**解除連結會立即清除本期未用的贈額。** 贈額無法轉移，另購的 API credits 不受影響。本期只要已發過贈額，即使用完了，雙方也要等本期結束才能重新連結。預付年費的 Business 可能得等到年度續訂日。[OpenAI 更換組織說明](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions)

1. 先查續訂日與舊組織的 Credit grants。若已續訂，新一期贈額可能已發給舊組織，這時解除連結要等到下一期才能換。
2. 確認自己擁有新組織且能管理帳單。決定更換後，在續訂前從帳單頁的 **API credits benefit** 選擇 **Cancel benefit**，保留 ChatGPT 訂閱。
3. 續訂後盡快重新領取，選擇新組織並核對 ID。新贈額會按當期剩餘時間計算。

## API 贈額與 Codex 用量是兩回事

贈額可涵蓋符合條件的 API Platform 用量，例如 Responses、Agents、影像生成和內建工具。**它不支援透過 API key 使用 Codex，也不會增加 ChatGPT 或登入狀態下 Codex 的用量限制。**這與購買用於合資格用量的 credits 不同，參見[用量指南](/zh-TW/guides/codex-usage-dashboard-and-shared-limits/)。

免費 API credits 先於已購買的 API credits 消耗。免費餘額用完後，若有已購餘額會繼續使用；若沒有餘額，API 請求會回傳 HTTP 429 和 `credit_balance_exhausted`。使用前應核對所選組織與餘額。這是訂閱權益，不是一次額度重置。
