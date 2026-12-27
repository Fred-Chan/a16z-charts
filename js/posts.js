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
    slug: "2026-12-19",
    date: "2026-12-19",
    dow: "SAT",
    vol: "VOL. 041",
    title: "Fresh Data On Paid Consumer AI｜6.1% 的家庭在为 AI 付费，玩具店却先疯了",
    source: "https://www.a16z.news/p/charts-of-the-break-peering-into",
    summary:
      "PNC 银行数据显示 6.1% 的美国家庭在为 AI 付费、不到一年翻倍，ChatGPT 独占付费家庭三分之二；专家宏观预测几乎全错，预测市场反而更准。旧金山办公室午餐强势回归，玩具专卖店销售涨约 23%、宝可梦卡跑赢 QQQ。",
    chartCount: 24,
    theme:
      "2026 年收官期四条主线——消费级 AI 付费（6.1% 家庭付费、ChatGPT 独占三分之二）、预测之难（专家与抛硬币无异）、旧金山办公室午餐回归、玩具收藏品大爆发——AI 与人间烟火同框收官。",
  },
  {
    slug: "2026-12-12",
    date: "2026-12-12",
    dow: "SAT",
    vol: "VOL. 040",
    title: "Agents Pay In Cache｜Agent 靠缓存付账，小企业吃上 AI 火箭燃料",
    source: "https://www.a16z.news/p/charts-of-the-week-agents-take-cache",
    summary:
      "Agent 每周消耗的 token 已是人类约 10 倍，靠 93% 的缓存命中把价格打下近九成；采用 AI 的小企业首年平均多赚约 $47K，2025 年新用户加速最猛。初级招聘难有了新解释，美国人口则预计迎来 1900 年以来首次下降。",
    chartCount: 17,
    theme:
      "本期四条主线——Agent 经济学（缓存让 token 便宜近九成）、小企业 AI（采用后营收加速）、初级招聘新解释（AI 简历淹没信号）、人口拐点（就业盈亏平衡点降至约 1.8 万）——共同指向一件事：AI 的需求与人口的供给，正在同时改写增长方程。",
  },
  {
    slug: "2026-12-05",
    date: "2026-12-05",
    dow: "SAT",
    vol: "VOL. 039",
    title: "Situation Monitoring Is So Back｜刷 X 的时间涨了近四成，数据中心上了选票，Agent 黑五购物翻倍",
    source: "https://www.a16z.news/p/charts-of-the-week-situation-monitoring",
    summary:
      "X 人均使用时长自 7 月起爬升，11 月底比年初高近 40%，「围观局势」强势回归，其他社媒原地踏步。数据中心上了中期选举的选票，但建设与工资都在涨；黑五 Agent 购物消费近乎翻倍，Unity 靠 AI 广告成被低估的赢家，GTA VI 首周末约卖出 4500 万份。",
    chartCount: 16,
    theme:
      "本期五条主线——注意力回归 X、数据中心上选票但建设没停、Agent 购物翻倍、Unity 的 AI 广告、GTA VI 的现象级发售——勾勒出年末消费与注意力的真实流向。",
  },
  {
    slug: "2026-11-21",
    date: "2026-11-21",
    dow: "SAT",
    vol: "VOL. 038",
    title: "There Is No Gen Z｜没有统一的 Gen Z，FAA 熔断里 AI 客服扛住了，Druck 说「我不玩了」",
    source: "https://www.a16z.news/p/charts-of-the-week-there-is-no-gen",
    summary:
      "Gen Z 不是一代人，而是一堆被信息流拆散的微文化部落：靠政治观点猜国籍，Boomer 猜对约 42%，Gen Z 只有 29%。FAA 停飞熔断中，AI 客服在近 5 倍流量下守住约 80% 解决率；而 Druck 公开表示看不清未来 12 个月、选择「不玩了」，对冲基金已用罕见的科技股抛售投票。",
    chartCount: 15,
    theme:
      "本期三条主线——世代（Gen Z 是微文化部落的集合）、出行（FAA 熔断中 AI 客服的压力测试与航班准点率的长期下滑）、市场（不确定性压顶，聪明钱夺路而逃）——共同指向分化与不确定。",
  },
  {
    slug: "2026-11-07",
    date: "2026-11-07",
    dow: "SAT",
    vol: "VOL. 037",
    title: "Apple Skips Capex｜苹果跳过 Capex，群众（某种程度上）欢呼",
    source: "https://www.a16z.news/p/charts-of-the-week-apple-skips-capex",
    summary:
      "苹果不投 AI 反成今年唯一跑赢指数的 Mag7：超大规模厂商 Capex 涨 6-9 倍，苹果的不升反降；iPhone 反弹、服务约 +13%，iPad 占比已不足 6%。Roblox 前 100 游戏超 80% 用 AI 工具且真有人玩；GLP-1 家庭食物支出第二年回升超基线；maxxing 搜索涨近 20 倍当选年度词汇。",
    chartCount: 12,
    theme:
      "本期四条主线——苹果（跳过 Capex 反成赢家）、Roblox（AI 游戏真有人玩）、GLP-1（食物支出结构大迁移）、文化（maxxing 之年）——共同勾勒出「不花钱的赢家」与消费结构悄然改写的一周。",
  },
  {
    slug: "2026-10-31",
    date: "2026-10-31",
    dow: "SAT",
    vol: "VOL. 036",
    title: "Job FUD Fades｜就业末日恐慌退潮，AI 引荐流量更值钱",
    source: "https://www.a16z.news/p/charts-of-the-week-job-fud-fades",
    summary:
      "AI 抢饭碗的恐慌退潮：相关报道回落、AI 相关裁员公告全年最低，而工程师与软件岗位发布量同比涨约三成；AI 引荐的电商流量收入增幅约 +50%，Meta 广告价连涨两季；token 价跌、GPU 租金涨的 Rack Spread 成看空叙事中心，但底层数据样本小且有偏。",
    chartCount: 15,
    theme:
      "本期三条主线——就业（AI 就业 FUD 退潮，技术岗位反而在涨）、电商（AI 引荐流量更值钱）、市场情绪（Rack Spread 与不可靠的 token 数据）——共同勾勒出 AI 从恐慌叙事转向真实账本的一周。",
  },
  {
    slug: "2026-10-24",
    date: "2026-10-24",
    dow: "SAT",
    vol: "VOL. 035",
    title: "Attention is All You Need｜注意力见顶，GPU 仍未过时",
    source: "https://www.a16z.news/p/charts-of-the-week-attention-is-all",
    summary:
      "Netflix 营收增速降至略低于 12%，美国媒体消费每周约 26 小时见顶，注意力竞争进入零和；所有型号 GPU 租金都高于年初，现价比 6 年折旧线高出 9%–143%；电气设备产能反降、进口补缺口；网安股股价大涨后营收增速没跟上，10 月以来回调深于大盘。",
    chartCount: 11,
    theme:
      "本期四条主线——注意力（媒体消费见顶）、算力（GPU 租金全线上涨）、供给（产能与人力都跟不上）、软件定价（网安股要拿出真实增长）——拼出一幅「需求狂飙、供给与注意力都跟不上」的图景。",
  },
  {
    slug: "2026-10-17",
    date: "2026-10-17",
    dow: "SAT",
    vol: "VOL. 034",
    title: "Agents Denied｜Agent 购物被拒之门外，TikTok Shop 的超级帕累托",
    source: "https://www.a16z.news/p/this-week-in-charts-agents-denied",
    summary:
      "大型零售平台封堵 Agent 购物，Agent 收到的 403 响应份额自夏季以来约为原来的两倍，42% 的消费者完全不信任 AI 代买；TikTok Shop 头部 1% 卖家拿走约 60% 销售；芯片涨价后 PC 出货与 AI 债务发行双双回落；Z 世代收入比同龄千禧一代高 20–40%，信心却不再占优。",
    chartCount: 17,
    theme:
      "本期四条主线——Agent 商业受阻（平台封堵、消费者不信任）、社交电商（TikTok Shop 的超级帕累托）、价格的自我修正（芯片与借贷双双涨价后需求回落）、代际财务（Z 世代更宽裕却更不乐观）——勾勒出 AI 改造消费与资本的摩擦面。",
  },
  {
    slug: "2026-10-10",
    date: "2026-10-10",
    dow: "SAT",
    vol: "VOL. 033",
    title: "Are Prediction Markets Politically Biased?｜预测市场有政治偏见吗？",
    source: "https://www.a16z.news/p/this-week-in-charts-are-prediction",
    summary:
      "预测市场提前约三周押对巴西大选，百年样本研究显示其基本无党派偏见。上市软件 Rule of X 升至约 23%、倍数却下滑，市场只为增长付费。盈利上修集中于能源与半导体硬件，全球呼叫中心就业则全面转负，成为 AI 替代的清晰样本。",
    chartCount: 12,
    theme:
      "本期四条主线——预测市场基本无党派偏见、Rule of 40 作为估值标尺正在失效、利润继续流向「原子」而广度收窄、AI 真正打到了呼叫中心就业——共同描绘了一个市场只为增长与硬件付费、替代先在最标准化岗位发生的图景。",
  },
  {
    slug: "2026-09-19",
    date: "2026-09-19",
    dow: "SAT",
    vol: "VOL. 032",
    title: "So Many Apps, So Little Time｜App 泛滥成灾，没人有空用",
    source: "https://www.a16z.news/p/charts-of-the-week-so-many-apps-so",
    summary:
      "AI 编程让新 App 供给翻倍至翻四倍，下载与收入却基本停滞，真正受欢迎的是 AI 应用本身，付费渗透也才约 3%。新一代独角兽中位年龄降至 4 岁出头、营收曲线陡峭，老一代公司则批量关停，B2B SaaS 占四分之一以上。软件股在 Citrini 末日帖后震荡回升，马萨诸塞州创业成本全国最贵。",
    chartCount: 13,
    theme:
      "本期四条主线——App 供给井喷但需求停滞（App-Slop）、新一代独角兽更年轻长得更快、Citrini 末日帖喊在软件股底部附近、马萨诸塞州创业成本全国最贵——共同指向 AI 供给侧狂飙、需求侧与旧周期公司承压的图景。",
  },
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
    chartCount: 16,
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
