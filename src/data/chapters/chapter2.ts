import { ChapterData } from '../../types/course';

export const CHAPTER_2: ChapterData = {
  id: 'ch2',
  number: 2,
  slug: 'ch2-infra-compliance',
  stageId: 'stage-1',
  title: '第2章：建站系统选型、域名 Cloudflare 加速、邮箱与合规基建',
  subtitle: '选对四大建站系统、配通 Cloudflare CDN/Turnstile、搞定企业邮箱三剑客解析与收款/五大法务页',
  readTimeMinutes: 18,
  deliverable: '已托管 Cloudflare CDN 的 .com 域名 + 9/10 分以上达标企业邮箱 + 合规收款通道 + 底部五大法务页面',
  learningObjectives: [
    '对比 WordPress、Shopify、Shopline/店匠 与 轻量现代静态站（Astro/Next.js + Cloudflare Pages）的优劣，做出最匹配业务的选择。',
    '掌握域名挑选四大铁律，并在 Cloudflare 免费版中配置全站代理（Proxy）、SSL Full (Strict)、Brotli/Early Hints、Bot Fight Mode 与 Turnstile 隐形防刷。',
    '理解为什么海外服务器绝对不能选国内机房，并会配置企业域名邮箱的 SPF、DKIM、DMARC 三项防进垃圾箱 DNS 记录及用 mail-tester.com 验分。',
    '根据 B2B 与 DTC 模式正确配置收款（T/T + PayPal 样品 vs Stripe/Airwallex/PingPong/Oceanpayment + PayPal 企业号），并挂齐广告与收款审核强制要求的五大法务合规页。',
  ],
  foundations: {
    intro: [
      '很多外贸独立站刚上线就“死在起跑线”——不是页面不够漂亮，而是基础设施埋了致命隐患：域名买在别人名下、服务器放在国内导致欧美打开要 8 秒、企业邮箱没配 SPF/DKIM 导致报价邮件全进客户垃圾箱、或者缺少退换货与隐私页导致 Google Merchant Center / Stripe / Meta 刚开户就被封。',
      '本章把地基一次性打牢，全部操作都有可复制的标准配置与验证办法。',
    ],
    concepts: [
      {
        term: 'DNS 与边缘 CDN 代理',
        enTerm: 'DNS & Cloudflare Edge Proxy (Orange Cloud)',
        plainExplain: 'DNS 就像互联网的电话簿，把你的域名翻译成服务器 IP 地址；开启 Cloudflare 橙色云朵代理后，全球各地买家访问时不用跨越半个地球连回源服务器，而是就近从当地边缘节点直接加载缓存资源。',
        whyItMatters: '能让欧美、中东买家的网站打开速度直接快 50% 以上，同时隐藏源服务器真实 IP 抵御扫描和攻击。',
      },
      {
        term: '企业邮箱防垃圾箱三剑客',
        enTerm: 'SPF / DKIM / DMARC (TXT Records)',
        plainExplain: '向 Gmail、Outlook 等海外主流邮箱证明“这封自称来自 @yourdomain.com 的邮件确实是你本人授权服务器发的、内容没被篡改”的三条 DNS 加密验证记录。',
        whyItMatters: '缺了这三条记录，你发给海外买家的开发信和网站表单自动回复极易直接被扔进 Spam 垃圾箱，甚至被拒收。',
      },
      {
        term: '人机验证 Turnstile',
        enTerm: 'Cloudflare Turnstile',
        plainExplain: 'Cloudflare 提供的免费智能防机器人验证组件，替代传统需要让客户费劲点红绿灯、消防栓的 Google reCAPTCHA。',
        whyItMatters: '对真实海外买家几乎无感（零打断体验），却能拦死 99% 往你网站表单狂塞垃圾广告的自动化爬虫机器人。',
      },
      {
        term: 'GDPR 与 Cookie 同意弹窗',
        enTerm: 'GDPR & Cookie Consent Banner',
        plainExplain: '欧盟《通用数据保护条例》要求网站在使用追踪 Cookie（如 GA4、Meta Pixel）收集欧盟访客数据前，必须明确告知并征得用户同意。',
        whyItMatters: '既能避免欧洲合规风险，也是广告平台和支付机构审查隐私政策（Privacy Policy）时重点核查的内容。',
      },
    ],
  },
  deepDive: [
    {
      id: 'sec-2-1-platforms',
      title: '2.1 四大主流建站系统深度选型对比',
      paragraphs: [
        '没有“绝对最好”的建站工具，只有“最匹配当前团队能力与商业模式”的工具。下面是出海圈最主流的四类方案横向对比：',
      ],
      table: {
        caption: '四大海外独立站建站方案核心优势、短板与适用人群对照',
        headers: ['建站方案', '核心优势', '核心短板', '最适合的出海人群'],
        rows: [
          [
            'WordPress (+ WooCommerce)',
            '100% 掌控数据与源码、无交易佣金、SEO 自由度与扩展性全网第一、插件生态极丰富、长期维护费极低',
            '需自行选购海外服务器并做基础安全/缓存配置（有极简面板如 Cloudways 可大幅降门槛）',
            '所有 B2B 外贸工厂询盘站首选；重视 Google SEO 内容获客的垂直站',
          ],
          [
            'Shopify',
            '开箱即用免管服务器、全球 CDN 极速稳定、Shop Pay 一键结账转化率无敌、风控与生态 App 极度成熟',
            '月租 + 插件叠加成本偏高、使用第三方收单有 0.5%–2% 交易抽佣、博客与 URL 结构 SEO 略受限',
            '90% 跨境 DTC 零售品牌独立站首选；追求极速上线测品的电商团队',
          ],
          [
            'Shopline / 店匠 (国产 SaaS)',
            '全中文后台与国内客服响应快、原生适配国内 ERP 与跨境物流/支付通道',
            '海外插件生态丰富度与 SEO 社区支持略逊于 Shopify/WordPress',
            '习惯中文操作界面的国内铺货/垂直精品跨境卖家',
          ],
          [
            '轻量现代静态站 (Astro/Next.js + Cloudflare Pages)',
            '全球边缘节点毫秒级秒开（PageSpeed 满分 100）、零服务器运维与被黑风险、托管近乎免费',
            '非标准电商后台，需搭配无头表单/CMS（如 Tally/Formspree/Sanity）',
            '极客型 B2B 展示/落地页站、高客单单品专题着陆页（极低成本扛住大流量并发）',
          ],
        ],
      },
    },
    {
      id: 'sec-2-2-domain-cf',
      title: '2.2 域名注册、DNS 托管与 Cloudflare 免费全球加速/防刷配置',
      paragraphs: [
        '域名是独立站的品牌门牌号，一旦选定后期更换成本极高。注册与托管必须严格遵守以下铁律：',
      ],
      bullets: [
        '域名挑选四大铁律：首选 `.com` 后缀；简短好拼（≤ 15 字符）、无连字符 `-` 和无意义数字；可采用“品牌词 + 核心品类词”（如 `apexlaser.com`）或纯粹简短品牌词；严禁包含任何世界大牌商标词防仲裁没收。',
        '推荐注册商：优先在 Cloudflare Registrar（纯成本价无溢价续费）、Namecheap 或 Porkbun 注册；若域名已在阿里云等国内注册商购买，强烈建议将域名的 NS（NameServer）解析托管切换至 Cloudflare 免费版。',
      ],
      diagramId: 'domain-cloudflare-dns',
      copyTemplates: [
        {
          id: 'tpl-cf-5-settings',
          title: 'Cloudflare 免费版必开的 5 项出海提速与防黑神器（实操对照清单）',
          badge: 'Cloudflare Dashboard',
          context: '将域名 NS 托管接入 Cloudflare 后，依次在左侧菜单检查并开启以下 5 项设置：',
          content: `1. DNS -> Records：开启全站代理（橙色云朵 Proxy），自动接入全球 300+ 边缘 CDN 节点，让美国、欧洲、中东买家就近加载图片与静态资源，打开速度直接快 50% 以上；
2. SSL/TLS -> Overview：设为 Full (Strict)，并在 Edge Certificates 开启 Always Use HTTPS，确保浏览器显示安全绿锁，避免海外浏览器弹“不安全网站”警告吓跑买家；
3. Speed -> Optimization：开启 Brotli 压缩与 Early Hints（注：原手册提及的 Auto Minify 已于 2024-08-05 官方下线，代码压缩改由 WP Rocket 等源站缓存插件完成）；
4. Security -> Bots：开启 Bot Fight Mode（防恶意爬虫）与 WAF 地区规则，拦截恶意扫描和垃圾流量；
5. Turnstile：在表单插件（如 WPForms / Contact Form 7 / Elementor Form）中嵌入免费的 Cloudflare Turnstile，替代老土难选红绿灯的 reCAPTCHA，99% 拦死自动化垃圾询盘机器人！`,
          notes: '注意：WordPress/Cloudways 源站必须先安装好有效的 SSL 证书（如 Let’s Encrypt），再将 Cloudflare SSL/TLS 调至 Full (Strict)，否则会报 526 Invalid SSL Certificate 错误。',
        },
      ],
      callouts: [
        {
          kind: 'verified-2026',
          title: '2026-12-06 官方更新核实：Cloudflare Auto Minify 已正式退役 + Bot Fight Mode / Turnstile 规格',
          verifiedDate: '2026-12-06',
          sourceLabel: 'Cloudflare Developers 官方文档（Auto Minify / Bot Fight Mode / Turnstile）',
          sourceUrl: 'https://developers.cloudflare.com/speed/optimization/content/auto-minify/',
          body: '内容更新说明：原手册第 2.2 节提到在 Cloudflare 免费版开启“Auto Minify”。经核实 Cloudflare 官方文档，Auto Minify 功能已于 2024 年 8 月 5 日正式下线退役（官方建议改由建站工具、构建流程或 WP Rocket / LiteSpeed Cache 在源站完成 HTML/CSS/JS 压缩）。Brotli 压缩与 Early Hints 仍正常可用。同时核实：① Bot Fight Mode 免费版对全域名生效，且免费版无法通过 WAF 自定义规则绕过它（https://developers.cloudflare.com/bots/get-started/free/）；② Cloudflare Turnstile 免费版支持无限次验证请求、最多 20 个 Widgets、每个 Widget 最多 10 个主机名（https://developers.cloudflare.com/turnstile/）。',
        },
      ],
    },
    {
      id: 'sec-2-3-server-email',
      title: '2.3 海外服务器避坑与企业域名邮箱必配“三大防进垃圾箱解析”',
      paragraphs: [
        '服务器放得太远，神仙也救不了打开速度。选海外服务器的核心原则只有一句话：客户在哪里，机房就选在哪里。',
      ],
      bullets: [
        '服务器地理位置选择铁律：你的客户主要在北美就选美西（洛杉矶/硅谷）或美东（纽约/弗吉尼亚）机房；主打欧洲选法兰克福/伦敦；切忌为了省钱把外贸站放在国内阿里云/腾讯云服务器（跨境丢包延迟高，老外打开要等 8 秒直接关掉！）。WordPress 推荐 Cloudways（托管 DigitalOcean/Vultr）或 SiteGround，一键建站 + 自动备份 + 免敲代码。',
        '企业域名邮箱搭建：注册 Google Workspace（发欧美邮件到达率最高，年付合约 $7.00/人/月）或 Zoho Mail（性价比极高，Mail Lite $1/人/月起），统一使用专业前缀如 sales@yourdomain.com、info@yourdomain.com。',
      ],
      copyTemplates: [
        {
          id: 'tpl-dns-email-trio',
          title: '防外贸开发信/表单通知进垃圾箱：Cloudflare DNS 必配三剑客记录',
          badge: 'DNS TXT Records',
          context: '在 Cloudflare -> DNS -> Records 中，按邮箱服务商（以 Google Workspace 为例，Zoho 请替换为 Zoho 后台给出的值）添加以下三条 TXT 记录：',
          content: `# 1. SPF 记录（声明哪些服务器有权代表你的域名发信）
类型: TXT | 名称: @
内容示例 (Google Workspace): v=spf1 include:_spf.google.com ~all

# 2. DKIM 记录（邮箱后台生成加密公钥填入 DNS，防止邮件内容被中途篡改）
类型: TXT | 名称: google._domainkey（以邮箱后台提供的 Host 为准）
内容: v=DKIM1; k=rsa; p=你的邮箱后台生成的公钥字符串

# 3. DMARC 记录（告诉 Gmail/Outlook 如何处理伪造你域名的钓鱼邮件）
类型: TXT | 名称: _dmarc
内容示例: v=DMARC1; p=quarantine; rua=mailto:admin@yourdomain.com`,
          notes: '验证工具：三条记录生效后，用 mail-tester.com 生成一个临时测试收件地址，用你的企业邮箱给它发一封带正文和测试标题的信，页面得分拿到 9/10 分以上才算合格！',
        },
      ],
      callouts: [
        {
          kind: 'supplement',
          title: '补充说明：为什么不要在同一个域名下同时存在两条 SPF 记录？',
          body: '如果你既用 Google Workspace 发人工开发信，又用 Brevo/Klaviyo 发网站自动化通知，切勿新建两条独立的 `v=spf1` TXT 记录（RFC 标准规定同一域名有两条 SPF 会直接导致全部验证失效），而应把授权合并进同一条 SPF（例如 `v=spf1 include:_spf.google.com include:spf.brevo.com ~all`），或让 EDM 工具走子域名（如 `mail.yourdomain.com`）。',
        },
      ],
    },
    {
      id: 'sec-2-4-payment-legal',
      title: '2.4 支付收款、物流履约与五大必备合规法务页',
      paragraphs: [
        '独立站能否顺畅把钱收回来，以及广告户/收单通道能不能过审，取决于两件事：匹配模式的收款通道组合 + 放在网站底部（Footer）完整透明的五大法务合规页面。',
      ],
      bullets: [
        'B2B 外贸询盘站收款配置：大额订单常规走对公离岸账户 T/T 电汇、信用证（L/C）或第三方信保；网站本身无需接入重型收银台，只需准备一个企业 PayPal 账号用于便捷收取 $50–$500 样品费与快递费即可。',
        'DTC 零售独立站收款（双通道标配，缺一不可）：① 信用卡通道（占欧美成交 60%+）：首选 Stripe（需海外主体如香港公司/美国 LLC 注册，费率低、原生支持 Apple Pay / Google Pay，体验最好）或国内可直连的 Airwallex（空中云汇）/ PingPong / Oceanpayment；② 电子钱包通道（占成交 30%–40%）：必配 PayPal 企业号（注意新号起步严控发货时效、及时上传真实物流单号，避免争议率超 1% 触发资金冻结）。此外欧美地区常配 Klarna 分期/Apple Pay。',
      ],
      table: {
        caption: '广告开户与收款过审必配“五大法务合规页面”（统一挂在网站底部 Footer）',
        headers: ['序号 & 页面名称', '英文页面标题', '必须写清的核心要素与审核硬指标'],
        rows: [
          [
            '01. 联系我们',
            'Contact Us',
            '必须写明真实公司法定名称、办公/工厂实体地址、企业域名邮箱、电话/WhatsApp 与工作时间。',
          ],
          [
            '02. 隐私政策',
            'Privacy Policy',
            '明确告知网站使用 Cookie、GA4 与广告像素收集数据（跑欧美与 Meta 表单强制审核项；欧盟访客需配 Cookie Consent 同意弹窗遵守 GDPR）。',
          ],
          [
            '03. 服务条款',
            'Terms of Service',
            '明确交易规则、知识产权归属、适用法律与免责声明。',
          ],
          [
            '04. 物流政策',
            'Shipping Policy',
            'DTC 写清备货处理天数（如 1–3 Business Days）与各国到达时效；B2B 写清支持 EXW / FOB / CIF / DDP 门到门交付方式。',
          ],
          [
            '05. 退换货与质保政策',
            'Return & Refund / Warranty Policy',
            'DTC 建议提供 30 天退换承诺（Stripe / Google Merchant Center 过审硬指标）；B2B 写清质保年限（如 2–3 年）与破损补发条款。',
          ],
        ],
      },
      callouts: [
        {
          kind: 'warning',
          title: '支付、税务与地区合规非保证性声明',
          body: '各海外收款服务商（Stripe、PayPal、Airwallex、PingPong、Oceanpayment）、各国增值税/消费税（如欧盟 VAT、美国各州 Sales Tax）及广告平台（Google Merchant Center / Meta）的准入审核均以官方实时风控政策为准。本文提供的五大合规页面与 30 天退换标准为行业常见基础要求，并不构成对任何账号“必然过审”或“免除税务义务”的保证；跨境主体注册、税务申报及受限品类资质请提前向对应服务商及持牌财税顾问确认。',
        },
      ],
    },
  ],
  checklistChapterSlug: 'ch2-infra-compliance',
  checklistSectionTitle: '第2章 基建与合规落地自查清单',
  practicalSteps: [
    {
      id: 'prac-ch2-setup',
      title: '从零完成域名托管 Cloudflare、企业邮箱验分与五大法务页部署',
      summary: '按下面 5 个步骤依次操作，确保你的独立站地基在投产第一天就达到可投流合规标准。',
      steps: [
        {
          stepNumber: 1,
          title: '注册 .com 域名并切换 NS 托管至 Cloudflare',
          why: '统一用 Cloudflare 管理 DNS 与免费 CDN，既免费加速又方便后续一键加验证记录。',
          entryPath: '注册域名（Cloudflare Registrar / Namecheap / Porkbun）→ 登录 dash.cloudflare.com 点击 Add a site',
          settings: '选择 Free 免费计划 → 获取 Cloudflare 分配的两条 Nameserver 地址 → 回域名注册商后台替换原有 NS → 开启橙色云朵 Proxy、SSL/TLS 设为 Full (Strict)、开启 Always Use HTTPS 与 Brotli。',
          expectedResult: 'Cloudflare 概览页显示“Great news! Cloudflare is now protecting your site”。',
          verifySuccess: '浏览器访问 https://yourdomain.com 显示安全小绿锁，且在 Security -> Bots 已开启 Bot Fight Mode。',
          troubleshooting: '刚改完 NS 可能需要 10 分钟至数小时全球生效；若网站打不开报重定向循环，把 SSL/TLS 从 Flexible 改为 Full (Strict) 并在源站装好 SSL。',
        },
        {
          stepNumber: 2,
          title: '开通目标市场机房的海外主机（WordPress）或 Shopify 店铺',
          why: '确保源站物理距离靠近欧美主力买家，避免跨境丢包卡顿。',
          entryPath: 'B2B：登录 Cloudways / SiteGround 创建 WordPress 应用；DTC：访问 shopify.com 注册店铺',
          settings: 'WordPress 优先选美西/美东（如 San Francisco / New York）或欧洲（Frankfurt / London）机房并安装 Let’s Encrypt SSL；Shopify 安装免费 Dawn 主题并在 Settings -> Domains 绑定域名。',
          expectedResult: '可正常访问空白或基础模板状态的 https://yourdomain.com 英文站点后台。',
          verifySuccess: '用 ping/测速工具从美国节点访问，TTFB（首字节响应）稳定且无需等待 5 秒以上。',
          troubleshooting: '切勿在 WordPress 里一上来装十几个重型主题演示包，保持轻量底层（Astra/Kadence/Blocksy + Elementor）。',
        },
        {
          stepNumber: 3,
          title: '开通企业域名邮箱并配置 SPF / DKIM / DMARC',
          why: '保证给海外采购商发报价单或 DTC 发订单确认邮件时不进垃圾箱。',
          entryPath: '开通 Google Workspace 或 Zoho Mail → 获取 MX、SPF、DKIM 参数 → 填入 Cloudflare DNS',
          settings: '删除旧冲突 MX 记录，填入新 MX；添加 1 条合并后的 SPF TXT 记录；开启邮箱后台 DKIM 并将公钥填入 DNS；添加 _dmarc TXT 记录（p=quarantine）。',
          expectedResult: '企业邮箱可正常收发海外邮件，网站后台（WP SMTP 插件）也绑定该邮箱发信。',
          verifySuccess: '用新邮箱向 mail-tester.com 生成的测试地址发一封正常英文测试信，页面检测得分 ≥ 9/10。',
          troubleshooting: '若得分提示“缺少 DKIM 或 SPF”，检查 Cloudflare 中该记录的 Proxy 状态必须为 DNS only（灰色云朵，TXT/MX 记录默认不代理），并等待 15 分钟生效后重测。',
        },
        {
          stepNumber: 4,
          title: '配置表单防刷 Turnstile 与收款测试入口',
          why: '上线前堵死机器人垃圾询盘，并准备好能收样品费或零售款的合规通道。',
          entryPath: 'Cloudflare -> Turnstile -> Add Widget（获取 Site Key 与 Secret Key）',
          settings: '选择 Managed 或 Invisible 模式，绑定你的域名 → 把 Key 填入 WordPress 表单插件；收款方面：B2B 备好企业 PayPal 收样品费；DTC 在 Shopify Settings -> Payments 接通 Stripe/Airwallex 与 PayPal。',
          expectedResult: '网站表单提交不再出现繁琐的九宫格选图验证码，后台自动拦截恶意脚本；DTC 结账页显示信用卡与 PayPal 按钮。',
          verifySuccess: '手动提交一次表单能顺畅通过；PayPal 与信用卡测试通道均无“账户未激活/地区不支持”红字提示。',
          troubleshooting: '若 Cloudflare Turnstile 提示域名不匹配，检查 Widget Hostnames 里是否同时涵盖了 yourdomain.com 与 www.yourdomain.com。',
        },
        {
          stepNumber: 5,
          title: '创建并挂载五大合规法务页面至网站页脚（Footer）',
          why: '这是开设海外广告账户、接入 Stripe/PayPal 以及通过 Google Merchant Center 审核的硬性门槛。',
          entryPath: 'WordPress -> Pages / Shopify -> Settings -> Policies & Online Store -> Navigation (Footer menu)',
          settings: '依次建好 Contact Us、Privacy Policy、Terms of Service、Shipping Policy、Return & Refund / Warranty Policy 五个页面；确保所有页面中的公司法定名称、地址、邮箱完全一致。',
          expectedResult: '全站任意页面滑到底部，都能一眼看到并点开这 5 个法务页面链接。',
          verifySuccess: '逐一点开 5 个链接：无 404 错误、无模板遗留的 [Company Name] 占位符、无 @gmail.com 私人邮箱、欧盟访客可见 Cookie 提示。',
          troubleshooting: '注意不要把 B2B 的“支持 FOB/DDP 贸易条款”和 DTC 的“30 天无理由退货”写矛盾，严格按自己的业务模式定稿。',
        },
      ],
    },
  ],
  realWorldApplication: {
    scenarioTitle: '某深圳硬件团队解决开发信进垃圾箱与 GMC 封户隐患',
    context: '该团队初期使用阿里云国内主机 + 免费企业邮箱后缀未配 DMARC，导致美国客户收不到网站自动回执，且 Google 广告刚提交就被判“Misrepresentation（虚假陈述）”。',
    walkthrough: [
      '将 WordPress 站点迁至 Cloudways 美西洛杉矶节点，域名 NS 切入 Cloudflare 免费版开启全站代理与 SSL Full (Strict)，美国访问速度从 7.8 秒降到 1.7 秒。',
      '补齐 Google Workspace 的 SPF、DKIM、DMARC 记录并在 mail-tester.com 拿到 9.5/10 分，表单自动通知与报价邮件进入客户主收件箱。',
      '补全页脚五大法务页，统一公司香港主体法定名、真实办公地址和 30 天退换与物流时效说明，随后顺利通过广告审核。',
    ],
    whyItWorks: '海外广告与邮件系统有极严格的自动风控校验：速度慢、证书乱、邮箱缺验签、法务页信息不一致，任意一条都会直接触发信任降权。',
  },
  faq: [
    {
      question: 'B2B 站选 WordPress + Cloudways 还是直接买国内宝塔 VPS？',
      cause: '国内很多团队习惯了在阿里云买服务器装宝塔面板，觉得便宜又顺手。',
      solution: '如果你有成熟运维经验且买的是海外机房（如 Vultr/AWS 美西）独立 VPS 也可以，但切忌把服务器买在国内大陆机房。对没有专职运维的小团队，Cloudways（$14–$28/月起，按手册控费区间）自带一键装 WordPress、自动 SSL、自动异地备份和防火墙隔离，比自己维护裸机省心安全得多。',
    },
    {
      question: '为什么新申请的企业 PayPal 刚收几笔 DTC 订单就被风控冻结？',
      cause: '新号初期资金流入突增，或没有及时回传有效国际物流追踪单号，触发了 PayPal 买家争议风控。',
      solution: '新号起步期务必保证真实发货时效（写清 1–3 天备货并按时发出），订单发货后第一时间将真实可追踪的快递单号（Tracking Number）同步回传给 PayPal（Shopify 可自动或用插件同步），把争议率死死压在 1% 以下。',
    },
  ],
  summary: {
    keyTakeaways: [
      'B2B 询盘站优选 WordPress，DTC 零售站优选 Shopify；务必选用目标客户所在国家的海外机房（北美/欧洲）。',
      '域名注册在自己名下，接入 Cloudflare 免费版开启全站代理、SSL Full (Strict)、Brotli/Early Hints（注：Auto Minify 已于 2024-08 下线，改由源站缓存插件压缩）、Bot Fight Mode 与 Turnstile 防刷。',
      '企业域名邮箱必须配置 SPF、DKIM、DMARC 三条 DNS 记录并用 mail-tester.com 验证达到 9/10 以上。',
      '页脚必须挂齐 Contact、Privacy（含 GDPR Cookie）、Terms、Shipping、Return/Warranty 五大法务页，且主体信息前后完全一致。',
    ],
    nextStepHint: '基建搭好后，第3章进入最核心的页面搭建：如何用首页黄金 7 屏、高转化产品页/落地页与 3 秒极速加载调优，让进站买家真正留下来并行动。',
  },
};
