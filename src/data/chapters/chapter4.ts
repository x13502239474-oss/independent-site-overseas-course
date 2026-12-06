import { ChapterData } from '../../types/course';

export const CHAPTER_4: ChapterData = {
  id: 'ch4',
  number: 4,
  slug: 'ch4-tracking-launch',
  stageId: 'stage-2',
  title: '第4章：全链路数据埋点、追踪基建与上线前终检',
  subtitle: 'GTM 总控分发、GA4 关键事件、GSC 地图提交、Clarity 免费录屏、CAPI 服务端回传与上线 12 项终检',
  readTimeMinutes: 17,
  deliverable: '全网亮绿灯的 GTM+GA4+Clarity+CAPI 追踪体系 + 已提交 sitemap 的 GSC + 12 项全钩上线终检表',
  learningObjectives: [
    '掌握 Google Tag Manager（GTM）“一处部署，全网分发”的标准化追踪架构，告别往源码硬塞七八段代码的混乱做法。',
    '学会配置 GA4 关键事件（/thank-you 表单成功页、purchase、WhatsApp 点击）、Google Search Console（TXT 验证与 sitemap.xml 提交）以及 100% 免费的 Microsoft Clarity 热力图与用户录屏。',
    '理解为什么纯浏览器端像素会丢失 20%–35% 转化信号，并分别在 Shopify 与 WordPress 上打通 Meta CAPI、Google 增强型转化与 TikTok Events API 服务端回传。',
    '在投出第一分钱广告前，逐项打钩完成《独立站正式上线前 12 项终检清单》，避开 WordPress“禁止搜索引擎索引”等致命新手坑。',
  ],
  foundations: {
    intro: [
      '独立站上线前最容易被跳过的步骤，就是“埋点与终检”。很多卖家刚建好站就迫不及待充钱投 Meta 或 Google 广告，烧了 $1,000 后发现后台 0 转化，不知道是客户没填表、还是填了表像素没触发、抑或是结账按钮在手机上根本点不动。',
      '第 4 章的任务是给你的独立站装上“黑匣子和仪表盘”：不仅让每个广告平台精准收到每一次转化回传，还能让你像站在海外买家身后一样，亲眼回放他们在你网站上的每一步鼠标滑动和点击卡点。',
    ],
    concepts: [
      {
        term: '代码管理器',
        enTerm: 'Google Tag Manager (GTM)',
        plainExplain: '全站数据追踪的“总控配电箱”。你只需要在网站源码里安装 1 段 GTM 容器代码，以后无论是加 GA4、Meta Pixel、TikTok Pixel 还是 Clarity，全在 GTM 网页后台点几下发布，不用反复找程序员改网站代码。',
        whyItMatters: '避免七八段追踪脚本直接堆在网站源码里互相冲突报错或把网页拖成蜗牛。',
      },
      {
        term: '服务端转化回传',
        enTerm: 'CAPI / Enhanced Conversions / Events API',
        plainExplain: '传统像素靠买家浏览器直接向广告平台汇报转化，但苹果 iOS 隐私拦截和广告屏蔽插件会拦掉 20%–35% 的信号。服务端回传是由你的网站服务器在后台直接把加密后的转化数据安全传回给 Meta、Google 或 TikTok。',
        whyItMatters: '能把丢失的转化信号补回来，让广告平台的 AI 算法真正学会“什么样的人会下单/留资”，大幅提升投产比。',
      },
      {
        term: 'Google 搜索控制台',
        enTerm: 'Google Search Console (GSC)',
        plainExplain: 'Google 官方免费的 SEO 体检与收录监控后台。用来告诉 Google“我的网站有哪些页面（sitemap.xml）”、查看哪些页面已被收录、以及海外买家究竟搜了什么英文词点进你的网站。',
        whyItMatters: '不提交 GSC，新站靠 Google 自己慢慢爬可能需要等几周甚至漏收页面；提交后通常几天内就能启动收录监测。',
      },
      {
        term: '用户行为录屏与热力图',
        enTerm: 'Microsoft Clarity',
        plainExplain: '微软提供的 100% 永久免费用户行为透视工具，只要装上代码就能录制海外真实访客在你网站上的滚动深度、点击热区和卡顿操作视频。',
        whyItMatters: '当广告带来 300 个点击却 0 询盘时，回放 20 个 Clarity 录屏就能一眼看清客户到底卡在哪一屏，绝不盲改网页。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-4-1-gtm',
      title: '4.1 Google Tag Manager（GTM）统一埋点架构',
      paragraphs: [
        '严禁把 GA4、Meta Pixel、Google Ads、TikTok Pixel、X Pixel、Clarity 等七八段代码全直接硬塞进网站源码里——既容易冲突报错，又会把网站拖慢成蜗牛。行业唯一标准做法是通过 Google Tag Manager（GTM）当总控开关：',
      ],
      diagramId: 'gtm-tracking-hub',
      copyTemplates: [
        {
          id: 'tpl-gtm-arch',
          title: '独立站标准化全链路数据追踪架构（一处部署，全网分发）',
          badge: '架构示意',
          context: '全站只挂载 1 份 GTM 容器（`GTM-XXXXXXX`），所有分析与广告像素均由 GTM 统一按触发器（Trigger）下发：',
          content: `                      [独立站仅需安装 1 段 GTM 容器代码]
                                      │
         ┌───────────────┬────────────┼────────────┬───────────────┐
         ▼               ▼            ▼            ▼               ▼
    [GA4 分析]    [Meta Pixel]  [Google Ads]  [TikTok/X]  [Microsoft Clarity]
   (真实会话/归因)  (+CAPI 回传)  (+增强型转化)  (+Events API)  (免费热力图/录屏)`,
        },
      ],
    },
    {
      id: 'sec-4-2-ga4-gsc-clarity',
      title: '4.2 GA4、Google Search Console 与免费录屏神器 Clarity 配置',
      paragraphs: [
        '三大基础监控工具全部免费，建议在网站正式引流前一次性配置完毕：',
      ],
      bullets: [
        '1. GA4（Google Analytics 4）：通过 GTM 安装 GA4 配置标签，在管理 → 事件中将 `/thank-you` 表单成功页（或 DTC 的 `purchase` 事件）以及点击悬浮 WhatsApp 按钮标记为关键事件（Key Events / 转化），用于跨渠道统一核对各广告平台的真实会话留存与转化质量。',
        '2. Google Search Console（GSC — SEO 必备免费官方工具）：登录 `search.google.com/search-console`，通过 Cloudflare DNS 添加 TXT 记录一键验证域名所有权；第一时间提交网站地图 `https://yourdomain.com/sitemap.xml`，定期监控哪些页面已被 Google 收录、哪些搜索词正在给你带免费自然点击，以及是否存在移动端抓取报错。',
        '3. Microsoft Clarity（100% 永久免费的用户行为透视镜）：同样经 GTM 一键部署。当发现广告带来了 300 个点击却 0 询盘时，打开 Clarity 直接回放海外买家的真实操作录屏与点击热力图——你能亲眼看到客户是在哪一屏滑走、是不是表单提交按钮报错点不动、还是卡在运费页面被吓跑，一眼定位 CRO 病根！',
      ],
      callouts: [
        {
          kind: 'verified-2026',
          title: '2026-12-06 官方名称核实：GA4 已将 Conversions 正式更名为 Key Events（关键事件）',
          verifiedDate: '2026-12-06',
          sourceLabel: 'Google Analytics 官方帮助中心',
          sourceUrl: 'https://support.google.com/analytics/answer/12966437',
          body: '进入 GA4 后台（Admin -> Data display -> Events）时，旧版文档里的“Mark as conversion（标记为转化）”开关在英文新界面中已统一称为“Mark as key event（标记为关键事件）”，而只有导入到 Google Ads 用于出价优化的动作才在 Google Ads 侧被称为 Conversions。中英文对照操作时请注意识别。',
        },
      ],
    },
    {
      id: 'sec-4-3-capi',
      title: '4.3 跨平台像素与服务端回传（CAPI / Enhanced Conversions）协同',
      paragraphs: [
        '由于苹果 Safari/iOS 隐私拦截与浏览器广告屏蔽插件，纯靠前端浏览器像素会丢失 20%–35% 的转化信号，导致广告算法盲人摸象。务必同步打通服务端回传：',
      ],
      bullets: [
        'Shopify 站点：直接在应用商店安装官方渠道（Facebook & Instagram、Google & YouTube、TikTok）并勾选最高级数据共享（Maximum / Enhanced），即可零代码自动开启全部平台的服务端 CAPI 与增强型转化。',
        'WordPress 站点：安装官方插件（如 PixelYourSite、Site Kit by Google）或配合 Stape.io / Server-Side GTM 低成本开启 Meta CAPI、Google Enhanced Conversions 与 TikTok Events API，并用各平台官方 Helper 插件实测走完一遍下单/填表流程，确保所有转化亮绿灯且无重复计数。',
      ],
      callouts: [
        {
          kind: 'warning',
          title: '避坑提醒：切忌 GTM 与 Shopify/WordPress 插件重复发同一笔转化',
          body: '如果 Shopify 已经启用了官方 Facebook & Instagram / Google & YouTube 应用进行结账与 CAPI 回传，就不要再在 GTM 里手写重复的 Purchase 触发代码；同样，WordPress 开启 PixelYourSite 接管像素后，要确认与 GTM 之间分工明确，用浏览器 Helper 插件和事件去重 ID（Event ID）核查“无重复计数（Deduplication）”。',
        },
      ],
    },
    {
      id: 'sec-4-4-checklist',
      title: '4.4 独立站正式上线前 12 项终检清单（逐项打钩再投钱！）',
      paragraphs: [
        '在开跑任何一条付费广告之前，必须亲自按以下 12 项硬性验收标准逐一排查并实测通过：',
      ],
      table: {
        caption: '独立站正式上线前 12 项终检硬性验收标准',
        headers: ['编号', '核查模块', '上线前硬性验收标准'],
        rows: [
          ['01', '全站 HTTPS 安全锁', '访问 http:// 与 www 均自动 301 跳转至统一 https:// 首选域名，无混合内容警告'],
          ['02', '全球加载速度实测', 'PageSpeed Insights 手机端 ≥ 70 分、首屏加载 ≤ 3 秒，全站图片已转 WebP 压缩'],
          ['03', '移动端真机全遍历', '用真实 iPhone 与安卓手机走遍首页、分类页、产品页、表单/结账页，无错位、无截断'],
          ['04', '全站表单实测（含防刷）', '亲自提交每个表单：确认能跳转 /thank-you、企业邮箱秒收到通知、Cloudflare Turnstile 正常'],
          ['05', '支付全流程实测（DTC）', '真实用海外卡/PayPal 跑通一笔 $1 测试单并测试退款，确保无报错、确认邮件自动发出'],
          ['06', 'WhatsApp / 社媒链接', '所有悬浮图标与页脚社媒外链均能精准打开正确企业号，无 404 死链与模板残留默认链接'],
          ['07', '英文文案母语级校对', '清除所有中式英文（Chinglish）、拼写错字与模板自带的 Lorem ipsum 占位假字'],
          ['08', '五大法务页完整挂底', 'Contact / Privacy / Terms / Shipping / Return 五大页面完整无缺且地址邮箱一致'],
          ['09', 'SEO 基础开关核查', 'WordPress 设置 → 阅读 → 务必取消勾选“建议搜索引擎不索引本站点”（极多新手中招！）'],
          ['10', 'GSC 站点地图提交', 'Google Search Console 已验证域名并成功提交 sitemap.xml 与 robots.txt 正常'],
          ['11', '全平台埋点亮绿灯', 'GA4 实时报告、Meta/Google/TikTok/X 像素测试事件均已实测收到正确转化回传'],
          ['12', '自动定时备份开启', '服务器或插件（如 UpdraftPlus）已配置每日/每周异地自动备份，防误操作或被攻击'],
        ],
      },
    },
  ],
  checklistChapterSlug: 'ch4-tracking-launch',
  checklistSectionTitle: '第4章 上线前 12 项终检交互清单（实时保存进度）',
  practicalSteps: [
    {
      id: 'prac-ch4-tracking',
      title: '零基础 5 步接通 GTM + GA4 + Clarity + GSC + CAPI 测试亮灯',
      summary: '严格按以下顺序配置与测试，保证数据准确、不重复计数且全站合规收录。',
      steps: [
        {
          stepNumber: 1,
          title: '创建 GTM 容器并挂载到独立站全站页头',
          why: '先把总控代码装进网站，后续所有监控工具都可以在 GTM 内统一管理。',
          entryPath: 'tagmanager.google.com -> Create Account & Container (Web) -> 获取 GTM-XXXXXXX 代码',
          settings: 'WordPress 可通过 WPCode / GTM4WP 插件填入容器 ID；Shopify 在 Online Store -> Themes 或官方推荐 Custom Pixel / theme.liquid 头部填入（注意结账页数据优先走官方 App）。',
          expectedResult: '进入 GTM Preview（预览模式）输入你的域名，能顺利弹出 Tag Assistant Connected 窗口。',
          verifySuccess: '页面右下方出现“Tag Assistant 已连接”提示窗，说明容器加载正常。',
          troubleshooting: '若连不上，检查是否开启了极端缓存插件合并了 GTM 内联脚本，或在浏览器关闭了广告拦截插件。',
        },
        {
          stepNumber: 2,
          title: '在 GTM 中部署 GA4 与 Microsoft Clarity',
          why: '同时拿回“全渠道流量来源/关键事件数据”与“真实买家操作录屏”。',
          entryPath: 'GTM -> Tags -> New：分别新建 Google Tag（填 GA4 `G-XXXXXXX`）和 Microsoft Clarity（填 Project ID 或通过社区模板安装）',
          settings: 'Trigger 选 All Pages 并发布（Publish）；然后进入 GA4 -> Admin -> Events，把访问 `/thank-you` 页面建为自定义事件（例如 `generate_lead`）并打开“Mark as key event”开关；同时把 WhatsApp 链接点击也设为关键事件。',
          expectedResult: 'GA4 Realtime 实时报告显示当前在线访问；Clarity 后台几分钟后出现首条录屏与点击热图。',
          verifySuccess: '自己访问网站并填表进入 `/thank-you`，在 GA4 Realtime 的 Key events 栏看到数量 +1。',
          troubleshooting: '若 GA4 实时有访问但没记录关键事件，检查事件规则条件中 Page Path 是否精确匹配 `/thank-you`。',
        },
        {
          stepNumber: 3,
          title: '验证 Google Search Console 并提交 sitemap.xml',
          why: '让 Google 正式认识你的独立站并定期抓取所有产品和文章页面。',
          entryPath: 'search.google.com/search-console -> Add Property (Domain) -> 复制 TXT 验证字符串',
          settings: '登录 Cloudflare DNS 添加该 TXT 记录完成验证；随后点击左侧 Sitemaps，填入 `sitemap_index.xml`（Yoast/Rank Math）或 `sitemap.xml`（Shopify）并提交。',
          expectedResult: 'Sitemaps 状态显示绿色的 Success（成功）。',
          verifySuccess: '访问 `https://yourdomain.com/sitemap.xml`（或 `sitemap_index.xml`）能看到正常 XML 页面列表，且 WordPress 设置→阅读中“Discourage search engines from indexing this site”绝对未勾选。',
          troubleshooting: '若 GSC 提交报错 404，检查 SEO 插件是否开启了 XML Sitemaps 功能，以及 `robots.txt` 是否误封了爬虫。',
        },
        {
          stepNumber: 4,
          title: '开启跨平台服务端回传（CAPI / 增强型转化）并测通绿灯',
          why: '弥补 iOS/Safari 屏蔽导致的 20%–35% 前端像素丢失，让广告算法学习完整信号。',
          entryPath: 'Shopify：App Store 装官方渠道并选 Maximum/Enhanced；WordPress：PixelYourSite / Site Kit + Stape.io/Server-Side GTM',
          settings: '在 Meta Events Manager -> Test Events 输入网站域名测试；用 Google Tag Assistant、Meta Pixel Helper、TikTok Pixel Helper 走完一遍“进站→看产品→填表/加购结账”。',
          expectedResult: '每个平台都能同时看到 Browser（浏览器端）与 Server（服务端）收到事件且正确去重（Deduplicated）。',
          verifySuccess: '各平台 Helper 扩展图标亮绿色，Events Manager 测试列表实时跳出 Lead / Purchase 且无重复 2 倍计数。',
          troubleshooting: '若出现同一笔订单算了两次，检查是否既在主题代码里手贴了像素又装了官方通道插件，关闭其中多余的前端脚本。',
        },
        {
          stepNumber: 5,
          title: '完成 12 项终检与 $1 真实测试单，并开启自动异地备份',
          why: '防止正式投流后才发现付款报错、链接 404 或服务器意外损坏无备份可恢复。',
          entryPath: '对照本章 4.4 表格与下方交互终检清单逐条核验',
          settings: 'DTC 站点改一个测试商品价格为 $1 或发内部折扣券，用真实海外信用卡和 PayPal 跑通一次付款再操作一次退款；WordPress 配好 UpdraftPlus 或 Cloudways 每日/每周异地自动备份。',
          expectedResult: '12 项检查全部打钩，收到真实的付款/退款邮件通知，后台留有最新全站快照。',
          verifySuccess: '手头拥有完整的《上线终检全绿灯截图》，可以放心进入第三阶段拉新推广。',
          troubleshooting: '千万别忘了在测完 $1 测试单后把商品价格改回原价并删掉测试链接！',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '某 DTC 户外装备站靠 Clarity + CAPI 挽回 30% 丢单与像素漏数',
    context: '该站 Meta 后台显示每次转化成本高达 $68，但店铺实际订单比像素多出近 30%，同时很多用户进了结账页没付款。',
    walkthrough: [
      '通过 Shopify 官方 Facebook & Instagram 渠道将数据共享从基础档切到 Maximum（开启 Meta CAPI 服务端回传），一周内把被 iOS 拦截的 28% 订单回传重新找回，Meta 算法精准度大幅提升，CPA 降至 $41。',
      '打开 Microsoft Clarity 连续看了 15 段移动端的弃购录屏，发现安卓手机端底部悬浮客服图标刚好挡住了 PayPal 结账按钮的右下角，客户点了两下没反应就直接关闭了。',
      '调整悬浮按钮位置并清理了结账页冗余字段，再对照 12 项清单跑通 $1 实单复测，结账通过率立刻恢复正常。',
    ],
    whyItWorks: 'CAPI 解决“广告平台看不见真实转化”的算法瞎跑问题，Clarity 解决“运营看不见真机卡顿”的转化黑洞问题。',
  },
  faq: [
    {
      question: '为什么 Google Ads / Meta / TikTok 后台报的转化加起来有 80 个，但我邮箱和店铺总共只收到 50 个？',
      cause: '各广告平台都有自己的归因窗口（比如 7 天点击 + 1 天浏览），同一个买家可能先刷到 TikTok、又点过 Meta 再去 Google 搜品牌下单，三个平台都会把这 1 笔功劳记到自己头上。',
      solution: '这是正常现象。要以独立站后端真实订单/询盘记录 + GA4（配合第 6 章的统一 UTM 规范）作为唯一真相源对账，切勿把各广告平台后台转化数简单相加。',
    },
    {
      question: 'WordPress 设置里那个“建议搜索引擎不索引本站点”开关到底什么时候该开、什么时候必须关？',
      cause: '很多建站员在搭测试模板时怕未完成的半成品被 Google 收录，勾选了该选项，结果正式上线后忘记取消。',
      solution: '仅在网站还处于纯空白占位或未填完假字时临时勾选；只要进入正式上线终检第 09 项，必须第一时间在「设置 → 阅读（Settings → Reading）」取消勾选“Discourage search engines from indexing this site”并保存，否则 Google 永远不会把你的页面放进搜索结果！',
    },
  ],
  summary: {
    keyTakeaways: [
      '全站只装 1 段 GTM 容器代码，统一分发 GA4、Meta/Google/TikTok/X 像素与 Microsoft Clarity。',
      'GA4 将 `/thank-you`、结账完成（`purchase`）和 WhatsApp 点击设为关键事件（Key Events）；GSC 用 TXT 验证域名并提交 `sitemap.xml`；Clarity 用来免费看录屏找 CRO 病根。',
      '必须开启服务端回传（CAPI / Enhanced Conversions / Events API），找回因浏览器隐私拦截丢失的 20%–35% 转化信号。',
      '上线投流前务必逐项跑完 12 项终检（含 $1 支付实测、取消 WordPress 禁止索引、自动定时备份）。',
    ],
    nextStepHint: '网站已经装好“雷达”并安全上线。第5章正式开启第三阶段：打造零广告费的 Google SEO 长效自然流引擎，与第6章的全域付费投流形成左右手协同。',
  },
};
