import React, { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { DiagramId } from '../../types/course';

const DIAGRAM_META: Record<DiagramId, { title: string; subtitle: string }> = {
  'b2b-vs-dtc-matrix': {
    title: '图解 1：独立站作为前五册流量中央底座 & B2B / DTC 双轨路径图',
    subtitle: '付费冷启动（FB/TT/YT/X/IG/Google）+ SEO 自然流 + EDM 邮件复利闭环',
  },
  'domain-cloudflare-dns': {
    title: '图解 2：域名 Cloudflare 托管、加速防刷与防进垃圾箱解析架构',
    subtitle: '橙色代理 CDN + Full (Strict) + Turnstile 防刷 + SPF/DKIM/DMARC 三剑客',
  },
  'homepage-7-screens': {
    title: '图解 3：独立站首页黄金 7 屏高转化心理路径线框图',
    subtitle: '3 秒清晰法则（Hero 首屏）→ 信任背书 → 产品矩阵 → 差异化 → 实景 → 案例评论 → 收尾 CTA',
  },
  'gtm-tracking-hub': {
    title: '图解 4：GTM 全链路统一埋点与服务端回传（CAPI）数据分发架构',
    subtitle: '全站只装 1 段 GTM 容器 → 分发 GA4 / Clarity / 跨平台像素 + 服务端去重回传',
  },
  'seo-three-pillars': {
    title: '图解 5：Google SEO 三大支柱权重与商业关键词承接矩阵',
    subtitle: '技术 SEO 20% + 页面与内容 50% + 安全外链 30%（3–6 月起势，6–12 月爆发）',
  },
  'omnichannel-retargeting-funnel': {
    title: '图解 6：全域广告协同与 95%–97% 未成交访客三层再营销收割漏斗',
    subtitle: '冷流破圈 + Brand Search 品牌防守 + 10%–15% 预算三层暖池围追堵截',
  },
  'edm-automation-flows': {
    title: '图解 7：Klaviyo / Brevo 四大自动化触发邮件流时间轴',
    subtitle: '欢迎序列（3封）+ 弃购挽回（1h/24h/72h）+ B2B 培育（D3/7/14/30）+ 售后唤醒',
  },
  'dual-90day-timeline': {
    title: '图解 8：B2B 冷库工厂站 vs DTC 桌面极客品牌 90 天双实盘里程碑',
    subtitle: '0–20 天极速基建 → 21–50 天 Clarity 调优打正 → 51–90 天放量与复利飞轮',
  },
};

export const CourseDiagram: React.FC<{ id: DiagramId }> = ({ id }) => {
  const meta = DIAGRAM_META[id];
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  const renderSvg = () => {
    switch (id) {
      case 'b2b-vs-dtc-matrix':
        return <SvgB2bVsDtc />;
      case 'domain-cloudflare-dns':
        return <SvgDomainCloudflare />;
      case 'homepage-7-screens':
        return <SvgHomepage7Screens />;
      case 'gtm-tracking-hub':
        return <SvgGtmHub />;
      case 'seo-three-pillars':
        return <SvgSeoPillars />;
      case 'omnichannel-retargeting-funnel':
        return <SvgRetargetingFunnel />;
      case 'edm-automation-flows':
        return <SvgEdmFlows />;
      case 'dual-90day-timeline':
        return <SvgDual90Day />;
    }
  };

  return (
    <>
      <figure className="my-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] overflow-hidden shadow-xs">
        <figcaption className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#172033] px-4 py-3">
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {meta.title}
            </div>
            <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-snug">
              {meta.subtitle}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label={`放大查看 ${meta.title}`}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
            <span className="hidden sm:inline">放大查看</span>
          </button>
        </figcaption>

        <div
          role="button"
          tabIndex={0}
          onClick={() => setZoomed(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setZoomed(true);
            }
          }}
          className="p-3 sm:p-5 overflow-x-auto clean-scroll cursor-zoom-in"
        >
          <div className="min-w-[300px]">{renderSvg()}</div>
        </div>
      </figure>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={meta.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm safe-top safe-bottom safe-x p-4 sm:p-8"
          onClick={() => setZoomed(false)}
        >
          <div
            className="mx-auto flex w-full max-w-5xl flex-col rounded-2xl border border-slate-700 bg-white dark:bg-[#0b1120] overflow-hidden shadow-2xl max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  {meta.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {meta.subtitle}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="关闭放大图"
                className="touch-target flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-auto clean-scroll p-4 sm:p-6">
              <div className="min-w-[540px]">{renderSvg()}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const SvgB2bVsDtc: React.FC = () => (
  <svg viewBox="0 0 720 280" className="w-full h-auto" role="img" aria-label="独立站流量底座与B2B/DTC双轨图">
    <rect x="14" y="14" width="692" height="58" rx="12" className="fill-slate-900 dark:fill-slate-800" />
    <text x="360" y="38" textAnchor="middle" className="fill-white text-[13px] font-bold">
      全网流量入口：FB · TikTok · YouTube · X · Instagram + Google Search + SEO 自然流量
    </text>
    <text x="360" y="58" textAnchor="middle" className="fill-sky-300 text-[11px]">
      100% 流量汇聚到自有独立站（域名/数据/邮箱/像素全部归企业所有，不受平台抽佣与封店制约）
    </text>

    <path d="M220 72 L220 96 M500 72 L500 96" stroke="#1D63ED" strokeWidth="2.5" />

    {/* B2B Card */}
    <rect x="16" y="98" width="332" height="166" rx="14" className="fill-white dark:fill-[#172033] stroke-blue-500" strokeWidth="1.8" />
    <rect x="16" y="98" width="332" height="36" rx="14" className="fill-blue-700" />
    <text x="182" y="121" textAnchor="middle" className="fill-white text-[13px] font-bold">
      轨道 A：B2B 外贸工厂询盘站 (Lead Gen)
    </text>
    <text x="32" y="156" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-semibold">
      • 建站优选：WordPress + Elementor / GeneratePress
    </text>
    <text x="32" y="180" className="fill-slate-700 dark:fill-slate-300 text-[12px]">
      • 核心转化：4 字段 RFQ 询盘表 / PDF 目录 / WhatsApp
    </text>
    <text x="32" y="204" className="fill-slate-700 dark:fill-slate-300 text-[12px]">
      • 信任要素：产能实拍、OEM/ODM、MOQ、CE/UL/ISO 认证
    </text>
    <text x="32" y="228" className="fill-slate-700 dark:fill-slate-300 text-[12px]">
      • 收款方式：离岸 T/T、L/C、信保 + PayPal 收样品费
    </text>
    <text x="32" y="250" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
      • 考核基准：落地页 CVR 3%–8% · 紧盯有效 CPQL
    </text>

    {/* DTC Card */}
    <rect x="372" y="98" width="332" height="166" rx="14" className="fill-white dark:fill-[#172033] stroke-emerald-500" strokeWidth="1.8" />
    <rect x="372" y="98" width="332" height="36" rx="14" className="fill-emerald-700" />
    <text x="538" y="121" textAnchor="middle" className="fill-white text-[13px] font-bold">
      轨道 B：DTC 跨境品牌零售站 (E-Commerce)
    </text>
    <text x="388" y="156" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-semibold">
      • 建站优选：Shopify Basic + 轻量 Dawn 主题
    </text>
    <text x="388" y="180" className="fill-slate-700 dark:fill-slate-300 text-[12px]">
      • 核心转化：Add to Cart → 发起结账 → 在线直接付款
    </text>
    <text x="388" y="204" className="fill-slate-700 dark:fill-slate-300 text-[12px]">
      • 信任要素：痛点场景、Before/After、带图买家秀
    </text>
    <text x="388" y="228" className="fill-slate-700 dark:fill-slate-300 text-[12px]">
      • 收款方式：Stripe/Airwallex + PayPal（Apple Pay/Klarna）
    </text>
    <text x="388" y="250" className="fill-blue-600 dark:fill-sky-400 text-[12px] font-bold">
      • 考核基准：ATC 6%–10% · CVR 1.8%–3.5% · AOV/复购
    </text>
  </svg>
);

const SvgDomainCloudflare: React.FC = () => (
  <svg viewBox="0 0 720 245" className="w-full h-auto" role="img" aria-label="域名与Cloudflare基建架构">
    {/* Buyer */}
    <rect x="16" y="72" width="126" height="92" rx="12" className="fill-white dark:fill-[#172033] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
    <text x="79" y="106" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">欧美/全球买家</text>
    <text x="79" y="128" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px]">访问 https://</text>
    <text x="79" y="146" textAnchor="middle" className="fill-blue-600 dark:fill-sky-400 text-[11px] font-semibold">yourdomain.com</text>

    <path d="M142 118 L184 118" stroke="#1D63ED" strokeWidth="2.5" />

    {/* Cloudflare */}
    <rect x="186" y="20" width="290" height="205" rx="14" className="fill-amber-50/70 dark:fill-amber-950/20 stroke-amber-500" strokeWidth="1.8" />
    <text x="331" y="45" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[13px] font-bold">
      Cloudflare 免费版边缘防护与加速层
    </text>
    <text x="202" y="72" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">1. 橙色云朵 Proxy：300+ 节点就近提速 50%+</text>
    <text x="202" y="96" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">2. SSL Full (Strict) + Always Use HTTPS</text>
    <text x="202" y="120" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">3. Brotli + Early Hints（压缩移至源站插件）</text>
    <text x="202" y="144" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">4. Bot Fight Mode + Turnstile 拦死垃圾爬虫</text>
    <rect x="200" y="162" width="262" height="48" rx="8" className="fill-white dark:fill-[#111827] stroke-blue-300 dark:stroke-blue-700" />
    <text x="331" y="182" textAnchor="middle" className="fill-blue-700 dark:fill-sky-300 text-[11.5px] font-bold">
      DNS 防垃圾箱三剑客 (TXT)
    </text>
    <text x="331" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">
      SPF + DKIM + DMARC → mail-tester ≥ 9/10
    </text>

    <path d="M476 80 L522 80 M476 168 L522 168" stroke="#059669" strokeWidth="2.5" />

    {/* Origin Server */}
    <rect x="524" y="24" width="180" height="96" rx="12" className="fill-white dark:fill-[#172033] stroke-emerald-500" strokeWidth="1.5" />
    <text x="614" y="54" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-bold">海外源站机房</text>
    <text x="614" y="76" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">美西/美东 或 欧洲法兰克福</text>
    <text x="614" y="96" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">Cloudways / Shopify + 5大法务页</text>

    {/* Email */}
    <rect x="524" y="134" width="180" height="86" rx="12" className="fill-white dark:fill-[#172033] stroke-blue-500" strokeWidth="1.5" />
    <text x="614" y="162" textAnchor="middle" className="fill-blue-700 dark:fill-sky-400 text-[12px] font-bold">企业域名邮箱</text>
    <text x="614" y="182" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Google Workspace / Zoho</text>
    <text x="614" y="200" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">sales@yourdomain.com</text>
  </svg>
);

const SvgHomepage7Screens: React.FC = () => (
  <svg viewBox="0 0 720 290" className="w-full h-auto" role="img" aria-label="首页黄金7屏高转化布局">
    {[
      { y: 12, h: 42, bg: 'fill-slate-900', title: '第 1 屏 · Hero 首屏（3 秒决定留存）', desc: '高清实景/循环短视频 + 直击价值 H1 + 2 行量化副标题 + 主 CTA 按钮' },
      { y: 60, h: 30, bg: 'fill-blue-700', title: '第 2 屏 · 信任背书条 (Trust Bar)', desc: '客户 Logo 墙或 4 组硬核数字：18+ Years / 60+ Countries / ISO&CE / 4.9/5' },
      { y: 96, h: 34, bg: 'fill-sky-700', title: '第 3 屏 · 核心产品矩阵 (3–4 列卡片)', desc: '高清留白产品分类导购，B2B 标 MOQ，DTC 标价格与星级' },
      { y: 136, h: 34, bg: 'fill-indigo-700', title: '第 4 屏 · 痛点与差异化对比 (Why Choose Us)', desc: '对比传统贸易商：直省 30% 成本、严格品控、DDP 门到门交付' },
      { y: 176, h: 34, bg: 'fill-emerald-700', title: '第 5 屏 · 工厂工艺 / 技术原理实景', desc: 'B2B 4步定制流程 + 车间视频 + 证书；DTC 材质拆解 + Before/After' },
      { y: 216, h: 34, bg: 'fill-teal-700', title: '第 6 屏 · 社会证明 (工程案例 / 带图五星评价墙)', desc: '第三方真实声音替你成交（最高拉升转化率 35%）' },
      { y: 256, h: 28, bg: 'fill-amber-600', title: '第 7 屏 · 临门一脚通栏 CTA', desc: 'B2B 内嵌 4 字段极简报价表 / DTC 首单立减 10% 邮箱订阅框' },
    ].map((row) => (
      <g key={row.title}>
        <rect x="16" y={row.y} width="688" height={row.h} rx="8" className={row.bg} />
        <text x="32" y={row.y + (row.h > 32 ? 18 : 19)} className="fill-white text-[12px] font-bold">
          {row.title}
        </text>
        <text x="355" y={row.y + (row.h > 32 ? 26 : 19)} className="fill-slate-100 text-[11px]">
          {row.desc}
        </text>
      </g>
    ))}
  </svg>
);

const SvgGtmHub: React.FC = () => (
  <svg viewBox="0 0 720 225" className="w-full h-auto" role="img" aria-label="GTM统一埋点架构图">
    <rect x="210" y="16" width="300" height="50" rx="12" className="fill-slate-900 dark:fill-blue-900" />
    <text x="360" y="38" textAnchor="middle" className="fill-white text-[13px] font-bold">
      独立站全站只装 1 段 GTM 容器代码
    </text>
    <text x="360" y="56" textAnchor="middle" className="fill-sky-300 text-[11px]">
      总控开关分发 · 避免多脚本冲突与拖慢速度
    </text>

    <path d="M360 66 L360 88 M76 88 L644 88 M76 88 L76 114 M218 88 L218 114 M360 88 L360 114 M502 88 L502 114 M644 88 L644 114" stroke="#1D63ED" strokeWidth="2" />

    {[
      { x: 16, t1: 'GA4 分析', t2: 'Key Events 归因', t3: '/thank-you & WA', c: 'stroke-blue-500' },
      { x: 158, t1: 'Meta Pixel', t2: '+ CAPI 服务端回传', t3: '去重补回 20–35%', c: 'stroke-sky-500' },
      { x: 300, t1: 'Google Ads', t2: '+ 增强型转化', t3: 'Search / PMax', c: 'stroke-emerald-500' },
      { x: 442, t1: 'TikTok & X', t2: '+ Events API', t3: 'Spark / Leads', c: 'stroke-indigo-500' },
      { x: 584, t1: 'Clarity 录屏', t2: '100% 永久免费', t3: '热力图与卡点诊断', c: 'stroke-amber-500' },
    ].map((box) => (
      <g key={box.t1}>
        <rect x={box.x} y="116" width="120" height="90" rx="12" className={`fill-white dark:fill-[#172033] ${box.c}`} strokeWidth="1.8" />
        <text x={box.x + 60} y="144" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">{box.t1}</text>
        <text x={box.x + 60} y="168" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">{box.t2}</text>
        <text x={box.x + 60} y="190" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">{box.t3}</text>
      </g>
    ))}
  </svg>
);

const SvgSeoPillars: React.FC = () => (
  <svg viewBox="0 0 720 220" className="w-full h-auto" role="img" aria-label="Google SEO三大支柱图">
    {[
      { x: 16, w: 196, pct: '20%', title: '技术 SEO (Technical)', lines: ['Core Web Vitals 绿标', '移动端适配无报错', 'sitemap.xml & Canonical', '取消 WP 禁止索引开关'], bg: 'fill-slate-800' },
      { x: 226, w: 268, pct: '50%', title: '页面与内容 (On-Page 绝对核心)', lines: ['100–200 商业词库分级承接', '语义化 URL + Title 55–60 字', '唯一 H1 + Alt + 2–4 条内链', 'Schema 星级/FAQ + 周更 1–2 篇'], bg: 'fill-blue-700' },
      { x: 508, w: 196, pct: '30%', title: '站外外链 (Backlinks)', lines: ['Thomasnet / Kompass 目录', 'KOL 寄样真实评测带链接', '原创数据报告 / 免费计算器', '严禁买 $10 垃圾外链包！'], bg: 'fill-emerald-700' },
    ].map((col) => (
      <g key={col.title}>
        <rect x={col.x} y="16" width={col.w} height="150" rx="14" className="fill-white dark:fill-[#172033] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
        <rect x={col.x} y="16" width={col.w} height="40" rx="14" className={col.bg} />
        <text x={col.x + col.w / 2} y="41" textAnchor="middle" className="fill-white text-[12px] font-bold">
          {col.pct} · {col.title}
        </text>
        {col.lines.map((line, i) => (
          <text key={line} x={col.x + 14} y={80 + i * 22} className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">
            • {line}
          </text>
        ))}
      </g>
    ))}
    <rect x="16" y="178" width="688" height="30" rx="8" className="fill-blue-50 dark:fill-slate-800" />
    <text x="360" y="197" textAnchor="middle" className="fill-blue-800 dark:fill-sky-300 text-[12px] font-bold">
      复利节奏预期：持续执行 3–6 个月稳定起自然流量 → 第 6–12 个月迎来免费高意向询盘/订单爆发
    </text>
  </svg>
);

const SvgRetargetingFunnel: React.FC = () => (
  <svg viewBox="0 0 720 240" className="w-full h-auto" role="img" aria-label="全域再营销三层收割漏斗">
    <rect x="20" y="16" width="680" height="44" rx="10" className="fill-slate-900 dark:fill-slate-800" />
    <text x="360" y="43" textAnchor="middle" className="fill-white text-[12.5px] font-bold">
      95%–97% 首次访问独立站访客未立刻下单/留资 → 靠像素圈入暖池（划拨 10%–15% 总预算）
    </text>

    <rect x="64" y="74" width="592" height="46" rx="10" className="fill-amber-600" />
    <text x="360" y="95" textAnchor="middle" className="fill-white text-[12px] font-bold">
      1. 热层（1–7 天加购未付 / 访问报价页未提交 · 排除已转化）
    </text>
    <text x="360" y="112" textAnchor="middle" className="fill-amber-50 text-[11px]">
      DTC：限时 10% 挽回券 + 真人开箱好评 ｜ B2B：24h 出定制方案 + 免费寄样/视频验厂邀约
    </text>

    <rect x="112" y="130" width="496" height="46" rx="10" className="fill-blue-700" />
    <text x="360" y="151" textAnchor="middle" className="fill-white text-[12px] font-bold">
      2. 温层（8–30 天浏览过产品详情页但未深入互动）
    </text>
    <text x="360" y="168" textAnchor="middle" className="fill-sky-100 text-[11px]">
      推送工厂自动化实拍、权威认证证书、欧美落地工程案例与装柜发货视频叠加信任
    </text>

    <rect x="164" y="186" width="392" height="42" rx="10" className="fill-emerald-700" />
    <text x="360" y="205" textAnchor="middle" className="fill-white text-[12px] font-bold">
      3. 老客复购层（已成交客户名单上传）
    </text>
    <text x="360" y="221" textAnchor="middle" className="fill-emerald-100 text-[11px]">
      新品发布 / 旺季备货前 60 天 / 黑五圣诞推送阶梯返利，零冷启动成本收割翻单
    </text>
  </svg>
);

const SvgEdmFlows: React.FC = () => (
  <svg viewBox="0 0 720 240" className="w-full h-auto" role="img" aria-label="EDM四大自动化邮件流">
    {[
      { y: 16, badge: '1. 欢迎序列 (Welcome)', trigger: '弹窗留邮箱领目录/首单券', flow: '立即发目录/10%券 → D2 实力故事 → D5 畅销推荐', kpi: '打开率 45%–60%', bg: 'fill-blue-700' },
      { y: 72, badge: '2. 弃购挽回 (Abandoned Checkout)', trigger: 'DTC 填邮箱进结账未付款', flow: '1h 保留提醒 → 24h 五星买家秀 → 72h 5–10% 限时券', kpi: '免费追回 10–15% 订单', bg: 'fill-emerald-700' },
      { y: 128, badge: '3. B2B 培育流 (Lead Nurture)', trigger: '提交报价表 3 天未回复业务员', flow: 'D3 同国案例 → D7 质检装柜 → D14 DDP 指南 → D30 新品', kpi: '捂热中长周期大单', bg: 'fill-indigo-700' },
      { y: 184, badge: '4. 售后与唤醒 (Win-Back)', trigger: '签收后 14 天 / 60–90 天未复购', flow: '保养指南+邀评返现 → 补货周期新品 & VIP 特惠', kpi: '贡献成熟站 20–35% 营收', bg: 'fill-amber-600' },
    ].map((item) => (
      <g key={item.badge}>
        <rect x="16" y={item.y} width="688" height="44" rx="10" className="fill-white dark:fill-[#172033] stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.4" />
        <rect x="16" y={item.y} width="206" height="44" rx="10" className={item.bg} />
        <text x="119" y={item.y + 20} textAnchor="middle" className="fill-white text-[11.5px] font-bold">{item.badge}</text>
        <text x="119" y={item.y + 36} textAnchor="middle" className="fill-slate-100 text-[10px]">{item.trigger}</text>
        <text x="236" y={item.y + 27} className="fill-slate-800 dark:fill-slate-200 text-[11.5px] font-medium">{item.flow}</text>
        <text x="692" y={item.y + 27} textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">{item.kpi}</text>
      </g>
    ))}
  </svg>
);

const SvgDual90Day: React.FC = () => (
  <svg viewBox="0 0 720 250" className="w-full h-auto" role="img" aria-label="B2B与DTC 90天双实盘里程碑">
    {/* B2B */}
    <rect x="16" y="16" width="688" height="102" rx="12" className="fill-white dark:fill-[#172033] stroke-blue-500" strokeWidth="1.6" />
    <text x="30" y="38" className="fill-blue-700 dark:fill-sky-400 text-[12.5px] font-bold">
      实盘 A · 广东 B2B 工业冷库工厂站（总投 $8,500 → 5 笔大单 $215,000 · ROAS 25.3x）
    </text>
    <rect x="28" y="48" width="208" height="58" rx="8" className="fill-slate-100 dark:fill-slate-800" />
    <text x="38" y="66" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">D1–15 基建上线 ($420)</text>
    <text x="38" y="83" className="fill-slate-600 dark:fill-slate-300 text-[10.5px]">PageSpeed 86 / 1.9s 加载</text>
    <text x="38" y="98" className="fill-slate-600 dark:fill-slate-300 text-[10.5px]">D5 GSC 收录 · 15条视频</text>

    <rect x="252" y="48" width="214" height="58" rx="8" className="fill-blue-50 dark:fill-blue-950/40" />
    <text x="262" y="66" className="fill-blue-900 dark:fill-sky-300 text-[11px] font-bold">D16–45 测通验证 ($2,500)</text>
    <text x="262" y="83" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">Clarity 改出电费测算 PDF</text>
    <text x="262" y="98" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">58 询盘(有效34) · 澳洲 $38k 首单</text>

    <rect x="482" y="48" width="208" height="58" rx="8" className="fill-emerald-50 dark:fill-emerald-950/40" />
    <text x="492" y="66" className="fill-emerald-900 dark:fill-emerald-300 text-[11px] font-bold">D46–90 扩量+SEO ($6,000)</text>
    <text x="492" y="83" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">20篇博客 + YT ABCD + 再营销</text>
    <text x="492" y="98" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">月自然访客 3,200 · 周 8–12 询盘</text>

    {/* DTC */}
    <rect x="16" y="132" width="688" height="102" rx="12" className="fill-white dark:fill-[#172033] stroke-emerald-500" strokeWidth="1.6" />
    <text x="30" y="154" className="fill-emerald-700 dark:fill-emerald-400 text-[12.5px] font-bold">
      实盘 B · 深圳 DTC 桌面极客品牌站（第 3 月 GMV $68,400 · MER 3.7x · 复购率 19%）
    </text>
    <rect x="28" y="164" width="208" height="58" rx="8" className="fill-slate-100 dark:fill-slate-800" />
    <text x="38" y="182" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">D1–20 Shopify+寄样 (~$1.2k)</text>
    <text x="38" y="199" className="fill-slate-600 dark:fill-slate-300 text-[10.5px]">2.1s · $1 实测 · 15小网红→8视频</text>
    <text x="38" y="214" className="fill-slate-600 dark:fill-slate-300 text-[10.5px]">Stripe+PayPal+Klaviyo 上线</text>

    <rect x="252" y="164" width="214" height="58" rx="8" className="fill-blue-50 dark:fill-blue-950/40" />
    <text x="262" y="182" className="fill-blue-900 dark:fill-sky-300 text-[11px] font-bold">D21–50 Clarity 改包邮 ($4.5k)</text>
    <text x="262" y="199" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">满$99包邮+套装 AOV $92→$128</text>
    <text x="262" y="214" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">CVR 1.3%→2.6% · 弃购追回 $2,430</text>

    <rect x="482" y="164" width="208" height="58" rx="8" className="fill-emerald-50 dark:fill-emerald-950/40" />
    <text x="492" y="182" className="fill-emerald-900 dark:fill-emerald-300 text-[11px] font-bold">D51–90 白名单放量 ($18.5k)</text>
    <text x="492" y="199" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">IG/TT 白名单 + Google 品牌/PMax</text>
    <text x="492" y="214" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">Klaviyo 占 24% 营收 ($16,400)</text>
  </svg>
);
