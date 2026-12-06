import { ChapterData } from '../../types/course';

export const CHAPTER_1: ChapterData = {
  id: 'ch1',
  number: 1,
  slug: 'ch1-business-model',
  stageId: 'stage-1',
  title: '第1章：独立站底层商业逻辑、模式定位与竞品拆解',
  subtitle: '先定商业模式、算清首年真实预算、用 4 款免费工具看穿海外同行赚钱结构',
  readTimeMinutes: 14,
  deliverable: '明确 B2B 询盘站或 DTC 零售站定位 + 首年基建预算表 + 5 份欧美竞品独立站拆解记录',
  learningObjectives: [
    '理解为什么独立站是 Facebook、TikTok、YouTube、X、Instagram 社媒投流的终极流量承接底座，而不是“可有可无的官网名片”。',
    '掌握 B2B 外贸工厂询盘站（Lead Gen）与 DTC 跨境品牌零售站（E-Commerce）在转化动作、建站系统、展示重心、支付物流和考核指标上的五大本质差异。',
    '对照《首年真实成本控费表》，自己掌控域名与后台权限，将首年硬基建成本压在人民币 2,000–6,000 元级（约 $350–$900/年），避免 3 万–8 万元传统外包割韭菜。',
    '学会用 SimilarWeb、Wappalyzer/BuiltWith、Ahrefs/Semrush 与广告资料库，30 分钟内拆解 5 个欧美本土优秀竞品站。',
  ],
  foundations: {
    intro: [
      '在出海业务中，Amazon、阿里国际站等第三方电商平台就像“租来的商场柜台”——平台规则随时变动、佣金逐年上涨、同屏十家竞品贴脸比价，一旦遇到封店或账号受限，多年积累瞬间归零。',
      '独立站（Independent Website / Standalone Store）是你唯一完全拥有所有权的数字资产底座：域名、网页源码、访客数据、邮箱列表和广告像素全部沉淀在自己手里。它与前五册社媒/视频投流（FB、TT、YT、X、IG）不是二选一的关系，而是“前面五大渠道主动引流 + 独立站负责承接信任、收割成交与沉淀复购”的配合关系。',
    ],
    concepts: [
      {
        term: 'B2B 外贸询盘站',
        enTerm: 'Lead Generation (RFQ) Site',
        plainExplain: '不追求客户直接在网页上刷信用卡买走大货，而是展示工厂实力、工艺和案例，引导海外采购商提交询盘表单（RFQ）、下载目录、预约视频验厂或点击 WhatsApp 沟通。',
        whyItMatters: '大宗外贸交易客单价动辄数万美金、涉及定制（OEM/ODM）与账期，客户不会在网页直接付全款；独立站的任务是把陌生访客变成“愿意联系你的高意向买手”。',
      },
      {
        term: 'DTC 跨境品牌零售站',
        enTerm: 'Direct-to-Consumer E-Commerce',
        plainExplain: '品牌方跳过中间分销商，通过独立站直接把产品卖给海外终端消费者（C 端买家），买家选好规格后直接加购并在网站在线付款成交。',
        whyItMatters: 'DTC 站点要求极致的痛点场景呈现、顺畅的手机端结账体验和多种本地支付方式（如 Stripe、PayPal、Apple Pay），核心赚取品牌溢价和复购利润。',
      },
      {
        term: '有效询盘成本',
        enTerm: 'CPQL (Cost Per Qualified Lead)',
        plainExplain: '平均每获得 1 条“真正符合你工厂目标客户画像（如真实采购商/品牌商，而非个人买 1 件样品或发垃圾推广）”的询盘所花的广告费。',
        whyItMatters: '只看总表单数（CPL）容易被垃圾流量欺骗；只有紧盯 CPQL 与有效率，才能判断落地页和投流渠道是否真正赚钱。',
      },
      {
        term: '客单价与综合投产比',
        enTerm: 'AOV (Average Order Value) & MER',
        plainExplain: 'AOV 指平均每笔订单金额（总销售额 ÷ 总订单数）；MER（Marketing Efficiency Ratio）指全站总营收 ÷ 全渠道总广告费，用来衡量整体营销效率，不受单平台归因虚高干扰。',
        whyItMatters: '提高 AOV（例如满额包邮、组合套装）能直接摊薄单笔获客成本和物流费用，是 DTC 独立站扭亏为盈的关键杠杆。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-1-1-why',
      title: '1.1 为什么出海企业必须拥有自己的独立站？',
      paragraphs: [
        '无论你做传统 B2B 外贸出口还是跨境 B2C/DTC 零售，独立站都已经从“锦上添花的官网名片”升级为决定生意能否持续放大的核心基础设施。核心原因有三条：',
      ],
      bullets: [
        '彻底摆脱平台封店风险与比价内卷：独立站页面里只有你的品牌、你的工艺和你的价格，没有任何竞品广告位；客户数据（邮箱、手机号、浏览行为、像素资产）100% 沉淀在自己手里，不受平台抽佣涨价和算法突变裹挟。',
        '五大海外广告平台的开户与高转化必备前提：开设 Meta、TikTok、Google/YouTube、X 企业广告户均强制要求合规可访问的英文独立站；同时对于高客单价产品，独立站承载的深度信任感是单薄的社媒表单无法替代的。',
        '构建“付费冷启动 + SEO 免费流量 + 邮件免费复购”的复利机器：前 3 个月靠付费广告验证产品并回流现金流，第 4–12 个月靠独立站持续沉淀的 Google SEO 自然搜索流量和 EDM 邮件库，把综合获客成本拉低 40%–60%。',
      ],
      callouts: [
        {
          kind: 'supplement',
          title: '补充说明：为什么社媒表单不能完全替代独立站？',
          body: '原手册强调“高客单价产品需要独立站承载深度信任感”。对零基础学习者来说可以这样理解：海外采购商或高客单消费者看到你的短视频后，往往会点进品牌官网核查真实地址、检测认证、工程案例和退换/质保条款；如果没有专业独立站，哪怕前面广告点击率再高，大客户也不敢轻易下单或打预付款。',
        },
      ],
    },
    {
      id: 'sec-1-2-matrix',
      title: '1.2 B2B 外贸询盘站 vs DTC 零售独立站：核心差异决策矩阵',
      paragraphs: [
        '建站前必须明确主攻模式，切忌把 B2B 工厂站做成零售杂货铺，也不要把 DTC 品牌站做成冷冰冰的企业黄页。下表总结了两种模式在定位、技术栈、内容重心与核心指标上的全部差异：',
      ],
      diagramId: 'b2b-vs-dtc-matrix',
      table: {
        caption: 'B2B 外贸工厂询盘站 vs DTC 跨境品牌零售站核心差异对照表',
        headers: ['核心维度', 'B2B 外贸工厂询盘站（Lead Gen）', 'DTC 跨境品牌零售站（E-Commerce）'],
        rows: [
          [
            '核心转化动作',
            '提交询盘表单（RFQ）、下载电子目录、预约视频验厂、点击悬浮 WhatsApp',
            '加入购物车（Add to Cart）→ 发起结账 → 在线信用卡/PayPal 直接支付成交',
          ],
          [
            '首选建站系统',
            'WordPress（+ Elementor / GeneratePress），性价比最高、SEO 天花板最高',
            'Shopify，生态最成熟、结账转化率全网最高、免服务器运维',
          ],
          [
            '核心展示重心',
            '源头工厂产能、OEM/ODM 定制流程、MOQ、认证证书（CE/UL/ISO）、装柜与工程案例',
            '极致痛点场景图、使用前后对比（Before/After）、开箱体验、本地真实买家带图评价（Reviews）',
          ],
          [
            '支付与物流基建',
            '无需复杂在线收银台（常规走 T/T、信用证、信保；仅需简单 PayPal 收样品费）',
            '必须打通 Stripe + PayPal（欧美常配 Klarna/Apple Pay）及稳定海外仓/跨境专线小包',
          ],
          [
            '核心考核指标',
            '进站到有效询盘转化率（CVR 3%–8%）、单条有效询盘成本（CPQL）',
            '加购率（ATC 6%–10%）、全站支付转化率（CVR 1.8%–3.5%）、客单价（AOV）与复购率',
          ],
        ],
      },
      comparisons: [
        {
          label: '新手最易犯的定位混淆误区',
          leftTitle: '错误混搭：B2B 工厂站强行挂零售购物车',
          leftText: '大宗工业品或定制包装直接写个 $120 在线结算，不仅大买手觉得你不专业（无法谈阶梯价和定制工艺），还会引来大量只买 1 个的零散消费者占用客服精力。',
          rightTitle: '正确做法：单轨聚焦、各自配套',
          rightText: 'B2B 专注“工厂实力 + 参数规格 + 4 字段 RFQ 表单 + WhatsApp”；DTC 专注“痛点场景 + 星级评价 + 顺畅在线结账”。若兼营批发与零售，可主站做 DTC 并在导航/页脚单开 Wholesale 询盘页。',
        },
      ],
    },
    {
      id: 'sec-1-3-budget',
      title: '1.3 首年真实成本控费表（拒绝被传统建站外包割韭菜）',
      paragraphs: [
        '市面上大量外贸建站公司动辄报价 3 万–8 万元人民币“打包做个高端英文官网”，实际往往是套用几百块的粗糙模板、不给网站后台源码和域名控制权、每年还要交高额续费。自己掌握核心选型，首年硬基建成本完全可以控制在人民币 2,000–6,000 元以内：',
      ],
      table: {
        caption: 'B2B 与 DTC 独立站首年基建真实成本控费表（美元计价及避坑提示）',
        headers: ['费用科目', 'B2B 询盘站（WordPress 方案）', 'DTC 零售站（Shopify 方案）', '控费避坑提示'],
        rows: [
          ['域名注册 (.com)', '~$10–$12 / 年', '~$10–$12 / 年', '务必用自己账号注册，死锁最高所有权'],
          [
            '服务器 / 平台月租',
            'Cloudways / 优质海外 VPS：~$14–$28 / 月（约 $170–$330/年）',
            'Shopify Basic 套餐：$29–$39 / 月（年付约 $348/年）',
            'B2B 绝不买国内虚拟主机（海外访问极慢！）',
          ],
          [
            '主题与核心插件',
            'Astra/Kadence/Blocksy + Elementor Pro + WP Rocket：约 $150/年',
            '官方免费 Dawn 主题（$0）或精品付费主题（一次性 $250–$380）',
            '前期用免费轻量主题即可跑通，切忌买一堆拖慢速度的垃圾插件',
          ],
          [
            'CDN 加速与 SSL',
            'Cloudflare 免费版 ($0)',
            'Shopify 自带免费全球 CDN & SSL ($0)',
            'Cloudflare 免费版足以扛住绝大多数中小站全球加速与防护',
          ],
          [
            '企业域名邮箱',
            'Zoho Mail（$1/人/月）或 Google Workspace（$6–$7/人/月）',
            '同左',
            '严禁用 @qq.com 或 @gmail.com 当官方联系邮箱！',
          ],
          [
            '首年基建总计',
            '约 $350 – $550 / 年（折合 ¥2,500–¥4,000）',
            '约 $500 – $900 / 年（折合 ¥3,600–¥6,500）',
            '把省下来的几万元全部投入素材拍摄和冷启动测试预算！',
          ],
        ],
      },
      callouts: [
        {
          kind: 'verified-2026',
          title: '2026-12-06 官方价格核实：Shopify / Google Workspace / Zoho / Cloudways 最新计费说明',
          verifiedDate: '2026-12-06',
          sourceLabel: 'Shopify Pricing / Google Workspace / Zoho Mail / Cloudways 官方定价页',
          sourceUrl: 'https://www.shopify.com/pricing',
          body: '经核实官方最新定价：① Shopify Basic 套餐（USD 计价）按月付为 $39/月，按年付折合 $29/月（约 $348/年）；使用 Shopify Payments 免第三方交易佣金，若使用第三方收单网关则另收 2% 交易抽佣。② Google Workspace Business Starter 年付合约价为 $7.00 USD/人/月（按月灵活计费为 $8.40 USD/人/月），不再提供旧时 $6 档位。③ Zoho Mail Lite 5GB 年付 $1.00 USD/人/月（$12/年，支持 IMAP/POP）。④ Cloudways DigitalOcean 托管入门档（1GB RAM）起价 $11/月，但实际运行 WordPress + Elementor 生产站仍建议选用 2GB 档位（约 $24–$28/月，与手册预算区间一致）。所有价格均以官方实时地区币种与账单周期为准。',
        },
        {
          kind: 'warning',
          title: '资产所有权底线：绝不把域名注册在建站外包名下',
          body: '即使你以后找兼职设计师辅助美化页面，域名注册商账号、Cloudflare DNS 账号、服务器/Shopify 主账号和企业邮箱管理员账号也必须由企业自己实名注册与持有，只给协作者开临时子权限，避免后续扯皮丢失域名和客户数据。',
        },
      ],
    },
    {
      id: 'sec-1-4-competitor',
      title: '1.4 建站前必做：4 款免费工具彻底扒光竞品独立站',
      paragraphs: [
        '零基础新手建站最容易犯的错，就是闭门造车拍脑袋画原型图。正确做法是先找 5 个欧美本土卖得最好的同行独立站，用下面 4 款免费（或带免费额度）工具，在 30 分钟内拆解完他们的流量来源、技术栈、核心关键词和赚钱落地页：',
      ],
      bullets: [
        '1. SimilarWeb（查流量结构与核心国家）：输入竞品域名，一眼看穿它每月总访问量、Top 5 访客国家、以及流量占比——是靠 Google SEO 自然搜索、Paid Search 付费竞价，还是 Meta/TikTok 社媒引流？',
        '2. Wappalyzer / BuiltWith（扒建站技术栈与插件）：安装 Chrome 浏览器插件后打开竞品官网，立刻看到它用的是 Shopify 还是 WordPress、装了哪家邮件营销工具（如 Klaviyo）、用了哪家评论/表单插件、装了哪些广告像素（像素直接暴露了它在哪几个平台投钱！）。',
        '3. Ahrefs Free Traffic Checker / Semrush（扒核心赚钱关键词）：查竞品排名最靠前、带来最多免费搜索流量的 Top 20 页面和核心商业关键词，直接作为你建站规划栏目和写博客的蓝本。',
        '4. Meta Ad Library + Google Ads Transparency Center（扒竞品落地页）：去广告资料库点开竞品连续跑了 30 天以上的爆款广告链接，把它的广告落地页从头到尾完整截图保存——能连续投一个月的页面，都是竞品花几十万美金测出来的最高转化页面结构！',
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'prac-ch1-teardown',
      title: '30 分钟完成 5 个欧美竞品独立站拆解实操',
      summary: '在购买服务器或写任何页面文案前，按以下 5 步建立你的《竞品独立站拆解表》。',
      steps: [
        {
          stepNumber: 1,
          title: '用 Google 英文关键词筛选 5 个本土头部竞品站',
          why: '中文搜出来的同行往往也是外贸新手；用英文核心产品词直接搜美国/欧洲本土结果，才能看到真正转化率高的成熟独立站。',
          entryPath: '打开 Google 无痕浏览器窗口（或设置搜索地区为 United States / English）',
          settings: '搜索「产品英文核心词 + manufacturer / custom / wholesale（B2B）」或「产品词 + brand / shop（DTC）」，跳过 Amazon/Alibaba 等平台页，挑出 5 个独立品牌域名。',
          expectedResult: '得到 5 个与你产品线高度重合的欧美本土或头部出海独立站 URL。',
          verifySuccess: '打开这 5 个网站都能正常英文浏览，且底部有真实公司信息与清晰购买/询盘路径。',
          troubleshooting: '若结果全是大平台，在搜索词后加上 -amazon -alibaba -ebay 排除平台干扰。',
        },
        {
          stepNumber: 2,
          title: '安装 Wappalyzer 查看竞品技术栈与广告像素',
          why: '快速知道头部同行究竟用 Shopify 还是 WordPress，以及他们是否在用 Klaviyo、Meta Pixel、TikTok Pixel、Google Ads。',
          entryPath: 'Chrome 应用商店安装 Wappalyzer 插件 → 访问竞品首页并点击右上角插件图标',
          settings: '重点记录 CMS（Shopify / WordPress）、Marketing Automation（Klaviyo / Brevo / HubSpot）、Analytics & Pixels（GA4 / GTM / Meta / TikTok / Clarity）。',
          expectedResult: '明确判断你所在品类主流用的是哪套系统与工具组合。',
          verifySuccess: '5 个竞品的建站系统、邮件工具与广告渠道分布已填入对比表。',
          troubleshooting: '若页面插件显示很少，可去 builtwith.com 输入域名交叉核对历史技术栈。',
        },
        {
          stepNumber: 3,
          title: '用 SimilarWeb 与 Ahrefs 免费工具看流量来源与高流量页面',
          why: '确定同行主要靠 SEO 自然搜索赚钱还是靠付费广告拉新，找出他们最赚钱的品类页和博客主题。',
          entryPath: '访问 similarweb.com 及 ahrefs.com/traffic-checker，依次输入竞品域名',
          settings: '记录月均访问量、Top 3 国家占比、Organic Search vs Paid Search vs Social 比例，以及 Top 页面 URL。',
          expectedResult: '看清该品类的核心市场国家与主力流量引擎（例如 B2B 通常 Search 占比极高，DTC 通常 Paid Social + Search 并重）。',
          verifySuccess: '拿到至少 10–20 个已被竞品验证过能带来搜索流量的 URL 栏目灵感。',
          troubleshooting: '月访问量极小（如 <5,000）的冷门站 SimilarWeb 可能无数据，换体量更大的行业龙头再查。',
        },
        {
          stepNumber: 4,
          title: '去广告资料库找“连跑 30 天以上”的竞品落地页并长截图',
          why: '广告跑一天就关可能是测试失败；连续跑 30 天以上的广告，其点击跳转的落地页大概率经过了真金白银转化验证。',
          entryPath: '访问 facebook.com/ads/library 或 adstransparency.google.com，搜索竞品品牌名',
          settings: '筛选投放状态为 Active 且开始日期距今超过 30 天的广告，点击广告上的 CTA 按钮进入落地页（Landing Page）。',
          expectedResult: '获得 3–5 张竞品主力广告落地页的完整结构截图（首屏标题、卖点排布、表单/按钮位置、FAQ、评价墙）。',
          verifySuccess: '你能用自己的话总结出竞品首屏如何在 3 秒内讲清卖点，以及表单有几个字段。',
          troubleshooting: '部分竞品可能没投 Meta 而投了 Google Search，可两边同时搜索。',
        },
        {
          stepNumber: 5,
          title: '锁定商业模式与首年硬基建预算上限',
          why: '在花任何一分钱之前，用数据决策自己做 B2B 还是 DTC，避免盲目买贵套餐或找外包。',
          entryPath: '对照本章 1.2 决策矩阵与 1.3 成本控费表',
          settings: 'B2B 工厂站预留 $350–$550/年（WordPress + Cloudways + Cloudflare + Zoho/Workspace）；DTC 零售站预留 $500–$900/年（Shopify Basic + Dawn 主题 + 企业邮箱）。',
          expectedResult: '确定唯一主攻模式与技术选型，省下的预算明确划拨给素材拍摄与首月冷启动广告测试。',
          verifySuccess: '团队内部对“核心转化动作是什么、首年基建花费是多少”达成 100% 一致。',
          troubleshooting: '若既想做批发又想做零售，务必分清主次：先用一套主模式跑通首单盈利，再扩展第二入口。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '某外贸包装盒源头工厂建站前的模式校准与控费决策',
    context: '一家年出口额 2000 万人民币的定制礼盒工厂老板，原本准备花 4.8 万元找本地外包公司做一个“带在线购买功能的展示官网”。学完本章后团队重新做了竞品拆解。',
    walkthrough: [
      '用 SimilarWeb 和 Meta Ad Library 拆解了 5 家美国本地及出海定制包装头部站，发现全部采用“B2B 询盘 + 免费寄样/获取报价”模式，根本没有直接挂在线购物车结算大货。',
      '用 Wappalyzer 看到这 5 家有 4 家使用 WordPress 承载大量定制规格页与报价指南博客，从而收割大量 Google 搜索免费词（如 custom rigid box manufacturer）。',
      '果断取消 4.8 万元外包订单，改用 WordPress + Cloudways（$24/月）+ Cloudflare 免费版 + 企业域名邮箱自建，首年硬基建总花费仅约 $480（约 ¥3,500），把省下的 4.4 万元用于拍摄工厂流水线视频和首月 Google/Meta 测试预算。',
    ],
    whyItWorks: '先用免费工具看清成熟同行的真实成交路径，避免了“用 DTC 零售思路做 B2B 定制工厂站”和“花高价买外包黑盒模板”的双重灾难。',
  },
  faq: [
    {
      question: '我们工厂既有定制大单，也想顺便卖一些现货小批，该选 B2B 还是 DTC？',
      cause: '把两个决策周期和客单价完全不同的交易模型硬塞在同一个首页，会导致两头不讨好。',
      solution: '先明确哪一类贡献 80% 利润作为主模式。如果主营定制大单，全站按 B2B 询盘站打造（WordPress），只在样本收费或标准品专区提供简单的 PayPal 样品付款入口；如果主做标准化现货出海，按 DTC（Shopify）打造，再在顶部或页脚放置一个 Wholesale / Bulk Order 询盘表单承接顺带的 B 端客户。',
    },
    {
      question: '外贸独立站一定要找外包开发吗？零基础自己能做吗？',
      cause: '把“独立站建站”误解为需要从零手写代码的软件工程。',
      solution: '现在的 Shopify 和 WordPress + Elementor/轻量主题 都是可视化拖拽搭建，零代码基础按本课程第二章到第四章的 SOP 即可完整搭出达到专业转化标准的网站。把几万元外包费省下来投入产品实拍和冷启动测品，ROI 高得多。',
    },
  ],
  summary: {
    keyTakeaways: [
      '独立站是你唯一完全拥有数据、客户邮箱和像素所有权的数字资产底座，是承接 FB/TT/YT/X/IG 与 Google 流量的核心基础设施。',
      '建站前必须明确选型：B2B 外贸询盘站首选 WordPress（重工厂实力、认证、案例与 RFQ 询盘）；DTC 零售站首选 Shopify（重场景痛点、评价与高转化在线结账）。',
      '自己掌握域名、服务器/平台账号与邮箱控制权，首年基建成本完全可以控制在 $350–$900（¥2,500–¥6,500）。',
      '动手建站前先用 SimilarWeb、Wappalyzer/BuiltWith、Ahrefs/Semrush 与广告资料库拆解 5 个欧美竞品站。',
    ],
    nextStepHint: '第2章将带你一步步完成建站系统选型落地、域名与 Cloudflare 免费加速防刷配置、防进垃圾箱的企业邮箱解析，以及收款通道与五大法务合规页面。',
  },
};
