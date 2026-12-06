import React, { useMemo, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';

type TrackMode = 'b2b' | 'dtc';

interface DiagnosticItem {
  metric: string;
  status: 'healthy' | 'alert';
  benchmark: string;
  diagnosis: string;
  action: string;
}

export const FunnelDiagnoserWidget: React.FC = () => {
  const [mode, setMode] = useState<TrackMode>('b2b');
  const [bounceRate, setBounceRate] = useState(58);
  const [avgSeconds, setAvgSeconds] = useState(75);
  const [midRate, setMidRate] = useState(6.5); // Form start % (B2B) or ATC % (DTC)
  const [completionRate, setCompletionRate] = useState(35); // Form complete % or Checkout->Pay %
  const [overallCvr, setOverallCvr] = useState(1.6);

  const items = useMemo<DiagnosticItem[]>(() => {
    if (mode === 'b2b') {
      return [
        {
          metric: '进站跳出率 (Bounce Rate)',
          status: bounceRate < 55 ? 'healthy' : 'alert',
          benchmark: '< 55%（精准搜索 < 45%）',
          diagnosis:
            bounceRate < 55
              ? `当前 ${bounceRate}% 处于健康区间，首屏速度与广告匹配度良好。`
              : `当前 ${bounceRate}% 偏高：网页加载可能超 3 秒、广告卖点与落地页首屏脱节，或遭 X/联盟垃圾流量轰炸。`,
          action: '去 PageSpeed 测移动端速度（目标 ≤3s），并用 GA4 + Clarity 核对高跳出渠道。',
        },
        {
          metric: '平均停留时长',
          status: avgSeconds >= 90 ? 'healthy' : 'alert',
          benchmark: '> 1 分 30 秒（90 秒）',
          diagnosis:
            avgSeconds >= 90
              ? `当前 ${avgSeconds} 秒达标，买家有耐心阅读产品卖点与工厂实力。`
              : `当前 ${avgSeconds} 秒偏短：首屏排版可能混乱、字小图糊，或缺乏直击痛点的视觉钩子与清晰导航。`,
          action: '对照第 3 章黄金 7 屏优化 Hero 标题与 15–30 秒实拍视频，检查手机字号 ≥16px。',
        },
        {
          metric: '表单开始填写率',
          status: midRate >= 8 ? 'healthy' : 'alert',
          benchmark: '> 8%',
          diagnosis:
            midRate >= 8
              ? `当前 ${midRate}% 达到健康基准。`
              : `当前 ${midRate}% 偏低：产品描述太枯燥、缺少核心参数/尺寸/场景对比、价格竞争力不足或缺少信任评价。`,
          action: '在详情页补充结构化技术参数表、免费 PDF 规格书/测算钩子与工程落地案例图。',
        },
        {
          metric: '表单开始到提交完成率',
          status: completionRate >= 40 ? 'healthy' : 'alert',
          benchmark: '> 40%',
          diagnosis:
            completionRate >= 40
              ? `当前 ${completionRate}% 流畅达标。`
              : `当前 ${completionRate}% 骤降：B2B 表单必填字段太多太烦，或人机验证拖垮体验。`,
          action: '砍掉传真、邮编、成立年份，精简到 4–5 个字段（Name/Business Email/WhatsApp/Qty），改用无感 Turnstile。',
        },
        {
          metric: '全站最终转化率 (Overall CVR)',
          status: overallCvr >= 3 ? 'healthy' : 'alert',
          benchmark: '3% – 8%（高意向落地页）',
          diagnosis:
            overallCvr >= 3
              ? `当前 ${overallCvr}% 落在 3%–8% 健康范围，可继续扩量并联动 Brevo 培育流。`
              : `当前 ${overallCvr}% 偏低：需从上面第一个亮红灯的环节着手拆解，切勿盲改！`,
          action: '打开 Microsoft Clarity 连续看 20 个真实访客录屏后再动手改版。',
        },
      ];
    }

    return [
      {
        metric: '进站跳出率 (Bounce Rate)',
        status: bounceRate < 50 ? 'healthy' : 'alert',
        benchmark: '< 50%',
        diagnosis:
          bounceRate < 50
            ? `当前 ${bounceRate}% 达标，社媒/搜索流量承接稳定。`
            : `当前 ${bounceRate}% 偏高：极可能因加载超 3 秒或广告承诺与着陆页首屏不符。`,
        action: '将图片压为 WebP ≤150KB、视频延迟加载，确保广告爆款直达专属落地页而非通用首页。',
      },
      {
        metric: '平均停留时长',
        status: avgSeconds >= 75 ? 'healthy' : 'alert',
        benchmark: '> 1 分 15 秒（75 秒）',
        diagnosis:
          avgSeconds >= 75
            ? `当前 ${avgSeconds} 秒达标。`
            : `当前 ${avgSeconds} 秒偏短：首屏缺乏 Before/After 痛点场景钩子或移动端排版拥挤。`,
        action: '精修前 2 屏视觉与 3–4 条精简卖点 Bullet Points，避免大段英文文字墙。',
      },
      {
        metric: '加购率 (Add to Cart)',
        status: midRate >= 6 ? 'healthy' : 'alert',
        benchmark: '6% – 10%',
        diagnosis:
          midRate >= 6
            ? `当前 ${midRate}% 处于健康区间。`
            : `当前 ${midRate}% 偏低：缺少核心尺寸/使用对比、本地带图买家秀（Reviews）或价格门槛过高。`,
        action: '植入 Judge.me 带图好评、开箱短视频与组合套装（Bundle）。',
      },
      {
        metric: '发起结账到支付率',
        status: completionRate >= 40 ? 'healthy' : 'alert',
        benchmark: '40% – 55%',
        diagnosis:
          completionRate >= 40
            ? `当前 ${completionRate}% 流畅健康。`
            : `当前 ${completionRate}% 骤降：运费/税费隐藏太深最后一步才弹出吓跑人，或缺少 PayPal / Apple Pay。`,
        action: '改为满额包邮并在购物车抽屉加包邮进度条，补齐 Stripe（Apple Pay）+ PayPal，并上线 Klaviyo 3 封弃购流。',
      },
      {
        metric: '全站支付转化率 (Overall CVR)',
        status: overallCvr >= 1.8 ? 'healthy' : 'alert',
        benchmark: '1.8% – 3.5%（高客单 1%–1.5%）',
        diagnosis:
          overallCvr >= 1.8
            ? `当前 ${overallCvr}% 表现健康！`
            : `当前 ${overallCvr}% 偏低（若客单价较高则参考 1%–1.5%）：优先看 Clarity 结账录屏排查瓶颈。`,
        action: '在 Clarity 中筛选“已加购但未支付”的 20 段会话录屏，优先修复最上游卡点。',
      },
    ];
  }, [mode, bounceRate, avgSeconds, midRate, completionRate, overallCvr]);

  const alertCount = items.filter((i) => i.status === 'alert').length;

  return (
    <div className="my-5 rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/30 dark:bg-[#111827] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              独立站全漏斗指标健康诊断器（B2B / DTC 双轨基准）
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              输入你的 GA4 / 店铺后台实时数字，即时锁定卡点并给出 Clarity 排查指令
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => setMode('b2b')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
              mode === 'b2b'
                ? 'brand-gradient text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            B2B 询盘站
          </button>
          <button
            type="button"
            onClick={() => setMode('dtc')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
              mode === 'dtc'
                ? 'brand-gradient text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            DTC 零售站
          </button>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="block space-y-1">
          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            跳出率 (%)
          </span>
          <input
            type="number"
            min={0}
            max={100}
            value={bounceRate}
            onChange={(e) => setBounceRate(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            平均停留 (秒)
          </span>
          <input
            type="number"
            min={0}
            value={avgSeconds}
            onChange={(e) => setAvgSeconds(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            {mode === 'b2b' ? '表单开始率 (%)' : '加购率 ATC (%)'}
          </span>
          <input
            type="number"
            step="0.1"
            min={0}
            max={100}
            value={midRate}
            onChange={(e) => setMidRate(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            {mode === 'b2b' ? '表单提交完成率 (%)' : '结账到支付率 (%)'}
          </span>
          <input
            type="number"
            min={0}
            max={100}
            value={completionRate}
            onChange={(e) => setCompletionRate(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            全站最终 CVR (%)
          </span>
          <input
            type="number"
            step="0.1"
            min={0}
            max={100}
            value={overallCvr}
            onChange={(e) => setOverallCvr(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
          />
        </label>
      </div>

      {/* Summary Bar */}
      <div
        className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2 ${
          alertCount === 0
            ? 'bg-emerald-100/80 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
            : 'bg-amber-100/80 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
        }`}
      >
        {alertCount === 0 ? (
          <>
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>5 项漏斗指标全部达标！可以稳步推进扩量并放大 SEO 与邮件复利。</span>
          </>
        ) : (
          <>
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>当前检测到 {alertCount} 项指标偏离健康基准，建议优先修复最靠前的红灯环节。</span>
          </>
        )}
      </div>

      {/* Diagnostic List */}
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.metric}
            className={`rounded-xl border p-3 ${
              item.status === 'healthy'
                ? 'border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-[#0b1120]'
                : 'border-amber-300 dark:border-amber-500/40 bg-white dark:bg-[#0b1120]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {item.metric}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                  item.status === 'healthy'
                    ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                    : 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                }`}
              >
                基准 {item.benchmark} · {item.status === 'healthy' ? '健康' : '需排查'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {item.diagnosis}
            </p>
            {item.status === 'alert' && (
              <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-sky-400">
                建议动作：{item.action}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
