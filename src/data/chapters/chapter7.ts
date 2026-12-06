import { ChapterData } from '../../types/course';

export const CHAPTER_7: ChapterData = {
  id: 'ch7',
  number: 7,
  slug: 'ch7-edm-operations',
  stageId: 'stage-4',
  title: '第7章：EDM 邮件自动化留存、经营看板与团队运营节奏',
  subtitle: '4 大零边际成本自动化邮件流（追回 10%–15% 弃购）、全漏斗健康诊断矩阵与 1–3 人极简运营周/月节奏',
  readTimeMinutes: 16,
  deliverable: '已上线的 4 条核心 EDM 自动化触发流 + 独立站全漏斗诊断表 + 1–3 人团队日/周/月运营 SOP',
  learningObjectives: [
    '会按模式选用 Klaviyo（DTC + Shopify 首选）或 Brevo / Mailchimp / HubSpot Free CRM（B2B 高性价比），并搭建 4 条全自动触发邮件流。',
    '掌握弃购挽回流（1h/24h/72h 三封追回 10%–15% 订单）与 B2B 询盘培育流（D3/D7/D14/D30 四封捂热沉默大单）的具体触发条件与内容写法。',
    '对照《独立站核心经营漏斗诊断矩阵》，学会根据跳出率、停留时长、加购/表单点击率、结账/提交率与全站 CVR 五大指标精准定位卡点并用 Clarity 修复。',
    '落地 1–3 人精锐小队分工模型与标准化的每日（30 分钟）/ 每周（2 小时）/ 每月深度复盘工作节奏。',
  ],
  foundations: {
    intro: [
      '很多人以为独立站拿到一笔订单或一条询盘、发一次报价就结束了，白白浪费了花真金白银买来的客户邮箱。海外商业与消费习惯高度依赖电子邮箱——一个成熟运营的独立站，往往有 20%–35% 的总营收直接来自“零额外广告费”的自动化邮件营销（EDM）。',
      '与此同时，随着数据跑起来，运营者必须会看懂经营漏斗哪一环出了问题，并在极简的人力配置下用固定节奏持续迭代，而不是每天盯着后台焦虑。',
    ],
    concepts: [
      {
        term: '自动化触发邮件流',
        enTerm: 'Automated Email Flows (Drip Campaigns)',
        plainExplain: '提前写好模板并设置好触发规则（比如“留了邮箱”、“加购未付款”、“填了报价表 3 天没回音”），系统就会像 24 小时不知疲倦的金牌业务员一样，按设定时间间隔自动发信跟进。',
        whyItMatters: '一次配置长期复用，零边际成本把原本要流失的 10%–15% 弃购订单和沉默大单重新拉回来。',
      },
      {
        term: '客户终身价值',
        enTerm: 'LTV (Lifetime Value)',
        plainExplain: '单个客户从首次结识你的品牌到整个合作周期内，累计能为你带来的总消费额或总毛利贡献。',
        whyItMatters: '如今前端广告拉新越来越贵，只有靠售后邮件、新品推送和老客复购把 LTV 做高，企业才能赚取丰厚净利润。',
      },
      {
        term: '漏斗诊断五指标',
        enTerm: 'Bounce Rate / Avg Time / ATC / Checkout-to-Pay / Overall CVR',
        plainExplain: '把用户进站到成交拆成 5 个依次递进的关卡，通过对比健康基准值，快速分清问题出在“广告跑偏/太慢”、“首屏没看懂”、“产品缺说服力”，还是“结账运费吓跑人”。',
        whyItMatters: '避免一看到不出单就盲目把整个网站推倒重做，做到“哪里漏水补哪里”。',
      },
      {
        term: '极简团队周节奏',
        enTerm: 'Daily / Weekly / Monthly Operating Cadence',
        plainExplain: '用 1–3 人（操盘手投放、素材内容专员、外贸业务/客服）通过日看止损、周洗词发博客上新、月算 MER 清理僵尸列表的固定节奏运转。',
        whyItMatters: '独立站冷启动期不需要养十几人的庞大团队，小团队高频正反馈比臃肿大团队跑得更快。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-7-1-edm-flows',
      title: '7.1 零边际成本印钞机：四大核心自动化邮件流（Klaviyo / Brevo）',
      paragraphs: [
        '海外商业与消费习惯极度依赖邮箱，成熟独立站往往有 20%–35% 的总营收直接来自自动化邮件营销（EDM）。DTC 品牌首选 **Klaviyo**（与 Shopify 深度无缝集成），B2B 询盘站高性价比推荐 **Brevo**（原 Sendinblue）、Mailchimp 或 HubSpot Free CRM。上线必配以下 4 条全自动触发流：',
      ],
      diagramId: 'edm-automation-flows',
      table: {
        caption: '独立站必配四大自动化邮件流触发条件、发送节奏与预期回报',
        headers: ['自动化邮件流', '触发条件', '黄金发送节奏与核心邮件内容', '预期商业回报'],
        rows: [
          [
            '1. 欢迎序列 (Welcome Flow)',
            '访客在弹窗留下邮箱领目录/首单折扣码',
            '共 3 封（立即 → 第 2 天 → 第 5 天）：\n• 封 1：兑现承诺（发 PDF 目录或 10% 折扣码）；\n• 封 2：品牌/工厂核心实力故事 + 实拍视频；\n• 封 3：畅销品推荐 + 客户好评与限时提醒。',
            '打开率高达 45%–60%，把早期围观者快速转化为首单买家。',
          ],
          [
            '2. 弃购挽回流 (Abandoned Checkout · DTC 必配)',
            '客户填写了邮箱并进入结账页但未完成支付',
            '共 3 封（1 小时后 → 24 小时后 → 72 小时后）：\n• 封 1：温和提醒“您的购物车商品已为您保留”+ 解答运费/售后疑虑；\n• 封 2：展示 3 条五星买家秀强化信任；\n• 封 3：释放 5%–10% 限时 24 小时专属券临门一脚。',
            'DTC 独立站 ROI 最高功能！平均可零广告费追回 10%–15% 流失订单！',
          ],
          [
            '3. B2B 询盘培育流 (Lead Nurture · B2B 必配)',
            '客户提交了官网报价表但 3 天未回复业务员',
            '共 4 封（第 3 天 → 第 7 天 → 第 14 天 → 第 30 天）：\n• 依次自动发送：同国家落地案例实拍 → 工厂质检与装柜短视频 → 常见进口 DDP 清关指南 → 最新季度新品与阶梯报价提醒。',
            '防止业务员跟丢中长周期大单，默默把沉默询盘捂热至主动回信。',
          ],
          [
            '4. 售后与复购唤醒 (Post-Purchase & Win-Back)',
            '签收后 14 天 / 老客 60–90 天未复购',
            '签收后自动发使用保养指南 + 邀约留评（配返现/优惠券）；沉默老客按补货周期推送新品上线与 VIP 老客特惠。',
            '大幅拉高老客复购率与 LTV，摊薄前端越来越贵的拉新广告费。',
          ],
        ],
      },
      callouts: [
        {
          kind: 'verified-2026',
          title: '2026-12-06 官方免费额度核实：Klaviyo vs Brevo 起步门槛',
          verifiedDate: '2026-12-06',
          sourceLabel: 'Klaviyo Pricing / Brevo Pricing 官方页',
          sourceUrl: 'https://www.klaviyo.com/pricing',
          body: '经核实官方最新免费版额度：① Klaviyo Free 方案支持最多 250 个活跃联系人档案（Active Profiles）及每月 500 封邮件发送额度，适合新上线 DTC 站点零成本搭通欢迎流与弃购流再随名单增长升级；② Brevo（原 Sendinblue）Free 方案按日发送量计费，每天免费 300 封邮件且支持存储高达 100,000 个联系人（https://www.brevo.com/pricing/），对 B2B 外贸站积累长周期采购商名录极具性价比。发信前记得同样完成该邮件工具对应的域名 DKIM/SPF 验证（见第 2 章）。',
        },
      ],
    },
    {
      id: 'sec-7-2-diagnostics',
      title: '7.2 独立站核心经营漏斗诊断矩阵（一眼锁定卡点）',
      paragraphs: [
        '当广告跑了几天发现询盘或成交低于预期时，按下面 5 个漏斗指标从上往下对照基准值排查，先定位是哪一段掉链子，再用 Clarity 看真实录屏对症下药：',
      ],
      table: {
        caption: 'B2B 询盘站 vs DTC 零售站核心经营漏斗健康基准与修复指南',
        headers: ['漏斗环节与核心指标', 'B2B 询盘站健康基准', 'DTC 零售站健康基准', '数值偏低时的精准病根与修复方案'],
        rows: [
          [
            '进站跳出率 (Bounce Rate)',
            '< 55%（精准搜索 < 45%）',
            '< 50%',
            '过高 = 网页加载超 3 秒、广告卖点与落地页首屏严重脱节，或遭 X/联盟垃圾流量轰炸（查 GA4 与 Clarity）。',
          ],
          [
            '平均停留时长',
            '> 1 分 30 秒',
            '> 1 分 15 秒',
            '过短 = 首屏排版混乱、字小图糊、缺乏直击痛点的视觉钩子与清晰导航。',
          ],
          [
            '加购率 / 表单点击率',
            '表单开始填写率 > 8%',
            '加购率（ATC）6%–10%',
            '低 = 产品描述太枯燥、缺少核心参数/尺寸/场景对比、价格毫无竞争力或缺乏信任评价。',
          ],
          [
            '发起结账到支付率',
            '表单开始到提交完成 > 40%',
            '发起结账到支付 40%–55%',
            '骤降 = DTC 运费/税费隐藏太深最后才弹出吓跑人、缺少 PayPal/Apple Pay；B2B 表单必填字段太多太烦。',
          ],
          [
            '全站最终转化率 (Overall CVR)',
            '3% – 8%（高意向落地页）',
            '1.8% – 3.5%（高客单 1%–1.5%）',
            '综合偏低时，先用 Clarity 看 20 个真实访客录屏再动手改版，绝不凭主观审美盲改！',
          ],
        ],
      },
      interactiveWidgetId: 'funnel-diagnoser',
    },
    {
      id: 'sec-7-3-team-rhythm',
      title: '7.3 极简团队配置与运营周/月工作节奏 SOP',
      paragraphs: [
        '独立站初期不需要养十几人的庞大团队，1–3 人精锐小队即可高效跑通冷启动闭环：',
      ],
      bullets: [
        '极简 2–3 人分工模型：① **操盘手/投放运营（1 人）**：管建站调优、全域广告投放、GA4/Clarity 数据分析与邮件流配置；② **素材与内容专员（1 人，可兼职）**：每周去车间/样品间拍素材剪短视频、写 1–2 篇 SEO 干货博客；③ **外贸业务/客服（1 人）**：B2B 负责 5 分钟内接询盘报价逼单，DTC 负责极速回复售前售后邮件与维护评价。',
      ],
      copyTemplates: [
        {
          id: 'tpl-ops-cadence',
          title: '独立站标准化 日 / 周 / 月 运营工作节奏表',
          badge: '团队 SOP',
          context: '团队固定按以下节奏协同，避免每天盲目盯盘或漏掉关键维护动作：',
          content: `【每日（30 分钟）】
- 查看各广告平台消耗与异常止损；
- 核查 GA4 实时转化与网站可访问性；
- 回复所有新进询盘（B2B 黄金 5 分钟响应）、社媒评论与客服邮件。

【每周（2 小时深度复盘）】
- 周一：清查 Google / YouTube 搜索词与展位报告，追加否定关键词与低质展位排除；
- 周三：上新 2–3 条迭代测试广告素材 + 发布 1 篇高意向 SEO 干货博客；
- 周五：核对业务有效询盘表（统计各渠道 CPQL）与回放 Clarity 录屏优化落地页细节。

【每月（深度复盘）】
- 核算全渠道综合 ROI / MER（总营收 ÷ 总广告费）；
- 复盘 Google Search Console 自然搜索曝光与排名增长；
- 清理长期未打开的僵尸邮件列表（保持发信高送达率），规划下月大促或新品线。`,
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'prac-ch7-edm',
      title: '7 天上线完整 EDM 自动化系统与每周漏斗诊断工作流',
      summary: '按以下 5 步快速开启自动挽回与培育邮件，并建立数据驱动的改版流程。',
      steps: [
        {
          stepNumber: 1,
          title: '连接站点与 Klaviyo（DTC）或 Brevo（B2B）并完成域名验签',
          why: '不验证发信域名的 DKIM/SPF，自动化邮件大概率直接进海外客户垃圾箱。',
          entryPath: 'DTC：Shopify App Store 安装 Klaviyo；B2B：注册 Brevo 并安装 WordPress WPForms/Elementor Webhook 或插件同步线索',
          settings: '在 Klaviyo / Brevo 后台启用 Dedicated Sending Domain，把给出的 CNAME/TXT 记录填入 Cloudflare DNS（灰色云朵 DNS Only）直至显示绿色 Verified。',
          expectedResult: '站点访客留资/加购/下单事件实时同步进邮件平台联系人库。',
          verifySuccess: '自己填表或加购测试，几秒钟内能在 Klaviyo/Brevo Contacts 里看到测试邮箱及触发事件记录。',
          troubleshooting: '注意 Shopify 原生自带简易弃购邮件，若开启 Klaviyo 弃购流务必在 Shopify Notifications 关闭重复的自带弃购邮件避免连发两封。',
        },
        {
          stepNumber: 2,
          title: '上线第 1 条“欢迎序列”与第 2 条“弃购挽回 / B2B 培育流”',
          why: '先把最直接赚钱的两条自动化管道跑通，立刻接住正在浏览和犹豫的买家。',
          entryPath: 'Klaviyo -> Flows -> Create Flow / Brevo -> Automations',
          settings: 'Welcome Flow 设 3 封（立即发目录或 10% 折扣码 → D2 实力故事 → D5 畅销品提醒）；DTC 建 Abandoned Checkout 3 封（1h → 24h → 72h 限时券）；B2B 建 Lead Nurture 4 封（D3 案例 → D7 质检装柜 → D14 DDP 清关指南 → D30 新品报价，且设置“客户已回复则退出流程”规则）。',
          expectedResult: '所有触及条件的用户自动进入队列，后台实时显示打开率、点击率与挽回营收。',
          verifySuccess: '用自己的私人海外测试邮箱模拟弃购/填表，在规定时间点真实收到排版清晰、链接可点回的英文邮件。',
          troubleshooting: '弃购流封 1–2 不要一上来就给折扣，防止老外养成“故意弃购等打折”的习惯，把 5%–10% 限时券留到第 3 封（72 小时）。',
        },
        {
          stepNumber: 3,
          title: '每周五拉取 5 项漏斗指标对照诊断矩阵体检',
          why: '每周一次系统体检能第一时间发现哪个页面改坏了或哪个广告渠道质量下滑。',
          entryPath: 'GA4 Reports + Shopify Analytics / 表单统计表',
          settings: '固定记录本周：Bounce Rate、Avg Engagement Time、ATC/表单点击率、Checkout-to-Pay/提交完成率、Overall CVR，并与本章 7.2 基准值对比。',
          expectedResult: '精确圈出唯一偏低的环节（例如其余都达标，唯独结账到支付率骤降到 20%）。',
          verifySuccess: '团队能用一句话指出本周最大转化瓶颈在哪里，而不是凭感觉瞎猜。',
          troubleshooting: '分析各指标时务必按渠道和设备拆分看（例如只看手机端或只看 Meta 流量），平均值容易掩盖局部大问题。',
        },
        {
          stepNumber: 4,
          title: '针对异常环节，去 Clarity 看 20 段真实录屏再改版',
          why: '没有数据与录屏佐证的主观改版往往越改越差；眼见为实最省力。',
          entryPath: 'clarity.microsoft.com -> Recordings -> Filter（筛选停留 <15 秒或访问过结账/报价页却没进入 `/thank-you` 的会话）',
          settings: '连续看 20 段真机录屏和点击热图（Rage clicks 愤怒狂点、Dead clicks 无效点击），记录高频卡点（如运费骤增、按钮被遮挡、表单报错）。',
          expectedResult: '找到 1–3 个具体可修复的交互或文案障碍（如运费展示时机、表单字段过多）。',
          verifySuccess: '修复上线后，下一周对应环节漏斗转化率产生可验证的回升。',
          troubleshooting: '每次只改 1 个关键变量再观察 3–7 天，切忌一周内同时大改价格、排版和广告受众。',
        },
        {
          stepNumber: 5,
          title: '建立并锁死 1–3 人团队日/周/月固定运转日历',
          why: '独立站拼的是持续稳定的迭代，把动作固化进周历才能在 90 天内跑出复利。',
          entryPath: '团队共用飞书/日历看板设定每周一、三、五及每月底固定提醒',
          settings: '落实“日 30 分钟止损与极速接询盘、周一洗搜索词、周三上新素材与发 SEO 博客、周五对账有效询盘与看 Clarity、月底算 MER 与清理僵尸邮箱”。',
          expectedResult: '团队配合丝滑，不再出现“业务员抱怨询盘不回、投放抱怨网站不改、一个月才发 1 篇博客”的拖延。',
          verifySuccess: '连续 4 周无断档完成每周 2–3 条新素材 + 1–2 篇 SEO 干货 + 每周复盘记录。',
          troubleshooting: '每月清理僵尸邮件（超过 90–120 天从未打开任何邮件的联系人先移入 Sunset 唤醒或压制），能防止域名发信信誉下跌。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '靠 1 封运费结构调整 + 3 封弃购流单月多赚 $2,430 免费订单',
    context: '延续手册第 8 章 DTC 案例的真实诊断过程：某团队前期加购率已达健康水平，但进结账页后有超过 65% 的顾客放弃付款。',
    walkthrough: [
      '对照漏斗诊断矩阵发现前两环完全达标，问题锁死在“发起结账到支付率”异常偏低。',
      '打开 Clarity 回放 20 段结账页录屏，发现美国买家都是在最后一步突然看到额外 $12 运费后立刻关掉页面。',
      '立刻改为“满 $99 全场包邮”并在购物车抽屉加上包邮进度条 + 组合套装，同时开启 Klaviyo 3 封弃购挽回流（1h 提醒解答 → 24h 买家秀 → 72h 专属小券），结账转化率瞬间翻倍并单月免费追回 19 笔订单（$2,430）。',
    ],
    whyItWorks: '用漏斗指标缩小范围、用 Clarity 录屏看清真相、用 EDM 自动化接住犹豫客户，三步连招直接把已花钱买来的流量利润榨干。',
  },
  faq: [
    {
      question: 'B2B 外贸客户都是大老板，给他们发自动化跟进邮件会不会显得不真诚、像群发广告？',
      cause: '把 B2B 培育流写成了花里胡哨满屏“BUY NOW 50% OFF”的电商促销海报。',
      solution: 'B2B 培育邮件必须采用“纯文本商务信风格（Plain-text look）”，发件人用真实业务员姓名（如 `David from Apex Cooling`），内容不推销而是真正送价值（如客户所在国家的装柜案例实拍、DDP 清关避坑 PDF、工厂实测视频），并在流程中设置“一旦客户回信立刻自动退出培育序列”，改由业务员 1 对 1 接手。',
    },
    {
      question: '邮件列表越来越大，是不是留着所有历史邮箱每次全发更好？',
      cause: '舍不得把长期不打开邮件的地址剔除，担心少发一个人就少一个机会。',
      solution: '正好相反！Gmail 和 Outlook 会严密监控你的邮件打开率与垃圾投诉率。如果一直向半年都不点开邮件的僵尸地址发信，你的域名发信权重会持续下跌，连带着正常新客户的收件箱到达率也会掉进垃圾箱。因此每月必须按 SOP 清理或抑制僵尸联系人。',
    },
  ],
  summary: {
    keyTakeaways: [
      'DTC 首选 Klaviyo、B2B 推荐 Brevo/Mailchimp/HubSpot Free CRM；必配欢迎序列、弃购挽回流（DTC 追回 10%–15% 订单）、B2B 询盘培育流与售后复购流。',
      '用“跳出率、停留时长、加购/表单点击率、结账/提交率、全站 CVR”五项漏斗基准锁定问题，再看 20 个 Clarity 录屏改版，绝不盲改。',
      '1–3 人精锐小队（操盘手 + 素材内容 + 业务客服）严格执行“日 30 分 / 周 2 小时 / 月深度复盘”节奏即可高效运转。',
    ],
    nextStepHint: '全书四阶段全部方法论已学完！第8章将带你逐天拆解一个 B2B 工业制冷工厂站和一个 DTC 桌面极客品牌站的真实 90 天从 0 到 1 完整起盘复盘。',
  },
};
