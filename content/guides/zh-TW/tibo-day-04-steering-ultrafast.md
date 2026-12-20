---
{
  "id": "tibo-day-04",
  "slug": "tibo-day-04-steering-ultrafast",
  "title": "Tibo's Day 4｜任務可即時轉向，GPT-6.1 Sol 推出 Ultrafast",
  "summary": "Steering 更快響應執行中的新要求；Ultrafast 同日向 API、Codex 與 Work 推出，方案是否可用仍需分別確認。",
  "locale": "zh-TW",
  "category": "updates",
  "publishedAt": "2026-10-21T20:51:53Z",
  "status": "published",
  "seriesId": "tibo-28-days",
  "seriesDay": 4,
  "seriesKinds": [
    "feature"
  ],
  "announcedAt": "2026-10-08T19:15:14Z",
  "sources": [
    {
      "label": "Tibo：Day 4 與 @OpenAIDevs 的 Ultrafast 公告引用",
      "url": "https://x.com/thsottiaux/status/2108275041276420573"
    },
    {
      "label": "評論：Ultrafast 可用方案疑問",
      "url": "https://x.com/kimmonismus/status/2108276204759347310"
    },
    {
      "label": "OpenAI Pro 速度與方案",
      "url": "https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers"
    }
  ],
  "updatedAt": "2026-12-20T04:54:37.000Z"
}
---

任務已經開始，卻發現修改範圍不對或漏了一條約束，及時補充要求能減少無效工作。[Day 4 更新](https://x.com/thsottiaux/status/2108275041276420573)針對這一過程：Tibo 稱 steering 已改為即時響應，模型可以更快接收任務中途的方向調整。

## Steering 影響正在進行的任務

例如，模型正在改多個檔案時，可以補充“先只處理登入頁”，或糾正它對需求的理解。這是對原貼文所述互動的使用舉例；已經完成的檔案修改或外部動作，仍要另行檢查。

這項更新和[Day 14 的編輯舊訊息](/zh-TW/guides/tibo-day-14-edit-messages/)解決不同問題：steering 在執行途中補充方向，編輯舊訊息則回到此前的提示位置。

## Ultrafast 的比較對象與適用範圍

同帖引用 @OpenAIDevs 的公告：GPT-6.1 Sol Ultrafast 當日開始向 API、Codex 和 ChatGPT Work 推出。官方給出的速度宣稱是最高達到 **Sol Standard 的 8 倍**，完整任務仍會受到工具執行和工作負載影響。

依 12 月的 [Pro 方案速度選項](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)，GPT-6.1 Sol 的 Ultrafast 僅列在 **Pro 500** 下。Pro 200 的 Ultrafast 適用於 GPT-6.2 Sol Work（Codex 中稱為 GPT-6.2 Sol）。Pro 100 不含 Ultrafast，另購 credits 也無法解鎖。

使用 GPT-6.1 Sol 時也要留意用量。Ultrafast 消耗方案配額的費率為 Standard 的 8 倍，使用另購 credits 的費率為 6 倍。這些倍率是用量成本，與公告中的最高加速幅度是兩個指標。
