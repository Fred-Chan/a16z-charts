/* ============================================================
   期次数据 — 每周新增一期时，在此数组最前面追加一条即可。
   字段说明：
     slug       : 对应 posts/<slug>.html（同时也作为 images/<slug>/ 目录名）
     date       : YYYY-MM-DD
     dow        : 发布日星期几（英文缩写，mono 字体展示）
     vol        : 期号标签
     title      : 中文主标题（可用「｜」分隔英文主题与中文副题）
     source     : a16z 原文链接
     summary    : 主页卡片摘要（2-3 句）
     chartCount : 本期图片数量（必须与 images/<slug>/ 下实际文件数一致）
     theme      : 本期主题主线（文章页 deck，1-2 句话）
   ============================================================ */
window.POSTS = [
  {
    slug: "2026-09-05",
    date: "2026-09-05",
    dow: "SAT",
    vol: "VOL. 031",
    title: "Experience > Skills｜科技招聘转向经验优先，Netflix 迎来 Blockbuster 时刻",
    source: "https://www.a16z.news/p/chart-of-the-week-experience-skills",
    summary:
      "科技招聘偏好从技能清单转向经验与判断力；YouTube 用户正成批离开 Netflix，周活与时长三年连降；零日漏洞利用时间将从 1 天缩向 1 分钟，网安板块被资本提前定价；数据中心半年多花的 $25B，正变成 30 万个蓝领岗位。",
    chartCount: 16,
    theme:
      "本期四条主线——招聘标准（经验>技能）、流媒体变局（Netflix 的 Blockbuster 时刻）、网络安全（攻防进入分钟级）、AI 基建（数据中心=就业发动机）——共同勾勒出 AI 对劳动力市场、内容行业与安全格局的深度改写。",
  },
  {
    slug: "2026-08-22",
    date: "2026-08-22",
    dow: "SAT",
    vol: "VOL. 030",
    title: "Winds of Thematic Change｜ETF 主题大迁移，数据中心蓝领红利",
    source: "https://www.a16z.news/p/charts-of-the-week-winds-of-thematic",
    summary:
      "ETF 资金正从清洁能源全面转向 AI、核能、国防与基础设施；数据中心沿线催生蓝领高薪岗位，网约车均价两年上涨约两成；AI Agent 虽处早期，但已开始重塑自动化工具的流量格局。",
    chartCount: 17,
    theme:
      "本期三条主线——资金风向（atoms over bits）、就业地理（数据中心红利）、与 Agent 经济（token 消耗与工具迁移）——共同描绘了一个从「比特」回摆到「原子」的市场。",
  },
  {
    slug: "2026-08-15",
    date: "2026-08-15",
    dow: "SAT",
    vol: "VOL. 029",
    title: "Head In The Neoclouds｜Neoclouds 财报季：高增长与重资本并行",
    source: "https://www.a16z.news/p/charts-of-the-week-head-in-the-neoclouds",
    summary:
      "CoreWeave 营收同比翻倍以上、积压订单破千亿美元，但股价仍下跌——高增长与重资本在 neoclouds 身上同时显形；Horizontal SaaS 出现回暖，而 token 消费正在进入「效率前沿」时代。",
    chartCount: 16,
    theme:
      "当「卖铲人」开始披露真实的单位经济学，市场才意识到：AI 基础设施不是软件生意，而更接近铁路、光纤这类重资产业务。本期 16 张图拆解 neoclouds 的增长、代价与外溢效应。",
  },
  {
    slug: "2026-08-08",
    date: "2026-08-08",
    dow: "SAT",
    vol: "VOL. 028",
    title: "Bookslop｜AI 书籍泛滥出版市场，国防积压创纪录",
    source: "https://www.a16z.news/p/charts-of-the-week-bookslop",
    summary:
      "AI 生成书籍已占自出版销售约四成，把整个品类的蛋糕做大了近 9 倍；国防承包商积压订单创历史新高，IT 服务业估值被压缩到三分之一；中国 Kimi K3 在全球下载榜上快速攀升。",
    chartCount: 15,
    theme:
      "从图书货架、国防产线到企业 IT 预算，再到中国大模型出海——本期 15 张图覆盖四个看似无关的主题，但共同指向一件事：AI 与地缘政治正在同步改写产业格局。",
  },
  {
    slug: "2026-08-01",
    date: "2026-08-01",
    dow: "SAT",
    vol: "VOL. 027",
    title: "Moar Machines｜AI 基础设施供不应求，AI 支出无减速",
    source: "https://www.a16z.news/p/charts-of-the-week-moar-machines",
    summary:
      "数据中心冷却、电力设备订单翻倍仍供不应求；入门级科技岗位低迷的真正原因是远程办公而非 AI；Token 成本指数下行不等于需求崩塌，低价 token 正被更快地消耗掉。",
    chartCount: 15,
    theme:
      "围绕「AI 基础设施是否过热」的争论，本期用三张不同角度的数据回答：供给端订单积压、就业端结构变化、与终端支出的加速——三者共同指向同一个结论。",
  },
  {
    slug: "2026-07-25",
    date: "2026-07-25",
    dow: "SAT",
    vol: "VOL. 026",
    title: "Are Semis Cheap?｜半导体不贵：盈利爆发 vs 历史均值估值",
    source: "https://www.a16z.news/p/charts-of-the-week-are-semis-cheap",
    summary:
      "半导体贡献了 S&P 500 近一半的盈利增长，但估值仅回到 10 年均值；线下体验消费强势回暖，Gen-Z 新商业申请量同比翻倍——AI 繁荣的外溢效应正在超出芯片本身。",
    chartCount: 12,
    theme:
      "本期 12 张图横跨三个主题：半导体的「增长-估值背离」、线下体验消费的回归、以及 Gen-Z 创业潮。它们共同追问一个问题：AI 繁荣的广度，是否被市场低估了？",
  },
  {
    slug: "2026-07-17",
    date: "2026-07-17",
    dow: "FRI",
    vol: "VOL. 025",
    title: "Software's Selective Sell-Off｜软件股的选择性抛售",
    source: "https://www.a16z.news/p/charts-of-the-week-softwares-selective",
    summary:
      "软件公司前瞻自由现金流倍数跌回 2014 年水平，但这是一次有选择性的抛售：网络安全、可观测性、垂直 SaaS 在跑赢；AI 需求增速持续高于支出增速，Jevons 效应正在显现。",
    chartCount: 20,
    theme:
      "「软件正在被 AI 重定价」是一句被过度简化的判断。本期 20 张图显示，真正发生的是板块内部的大分化——护城河从「软件本身」转移到了数据、工作流与防御性资产。",
  },
  {
    slug: "2026-06-27",
    date: "2026-06-27",
    dow: "SAT",
    vol: "VOL. 024",
    title: "Cycles, different but the same｜周期逆转：从「比特」到「原子」",
    source: "https://www.a16z.news/p/charts-of-the-week-cycles-different",
    summary:
      "市场从轻资产向重资产迁移，能源、原材料、建筑领跑；机器人与物理 AI 在 2026 Q1 创下 160 亿美元的 VC 投资纪录，跃居第二大类别——上一轮的输家，成为这一轮的赢家。",
    chartCount: 0,
    theme:
      "每一轮技术周期都在重排产业座次，但剧本似曾相识：硬件与基础设施先行，软件与应用跟进。本期用文字与数据复盘这一逆转如何发生，以及它对创业者意味着什么。",
  },
];

/* 日期格式化：中文长格式 */
window.formatPostDate = function (iso) {
  const [y, m, d] = iso.split("-");
  return `${y} 年 ${parseInt(m, 10)} 月 ${parseInt(d, 10)} 日`;
};

/* 根据 slug 取上一篇 / 下一篇（数组按时间倒序：前 = 更新） */
window.getSiblings = function (slug) {
  const idx = window.POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    next: idx > 0 ? window.POSTS[idx - 1] : null,
    prev: idx < window.POSTS.length - 1 ? window.POSTS[idx + 1] : null,
  };
};
