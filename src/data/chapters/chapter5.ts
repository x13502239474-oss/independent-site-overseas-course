import { ChapterData } from '../../types/course';

export const CHAPTER_5: ChapterData = {
  id: 'ch5',
  number: 5,
  slug: 'ch5-google-seo',
  stageId: 'stage-3',
  title: '第5章：零广告费长效获客引擎——Google SEO 与内容运营 SOP',
  subtitle: '三大 SEO 支柱、100–200 商业词库分级、On-Page 五项硬规范、高转化博客矩阵与安全外链建设',
  readTimeMinutes: 17,
  deliverable: '包含 100–200 词的《核心 SEO 词库》+ 全站 On-Page & Schema 规范模板 + 首批 20 篇高意向博客规划',
  learningObjectives: [
    '建立对 Google SEO 正确的时间预期（3–6 个月起势、6–12 个月爆发）与三大支柱权重配比（技术 20% / 页面内容 50% / 站外外链 30%）。',
    '学会用 Google Keyword Planner、Ahrefs/Semrush 与搜索下拉词建立 100–200 词的《核心 SEO 词库》，按交易采购词、对比价格词、痛点教程词精准匹配承接页面。',
    '逐条执行页面级 SEO（On-Page SEO）五项硬性规范：语义化 URL、Title/Meta、H1–H3 层级、图片 Alt 与内链网、Schema 结构化数据。',
    '掌握“AI 辅助初稿 + 真实工厂实拍图/参数/案例人工精修”的高转化博客 SOP，并严格避开淘宝/Fiverr $10 垃圾外链包红线。',
  ],
  foundations: {
    intro: [
      '付费广告停充即停流，而 Google SEO 是一场“前期播种、后期躺赚”的复利游戏：当海外采购商在 Google 主动搜索你的产品制造词或价格对比词时，你的网站自然排在首页前三，买家点进来既不花你一分钱点击费，天然信任度还比广告位高出一截。',
      '新站通常在持续执行 3–6 个月后开始稳定起自然流量，第 6–12 个月迎来高意向免费询盘/订单爆发。',
    ],
    concepts: [
      {
        term: '技术 SEO / 页面与内容 SEO / 站外外链',
        enTerm: 'Technical (20%) / On-Page & Content (50%) / Off-Page Backlinks (30%)',
        plainExplain: '技术 SEO 确保爬虫跑得动、网页快；页面与内容 SEO 决定你能不能用买家搜的词给出最好的回答；站外外链则是其他权威网站给你的“投票推荐链接”。',
        whyItMatters: '对中小独立站而言，On-Page & Content 占 50% 决定性比重，是以小博大抢下高意向商业长尾词的核心战场。',
      },
      {
        term: '搜索意图分级',
        enTerm: 'Search Intent (Transactional / Comparison / Informational)',
        plainExplain: '不同英文搜索词背后买家的购买紧迫度完全不同：搜“custom rigid box manufacturer”的人立刻要找厂报价；搜“packaging design checklist”的人还在早期学习调研。',
        whyItMatters: '把交易词配给产品/品类页，把对比和价格词配给高转化博客，把教程词配给免费 PDF 留资（Lead Magnet），才不会出现“写了一堆没人买的文章”。',
      },
      {
        term: '内链网与规范化标签',
        enTerm: 'Internal Linking & Canonical Tag',
        plainExplain: '内链是从你自己的博客文章里加超链接指向你的核心产品页/品类页，像水渠一样把文章积攒的权重导向能成交的页面；Canonical 标签则告诉 Google 多个相似网址里哪一个是正版主页面，防止权重分散。',
        whyItMatters: '每篇新博客必须加 2–4 条内链指向核心产品或品类页，否则博客有流量却带不动产品页排名。',
      },
      {
        term: '结构化数据',
        enTerm: 'Schema Markup (JSON-LD)',
        plainExplain: '一段嵌入网页后台的标准化代码（可用 Yoast SEO / Rank Math 或 Shopify 插件自动生成），让 Google 一眼读懂这是产品价格、五星评价、公司信息还是 FAQ 问答。',
        whyItMatters: '部署 Product、FAQPage、Organization、Review Schema 后，网站在 Google 搜索结果中可亮出五星评分、价格区间或折叠问答，点击率（CTR）立涨 30%。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-5-1-pillars',
      title: '5.1 独立站 SEO 三大底层支柱与正确时间预期',
      paragraphs: [
        'Google SEO 是一场“前期播种、后期躺赚”的复利游戏：新站通常在持续执行 3–6 个月后开始稳定起自然流量，第 6–12 个月迎来高意向免费询盘/订单爆发。核心聚焦三大支柱：',
      ],
      diagramId: 'seo-three-pillars',
      bullets: [
        '1. 技术 SEO（Technical SEO，占 20%）：网站快（Core Web Vitals 绿标）、移动友好、无 404 死链、清晰 `sitemap.xml` 与规范化标签（Canonical Tag），确保 Google 爬虫顺畅抓取。',
        '2. 页面与内容 SEO（On-Page & Content，占 50%）：精准匹配海外买家搜索意图的品类页、产品页与深度专业文章，这是中小独立站以小博大的绝对核心。',
        '3. 站外权威与外链（Off-Page & Backlinks，占 30%）：获取海外行业网站、媒体、博客指向你网站的自然链接，向 Google 证明你不是野鸡站而是行业权威。',
      ],
    },
    {
      id: 'sec-5-2-keywords',
      title: '5.2 商业关键词研究与意图分级（绝不瞎写没人搜的文章！）',
      paragraphs: [
        '使用 Google Keyword Planner（免费）、Ahrefs / Semrush 及 Google 搜索框下拉联想词，围绕核心产品建立包含 100–200 个词的《核心 SEO 词库》，按搜索商业意图精准分配到不同页面类型：',
      ],
      table: {
        caption: '《核心 SEO 词库》三大商业意图分级与承接页面矩阵',
        headers: ['关键词类型', '典型英文搜索词示例', '商业意图强度', '对应承接页面'],
        rows: [
          [
            '1. 交易/采购核心词 (Commercial / Transactional)',
            'custom rigid box manufacturer / wholesale aluminum windows China / buy 3kW fiber laser cutter',
            '★★★★★（立刻要买）',
            '首页 + 核心品类页（Collection） + 产品详情页（PDP）',
          ],
          [
            '2. 选型对比与价格词 (Comparison & Cost)',
            'fiber laser vs CO2 laser for metal / how much does custom packaging cost / top 10 CNC manufacturers',
            '★★★★（深度调研中）',
            '高转化博客专题文章（文内直接嵌入产品对比表与询盘入口）',
          ],
          [
            '3. 痛点教程与指南词 (Informational / How-to)',
            'how to import windows from China / packaging design checklist for skincare brands',
            '★★★（培育早期买家）',
            '深度指南长文 + 提供免费 PDF 下载留资（Lead Magnet）',
          ],
        ],
      },
    },
    {
      id: 'sec-5-3-onpage',
      title: '5.3 页面级 SEO（On-Page）硬性执行规范（每发一页必照做）',
      paragraphs: [
        '无论是发布新的产品页、品类页还是干货博客，上线前必须严格逐条落实以下 5 项 On-Page 规范：',
      ],
      copyTemplates: [
        {
          id: 'tpl-onpage-5-rules',
          title: 'On-Page SEO 五项硬性执行清单（发布前逐条核对）',
          badge: 'On-Page SOP',
          context: '在 WordPress（Yoast SEO / Rank Math）或 Shopify 后台编辑页面 SEO 设置时照此填写：',
          content: `1. 简短语义化 URL：
   全部小写英文用连字符 - 分隔，包含核心词且不含年份数字。
   - 好：yourdomain.com/custom-magnetic-boxes/
   - 差：yourdomain.com/?p=1284

2. Title 标题与 Meta Description：
   - Title 控制在 55–60 字符内，核心词放最前面并带利益钩子
     示例：Custom Rigid Boxes Manufacturer | Low MOQ & Wholesale Price
   - Meta Description 控制在 150 字符内，写清卖点与行动号召提升搜索点击率。

3. 严格 H1–H3 标题层级：
   全页有且仅有 1 个 H1 主标题（含核心关键词），各章节段落用 H2 / H3 清晰拆分，自然融入长尾相关词，严禁生硬堆砌关键词。

4. 图片 Alt 属性与内链网（Internal Linking）：
   - 每张产品图与文章配图都用英文描述写好 Alt Text（抢占 Google 图片搜索流量）；
   - 每篇新博客必须添加 2–4 条内部链接，精准指向你的核心产品页或品类页，把博客权重源源不断导给最赚钱的转化页！

5. 部署 Schema 结构化数据：
   借助 Yoast SEO / Rank Math 或 Shopify 插件部署 Product、FAQPage、Organization、Review 结构化代码，让网站在 Google 搜索结果中直接亮出五星评分、价格区间和折叠问答，点击率立涨 30%。`,
        },
      ],
    },
    {
      id: 'sec-5-4-blog-backlinks',
      title: '5.4 高转化博客运营与安全外链建设（红线警示）',
      paragraphs: [
        'Google 算法近年来对批量低质 AI 垃圾内容打击极严，做独立站内容和外链必须走“少而精、真实可验证”的正规路线：',
      ],
      bullets: [
        '内容发布节奏：拒绝用 AI 批量生成毫无价值的废话水文（极易被 Google 核心算法判定为垃圾站点整站降权！）。正确做法是每周精耕 1–2 篇 1,500–2,500 字“AI 辅助初稿 + 工厂真实实拍图/参数/案例人工精修”的高质量干货，重点先写完 20 篇高意向的“价格指南、材质对比、进口清关避坑”文章。',
        '安全获取优质外链（Backlinks）的 4 条正规路径：① 免费提交至海外垂直行业目录、黄页及商协会名录（如 Thomasnet、Kompass、Crunchbase）；② 给海外行业博客/KOL 寄送免费样品换取真实评测带链接文章；③ 撰写原创行业数据报告或干货工具表（如免费成本计算器）吸引同行自然引用；④ 与上下游非竞争海外供应商互换高质量客座文章（Guest Post）。',
      ],
      callouts: [
        {
          kind: 'warning',
          title: '外链绝对红线：严禁购买 $10 打包 5,000 条垃圾外链！',
          body: '原手册明确警示：严禁在淘宝 / Fiverr 花 $10 买 5,000 条垃圾外链包——这类链接来自海量机器站群与无关垃圾评论区，100% 触发 Google 手动/算法惩罚导致整个域名排名清零报废！宁可慢一点靠目录提交、样品评测和干货资源自然涨外链，也绝不碰廉价垃圾外链。',
        },
        {
          kind: 'supplement',
          title: '补充说明：为什么先写 20 篇“价格指南/材质对比/进口清关”而不是公司动态？',
          body: '海外买手不会去 Google 搜“某中国工厂 12 月举办团建”；他们真正在搜的是“how much does X cost”、“material A vs material B”、“how to import X from China without customs delay”。先集中火力写完这 20 篇离钱最近的商业决策文章，每篇再嵌入产品对比表和报价表单入口，SEO 很快就能直接贡献有效询盘。',
        },
      ],
    },
  ],
  checklistChapterSlug: 'ch5-google-seo',
  checklistSectionTitle: '第5章 SEO 词库、On-Page 与内容运营自查清单',
  practicalSteps: [
    {
      id: 'prac-ch5-seo',
      title: '从零建立《核心 SEO 词库》并发布首篇满分 On-Page 博客',
      summary: '按下面 5 步走，把第一批高意向英文搜索词落地到页面并建立内链权重闭环。',
      steps: [
        {
          stepNumber: 1,
          title: '用 3 款工具收集并筛选 100–200 个核心商业词',
          why: '有词库指导写内容，才不会出现写了半年文章结果一个搜索量也没有的尴尬局面。',
          entryPath: '打开 Google Keyword Planner（在 Google Ads 工具内免费用）、Google 搜索框下拉联想与 People Also Ask，辅以 Ahrefs/Semrush 竞品 Top 页面关键词',
          settings: '建一张表格，把收集到的 100–200 个词分为 3 列：词组、月搜索量/意图星级（★★★★★ 交易词 / ★★★★ 对比价格词 / ★★★ 教程词）、指定承接页面 URL（确保不多个页面抢同一个词）。',
          expectedResult: '获得一份可直接分配给首页、品类页、产品页和前 20 篇博客的施工蓝图。',
          verifySuccess: '确认最赚钱的 5–10 个交易核心词已经分别一对一绑定了独立的产品或品类落地页。',
          troubleshooting: '新站尽量避开月搜几万但全是大品牌垄断的泛词（如 shoes），优先抢 3–5 个词组合的精准长尾商业词（如 custom magnetic gift box wholesale）。',
        },
        {
          stepNumber: 2,
          title: '给核心品类页与产品页写好语义化 URL、Title 与 H1',
          why: '交易核心词能不能排进 Google 首页，80% 取决于这几个核心位置的精准匹配。',
          entryPath: 'WordPress（Rank Math / Yoast SEO）或 Shopify 产品/系列页底部 Search engine listing 面板',
          settings: 'URL 用小写连字符（如 `/custom-magnetic-boxes/`）；Title 55–60 字符内把核心词放最前面并带利益钩子；Meta Description 150 字符内带核心卖点与 CTA；确保全页只有 1 个 H1 标题。',
          expectedResult: '页面在 Google 搜索结果预览框里展示完整、不截断、有点击欲望。',
          verifySuccess: '右键页面“查看网页源代码”搜 `<h1`，确认全页有且只有 1 个 `<h1>` 标签；图片都有英文 Alt 文本。',
          troubleshooting: '许多主题默认把 Logo 或弹窗标题设成了 H1，要在主题设置里改成 `<span/div>`，把唯一的 H1 留给页面主标题。',
        },
        {
          stepNumber: 3,
          title: '生产第 1 篇 1,500–2,500 字“价格/对比/避坑”高转化干货长文',
          why: '用深度专业内容截获正在对比供应商的买家，并靠真实实拍证明你不是皮包贸易商。',
          entryPath: '先列文章大纲（对应核心对比词或成本词）→ AI 辅助搭建英文初稿 → 人工重写核心观点并嵌入真实车间图/检测数据/成本表',
          settings: '文章结构包含：直给摘要、结构化参数对比表（HTML Table）、工厂真实实拍图（压 WebP + 英文 Alt）、常见采购误区提醒、文内与文末直达产品页的 CTA 按钮或免费 PDF 报价指南下载框。',
          expectedResult: '产出一部海外采购经理愿意收藏转发给老板看的专业选型文章，而非空洞 AI 废话。',
          verifySuccess: '文章字数在 1,500–2,500 英文单词以上，且至少插入了 2–4 条指向你核心产品页/品类页的内部链接。',
          troubleshooting: '绝对不要把国内中文新闻直接机翻贴上去，英文语法用母语级润色并确保行业术语地道。',
        },
        {
          stepNumber: 4,
          title: '部署 Schema 结构化数据并去 GSC 请求编入索引',
          why: '让 Google 更快读懂产品、FAQ 与公司信息，争取搜索结果中的星级/FAQ 富媒体展示。',
          entryPath: 'WordPress 安装 Rank Math / Yoast 开启 Schema（Product / FAQPage / Organization）→ 访问 Google Search Console',
          settings: '用 `search.google.com/test/rich-results` 检测文章与产品页是否无报错；发布后把新 URL 粘贴进 GSC 顶部检查框点击 Request Indexing（请求编入索引）。',
          expectedResult: 'Rich Results Test 显示 Product / FAQPage 结构化数据有效（绿勾）。',
          verifySuccess: '几天后在 Google 搜索 `site:yourdomain.com/新页面slug` 能看到该页面已被收录。',
          troubleshooting: '若 Product Schema 报缺少价格/库存警告，B2B 站可使用服务/机构或 FAQ Schema，或按规范填写参考价格区间避免红字报错。',
        },
        {
          stepNumber: 5,
          title: '启动首批 4 条正规安全外链积累动作',
          why: '有好内容再加上高信任域名的推荐链接，新站才能更快冲破沙盒期进入首页。',
          entryPath: '逐一注册提交海外 B2B 目录（Thomasnet / Kompass / Crunchbase）+ 联系 5–10 家行业垂直博客或小 KOL',
          settings: '保持公司名称、地址、电话、官网 URL（NAP 信息）在所有目录完全一致；给垂直测评博主寄送免费样品换取真实评测文章与自然指向产品的链接。',
          expectedResult: '几个月内逐渐在 GSC -> Links（链接）报告中看到来自真实海外行业站点的外部反向链接。',
          verifySuccess: '检查每一条新增外链来源网站均内容正常、英文可读，绝无垃圾赌博或批量站群特征。',
          troubleshooting: '绝不图快买 Fiverr/淘宝低价外链包；前期目录提交与样品评测贵在真实持续。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '靠 20 篇高意向选型博客做到第 90 天月均 3,200 自然访客',
    context: '延续手册中 B2B 工业制冷设备工厂的策略：很多工厂建站后 Blog 栏目永远只有 2 篇公司新闻，上线一年 Google 还是 0 流量。',
    walkthrough: [
      '用 Keyword Planner 和竞品分析整理了 150 个制冷行业长尾词，刻意绕开大品牌垄断词，主攻“cold room electricity cost per month”、“walk-in freezer panel thickness 100mm vs 150mm”、“how to import commercial chiller to Australia”。',
      '坚持每周发 2 篇（90 天累计发满 20 篇）1,800 字左右的实操指南，每篇均配上工厂工程师实测功耗表、车间发泡板实拍图，文内插入 3 条内链指向 3 款主打冷库落地页，并放上“免费冷库容积与电费测算 PDF”留资框。',
      '同时把企业信息规范提交到 Thomasnet、Kompass、Crunchbase，并用 Schema 给所有文章挂上 FAQPage 代码。',
    ],
    whyItWorks: '到了第 90 天时，这些精准长尾文章开始稳定排进 Google 第一页，自然搜索月访客突破 3,200，每周零广告费稳定带来 8–12 条高意向 B2B 自然询盘。',
  },
  faq: [
    {
      question: '现在大家都在用 AI 写英文文章，为什么手册还强调不能用 AI 批量生成水文？',
      cause: '直接用 AI 一键群发上百篇没图、没实测数据、千篇一律的“What is X”空洞文章，已经被 Google 的 Spam Policies（垃圾内容政策）列为 Scaled Content Abuse 重点打击对象。',
      solution: 'AI 只能当你的英文助理（帮你列大纲、润色地道表达），核心的“实拍现场图、报价逻辑、具体产品参数对比、真实客户案例”必须由团队人工注入。每周精耕 1–2 篇真正帮买家做采购决策的文章，1 篇顶 50 篇废话水文。',
    },
    {
      question: 'SEO 3–6 个月才起效，那前 3 个月网站岂不是一直没流量没客户？',
      cause: '误把“做 SEO”和“投付费广告”对立起来。',
      solution: '完全同步并行！前 3 个月主力靠第 6 章的 Google 搜索广告 + Meta/TikTok/YouTube/X/IG 付费流量冷启动测品并回流现金流，同时把 SEO 当成每周固定动作打底；到第 4–6 个月自然流起来后，整体获客成本就能大幅降下来。',
    },
  ],
  summary: {
    keyTakeaways: [
      'Google SEO 是 3–6 个月起势、6–12 个月爆发的复利引擎；三大支柱权重为技术 20%、页面与内容 50%、外链 30%。',
      '围绕核心产品建 100–200 词《核心 SEO 词库》，按交易词（给产品/品类页）、对比价格词（给高转化博客）、教程词（给免费资料留资）精准承接。',
      '每页严格执行 On-Page 五项规范：语义化 URL、55–60 字 Title / 150 字 Meta、唯一 H1+H2/H3、英文 Alt+2–4 条内链、Schema 结构化数据。',
      '每周精耕 1–2 篇 1,500–2,500 字“AI 辅助 + 真实图文案例”干货（先攻前 20 篇高意向文），通过行业目录/KOL 评测/原创报告/非竞争客座文拿正规外链，严禁买 $10 垃圾外链包。',
    ],
    nextStepHint: '左手抓好长效 SEO 的同时，右手必须靠付费广告快速回流现金流与验证爆品。第6章将把独立站与前五册五大社媒渠道及 Google 搜索广告正式串联起来。',
  },
};
