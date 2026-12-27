/*
 * Oil Book 首页复刻 · 数据
 *
 * 这里的条目文字、封面图与品牌素材都来自原站 https://book.oiloil.org/ ，
 * 版权归原作者所有，仅用于本地复刻学习；对外发布前请替换为你自己的内容。
 * 封面图直接引用原站地址，未做本地拷贝。
 */

// 原站地址：图片从这里加载，未复刻的页面（文章页、列表页、英文版）也链接到这里
const SITE = "https://book.oiloil.org";

// 时间线里的 kind：guide = 实战指南，blog = 博客，curated = 精选收录
const ENTRIES = [
  {
    date: "2026-12-15",
    kind: "blog",
    href: "/blog/oil-write-guide",
    fresh: true,
    pro: false,
    cover: "/assets/issues/oil-write-guide/cover-sm.webp?v=afad2b",
    title: "Oil Book 里的文章是怎么写的？如何更好地让 AI 协助写作？",
    excerpt:
      "让 AI 写完再人工改稿，叙事逻辑和传达方向常常和你想的不一致，改起来反而更费劲。这篇文章讲清楚 Oil Book 里的文章是怎么写出来的，我如何用开源 Skill oil-write 通过采访和复述减少 AI 味儿，以及轻量文案场景下什么时候改用 oil-tone。",
  },
  {
    date: "2026-12-12",
    kind: "blog",
    href: "/blog/ai-video-automation-framework",
    fresh: true,
    pro: false,
    cover: "/assets/issues/ai-video-automation-framework/cover-sm.webp?v=29a13d",
    title: "我的纯 AI 视频创作工作流",
    excerpt:
      "为什么越来越多的人开始用 AI 写代码做视频，代码做视频的原理和优势，以及我的视频 Bot「蟹Bro」每天从选题、写稿、配音、分镜、渲染、检查到发布和复盘的完整流程。",
  },
  {
    date: "2026-12-10",
    kind: "guide",
    href: "/articles/ux-fundamentals-and-principles",
    fresh: false,
    pro: true,
    cover: "/assets/course-art/ux-fundamentals-and-principles-sm.webp?v=faf483",
    title: "UX 设计的常用原则",
    excerpt:
      "从日常软件「符不符合使用直觉」聊起，按一次操作的先后顺序，结合设置开关、支付按钮、定价页、AI 生图、Gmail 撤销发送等可交互案例，认识心智模型、希克定律、费茨定律等常用 UX 原则。",
  },
  {
    date: "2026-12-10",
    kind: "blog",
    href: "/blog/nano-banana-3",
    fresh: false,
    pro: false,
    cover: "/assets/issues/nano-banana-3/cover-sm.webp?v=648c58",
    title: "Nano Banana 3 效果实测：更有趣的能力",
    excerpt:
      "时隔九个半月大版本更新，实测 Nano Banana 3 与 GPT Image 2.6 在网页界面、真实人像、动漫插画三类场景的生图表现，并分享六个多图层拆解交互案例的设计思路与真实提示词。",
  },
  {
    date: "2026-12-10",
    kind: "blog",
    href: "/blog/orca-one-person-ai-team",
    fresh: false,
    pro: false,
    cover: "/assets/issues/orca-one-person-ai-team/cover-sm.webp?v=9c4b60",
    title: "我的一人 AI 团队：用 Orca 同时管研发、运维和增长",
    excerpt:
      "继《从 0 到 1 上手 Orca》之后，展示我电脑里真实在跑的一人 AI 团队：为什么选本地 Bot 而不是 Grokbot 这类云端 Agent，如何靠产品负责人加独立工作树 Worker 并行开发和还技术债，运维、增长、社媒、视频、开源和日常杂务怎么拆成独立岗位，以及持久化待办、内置预览、手机端体验与真实的 Token 代价。",
  },
  {
    date: "2026-12-09",
    kind: "guide",
    href: "/articles/complex-project-ai-efficiency",
    fresh: false,
    pro: true,
    cover: "/assets/course-art/complex-project-ai-efficiency-sm.webp?v=07018c",
    title: "如何在复杂项目里用 AI 高效开发",
    excerpt:
      "复盘复杂软件双端长期迭代实战：怎样通过四层测试与构建缓存优化缩短等待时间、用真实指标和统一日志让问题可见、用模块边界与等价验收安全重构、用棘轮基线和自动化门禁替代文档叮嘱，以及如何隔离目录与配置硬件跑顺多路并行开发。",
  },
  {
    date: "2026-12-06",
    kind: "guide",
    href: "/articles/self-media-100k-review",
    fresh: false,
    pro: true,
    cover: "/assets/course-art/self-media-100k-review-sm.webp?v=178649",
    title: "全网十万粉自媒体复盘",
    excerpt:
      "从小红书起步到全网破十万粉（小红书 3.5 万、B 站 2.8 万、抖音 1.8 万、X 1.2 万、视频号 6,700，YouTube 超过 1,000），复盘五个平台的真实差异与限流解法、如何拥有源源不断的选题、内容系统与自动化分发，以及商单与自研产品取舍和长期创作心态。",
  },
  {
    date: "2026-12-03",
    kind: "guide",
    href: "/articles/orca-from-scratch",
    fresh: false,
    pro: true,
    cover: "/assets/course-art/orca-from-scratch-sm.webp?v=8de638",
    title: "从 0 到 1 上手多 Agent 协作工具 Orca",
    excerpt:
      "面向想用多 Agent 并行干活与搭建常驻 AI 员工的 Orca 完整上手指南：先带大家认全界面、建出第一个工作区与并行子话题，再拆解 orca-cli 与 orchestration 双 Skill 分工，手把手建起常驻 Bots 并分清面板、三种工作形式与定时预检，最后补充免费手机端、旧任务批量迁移以及多 Agent CLI 接入与 Chat 界面原理。",
  },
];

// 原站首屏之外还有多少条更早内容；复刻版未内置这些条目，这个数字只用于「展开更早内容」按钮的文案
const OLDER_COUNT = 53;

// 搜索弹窗打开时默认展示的「推荐阅读」
const RECOMMENDED = [
  {
    kind: "course",
    href: "/articles/agent-long-project-management",
    cover: "/assets/course-art/agent-long-project-management-sm.webp?v=a2d3fd",
    title: "如何使用 AI 长期开发一个复杂项目",
    snippet:
      "结合从零开发 Mac 原生录屏剪辑应用 Oil Studio 的实战经验，拆解长期复杂项目的完整推进方法：前期如何评估开源项目二开与多模型交叉选型，日常如何让 Claude 与 Codex 分工并行、配置后台静默自动化测试，以及如何做好规则沉淀、组件统一、测试分层瘦身、过期文档巡…",
  },
  {
    kind: "course",
    href: "/articles/ai-ui-design",
    cover: "/assets/course-art/ai-ui-design-sm.webp?v=7b3120",
    title: "如何使用 AI 做出有高级感的设计",
    snippet:
      "从模型审美选择与 DesignArena 榜单出发，拆解如何通过反问收集上下文、生成 3 个字体与排版截然不同的 HTML 方案打破平庸模板，并结合无上下文子 Agent 截图评审、Selector 精准点选、透明底配图、oil-motion 交互动效与 oil-ui 做出有独特…",
  },
  {
    kind: "course",
    href: "/articles/ai-agent-common-operations",
    cover: "/assets/course-art/ai-agent-common-operations-sm.webp?v=c7b679",
    title: "了解 AI Agent 的常用操作",
    snippet:
      "从零搞懂 AI Agent 能帮我们干什么（读写文件与执行命令）、为什么要用独立文件夹管理项目、Markdown 与 HTML 两种核心格式如何分工，掌握最高权限与思考档位设置、Plan 模式与主动反问、联网调研与生图抠图、运行中操控以及跨话题交接方式。",
  },
  {
    kind: "course",
    href: "/articles/skill-dev-guide",
    cover: "/assets/course-art/skill-dev-guide-sm.webp?v=14f661",
    title: "如何从 0 到 1 写一个好用的 Skill",
    snippet:
      "从先把任务真跑通一遍、用 skill-creator 复盘生成、去无历史新话题实测，到把重复步骤写成脚本、像做产品一样打磨 Skill。",
  },
  {
    kind: "course",
    href: "/articles/ai-image-generation-guide",
    cover: "/assets/course-art/ai-image-generation-guide-sm.webp?v=9ca997",
    title: "AI 生图实战技巧",
    snippet:
      "结合过往在 AIGC 平台做产品经理与开发的经验，按「选平台模型与接 API → 提示词控质与参考图反推 → 指令改图拆解 → 透明底、多宫格与 UI 实战」的主线，用 14 组配图与实测系统讲清楚如何把 AI 生图用进真实项目。",
  },
];
