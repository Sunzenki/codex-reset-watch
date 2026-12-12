---
{
  "id": "gpt-6-3-astra-codex-usage-and-reset",
  "slug": "gpt-6-3-astra-codex-usage-and-reset",
  "title": "GPT-6.3 Astra 上线，哪些套餐能用到约 3 倍额度？",
  "summary": "Tibo 已确认 12 月 12 日全局重置完成。了解哪些套餐的 Astra 用量增加、购买的 credits 如何计费，以及在 Codex 和 Work 里怎样切换模型。",
  "locale": "zh-CN",
  "category": "updates",
  "publishedAt": "2026-12-12T05:59:14.000Z",
  "status": "published",
  "sources": [
    {
      "label": "OpenAI 发布 GPT-6.3 Astra",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
    },
    {
      "label": "OpenAI 对 Work 和 Codex 用量的说明",
      "url": "https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex"
    },
    {
      "label": "ChatGPT 12 月 11 日更新日志",
      "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
    },
    {
      "label": "Tibo 的重置预告",
      "url": "https://x.com/thsottiaux/status/2131494304573215049"
    },
    {
      "label": "Tibo 的完成确认帖",
      "url": "https://x.com/thsottiaux/status/2131602423676641488"
    }
  ]
}
---

OpenAI 于 12 月 11 日发布 GPT-6.3 Astra。**Plus、Pro 和包含 Work 与 Codex 用量的 Business 席位**使用新模型时，同一套餐内的可用量约为 GPT-6.2 Astra 的 **3 倍**。Tibo 随后发帖确认全局重置已完成。 [OpenAI 发布公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [Tibo 确认帖](https://x.com/thsottiaux/status/2131602423676641488)

## 约 3 倍用量怎么算

OpenAI 比较的是同一套餐下、两款模型都使用 **Standard** 速度时的套餐内用量。同样从 100% 的剩余额度开始，换用 GPT-6.3 Astra 后，这份额度通常能支持更多工作。 [OpenAI 用量说明](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)

改一行文案和重构多个模块消耗的额度差别很大，能完成的任务数也会随之变化。用完套餐额度后，如果改用另购的 credits，两款模型在 Standard 速度下的每 token 价格相同。

## 在哪里切换模型

GPT-6.3 Astra 正分批向符合条件的 Plus、Pro、Business、Enterprise 和 Edu 账号开放。模型可能先出现在 Codex，稍后才出现在 Work。 [ChatGPT 更新日志](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

- **Codex 应用**里打开模型选择器，选择 GPT-6.3 Astra。
- **Codex CLI** 里输入 `/model`。通过 ChatGPT 登录时，需要 0.177.1 或更高版本。可在终端运行 `codex --version` 查看版本。
- **ChatGPT** 里如果分为 Chat 和 Work，进入 Work 打开模型选择器。已有对话可能仍在使用 GPT-6.2 Astra，继续前可以看一下当前选中的模型。

如果两边看到的模型不同，先核对账号和工作区。套餐、席位和管理员设置也会影响可选模型。 [Work 与 Codex 使用说明](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)

切换后，可以让 Astra 参考项目里相似功能的写法和测试方式来改代码。如果客户端支持视频和音频分析，还可以上传一段报错录屏，让它找出提示音响起前界面上发生的变化。

## 这次全局重置何时确认

Tibo 预告的截止时间是美西时间 12 月 11 日晚 8 点（PST），对应北京时间 **12 月 12 日 12:00**。他在 **12:09** 发帖确认重置已完成，实际执行时刻未公布。 [重置预告](https://x.com/thsottiaux/status/2131494304573215049) · [查看本轮重置记录](/zh-CN/history/#reset-2026-12-12-global-confirmed)

要看自己还剩多少额度，打开[账号用量面板](https://chatgpt.com/codex/settings/usage)，核对当前工作区的剩余用量和下次恢复时间。各个用量窗口的读法见[额度查询指南](/zh-CN/guides/codex-usage-dashboard-and-shared-limits/)。
