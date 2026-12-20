---
{
  "id": "gpt-6-3-astra-codex-usage-and-reset",
  "slug": "gpt-6-3-astra-codex-usage-and-reset",
  "title": "GPT-6.3 Astra 上線，哪些方案享有約 3 倍用量？",
  "summary": "查看 Standard 速度下約 3 倍方案用量的適用條件，了解合併後的 ChatGPT、獨立 Work 和 Codex 如何切換 Astra。",
  "locale": "zh-TW",
  "category": "updates",
  "publishedAt": "2026-12-12T05:59:14.000Z",
  "status": "published",
  "sources": [
    {
      "label": "OpenAI 發布 GPT-6.3 Astra",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
    },
    {
      "label": "OpenAI 的 Work 與 Codex 用量說明",
      "url": "https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt"
    },
    {
      "label": "ChatGPT 12 月 11 日更新紀錄",
      "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
    },
    {
      "label": "Tibo 的重置預告",
      "url": "https://x.com/thsottiaux/status/2131494304573215049"
    },
    {
      "label": "Tibo 的完成確認貼文",
      "url": "https://x.com/thsottiaux/status/2131602423676641488"
    },
    {
      "label": "OpenAI 合併介面與推理選項",
      "url": "https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt"
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

OpenAI 於 12 月 11 日推出 GPT-6.3 Astra。**Plus、Pro 和Business Standard、Premium 席次**使用新模型時，同一方案內的可用量約為 GPT-6.2 Astra 的 **3 倍**。Tibo 隨後發文確認全域重置已完成。 [OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [Tibo 確認貼文](https://x.com/thsottiaux/status/2131602423676641488)

## 約 3 倍用量怎麼算

OpenAI 比較的是同一方案下，兩款模型都使用 **Standard** 速度時的方案內用量。同樣從 100% 的剩餘額度開始，換用 GPT-6.3 Astra 後，這份額度通常能支應更多工作。 [OpenAI 用量說明](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt)

修改一行文字和重構多個模組消耗的額度差異很大，能完成的任務數也會跟著變動。用完方案額度後，如果改用另購的 credits，兩款模型在 Standard 速度下每個 token 的價格相同。

## 在哪裡切換模型

推出時，OpenAI 分批向符合資格的 Plus、Pro、Business、Enterprise 和 Edu 帳號開放 GPT-6.3 Astra。現在請先看聊天介面是否已合併。 [ChatGPT 更新紀錄](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

- 在 **Codex 應用程式**開啟模型選單，選擇 GPT-6.3 Astra。
- 在 **Codex CLI** 輸入 `/model`。透過 ChatGPT 登入時，需要 0.177.1 或更新版本。可在終端機執行 `codex --version` 查看版本。
- **Chat 與 Work 已合併**時，開啟模型選單，點選滑桿上方的模型名稱，選擇 GPT-6.3 Astra。Plus 可選 Light 或 Medium，Pro 還能選 Pro。Business 依工作區提供的選項為準。
- **仍有獨立的 Work 分頁**時，進入 Work，選 Default 後在滑桿上方切換模型。繼續舊對話前請先核對模型名稱。

滑桿調整的是推理強度。想加快回應，可在[模型選單](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)點選閃電圖示。GPT-6.3 Astra 在支援的帳號可用 **Fast**，不提供 Ultrafast。

如果兩邊看到的模型不同，先核對帳號和工作區。方案、席位與管理員設定也會影響可選的模型。 [Work 與 Codex 使用說明](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt)

切換後，可以請 Astra 參考專案裡類似功能的寫法和測試方式來修改程式碼。如果用戶端支援影片和音訊分析，還可以上傳一段出現錯誤的螢幕錄影，請它找出提示音響起前畫面上有什麼變化。

## 這次全域重置何時確認

Tibo 預告的截止時間是美西時間 12 月 11 日晚間 8 點（PST），換算為台北時間是 **12 月 12 日 12:00**。他在 **12:09** 發文確認重置已完成，實際執行時間未公布。 [重置預告](https://x.com/thsottiaux/status/2131494304573215049) · [查看這次的重置紀錄](/zh-TW/history/#reset-2026-12-12-global-confirmed)

想知道自己還剩多少額度，請開啟[帳號用量面板](https://chatgpt.com/codex/settings/usage)，核對目前工作區的剩餘用量與下次恢復時間。各個用量時段的判讀方式見[額度查詢指南](/zh-TW/guides/codex-usage-dashboard-and-shared-limits/)。
