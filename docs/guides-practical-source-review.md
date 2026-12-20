# 实用新稿与三语版本：本轮采编记录

2026-10-21，本地预览。四篇新选题均采用实际打开的一手资料；Tibo 系列沿用原有底稿完成全文译文，没有将翻译处理记为重新抓取 X。提交、部署状态见 [变更日志](../CHANGELOG.md)。

## 选题与读者价值

| 稿件 | 读者问题与相对原文的整理价值 | 分类 |
| --- | --- | --- |
| [GPT-5.5 迁移检查](../content/guides/zh-CN/gpt-5-5-codex-retirement-checklist.md) | 旧任务仍指定已退役模型：按登录路径分清范围，列出默认配置、代理、定时任务与脚本的检查位置，补北京时间 | 新闻动态 |
| [CLI 0.163.0 实用变化](../content/guides/zh-CN/codex-cli-0-163-practical-changes.md) | 终端用户怎样找到设置、及时纠正任务及核对粘贴/恢复问题：把发行说明按操作场景整理，保留 CLI 与桌面版本边界 | 产品更新 |
| [10 月 21 日服务降级记录](../content/guides/zh-CN/openai-2026-10-21-service-degradation.md) | 确认错误是否与这一次事件相关：组件范围、官方通报节点、UTC/北京时间，以及恢复后的任务核对方法 | 故障信息 |
| [用量面板与共享用量](../content/guides/zh-CN/codex-usage-dashboard-and-shared-limits.md) | 查自己的额度和恢复时间：给出面板及 /status 入口，区分方案窗口、共享使用、credits 和 API key | 使用指南 |

现有 Tibo 日文章按历史公告逐日归档；这四篇提供独立的迁移、版本、事故和用量查阅入口。没有把它们拆成 Tibo 新的一天，也没有拿旧版式示例改标题充数。四篇不强行添加封面，精选继续使用已有三张对应主题的图。

## 已读取的主要依据

| 官方来源 | 实际读取与末次复核 | 支持的事实及使用范围 |
| --- | --- | --- |
| [OpenAI Models](https://learn.chatgpt.com/docs/models)，含同页官方 Markdown | 本轮通过 Exa/官方页读取；末次 HTTP 复核 2026-10-21 15:43:50 UTC | GPT-5.5 于 10/14 19:00 UTC 从 ChatGPT 登录的 Codex 退役；API-key 路径不受此次调整影响；按方案与可用性选择 Sol/Luna，检查保存的设置 |
| [ChatGPT 与 Codex 更新日志](https://learn.chatgpt.com/docs/changelog) | 本轮实际打开 10 月条目，并对照独立模型页与版本发布页 | 对照退役通知及 0.163.0 更新；不从搜索摘要认定当前型号权限或价格 |
| [openai/codex 0.163.0](https://github.com/openai/codex/releases/tag/rust-v0.163.0) | 本轮两次通过 Exa 实际读取发布页，末次 2026-10-21 15:46:46 UTC；发布时间 2026-10-15 21:30:38 UTC | /config、即时 steering、恢复会话权限、Windows/WSL 剪贴板和管道输出修复。版本固定为 0.163.0，不声称所有客户端同步更新；未逐项实测 |
| [OpenAI Pricing](https://learn.chatgpt.com/docs/pricing)，含同页官方 Markdown | 末次 HTTP 复核 2026-10-21 15:43:56 UTC | 官方面板与 /status 入口；Work/Codex 共享用量；Plus/Standard Business 的五小时区间及 Pro 的当前例外；credits/API 分别核对。搜索摘要出现不同表述时，采用实际读取 FAQ 的明确范围 |
| [本次状态事件](https://status.openai.com/incidents/01M5E4G39TD1BW1QWHZG6RFA5H) | Exa 与官方页面读取；末次核对页面结构化字段为 2026-10-21 15:44:04 UTC | 事件为 resolved；通报节点为 02:26:28.282、02:48、03:28 UTC。正文按秒/分钟的实际精度显示，再加八小时换为北京时间 |
| [状态历史](https://status.openai.com/history) | 本轮从历史页打开上述具体事件 | 用于发现及确认事件入口；首页或其他事件的状态不代替这次事件记录 |

状态页在不同读取环境呈现过不同当地时刻。本文的 UTC 表格来自同一 incident 的 `published_at` 与 `to_status`，不是按截图显示的钟点猜时区。03:28 UTC 是恢复通报的发布时间；正文未将它扩写成逐账号执行时刻，也未补造根因、补偿或额度重置。

[账号用量面板](https://chatgpt.com/codex/settings/usage)是官方文档给出的用户操作入口。本轮没有登录个人账号查余额，没有购买 credits，也没有更改用户模型、订阅或机器上的 CLI 版本。操作示例属于文档说明，不包装成本站实测。

## 三种语言与日期

- 共 21 个选题：Tibo 目录及 Day 1–16，加四篇新稿。英文、简中、繁中各 21 篇，共 63 个 preview 文件，按相同 id 关联。
- 英文逐篇翻译标题、摘要、全文、来源名称与图片替代文本；保留原文预告/确认、账号反馈和机制分析的程度。繁体由 OpenCC 辅助转换，再校对配额、快取、帳號、權限、工作區、對話等用语和关键段落。
- 各语言使用自身目录内链、日历与相邻日文章。型号标识、外部原帖、原始时间、系列天数与分类不随语言改变；测试核对这些字段与来源 URL。
- Tibo 仍按太平洋系列日显示，中文标签写“美西时间/美西時間”，英文写 Pacific Time。新独立稿使用实际本地整理时间（首批为 2026-10-21 15:29:10 UTC），旧公告及事件日期写在正文，不倒填本站发布日期。普通日期时区分别为 UTC、Asia/Shanghai、Asia/Taipei。
- 全部稿件继续 preview/noindex，正式构建排除正文及清单，不输出预览稿的假发布 schema 日期。译文不补造来源检查、人工署名、账号体验或实时监控。

## 本地验证（首轮）

16 项资讯测试通过，含本批三语覆盖、事实字段、外部来源、同语言链接及第一页四分类。正式构建/SEO HTTP 检查 18 页通过，预览构建/SEO HTTP 检查 93 页通过；各语言每页八篇，实际分页为 8/8/5。浏览器布局与交互、截图记录见 [最近验收](../design-qa.md)。未提交、推送、部署或发送通知；上线前仍需复核易变来源。

## 2026-10-22 复查审计（北京时间）

本轮覆盖 63 份稿件的编译、事实字段、语言关联、外部来源 URL、正文中的数字差异、同语言内链和日期；重新审读简中系列及新稿，抽核英/繁关键段落和操作说明。日期、月份名称、4,000 万与 40 million 等数字写法差异经对照属于本地化表达，没有据此机械改译文。逐条 X 主帖与评论沿用 [Tibo 底稿](tibo-28-days-source-review.md)，未声称本轮再次全量读取 X。

本轮实际通过 Exa 搜索并打开 [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)、[API changelog](https://developers.openai.com/api/docs/changelog)，并重新读取上表 Models、Pricing、CLI 0.163.0 和具体状态事件。这些读取位于工具时钟记录的 2026-10-21 15:57:44–16:06:05 UTC 审计时段内，即北京时间跨入 10 月 22 日前后；没有用本轮审计时间覆盖原始发帖日、稿件创建时间或总目录的资料核对时间。

| 发现 | 处理与依据 |
| --- | --- |
| Day 16 只有泛化的长时缓存成本说明，缺少入口与费率条件 | 三语补 Responses API、GPT-5.6 及后续模型、`prompt_cache_options.ttl: "12h"` 配置片段、最低保留时间及 2.5 倍总写入费率；仍区分订阅产品行为，不冒充费用实测 |
| 日历统计仍有 PT 缩写；英文卡片重复 Day 前缀 | 统一可读时区标签，并兼容两种标题分隔符；保持 16/28 与 11 个功能日、7 个重置相关日 |
| 日期编译器会接受不存在的日期 | 已复现 2026-02-31 被接受；现校验真实月日、闰年和完整时钟，涵盖发布/更新、系列及更正字段 |
| 分类和分页标题缺少当前页面信息 | 共享规则生成三语分类、页码标题，静态与客户端一致；[Google 分页文档](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading)允许分页复用标题，本项属于可辨识性优化 |
| 繁中残留部分未润色表达 | 将設定、識別碼、重現、重複、回饋、逾時及用量週期等用语改为自然表达；不改型号、源链接与事实数字 |
| 手机目录展开后仍写“展开” | 改为随原生 details 状态切换三语展开/收起文案，目录跳转仍会自动收起 |

静态审计覆盖 canonical、hreflang、Article 日期、当前页 ItemList、noindex/sitemap、旧示例和非法地址 404，增加片段锚点及 srcset 检查。正式构建的文章清单为空，并抽查客户端包不含待发布稿标题/正文标记；恢复预览后为 93 页。最终命令与浏览器结果记在 [最新本地验收](../design-qa.md)。没有新增正式文章，没有改首页/历史权威 JSON。

未解决的信息缺口保持原有证据边界：Day 3 储备补发的独立完成确认、Day 15 直播完整内容及长期订阅缓存行为，本轮没有新增证明。生产响应、搜索收录及真实用户性能未在本地冒称验证。

## 2026-10-22 首次发布准备

用户已明确确认本地版并授权提交、部署及三语线上检查。63 份稿件改为 published，首次发布批次字段统一为 `2026-10-21T20:51:53Z`（北京时间 10 月 22 日 04:51:53）；此前预览字段记录的是整理时间，不能当成已公开时间。Tibo 系列日期、announcedAt 和目录 checkedAt 均保留。

本次通过 Exa 实际重新打开官方 Models、Pricing、Prompt caching、CLI 0.163.0 发布页及该具体状态事件；读取位于工具时钟 2026-10-21 20:49:22–20:50:51 UTC 记录之间。仍支持 GPT-5.5 订阅入口退役及 API key 例外、Plus/Standard Business 五小时估算与 Pro 当前例外、Work/Codex 共享用量、12h API 配置及 2.5 倍总写入费率，以及历史故障 resolved 的核心表述。状态页的本地显示时刻继续不用于倒推 UTC；既有 UTC 节点沿用前轮原始字段核验。

没有将历史 0.163.0 说成当前所有客户端的最新版本，也未把官方历史故障标记扩展为所有账号当前正常。X 系列仍按底稿的核对时点归档，未补造全量重抓或未证实的储备到账、直播与长期缓存结论。上线前正式构建和 93 页本地 SEO/HTTP 已通过；生产 SHA 与页面结果以变更日志中的本次部署证据为准。

首次发布及后续列表/分类 SEO 增补均已部署；三语生产列表、目录、日文章及用量教程完成桌面/手机核验，正式站 93 页 SEO/HTTP 检查通过。当前公开稿件为 63 份 published；上方 preview 与“未部署”描述保留为对应审计阶段的历史记录，当前发布证据见 [变更日志](../CHANGELOG.md)。未进行 Google 实际收录或真实用户性能验收。

## 2026-10-29 API 赠额、Pro 200 过渡与 CLI 发行版

- **选题与增量**：面向正在核对 Codex/Work 用量的订阅者，拆分 API 赠额与订阅额度，说明 Pro 200 旧额度的期限和资格；面向 CLI 用户归纳当前稳定版对工作流有用的变化。已有用量教程只描述一般计费路径，增加两篇新稿的内链及 API 赠额排除范围；旧 CLI 文章记录 0.163.0 的特定变更，新版有独立变化。
- **实际读取**：2026-10-29 约 08:25–08:38 UTC 在 Chrome 查看 [OpenAIDevs](https://x.com/OpenAIDevs)、[ChatGPT](https://x.com/ChatGPT)、[OpenAI](https://x.com/OpenAI) 的可见主页；打开 [API 赠额官方指南](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)、[Pro 套餐说明](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)、[Work/Codex 用量说明](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-work-and-codex)及 [Codex 0.165.0 发行说明](https://github.com/openai/codex/releases/tag/rust-v0.165.0)。也检查状态总览、Business 更新及 API 更新日志；状态总览不能证明每个用户无问题。
- **证据边界**：官方 API 文档列出七天、同邮箱、双重 owner、金额、周期与 API key Codex 排除；未实际领取或修改账户。Pro 200 旧额度保留至 10 月 29 日，官方未给切换时刻或降幅，不能写已发生、午夜或减半。官方用量页仍明确 Pro 没有五小时限制，保留旧教程相关表述。0.165.0 在核对时标为最新稳定版，实验性 API 与客户端功能分开；未实际安装或声称实测。
- **版本与链接**：Pro 帮助页显示两天前更新；CLI GitHub 发行页标示 10 月 27 日，API/短信文档按上述读取时间确认。三语摘要、表格、资格、排除范围与内链逐项对照；发布及检查状态见变更日志。

## 2026-10-30 Pro 200 文章更正

2026-10-29 17:13–17:18 UTC 重新读取 [Tibo Day 25](https://x.com/thsottiaux/status/2115850175868727621) 与[更新后的 Pro 套餐说明](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)。OpenAI 已取消此前 9 月 29 日邮件宣布的 Pro 200 降额；此前高额度不变，较低额度翻倍并与之统一，现有订阅自动调整。上方 10 月 29 日的核验记录是当时资料的历史快照，不是现行规则。

原三语文章的标题、摘要和正文此前把 10 月 29 日后的降额写为预期规则；本轮保留 URL 和首次发布时间，更新内容并填写更正记录。用量指南的旧过渡链接改为取消降额后的说明；不把套餐额度、重置及订阅 API 赠额混为一谈。详情、验证及发布状态见系列底稿和变更日志。

## 2026-11-26 GPT-6.2 用量计算修正与储备补偿

- 11 月 26 日约 04:57–05:00 UTC 在 Chrome 读取并复查 [Tibo 原帖](https://x.com/thsottiaux/status/2125784147889393806)、可见回复及作者近期回复。X 帖子 ID 的时间戳为 02:50:10.673 UTC，对应 Chrome 显示的 UTC+8 10:50。原帖称 GPT-6.2 Astra 和 Sol 的套餐用量少计已修正，过去用量不会补收差额，其他模型未受影响。40% 和 25% 是相较上周触达用量上限的速度对比。
- Tibo 宣布 Go、Plus、Pro 和 Business 各获一次补偿储备。核对时仅有预告，发放时间及有效期未公布，新增历史以发帖时间归档。[OpenAI 重置说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)支持桌面和网页查询入口及储备使用机制。
- 读者可据三语资讯判断用量变化、资格和查询路径。本站把这一轮作为独立事件登记，提交及生产核验见变更日志。

- 同日约 07:57 UTC 在 Chrome 核对 [Tibo 到账确认帖](https://x.com/thsottiaux/status/2125853628250599730)，原文为 “Banked reset is online”。帖子 ID 的时间戳为 07:26:16.082 UTC，Chrome 显示 UTC+8 15:26。报道将此时刻标为发帖确认时间。适用套餐取自先前预告，有效期以账号显示为准。

## 2026-12-01 共享额度与 Business 年底权益

- 12 月 1 日（UTC+8）复核 [OpenAI 共享额度说明](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits)、[OpenAI 支持团队的公开答复](https://community.openai.com/t/feedback-on-the-new-shared-usage-quota-between-chatgpt-and-codex-please-bring-back-separate-limits/1422570)，并在 Chrome 查看 [Tibo 的试点公告](https://x.com/thsottiaux/status/2125284868414394550)。试点帖发布时间为 11 月 24 日 17:46 UTC（UTC+8 为 11 月 25 日 01:46）。帮助中心只给出 12 月起扩大开放，支持答复明确已切换账号的 Thinking 与 Codex 共用额度，尚未切换的账号继续使用各自限额。普通 Instant 对话不计入共享额度。
- 复核 [Business 模型与用量限制](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)、[Work 与 Codex 的速度选项](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)、[重置规则](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex) 和 [Tibo 的 Business 公告](https://x.com/thsottiaux/status/2125299248782778588)。公告发于 11 月 24 日 18:43 UTC（UTC+8 为 11 月 25 日 02:43）。Fast 优惠与符合创建日期的工作区周额度优惠均到 12 月 31 日。说明中心将 Business 储备称为 11 月 24 日活动，其到期时间从账号入账起算七天。该期限与本站已记录的 11 月 26 日 GPT-6.2 补偿分开表述。
- 原额度查询指南保留首发日期，依据 [官方用量与计费说明](https://learn.chatgpt.com/docs/pricing)、[额外 credits 说明](https://help.openai.com/en/articles/12642688-using-credits-for-flexible-usage-in-chatgpt-personal-plans) 及上述资料更新。新增三语新闻互链与用量操作入口，所有入口按官方帮助文档核验，未作账号级切换或兑换实测。

## 2026-12-12 GPT-6.3 Astra 用量与全局重置

- 面向想切换 Astra、核对剩余额度的 Codex 用户。站内已有共享额度与用量面板指南，另有 GPT-6.2 补偿储备报道。本篇说明约三倍用量的比较条件、分批开放和 CLI 版本，并把当天全局重置的预告截止与公开确认时间列在一起。
- 12 月 12 日约 05:49–05:50 UTC 在 Chrome 核对 Tibo 的[重置预告](https://x.com/thsottiaux/status/2131494304573215049)、[完成确认](https://x.com/thsottiaux/status/2131602423676641488)、可见回复和近期帖子。预告发于 12 月 11 日 21:00 UTC，所说的当日 20:00 PST 对应 12 月 12 日 04:00 UTC。确认帖发于 04:09 UTC，精确时间由帖子 ID 换算并与页面显示的分钟核对。两帖均未公布后台执行时间、适用套餐或重置窗口。
- 同期核对 OpenAI [12 月 11 日发布公告](https://openai.com/index/introducing-gpt-6-3-astra/)、[Work 和 Codex 帮助文档](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)及 [ChatGPT 更新日志](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)。约三倍适用于同一套餐、Standard 速度下的套餐内用量，比较对象是 GPT-6.2 Astra。另核对 [Codex CLI 发布记录](https://github.com/openai/codex/releases)与[产品更新日志](https://learn.chatgpt.com/docs/changelog)。使用 ChatGPT 登录 CLI 的最低版本取自帮助文档，未做账号用量对比实测。
- 05:57–05:58 UTC 复查发布公告、帮助中心、ChatGPT 更新日志和[用量面板说明](https://learn.chatgpt.com/docs/pricing)。Standard 速度下，另购 credits 的两款模型每 token 价格相同。分批开放的账号范围与套餐内用量对比的范围分别列出。

## 2026-12-15 Chat 与 Work 合并期间的重置反馈

- 12 月 1 日的共享额度说明介绍了早期试点。本次单独报道合并后的界面变化和不同账号的重置反馈，帮助用户核对自己的额度、窗口和恢复时间。精选顺序不变。
- Chrome 核对了 [Tibo 主帖](https://x.com/thsottiaux/status/2132540349994438860)、[作者跟帖](https://x.com/thsottiaux/status/2132540379354513494)、[ChatGPT 公告](https://x.com/ChatGPT/status/2132537083780825269)及相关回复。主帖发于 12 月 14 日 18:16 UTC（UTC+8 为 12 月 15 日 02:16），由帖子 ID 换算并与 X 显示核对。Pro 先行，Plus 和 Business 后续分批开放。另查 [ChatGPT 更新日志](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)、[合并说明](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)和[重置说明](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)，未找到每个账号合并时必定重置的承诺。
- [宝玉](https://x.com/dotey/status/2132594896355705027)和[马里奥](https://x.com/itsMarioJJ/status/2132664682385408081)报告额度恢复，[相宁](https://x.com/xiangning0/status/2132657795518640459)报告界面已合并而用量未重置。只引用账号反馈，不采信由此推断的发放条件、范围或因果关系。未进行账号实测。

## 2026-12-20 Skydive 体验、额度重置与查询指南

- [Tibo 转发](https://x.com/thsottiaux/status/2134161957360218387)与 [ChatGPT 公告](https://x.com/ChatGPT/status/2134029835479499198)均已通过 Chrome 查阅。Windows 用户最关心入口和体验时长。按 [活动条款](https://help.openai.com/en/articles/20001753-skydive-holiday-promo)及[桌面操作指南](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows)区分 Plus 与 Business Standard 的活动时长、Pro 与 Premium 的常规计量，换算 2027 年 1 月 2 日 10:00 PST 为 18:00 UTC（北京、台北为 1 月 3 日 02:00）。用首次使用日期举例，说明第二次刷新能否赶上活动结束。
- 原用量指南偏重查询，另写[重置机制](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)解释先用储备后遇全局重置时的余额、周期及历史。例子为规则演算。另查 [Codex 套餐说明](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)，补入个人方案 Analytics、Top chats 范围及 CLI 兑换路径。未在真实账号上消耗额度或兑换储备。
- 复核[共享用量](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)与[合并说明](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)，补齐 Instant 适用条件和不同席位的限制。按 [Business 最新条款](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)修正工作区创建日期上限并说明 Fast 期限，区分已过期的 11 月活动与当前 Skydive 体验。旧文保留首发日期。

## 2026-12-20 旧文复核

- 给仍在用旧设置的读者核对 [GPT-5.5 的替代型号](https://learn.chatgpt.com/docs/models)、[合并后的模型入口](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)、[CLI 版本与套餐用量](https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt)和 [Pro 周额度、速度档位](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)。保留当时的发布与调整说明，补充今天应看哪个入口，合并界面不作为重置证据。
- [API 赠额操作说明](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions)与[开发者文档](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)均说明了更换接收组织的时机。先说明余额损失、续费和重新关联限制，再给出操作步骤。没有在真实账户解绑、兑换或操作账单。
- 对照 [dot 短信文档](https://learn.chatgpt.com/docs/dots/channels)、[账号切换说明](https://help.openai.com/en/articles/20001068-using-multiple-chatgpt-accounts-on-web-and-mobile)与[储备记录范围](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)，更新系列目录和日文章的地区、后续到账与查询提示。区分原帖时间、站长确认和目前可见的 30 天历史。保留首发日期、链接、系列日与原始事件证据，不新增选题。
