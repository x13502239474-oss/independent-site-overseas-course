import { StageMeta } from '../types/course';

export const STAGES: StageMeta[] = [
  {
    id: 'stage-1',
    order: 1,
    badge: '第一阶段 · 顶层基建',
    title: '顶层规划、选型与基建搭台',
    subtitle: '第 1–2 章 · 定商业模式、算清真实预算、选对技术栈与合规收款',
    goal: '明确 B2B 询盘站或 DTC 零售站定位；用极简预算避开建站外包坑；选定 WordPress 或 Shopify，完成域名 + Cloudflare CDN + 企业域名邮箱 + 收款与五大法务页部署。',
    chapterSlugs: ['ch1-business-model', 'ch2-infra-compliance'],
  },
  {
    id: 'stage-2',
    order: 2,
    badge: '第二阶段 · 高转建站',
    title: '高转化页面架构、CRO 与全链路埋点',
    subtitle: '第 3–4 章 · 首页黄金 7 屏、3 秒加载红线、GTM 追踪与上线 12 项终检',
    goal: '落地首页黄金 7 屏、高转化产品页/落地页与 4 字段极简表单；将全球打开速度压进 3 秒内；通过 GTM 一次接通 GA4、GSC、Clarity 录屏与各广告平台 CAPI 服务端回传。',
    chapterSlugs: ['ch3-cro-architecture', 'ch4-tracking-launch'],
  },
  {
    id: 'stage-3',
    order: 3,
    badge: '第三阶段 · 自然+付费',
    title: 'Google SEO 长效引擎与全域投流协同',
    subtitle: '第 5–6 章 · 商业词库与博客矩阵、Google 搜索 + 社媒协同、UTM 与再营销',
    goal: '搭建商业关键词库、On-Page SEO 规范与高转化博客矩阵；建立“Google 接精准意图 + 社媒破圈扩量 + 独立站全网再营销”的跨渠道协同体系与统一 UTM 归因规范。',
    chapterSlugs: ['ch5-google-seo', 'ch6-omnichannel-ads'],
  },
  {
    id: 'stage-4',
    order: 4,
    badge: '第四阶段 · 留存复盘',
    title: 'EDM 自动化留存、经营诊断与 90 天双实盘',
    subtitle: '第 7–8 章 · 4 大自动邮件流、漏斗诊断矩阵、B2B 与 DTC 90 天实盘复盘',
    goal: '上线欢迎流、弃购挽回流（追回 10%–15% 订单）与 B2B 培育流；掌握漏斗经营异常诊断与精简团队周节奏；通过 B2B 工厂站与 DTC 品牌站 90 天实盘数据闭环落地。',
    chapterSlugs: ['ch7-edm-operations', 'ch8-90day-cases'],
  },
];
