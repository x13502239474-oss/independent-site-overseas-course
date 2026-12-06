import { ChapterData } from '../../types/course';

export const CHAPTER_6: ChapterData = {
  id: 'ch6',
  number: 6,
  slug: 'ch6-omnichannel-ads',
  stageId: 'stage-3',
  title: '第6章：全域付费投流矩阵协同与预算分配策略（联动前五册）',
  subtitle: '四阶段预算路线图、Google 搜索精准起盘与品牌防守、6 平台统一 UTM 归因规范、全网三层再营销收割',
  readTimeMinutes: 18,
  deliverable: '分阶段渠道预算分配方案 + Google 否定词库与品牌防守计划 + 跨 6 平台标准化 UTM 追踪体系 + 三层再营销架构',
  learningObjectives: [
    '掌握独立站四大成长阶段（冷启动 $1.5k–$3k → 单点打穿 $3k–$10k → 全域扩量 $10k–$30k+ → 品牌复利）的渠道组合与预算配比，避免初期分散火力。',
    '学会独立站最精准的“收割机”——Google 搜索广告（词组/完全匹配起盘、上线必配否定关键词库、Brand Search 品牌防守系列）与 PMax 协同。',
    '强制执行跨 6 大平台的统一 UTM 命名规范，用 GA4 + 后端 CRM 作为唯一真相源终结各广告后台“重复抢功”。',
    '构建“热层 1–7 天 / 温层 8–30 天 / 老客复购层”三层独立站全域再营销漏斗，用 10%–15% 预算收割另外 95%–97% 首次未成交的访客。',
  ],
  foundations: {
    intro: [
      '前五册教程已经把 Facebook、TikTok、YouTube、X、Instagram 五大主动推送渠道拆解透彻；这一章要把你的独立站变成承接所有外部付费流量的“中央水库与收割引擎”。',
      '独立站投流最大的忌讳，是月预算只有 $2,000 却同时在 6 个平台各开一条广告，结果每个平台都吃不够数据样本、全部死在学习期。必须按成长阶段排兵布阵，并把跨渠道归因（UTM）和再营销收割（Retargeting）全部打通。',
    ],
    concepts: [
      {
        term: '主动推流平台 vs 主动搜索意图平台',
        enTerm: 'Push Channels (Social) vs Pull Channel (Google Search)',
        plainExplain: 'FB/IG/TikTok/YouTube/X 是在用户刷内容时“主动把广告推到他眼前”（种草破圈）；Google 搜索广告则是客户“自己正在键盘输入采购关键词找供应商”时，你的网站恰好出现在他眼前（精准收割）。',
        whyItMatters: '社媒负责把水池灌满并制造品牌外溢，Google 搜索广告负责接住明确采购需求以及所有被社媒种草后来 Google 搜你品牌名的买家。',
      },
      {
        term: '否定关键词库',
        enTerm: 'Negative Keywords',
        plainExplain: '在 Google 搜索广告里提前拉黑的一串词汇（如 free、jobs、used、amazon）。只要老外搜索的句子里包含这些词，你的广告就绝对不展示、一分钱都不花。',
        whyItMatters: '如果不配否定词库，你的精准机械设备广告可能每天都在被“二手设备、维修手册 PDF、招工信息”点击白白烧光预算。',
      },
      {
        term: 'UTM 归因参数',
        enTerm: 'Urchin Tracking Module (UTM Parameters)',
        plainExplain: '贴在广告着陆页网址后面的标准化小尾巴（如 `?utm_source=facebook&utm_medium=paid_social...`），访客点进来时网站和 GA4 会自动记住他是从哪个平台、哪个系列、哪条素材来的。',
        whyItMatters: 'Meta、Google、TikTok 后台经常抢同一笔订单的功劳；统一 UTM 后，GA4 和 CRM 里每条询盘和订单到底归谁一清二楚。',
      },
      {
        term: '全域再营销',
        enTerm: 'Omnichannel Retargeting',
        plainExplain: '利用第 4 章在独立站埋好的各平台像素，把访问过你网站但没付款/没填表的 95%–97% 访客圈成一个“暖池”，再通过多个平台针对不同停留深度重新投放不同说服素材。',
        whyItMatters: '再营销只占总预算 10%–15%，却往往是整盘投流里 ROI 最高、临门一脚收割大单的核心利润池。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-6-1-roadmap',
      title: '6.1 独立站四大成长阶段流量组合路线图',
      paragraphs: [
        '有了独立站底座，千万不要同时砸钱在 6 个平台分散火力，必须按成长阶段精准排兵布阵：',
      ],
      table: {
        caption: '独立站四大成长阶段建议月预算、主力渠道配比与战略目标',
        headers: ['成长阶段', '建议月广告预算', '核心主力渠道与预算占比', '阶段核心战略目标'],
        rows: [
          [
            '阶段 1：冷启动测通（第 1–30 天）',
            '$1,500 – $3,000',
            '• B2B 路线：Google 搜索（50%）+ Meta FB/IG（50%）\n• DTC 路线：Meta FB/IG（70%）+ TikTok（30%）',
            '验证落地页转化率（CVR 是否达标）、筛出前 3 条爆款素材与核心赚钱国家，跑通首单闭环。',
          ],
          [
            '阶段 2：单点打穿（第 2–3 个月）',
            '$3,000 – $10,000',
            '• 主力赢家渠道（60%）+ 精准补强渠道（25%，如高客单加 YouTube / 科技加 X / 视觉加 IG）+ 全网再营销（15%）',
            '压低有效获客成本（CPA/CPQL），开启 CAPI 与增强型转化，同步持续更新 SEO 与邮件自动化。',
          ],
          [
            '阶段 3：全域扩量（第 4–6 个月）',
            '$10,000 – $30,000+',
            '• Google（Search+PMax+YouTube）40% + Meta（FB+IG）35% + TikTok/X 15% + 再营销 10%',
            '多平台矩阵协同覆盖买家决策全周期，引入海外垂直达人白名单（Partnership/Spark Ads）放大声量。',
          ],
          [
            '阶段 4：品牌复利（第 6 个月以后）',
            '按 ROI 动态放量',
            '付费广告持续拉新 + Google SEO 自然流（占 30%+） + EDM 邮件复购（占 20%–30%）',
            '付费流量打平或小赚即可，靠零成本的自然搜索与老客复购赚取丰厚净利润！',
          ],
        ],
      },
    },
    {
      id: 'sec-6-2-google-search',
      title: '6.2 Google 搜索广告（Search）与 PMax：独立站最精准的“收割机”',
      paragraphs: [
        '前五册已完整拆解了 Facebook、TikTok、YouTube、X、Instagram 五大主动推送渠道；对于独立站而言，最完美的黄金搭档就是承接明确采购搜索意图的 Google 搜索广告（Google Search Ads）：',
      ],
      bullets: [
        '精准词组起盘（绝不盲目开广泛匹配烧冤枉钱！）：新建搜索系列，按核心产品拆分成主题单一的广告组，前期仅使用 `"词组匹配"`（Phrase Match）和 `[完全匹配]`（Exact Match）锁定高采购意图词（如 `"custom magnetic box manufacturer"`、`[industrial chiller supplier]`）。',
        '上线必配否定关键词库（Negative Keywords）：开跑第一天立刻添加免费/求职/零售/非目标词排除库（`free`、`jobs`、`salary`、`pdf template`、`diy`、`used`、`second hand`、`amazon`、`alibaba`、`near me` 等），每周查看“搜索词报告（Search Terms）”持续清洗垃圾词。',
        '用独立站承接社媒外溢品牌搜：当你在 Meta、TikTok、YouTube 持续投流后，大量海外老板不会当场下单，而是去 Google 搜索你的品牌名核查实力！务必单独建一条极低预算的 **品牌词防守系列（Brand Search Campaign）**，死死守住 Google 搜索第一位，不让竞品截走你辛苦花钱种草来的买家！',
      ],
      copyTemplates: [
        {
          id: 'tpl-google-neg-kw',
          title: 'Google 搜索广告上线第一天必加基础否定词库（可直接复制导入）',
          badge: 'Negative Keywords',
          context: '新建搜索广告系列后，进入 Tools -> Shared library -> Exclusion lists -> Negative keyword lists 添加：',
          content: `free
jobs
job
salary
career
hiring
resume
pdf
template
diy
used
second hand
repair
manual
wiki
definition
amazon
alibaba
ebay
walmart
near me
cheap
reddit`,
          notes: 'B2B 客户若主营大货定制，还可在测试观察后视情况追加 retail、single piece、1 piece 等纯 C 端零散词；PMax（效果最大化广告）则需留意品牌词排除与素材信号分组。',
        },
      ],
    },
    {
      id: 'sec-6-3-utm',
      title: '6.3 跨渠道统一 UTM 命名规范（终结多平台重复抢功）',
      paragraphs: [
        'Meta、Google、TikTok 各自后台都会尽可能把功劳算在自己头上（导致各平台加起来的转化数远大于真实收到的询盘/订单数）。所有指向独立站的付费广告链接必须强制挂载标准化 UTM 参数，在 GA4 与 CRM 中以唯一真相源对账：',
      ],
      copyTemplates: [
        {
          id: 'tpl-utm-6-platforms',
          title: '全域跨平台标准化 UTM 追踪链接生成规范（6 大平台标准模板）',
          badge: 'UTM 标准',
          context: '标准格式：https://yourdomain.com/landing-page/?utm_source={平台}&utm_medium={渠道}&utm_campaign={系列名}&utm_content={素材名}',
          content: `Meta (FB):   ?utm_source=facebook&utm_medium=paid_social&utm_campaign=us_leads_202612&utm_content=vid_droptest_v1
TikTok:      ?utm_source=tiktok&utm_medium=paid_social&utm_campaign=sea_spark_202612&utm_content=asmr_hook2
YouTube:     ?utm_source=youtube&utm_medium=paid_video&utm_campaign=us_demandgen_kw&utm_content=abcd_65s
X:           ?utm_source=x&utm_medium=paid_social&utm_campaign=us_comp_handles&utm_content=thread_cost_v1
Instagram:   ?utm_source=instagram&utm_medium=paid_social&utm_campaign=uk_ig_reels&utm_content=carousel_box_v2
Google:      ?utm_source=google&utm_medium=cpc&utm_campaign=us_search_exact&utm_term={keyword}`,
          notes: '铁律：所有 UTM 参数值一律全小写英文 + 下划线 _ 连接，严禁混用 Facebook 和 facebook（否则 GA4 会拆成两行统计！）。',
        },
      ],
      interactiveWidgetId: 'utm-builder',
    },
    {
      id: 'sec-6-4-retargeting',
      title: '6.4 独立站全域再营销（Retargeting）三层收割漏斗',
      paragraphs: [
        '统计表明，高达 95%–97% 的海外买家首次访问独立站时不会立刻留资或付款。独立站最大的威力在于借助各平台像素，把所有进过你网站的访客圈成暖池，用总预算的 10%–15% 进行全网围追堵截：',
      ],
      diagramId: 'omnichannel-retargeting-funnel',
      bullets: [
        '1. 热层（1–7 天内加购未付 / 访问报价页未提交）：立刻推送强临门一脚广告——DTC 推“专属 10% 限时挽回折扣码 + 真实开箱好评”；B2B 推“24 小时出定制方案 + 免费寄样/视频验厂邀约”。',
        '2. 温层（8–30 天内浏览过产品详情页但未深入互动）：推送工厂自动化车间实拍、权威认证证书、欧美客户落地案例与装柜发货视频，持续叠加品牌信任感。',
        '3. 老客复购层（已成交客户名单上传）：每逢新品发布、行业旺季备货前 60 天或黑五/圣诞大促，定向推送新品目录与老客专属阶梯返利，零冷启动成本收割高利润翻单。',
      ],
      callouts: [
        {
          kind: 'tip',
          title: '实操细节：热层再营销必须“排除已转化客户”',
          body: '建好 1–7 天访问报价页或加购人群后，务必在受众排除栏（Exclude）剔除“已访问 `/thank-you` 或 30 天内已购买（Purchase）”的人群——既省掉已经成交客户的冤枉曝光费，也避免老客户刚买完就天天刷到打折挽回广告引发不满。',
        },
      ],
    },
  ],
  checklistChapterSlug: 'ch6-omnichannel-ads',
  checklistSectionTitle: '第6章 Google 搜索、UTM 归因与再营销上线检查',
  practicalSteps: [
    {
      id: 'prac-ch6-ads',
      title: '独立站冷启动投流与跨渠道归因协同 5 步上线法',
      summary: '无论是 B2B 还是 DTC，第一笔冷启动广告预算按这 5 步稳妥落地。',
      steps: [
        {
          stepNumber: 1,
          title: '选定冷启动主力双渠道，严控初期分散烧钱',
          why: '月预算 $1,500–$3,000 时如果铺 6 个平台，每个平台日预算不到 $15 永远跑不出学习期。',
          entryPath: '制定首月投流排期表',
          settings: 'B2B 路线首月配 Google Search（50%）+ Meta FB/IG（50%）；DTC 路线配 Meta FB/IG（70%）+ TikTok（30%）。落地页精准对应单品落地页或品类页（不用通用首页）。',
          expectedResult: '每个核心测试组拥有足够日预算，7–14 天内快速筛出前 3 条跑得动的爆款素材与主力出单国家。',
          verifySuccess: '首月结束前能清晰回答：哪 1 个渠道、哪 2 个国家、哪 3 条素材的 CPQL/ROAS 最好。',
          troubleshooting: '某组连烧 2 倍目标转化成本仍 0 加购/0 询盘时果断关停，把钱集中给胜出组，并回 Clarity 看落地页录屏排查。',
        },
        {
          stepNumber: 2,
          title: '搭建“词组/完全匹配 + 否定词库 + 品牌防守”Google 搜索结构',
          why: '接住当下最想采购的明确需求，并防止竞品抢走社媒种草带来的品牌搜。',
          entryPath: 'ads.google.com -> New Campaign -> Sales / Leads -> Search',
          settings: '按产品线分广告组，仅放 `"Phrase Match"` 和 `[Exact Match]` 商业词（关闭自动广泛匹配扩词）；第一天导入基础否定词库；单独新建一条低预算 Brand Search 系列死守品牌词第一位（出价只投自己品牌词与网址词）。',
          expectedResult: '搜产品核心词与搜品牌名的流量互不干扰、数据清晰，不被无关垃圾搜索吃掉预算。',
          verifySuccess: '开跑 3–7 天后点开 Insights and reports -> Search terms，确认触发广告的真实搜索词 85% 以上都是精准采购意图。',
          troubleshooting: '若出现大量无关词，不要只抱怨匹配变宽了，立刻勾选垃圾词添加为 Negative keyword 并每周定期复查。',
        },
        {
          stepNumber: 3,
          title: '用 UTM 生成器为每条广告挂上唯一追踪链接',
          why: '彻底解决多平台后台抢功劳、分不清哪条视频真正带来大客户的盲区。',
          entryPath: '使用本页下方交互式 UTM 生成器（或团队统一表格）生成带参数的落地页网址',
          settings: '将生成的完整 URL 贴入 Meta 的 Website URL / Google 的 Tracking template 或 Final URL / TikTok & X & IG 落地页框；确保询盘表单或 Shopify 订单同步抓取 UTM 来源字段。',
          expectedResult: 'GA4 -> Reports -> Acquisition -> Traffic acquisition（按 Session source/medium 及 Session campaign）精准显示每个平台和素材的真实转化贡献。',
          verifySuccess: '自己点击一条带测试 UTM 的链接并在 `/thank-you` 提交表单，几分钟后在 GA4 中看到对应的 `utm_source` 与 `utm_content`。',
          troubleshooting: '切勿在页面内部站内跳转链接上加 UTM，UTM 只能挂在站外跳进独立站的广告或外链 URL 上！',
        },
        {
          stepNumber: 4,
          title: '搭建热层 + 温层 + 老客三层全域再营销广告',
          why: '把 95%–97% 首次进站没立刻行动的买家捞回来，压低整盘获客成本。',
          entryPath: 'Meta Audiences / Google Ads Audience Manager / TikTok Audiences',
          settings: '划出总预算的 10%–15%：热层（1–7 天加购未付或看过报价页，排除已转化）推限时折扣/24 小时出方案免费寄样；温层（8–30 天产品页访客）推车间实拍/认证/案例；老客名单定期上传推新品与旺季返单优惠。',
          expectedResult: '暖池广告点击率显著高于冷流量，且平均转化成本明显更低。',
          verifySuccess: '密切关注再营销频率（Frequency），7 天内频次控制在合理范围，避免同一批小受众被同一条广告轰炸厌烦。',
          troubleshooting: '冷启动第 1 周网站总共才几百访客时不要急着开再营销，先等像素积累超过 500–1,000 次页面浏览再放量启动暖池。',
        },
        {
          stepNumber: 5,
          title: '第 2–6 个月按阶段扩量：引入 YouTube / X / IG 白名单与 PMax',
          why: '单渠道边际成本升高后，用多触点矩阵协同覆盖海外买家较长的跨设备决策周期。',
          entryPath: '在阶段 1 跑通正向 ROI 的前提下，按 6.1 表进入阶段 2（$3k–$10k）和阶段 3（$10k–$30k+）',
          settings: '高客单 B2B 补强 YouTube Demand Gen/视频介绍，科技类加 X，视觉类加 IG Reels 达人 Partnership Ads / TikTok Spark Ads 白名单，Google 侧扩充 PMax 购物与搜索协同。',
          expectedResult: '各渠道相互助攻，Google 品牌词搜索量同步上涨，全盘 MER 保持健康。',
          verifySuccess: '每月复盘全站总营收 ÷ 全渠道总广告费（MER）及分渠道真实后端成交贡献。',
          troubleshooting: '一旦扩量后 MER 明显恶化，优先排查是不是放宽了低质量版位或新上的素材转化跟不上，而不是盲目加钱。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '社媒种草 + Google 品牌防守词 + UTM 对账避免 40% 误判',
    context: '某 DTC 品牌同时投了 TikTok、Meta Reels 和 Google Search，Meta 后台报了 120 单、TikTok 报了 85 单、Google 报了 60 单，加起来 265 单，但 Shopify 后台实际只有 165 单。',
    walkthrough: [
      '强制全部 3 个平台所有广告启用本章 6.3 的统一 UTM 命名规范，并在 GA4 中查看多渠道归因路径与最终点击来源。',
      '发现有大量客户是在 TikTok 和 IG Reels 看到视频种草后，去 Google 搜索品牌名再点进网站下单的；此前没开 Brand Search 时，竞品竟然买着该品牌词排在第一位截走近 15% 的老外。',
      '立刻单独开启 $10/天的品牌词防守系列锁死第一位，并按 GA4 + Shopify 真实 MER（综合投产比）分配阶段预算，不再被各平台虚高归因误导砍错渠道。',
    ],
    whyItWorks: '独立站把前端多渠道流量聚拢到同一个水库里，只有通过“品牌搜索防守 + 统一 UTM + 全站 MER”才能把全盘协同红利真正算清并放大。',
  },
  faq: [
    {
      question: 'Google 搜索广告一上来能不能直接开 PMax（效果最大化）或者广泛匹配省事？',
      cause: '新账号和刚上线独立站没有任何历史转化数据积累，直接开广泛匹配或全自动 PMax 极易把预算烧在各种无关边缘词和垃圾展示网络位置上。',
      solution: '冷启动期务必先从“标准搜索系列 + 词组/完全匹配 + 否定词库”稳扎稳打起盘，等账号积累起 30–50 个以上高质量真实转化（且开启增强型转化）后，再逐步测试 PMax 扩量。',
    },
    {
      question: '如果我只做 B2B，每天品牌词搜的人没几个，有必要建 Brand Search 吗？',
      cause: '觉得搜自己厂名的人少、买品牌词浪费钱。',
      solution: '品牌防守词单次点击非常便宜，而且正是因为只有真正被你广告打动、准备认真背调下单的老板才会去搜你的品牌名！你不花几毛钱守住第一位，同行竞品只要买你的品牌词排在第一行，就会顺手截胡你辛苦种草来的高意向大买家。',
    },
  ],
  summary: {
    keyTakeaways: [
      '严格按四大成长阶段（$1.5k–$3k → $3k–$10k → $10k–$30k+ → 品牌复利）分配预算，绝不在冷启动期把小预算摊薄到 6 个平台。',
      'Google 搜索广告用词组/完全匹配起盘、上线第一天导入否定词库、每周洗 Search Terms，并单建低预算品牌词防守系列承接社媒外溢搜。',
      '6 大平台外链强制挂载统一小写 UTM 参数，用 GA4 + 后端订单/CRM 作为唯一真相源对账。',
      '划出 10%–15% 预算做三层再营销收割（热层 1–7 天、温层 8–30 天、老客复购层），收割 95%–97% 首次未行动访客。',
    ],
    nextStepHint: '流量进站并开始出询盘/订单后，如何把一次性广告流量变成持续贡献 20%–35% 营收的终身客户价值？第7章进入 EDM 自动化留存、全漏斗诊断与 1–3 人团队运营节奏。',
  },
};
