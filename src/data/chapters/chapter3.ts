import { ChapterData } from '../../types/course';

export const CHAPTER_3: ChapterData = {
  id: 'ch3',
  number: 3,
  slug: 'ch3-cro-architecture',
  stageId: 'stage-2',
  title: '第3章：高转化独立站页面架构、核心页设计与 CRO 优化',
  subtitle: '落地 3 秒清晰法则、首页黄金 7 屏、高转化产品页/广告专属落地页与 3 秒加载极速调优',
  readTimeMinutes: 19,
  deliverable: '符合“3 秒清晰法则”的首页黄金 7 屏原型 + 高转化产品页/广告落地页 + 移动端 <3s 测速达标',
  learningObjectives: [
    '掌握“3 秒清晰法则”与“首页到任何核心产品 ≤ 3 次点击”的扁平信息架构（IA）设计规范。',
    '逐屏拆解首页黄金 7 屏结构（Hero 首屏、信任背书条、核心产品矩阵、痛点与差异化、工厂/工艺实景、社会证明、临门一脚 CTA）。',
    '学会区分普通详情页（PDP）与广告专属落地页（Dedicated Landing Page）的设计心法，理解为何广告流量不能一股脑全扔到首页。',
    '动手排查并修复独立站转化率三大隐形杀手：加载超 3 秒（LCP ≤ 2.5s / WebP ≤ 150KB）、移动端适配灾难（≥16px / 吸底栏）、B2B 表单字段过长。',
  ],
  foundations: {
    intro: [
      '很多老板花大钱把网站做得酷炫动画满天飞，结果投了广告进来 90% 的访客不到 3 秒就点叉退出。原因很简单：海外买家进站时不是来欣赏艺术品的，他们带着非常功利的问题——“你是不是我要找的靠谱供应商/品牌？你能解决我什么问题？怎么联系或购买？”',
      '转化率优化（CRO，Conversion Rate Optimization）的本质，就是顺着海外买家的心理路径排布信息，同时扫除一切页面卡顿、排版错乱和表单繁琐的摩擦阻力。',
    ],
    concepts: [
      {
        term: '信息架构与 3 秒清晰法则',
        enTerm: 'Information Architecture (IA) & 3-Second Rule',
        plainExplain: '海外买家进入陌生网站后，大脑只需 3 秒钟就会决定“留下来看”还是“直接点叉关闭”。信息架构指网站导航菜单、品类层级和页面跳转逻辑的清晰程度。',
        whyItMatters: '如果首屏 3 秒内看不清“你是谁、你卖什么、为什么选你”，付费买来的点击流量就会瞬间流失超过一半。',
      },
      {
        term: '转化率优化',
        enTerm: 'CRO (Conversion Rate Optimization)',
        plainExplain: '在不增加额外广告费的前提下，通过优化页面结构、卖点呈现、信任证明、结账/表单摩擦和加载速度，把进站访客转化为询盘或订单的比例提升上去。',
        whyItMatters: '同样花 $3,000 投流，网站转化率从 1.5% 提升到 3.0%，相当于所有获客成本直接腰斩。',
      },
      {
        term: '产品详情页 vs 广告专属落地页',
        enTerm: 'PDP (Product Detail Page) vs Dedicated Landing Page',
        plainExplain: 'PDP 是网站常规的产品介绍页（保留完整导航）；Dedicated Landing Page 是专门承接某一条付费广告的着陆页，往往刻意隐藏顶部复杂导航和无关外链，只保留唯一转化路径。',
        whyItMatters: '去干扰的广告专属落地页，实测转化率通常比普通官网页高出 50%–100%。',
      },
      {
        term: '最大内容绘制时间',
        enTerm: 'LCP (Largest Contentful Paint)',
        plainExplain: 'Google 核心网页指标（Core Web Vitals）中最关键的速度指标，衡量访客打开网页后，首屏最大的一块核心内容（通常为主图或大标题）完成渲染的时间。',
        whyItMatters: '手机端 PageSpeed 目标 ≥ 75 分、LCP ≤ 2.5 秒、整页打开 ≤ 3 秒；超过 3 秒会流失 50%+ 的付费社媒流量。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-3-1-ia',
      title: '3.1 网站信息架构（IA）与“3 秒清晰法则”',
      paragraphs: [
        '整个网站的导航与结构必须极度扁平清晰，让第一次访问的海外买家不用思考就能找到目标：',
      ],
      bullets: [
        '顶部主导航栏不超过 5–6 个一级菜单：',
        'B2B 黄金导航：`Products`（按应用场景或品类下拉） | `Custom OEM/ODM` | `Projects / Cases` | `Factory & Quality` | `Blog / Resources` | 右侧醒目高对比色按钮 `Get a Quote`。',
        'DTC 黄金导航：`Shop All` | `Core Collections`（2–3 个主打系列） | `Reviews` | `About Us` | `Track Order` | 右侧搜索与购物车图标。',
        '页面深度红线：任何一款核心产品距离首页的点击次数绝不超过 3 次（首页 → 分类页 → 产品详情页），既方便买家浏览，也极大有利于 Google 爬虫抓取权重。',
      ],
    },
    {
      id: 'sec-3-2-homepage',
      title: '3.2 首页（Homepage）黄金 7 屏高转化排版结构',
      paragraphs: [
        '无论用 Elementor 还是 Shopify 搭建首页，都应严格按照海外买家“产生兴趣 → 建立信任 → 确认实力 → 采取行动”的心理路径排布以下 7 屏，切忌把公司领导致辞、企业新闻或大段纯文字墙塞到首页最前面：',
      ],
      diagramId: 'homepage-7-screens',
      table: {
        caption: '独立站首页（Homepage）黄金 7 屏排版规范与转化心理学',
        headers: ['屏次与模块', '核心排版内容与视觉要素', '转化心理学作用'],
        rows: [
          [
            '第 1 屏 · Hero 首屏（生死决定区）',
            '高清实景大图/静音循环短视频背景 + 1 句直击价值大标题（H1）（说清“卖什么 + 给谁用 + 核心差异”）+ 2 行量化副标题 + 1 个主 CTA 按钮（Get Free Quote / Shop Now）',
            '3 秒内回答买家灵魂三问：你是谁？你卖什么？为什么选你？',
          ],
          [
            '第 2 屏 · 信任背书条 (Trust Bar)',
            '一排简洁黑白灰图标：合作客户/媒体 Logo 墙，或 4 组硬核量化数字（18+ Years Factory / 60+ Countries Exported / ISO9001 & CE Certified / 4.9/5 Rated）',
            '瞬间消除对陌生海外网站的警惕感，建立权威第一印象。',
          ],
          [
            '第 3 屏 · 核心产品矩阵 (Core Categories)',
            '3–4 列整齐高清产品分类卡片（留白充足、白底或统一场景图），标明核心卖点、B2B 可标 MOQ 范围，DTC 标价格与星级',
            '充当视觉导购，把不同需求访客第一时间分流至精准品类页。',
          ],
          [
            '第 4 屏 · 痛点与差异化 (Why Choose Us)',
            '左右图文交替或对比表（Our Factory vs Traditional Trading Companies）：直给省 30% 成本、严格品控、快速交付与 DDP 门到门优势',
            '给买家一个理性的说服理由（为什么不买本地同行而选你）。',
          ],
          [
            '第 5 屏 · 工厂/工艺实景 (Process & Proof)',
            'B2B 放 4 步定制流程（图纸→打样→量产→验货发船）+ 车间自动化实拍视频 + 检测证书；DTC 放材质拆解、核心技术原理与 Before/After 实测',
            '彻底打消“是不是皮包公司/货不对板”的终极顾虑。',
          ],
          [
            '第 6 屏 · 社会证明 (Cases & Reviews)',
            'B2B 放带国家、项目名、实景落地照的工程案例与客户邮件/视频好评；DTC 放带真实买家自拍图与验证标（Verified Buyer）的五星评论墙',
            '用第三方真实声音替你成交，转化率最高可拉升 35%。',
          ],
          [
            '第 7 屏 · 临门一脚 CTA (Final Call to Action)',
            '高对比色通栏收尾模块：B2B 直接内嵌 4 字段极简报价表单（免再跳转！）；DTC 放首单立减 10% 邮箱订阅框或爆款直购入口',
            '兜住一路滑到底部的高意向深度阅读者，直接完成线索收割。',
          ],
        ],
      },
    },
    {
      id: 'sec-3-3-pdp-lp',
      title: '3.3 产品详情页（PDP）与广告专属落地页（Landing Page）设计心法',
      paragraphs: [
        '核心原则：千万不要把付费广告流量全一股脑扔到通用首页！ 广告卖的是具体某个爆款，点击后就该直接进入该产品的高转化详情页（PDP）或专属落地页（Landing Page）。',
      ],
      bullets: [
        '首屏黄金双栏布局（桌面端左图右文 / 手机端上图下文）：左侧放 6–8 张高清多角度图（含 1 条 15–30 秒核心实拍运行/使用视频、细节微距图、尺寸参数图与包装图）；右侧放清晰标题 + 星级/认证标 + 3–4 条精简核心卖点 Bullet Points（不写大段文字墙！）+ 醒目主行动按钮（B2B 为 `Request Factory Price & Catalog` + 次按钮 `Chat on WhatsApp`；DTC 为 `Add to Cart` + 支付图标 + 物流预计到达日）。',
        '详情页中后段必含 4 大成交模块：① 核心应用场景实拍图；② 清晰结构化技术参数表（B2B 采购经理必看，并提供 PDF 规格书一键下载）；③ 常见问题折叠栏（FAQ：直接提前解答 MOQ、运费关税、质保售后、定制周期等 5–6 个高频异议）；④ 底部再放一次直达表单或加购条。',
        '广告专属落地页（Dedicated Landing Page）去干扰技巧：如果是专门承接 Google/YouTube/Meta 单品广告的着陆页，刻意隐藏顶部复杂导航栏和无关外链，让访客进来后只有唯一路径——看懂卖点、看懂案例、填表或下单，实测转化率通常比普通官网页高出 50%–100%！',
      ],
    },
    {
      id: 'sec-3-4-cro-speed',
      title: '3.4 转化率优化（CRO）与“3 秒极速加载”调优清单',
      paragraphs: [
        '页面内容再好，如果加载转圈、手机上排版错位、或者表单像查户口一样难填，照样白烧广告费。以下是独立站转化率三大隐形杀手及立即可执行的修复动作：',
      ],
      copyTemplates: [
        {
          id: 'tpl-cro-3-killers',
          title: '独立站转化率三大隐形杀手与立即可执行的修复动作',
          badge: 'CRO 急救清单',
          context: '每上线一个新页面或落地页，逐条对照以下 3 项硬标准自检：',
          content: `1. 打开速度超过 3 秒（流失 50%+ 付费流量！）
   - 工具检测：用 pagespeed.web.dev 检测手机端得分（目标 ≥ 75 分，LCP ≤ 2.5s）。
   - 实操急救法：
     * 全站图片一律转为 WebP 格式且单张压缩至 150KB 以内；
     * 视频一律托管在 Cloudflare Stream / Vimeo / YouTube 延迟加载，严禁把 50MB MP4 直接上传服务器自动播放；
     * WordPress 安装 WP Rocket 或 LiteSpeed Cache 开启页面缓存、CSS/JS 压缩与懒加载（Lazy Load）。

2. 移动端适配灾难（80% 社媒流量来自手机！）
   - 实操自检：建完每一页必须亲自用真机 iPhone / 安卓打开测试；
   - 硬性标准：确保正文字号 ≥ 16px、按钮够大不误触、参数表格可横向滑动不撑破屏幕、底部可加一个吸底悬浮栏（Sticky Bar：Get Quote + WhatsApp）。

3. B2B 询盘表单字段过长吓跑买家
   - 精简原则：把 10 个必填项大刀阔斧精简到 4–5 个核心字段（Name、Business Email、WhatsApp/Phone、Estimated Qty / Requirement），去掉繁琐的传真、邮编、公司成立年份；
   - 转化闭环：填完必须跳转到独立的 /thank-you 感谢页（方便所有广告像素精准触发转化事件，且在感谢页引导加 WhatsApp 加速成单）。`,
        },
      ],
      callouts: [
        {
          kind: 'verified-2026',
          title: '2026-12-06 核实：Google Core Web Vitals 官方三大体验指标标准',
          verifiedDate: '2026-12-06',
          sourceLabel: 'web.dev Core Web Vitals 官方文档',
          sourceUrl: 'https://web.dev/articles/vitals',
          body: 'Google 当前 Core Web Vitals 三项核心指标为：LCP ≤ 2.5 秒（加载速度，与手册一致）、INP ≤ 200 毫秒（交互响应速度，已正式取代旧指标 FID）、CLS ≤ 0.1（视觉稳定性，防止页面加载时按钮突然跳位导致误触）。',
        },
      ],
    },
  ],
  practicalSteps: [
    {
      id: 'prac-ch3-cro',
      title: '页面上线前的极速压缩与真机 CRO 调优 5 步走',
      summary: '在进入第 4 章安装埋点之前，确保首页和主力落地页的阅读流畅度与加载速度完全达标。',
      steps: [
        {
          stepNumber: 1,
          title: '批量将全站图片转成 WebP 并压缩至 150KB 以内',
          why: '未压缩的 3MB PNG/JPG 原图是把独立站拖垮到 6 秒以上的头号元凶。',
          entryPath: '使用 Squoosh.app / TinyPNG，或 WordPress 插件 Imagify / ShortPixel（Shopify 会自动做部分 WebP 转换，但上传前也建议先控制尺寸）',
          settings: 'Hero 首屏大图宽度控制在 1600–1920px（≤150KB），产品图与图标控制在 800–1200px（≤80–120KB），格式统一导出为 WebP。',
          expectedResult: '整页总资源体积大幅下降，图片在 4G 手机网络下瞬间加载清晰。',
          verifySuccess: '打开 Chrome DevTools -> Network -> Img，刷新页面检查没有任何单张超过 200KB 的图片。',
          troubleshooting: '切忌为了省事直接从手机原相机导出 5MB 照片上传，务必经过压缩流程。',
        },
        {
          stepNumber: 2,
          title: '迁移本地重型 MP4 视频并配置首屏 Hero 黄金文案',
          why: '50MB 视频直接放服务器自动播放会卡死移动网络，且首屏必须 3 秒讲清卖点。',
          entryPath: '将车间实拍或产品使用视频上传至 Cloudflare Stream / Vimeo / YouTube',
          settings: '采用静音预览图占位或延迟加载嵌入；首屏 H1 标题采用“核心产品 + 目标客户 + 量化优势”公式，配 2 行副标题与 1 个高对比主按钮。',
          expectedResult: '首屏文字无需等待视频缓冲即可瞬间呈现，主按钮一眼可见。',
          verifySuccess: '用手机打开首页，在 3 秒内停住滑屏，请一位不懂你行业的同事看一眼能否说出“你卖什么、怎么找你买”。',
          troubleshooting: '若主标题被背景图遮挡看不清，给背景图加一层深色半透明渐变遮罩（Overlay rgba(15,41,66,0.55)）。',
        },
        {
          stepNumber: 3,
          title: '为广告流量单独搭建去导航的 Dedicated Landing Page',
          why: '把花钱买来的单品点击扔到通用首页，访客点两下无关菜单就跑光了。',
          entryPath: 'WordPress Elementor 页面属性选 Elementor Canvas（隐藏 Header/Footer 复杂菜单），或 Shopify 使用 PageFly / GemPages / 专属模板页',
          settings: '首屏双栏呈现（左图视频+右卖点与 CTA）；中后段放场景图、参数表（附 PDF 规格书下载）、FAQ 折叠栏、底部复现表单/加购栏。',
          expectedResult: '整张着陆页只围绕一个核心爆款与一个转化动作（填表或加购），无外链跳转干扰。',
          verifySuccess: '检查页面顶部没有任何多余的一级菜单链接，从头滑到尾平均只需 4–5 屏即可完成决策。',
          troubleshooting: '仍需在页面最底部保留公司主体名称与隐私/条款链接，满足广告平台合规审核。',
        },
        {
          stepNumber: 4,
          title: '精简 B2B 询盘表单并设置独立 /thank-you 感谢页',
          why: '缩短表单可立即提升提交率，独立感谢页则是广告像素准确记录转化的基石。',
          entryPath: 'WPForms / Elementor Form / Contact Form 7 设置面板',
          settings: '仅保留 4–5 个核心字段：Name、Business Email、WhatsApp/Phone、Estimated Qty / Requirement；提交后动作（Redirect）设为跳转至 `https://yourdomain.com/thank-you/`，并在感谢页加上企业 WhatsApp 二维码/直链按钮。',
          expectedResult: '买家 20 秒即可填完提交，跳转感谢页后有明确的下一步即时沟通引导。',
          verifySuccess: '自己填表测试提交，确认地址栏成功变为 `/thank-you/`，且企业邮箱收到全部字段通知。',
          troubleshooting: '切勿把所有字段设为非必须，Email 与需求描述建议必填，WhatsApp 可选填或带国家区号提示。',
        },
        {
          stepNumber: 5,
          title: '跑通 PageSpeed Insights 与真机 iPhone/安卓全屏检查',
          why: '桌面端看着好看，手机上经常字太小、表格撑爆横向滚动条或底部按钮挡住文字。',
          entryPath: '访问 pagespeed.web.dev 输入首页和落地页 URL 运行检测 + 真机打开页面',
          settings: 'WordPress 启用 WP Rocket / LiteSpeed Cache 缓存与图片 Lazy Load（首屏首图除外，首图不要 Lazy Load 以免拖慢 LCP）；检查手机正文字号 ≥ 16px、表格外包横向滑动容器、加吸底 Sticky Bar。',
          expectedResult: 'PageSpeed 手机端得分 ≥ 75 分，LCP ≤ 2.5s；真机无任何横向溢出。',
          verifySuccess: '用真机 iPhone Safari 左右拖动页面，页面整体稳固不晃动；表格仅在自身框内横向滑动。',
          troubleshooting: '若 LCP 仍然 >3 秒，排查是不是首屏大图开了 Lazy Load，或者页头加载了过多第三方字体文件。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '某工业激光设备站将广告落地页独立重构后的转化跃迁',
    context: '一家做光纤激光切割机的外贸站，最初直接拿官网首页投 Google 搜索广告，表单共有 11 个必填项，首页顶部挂了 38MB 的企业宣传片，结果点击率不错但转化率仅 0.8%。',
    walkthrough: [
      '把主推的 3kW 光纤激光切割机单独拆出一条 Dedicated Landing Page，隐藏顶部 8 个二级导航，首屏只讲“3kW Fiber Laser Cutter · Cut 20mm Carbon Steel Fast · Direct Factory Quote”。',
      '把 38MB 视频转码放到 Cloudflare Stream 延迟加载，全站图片压成 WebP，手机端加载时间从 6.4 秒降至 2.0 秒。',
      '把 11 字段表单砍成 4 个字段（Name / Work Email / WhatsApp / Material & Thickness），填完跳 `/thank-you` 引导加 WhatsApp。',
    ],
    whyItWorks: '同样流量成本下，广告落地页转化率从 0.8% 跃升到 4.3%，验证了“去干扰专属落地页 + 3 秒极速加载 + 4 字段表单”的叠加威力。',
  },
  faq: [
    {
      question: 'B2B 产品参数特别多，全删掉客户看不懂，不删又怕页面太长太乱怎么办？',
      cause: '把所有参数都用纯文本段落堆在首屏，导致非技术背景或初步筛选的买家感到压迫。',
      solution: '采用“首屏 3–4 条核心卖点 Bullet Points + 中段结构化技术参数对比表 + 提供 PDF 完整规格书一键下载”的分层结构。既有颜值，又能满足专业采购经理核对全部指标的需求。',
    },
    {
      question: 'PageSpeed Insights 桌面端跑分 95 分，为什么手机端只有 55 分？',
      cause: 'Google 默认用中低端手机模拟慢速 4G 网络测试移动端性能，未压缩的大图、多余 JS 插件和首屏视频对手机端惩罚极大。',
      solution: '重点针对手机端优化：关闭或延迟加载非首屏动画脚本，首屏图尺寸适配移动端宽度并转 WebP（≤150KB），清理无用字体包，WordPress 开启 WP Rocket 延迟执行非关键 JS。',
    },
  ],
  summary: {
    keyTakeaways: [
      '主导航 ≤ 5–6 个一级菜单，首页到任何核心产品 ≤ 3 次点击；首页严格按黄金 7 屏（Hero → 信任条 → 核心品类 → 差异化 → 工艺实景 → 案例评论 → 结尾 CTA）排布。',
      '付费广告严禁一股脑全扔首页，要使用去导航干扰、带双栏首屏 + 参数表 + FAQ + 底部转化条的产品页或专属落地页。',
      '守住 3 秒加载红线（PageSpeed 手机端 ≥ 75，LCP ≤ 2.5s，WebP ≤ 150KB，视频外链托管）。',
      'B2B 询盘表精简至 4–5 个字段并必须跳转到独立的 /thank-you 感谢页。',
    ],
    nextStepHint: '页面建得再漂亮，没装对追踪埋点也是瞎投广告。第4章带你用 GTM 一次性接通 GA4、GSC、Clarity 免费录屏与全平台服务端 CAPI，并对照 12 项上线终检清单正式发布网站。',
  },
};
