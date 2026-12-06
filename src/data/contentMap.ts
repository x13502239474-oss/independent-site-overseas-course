import { ContentMapItem } from '../types/course';

export const CONTENT_MAP: ContentMapItem[] = [
  {
    id: 'map-0',
    sourceDoc: '《海外独立站从建站到运营与投流全案实战手册》',
    sourceSection: '封面定位、交付模块与四阶段全案地图',
    targetChapterSlug: 'ch1-business-model',
    targetChapterTitle: '课程首页工作台 + 第1章导论',
    status: '已完整保留并教学化展开',
    notes: '完整保留四阶段八大核心章节定位、双轨（B2B/DTC）覆盖说明及与前五册（FB/TT/YT/X/IG）的衔接关系。',
  },
  {
    id: 'map-1',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第1章（1.1–1.4）：底层商业逻辑、B2B vs DTC 矩阵、首年成本控费表、4 款免费竞品拆解工具',
    targetChapterSlug: 'ch1-business-model',
    targetChapterTitle: '第1章：独立站底层商业逻辑、模式定位与竞品拆解',
    status: '已保留原文并附时效更新说明',
    notes: '完整保留 1.1–1.4 全部表格与数据；针对 Shopify Basic、Google Workspace、Zoho Mail、Cloudways 价格补充了 2026-12-06 官方最新核实卡片。',
  },
  {
    id: 'map-2',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第2章（2.1–2.4）：四大建站系统、域名与 Cloudflare 5 项配置、海外服务器与邮箱三剑客、收款与五大法务页',
    targetChapterSlug: 'ch2-infra-compliance',
    targetChapterTitle: '第2章：建站系统选型、域名 Cloudflare 加速、邮箱与合规基建',
    status: '已保留原文并附时效更新说明',
    notes: '明确标出 Cloudflare Auto Minify 已于 2024-08 官方下线，并核实 Bot Fight Mode 与 Turnstile 免费额度；对支付与税务审核增加“非保证性结论”合规提醒。',
  },
  {
    id: 'map-3',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第3章（3.1–3.4）：IA 与 3 秒清晰法则、首页黄金 7 屏、PDP 与专属落地页、CRO 与 3 秒加载调优',
    targetChapterSlug: 'ch3-cro-architecture',
    targetChapterTitle: '第3章：高转化独立站页面架构、核心页设计与 CRO 优化',
    status: '已保留原文并附时效更新说明',
    notes: '完整保留黄金 7 屏表、双栏布局与三大隐形杀手急救法；补充核实 Google Core Web Vitals 最新指标（LCP ≤ 2.5s / INP ≤ 200ms / CLS ≤ 0.1）。',
  },
  {
    id: 'map-4',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第4章（4.1–4.4）：GTM 统一架构、GA4/GSC/Clarity 配置、服务端 CAPI、上线前 12 项终检清单',
    targetChapterSlug: 'ch4-tracking-launch',
    targetChapterTitle: '第4章：全链路数据埋点、追踪基建与上线前终检',
    status: '已保留原文并附时效更新说明',
    notes: '完整保留 GTM 架构图、12 项终检表并升级为可勾选持久化清单；补充核实 GA4“Key Events（关键事件）”官方新命名。',
  },
  {
    id: 'map-5',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第5章（5.1–5.4）：SEO 三大支柱与周期、商业词库分级、On-Page 五项硬规范、高转化博客与安全外链红线',
    targetChapterSlug: 'ch5-google-seo',
    targetChapterTitle: '第5章：零广告费长效获客引擎——Google SEO 与内容运营 SOP',
    status: '已完整保留并教学化展开',
    notes: '完整保留 20%/50%/30% 权重配比、100–200 词库表格、5 条 On-Page 规范、20 篇博客节奏及严禁 $10 垃圾外链包红线。',
  },
  {
    id: 'map-6',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第6章（6.1–6.4）：四阶段流量路线图、Google 搜索与 PMax/品牌防守、6 平台统一 UTM 规范、三层再营销',
    targetChapterSlug: 'ch6-omnichannel-ads',
    targetChapterTitle: '第6章：全域付费投流矩阵协同与预算分配策略（联动前五册）',
    status: '已完整保留并教学化展开',
    notes: '完整保留阶段预算表、否定词、Brand Search 与全部 6 个平台 UTM 模板，并内置可实操的交互式 UTM 生成器。',
  },
  {
    id: 'map-7',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第7章（7.1–7.3）：4 大自动化邮件流、全漏斗经营诊断矩阵、1–3 人团队分工与日/周/月节奏',
    targetChapterSlug: 'ch7-edm-operations',
    targetChapterTitle: '第7章：EDM 邮件自动化留存、经营看板与团队运营节奏',
    status: '已保留原文并附时效更新说明',
    notes: '核实 Klaviyo（250 profiles / 500 封/月）与 Brevo（300 封/天 / 100,000 联系人）免费版额度；内置 B2B/DTC 漏斗指标交互诊断工具。',
  },
  {
    id: 'map-8',
    sourceDoc: '《海外独立站全案实战手册》',
    sourceSection: '第8章（8.1–8.2）：广东 B2B 工业冷库站 90 天实盘 & 深圳 DTC 桌面极客配件站 90 天实盘',
    targetChapterSlug: 'ch8-90day-cases',
    targetChapterTitle: '第8章：独立站从 0 到 1 完整 90 天双实盘全案复盘',
    status: '已保留原文并附合规提醒',
    notes: '完整保留两套案例全部阶段预算、转化率、CPL、AOV、ROAS 25.3x / MER 3.7x 等真实数字，并明确提示“标杆案例不构成收益保证”。',
  },
];

export interface VerifiedUpdateRecord {
  id: string;
  chapter: string;
  topic: string;
  originalText: string;
  verifiedUpdate: string;
  verifiedDate: string;
  sourceUrl: string;
}

export const VERIFIED_UPDATES: VerifiedUpdateRecord[] = [
  {
    id: 'upd-cf-minify',
    chapter: '第2章 · 2.2',
    topic: 'Cloudflare Auto Minify 功能下线',
    originalText: '手册原文写“开启 Brotli 压缩与 Auto Minify / Early Hints”。',
    verifiedUpdate: 'Cloudflare 已于 2024 年 8 月 5 日正式下线并退役 Auto Minify；Brotli 压缩与 Early Hints 仍有效，HTML/CSS/JS 压缩改由 WP Rocket 等源站/构建工具完成。',
    verifiedDate: '2026-12-06',
    sourceUrl: 'https://developers.cloudflare.com/speed/optimization/content/auto-minify/',
  },
  {
    id: 'upd-workspace-shopify',
    chapter: '第1章 · 1.3 & 第2章',
    topic: 'Google Workspace 与 Shopify Basic 计费',
    originalText: '手册估算 Google Workspace $6–$7/人/月，Shopify Basic $29–$39/月。',
    verifiedUpdate: 'Google Workspace Business Starter 官方年付合约为 $7.00 USD/人/月（按月灵活为 $8.40 USD/人/月）；Shopify Basic 年付 $29 USD/月、月付 $39 USD/月，使用第三方收单另收 2% 交易抽佣。',
    verifiedDate: '2026-12-06',
    sourceUrl: 'https://www.shopify.com/pricing',
  },
  {
    id: 'upd-ga4-cwv',
    chapter: '第3章 · 3.4 & 第4章 · 4.2',
    topic: 'GA4 关键事件命名与 Core Web Vitals',
    originalText: '手册提到“在管理→事件中标记为关键事件（Key Events/转化）”及“LCP ≤ 2.5s”。',
    verifiedUpdate: 'GA4 已正式将旧版 Conversions 统一更名为 Key Events（关键事件）；Core Web Vitals 三项现行标准为 LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1。',
    verifiedDate: '2026-12-06',
    sourceUrl: 'https://support.google.com/analytics/answer/12966437',
  },
  {
    id: 'upd-klaviyo-brevo',
    chapter: '第7章 · 7.1',
    topic: 'Klaviyo 与 Brevo 免费起步额度',
    originalText: '手册推荐 DTC 用 Klaviyo、B2B 用 Brevo。',
    verifiedUpdate: 'Klaviyo 免费版支持最多 250 个活跃联系人及每月 500 封发送；Brevo 免费版支持每天 300 封邮件及最多 100,000 个联系人存储。',
    verifiedDate: '2026-12-06',
    sourceUrl: 'https://www.klaviyo.com/pricing',
  },
];
