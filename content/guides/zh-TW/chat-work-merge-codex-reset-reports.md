---
{
  "id": "chat-work-merge-codex-reset-reports",
  "slug": "chat-work-merge-codex-reset-reports",
  "title": "Chat 和 Work 合併後，Codex 額度會自動重置嗎？",
  "summary": "部分使用者回報額度已恢復，也有人合併後仍看到原本的用量。從新版 ChatGPT 的用量頁面確認自己還有多少額度。",
  "locale": "zh-TW",
  "category": "updates",
  "publishedAt": "2026-12-15T05:34:09.000Z",
  "status": "published",
  "sources": [
    {
      "label": "Tibo 的合併公告",
      "url": "https://x.com/thsottiaux/status/2132540349994438860"
    },
    {
      "label": "Tibo 說明開放順序",
      "url": "https://x.com/thsottiaux/status/2132540379354513494"
    },
    {
      "label": "OpenAI 的合併與用量說明",
      "url": "https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt"
    },
    {
      "label": "OpenAI 的重置說明",
      "url": "https://help.openai.com/en/articles/20001498-how-resets-work-in-codex"
    },
    {
      "label": "寶玉的用量回報",
      "url": "https://x.com/dotey/status/2132594896355705027"
    },
    {
      "label": "馬里奧的用量回報",
      "url": "https://x.com/itsMarioJJ/status/2132664682385408081"
    },
    {
      "label": "相寧的用量回報",
      "url": "https://x.com/xiangning0/status/2132657795518640459"
    },
    {
      "label": "OpenAI 合併範圍與工具說明",
      "url": "https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt"
    }
  ],
  "corrections": [
    {
      "date": "2026-12-20T04:54:37.000Z",
      "text": "依最新說明文件更新各方案的合併進度。單憑介面變動無法判定帳號已重置。"
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

**Chat 和 Work 兩個分頁合併了，額度卻沒變？** 12 月 15 日，已有使用者回報 Codex 額度自動恢復，也有人看到新介面後仍未重置。Tibo 公布了分批合併的安排，未承諾每個帳號切換時都會重置。[Tibo 原文](https://x.com/thsottiaux/status/2132540349994438860)

## 這次合併改了什麼

[ChatGPT 公告](https://x.com/ChatGPT/status/2132537083780825269)和[Tibo 的回覆](https://x.com/thsottiaux/status/2132540379354513494)當時宣布從 Pro 開始分批合併。依[最新適用範圍](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt)，Pro 和符合資格的自助訂購 Business 工作區已合併。Plus 正在網頁、手機與桌面版逐步開放。符合資格的 Enterprise 工作區可由擁有者選擇加入測試並分配權限。

在已啟用共用額度的帳號裡，Instant 文字聊天不會扣這份額度。例如，你先請 ChatGPT 摘要一份報告，再請它做成簡報。如果第二步自動切換到較高的推理強度，這一步就會和 Codex 一起消耗共用額度。[OpenAI 合併說明](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)

做完簡報想繼續一般問答，可在下則訊息前把推理滑桿調回 **Instant**。若有 **設定 → 一般 → Higher Intelligence**，關閉後可避免自動切換至較高推理強度，Chat 和 Work 仍維持合併。選擇模型的步驟請見 [GPT-6.3 Astra 指南](/zh-TW/guides/gpt-6-3-astra-codex-usage-and-reset/)。

## 有人重置了，為什麼我還沒有

[寶玉](https://x.com/dotey/status/2132594896355705027)和[馬里奧](https://x.com/itsMarioJJ/status/2132664682385408081)都回報自己的額度已重置。[相寧](https://x.com/xiangning0/status/2132657795518640459)則表示，Chat 和 Work 已經合併，額度卻沒有恢復。目前無法從這些回報判斷重置的觸發條件或適用範圍。

OpenAI 將直接恢復指定帳號額度的操作稱為自動重置，也叫全域重置。它無須手動兌換，也不會增加儲備重置次數。看到儲備數量沒變時，仍要查看剩餘額度。[OpenAI 重置說明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)

## 到哪裡確認

1. 切到平常使用 Codex 的帳號和工作區，開啟 **設定 → 用量**，查看剩餘比例和下次恢復時間。網頁版也可以直接開啟[用量面板](https://chatgpt.com/codex/settings/usage)。
2. 已共用額度的 **Pro 和 Business Premium** 看每週額度。**Plus 和 Business Standard** 要同時看 5 小時時段和每週額度。5 小時額度恢復後，每週額度仍可能用完。
3. 如果沒記下切換前的用量，單看目前的百分比無法判斷是否額外重置過。安排下一項工作時，以用量頁面目前顯示的數字為準。

更多查詢方式見[額度查詢指南](/zh-TW/guides/codex-usage-dashboard-and-shared-limits/)。
