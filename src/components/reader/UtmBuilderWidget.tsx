import React, { useMemo, useState } from 'react';
import { Check, Copy, Link2 } from 'lucide-react';

type PlatformKey = 'facebook' | 'tiktok' | 'youtube' | 'x' | 'instagram' | 'google';

const PLATFORM_PRESETS: Record<
  PlatformKey,
  {
    label: string;
    source: string;
    medium: string;
    defaultCampaign: string;
    defaultContent: string;
    usesTerm?: boolean;
  }
> = {
  facebook: {
    label: 'Meta (Facebook)',
    source: 'facebook',
    medium: 'paid_social',
    defaultCampaign: 'us_leads_202612',
    defaultContent: 'vid_droptest_v1',
  },
  tiktok: {
    label: 'TikTok',
    source: 'tiktok',
    medium: 'paid_social',
    defaultCampaign: 'sea_spark_202612',
    defaultContent: 'asmr_hook2',
  },
  youtube: {
    label: 'YouTube',
    source: 'youtube',
    medium: 'paid_video',
    defaultCampaign: 'us_demandgen_kw',
    defaultContent: 'abcd_65s',
  },
  x: {
    label: 'X (Twitter)',
    source: 'x',
    medium: 'paid_social',
    defaultCampaign: 'us_comp_handles',
    defaultContent: 'thread_cost_v1',
  },
  instagram: {
    label: 'Instagram',
    source: 'instagram',
    medium: 'paid_social',
    defaultCampaign: 'uk_ig_reels',
    defaultContent: 'carousel_box_v2',
  },
  google: {
    label: 'Google Search',
    source: 'google',
    medium: 'cpc',
    defaultCampaign: 'us_search_exact',
    defaultContent: '{keyword}',
    usesTerm: true,
  },
};

function sanitizeParam(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_{}-]/g, '');
}

export const UtmBuilderWidget: React.FC = () => {
  const [platform, setPlatform] = useState<PlatformKey>('facebook');
  const [baseUrl, setBaseUrl] = useState('https://yourdomain.com/landing-page/');
  const [campaign, setCampaign] = useState(PLATFORM_PRESETS.facebook.defaultCampaign);
  const [contentOrTerm, setContentOrTerm] = useState(PLATFORM_PRESETS.facebook.defaultContent);
  const [copied, setCopied] = useState(false);

  const preset = PLATFORM_PRESETS[platform];

  const handlePlatformChange = (next: PlatformKey) => {
    setPlatform(next);
    setCampaign(PLATFORM_PRESETS[next].defaultCampaign);
    setContentOrTerm(PLATFORM_PRESETS[next].defaultContent);
  };

  const generatedUrl = useMemo(() => {
    const cleanBase = baseUrl.trim() || 'https://yourdomain.com/landing-page/';
    const separator = cleanBase.includes('?') ? '&' : '?';
    const c = sanitizeParam(campaign) || preset.defaultCampaign;
    const ct = sanitizeParam(contentOrTerm) || preset.defaultContent;
    const tailKey = preset.usesTerm ? 'utm_term' : 'utm_content';
    return `${cleanBase}${separator}utm_source=${preset.source}&utm_medium=${preset.medium}&utm_campaign=${c}&${tailKey}=${ct}`;
  }, [baseUrl, campaign, contentOrTerm, preset]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="my-5 rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50/40 dark:bg-[#111827] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="brand-gradient flex h-8 w-8 items-center justify-center rounded-xl text-white">
            <Link2 className="h-4 w-4" />
          </span>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              跨平台标准 UTM 归因链接生成器
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              自动按第 6.3 节标准转为全小写下划线命名，避免大小写混用拆裂 GA4 数据
            </p>
          </div>
        </div>
      </div>

      {/* Platform quick selector */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(PLATFORM_PRESETS) as PlatformKey[]).map((key) => {
          const active = platform === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handlePlatformChange(key)}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'brand-gradient text-white shadow-xs'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400'
              }`}
            >
              {PLATFORM_PRESETS[key].label}
            </button>
          );
        })}
      </div>

      {/* Inputs */}
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block space-y-1 sm:col-span-3">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            独立站落地页网址（Landing Page URL）
          </span>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://yourdomain.com/landing-page/"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:border-blue-500 focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            utm_source / utm_medium（已按规范锁定）
          </span>
          <input
            type="text"
            readOnly
            value={`${preset.source} / ${preset.medium}`}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-2 text-xs text-slate-600 dark:text-slate-400"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            utm_campaign（国家_目标_日期）
          </span>
          <input
            type="text"
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:border-blue-500 focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {preset.usesTerm ? 'utm_term（搜索关键词占位）' : 'utm_content（素材版本）'}
          </span>
          <input
            type="text"
            value={contentOrTerm}
            onChange={(e) => setContentOrTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:border-blue-500 focus:outline-none"
          />
        </label>
      </div>

      {/* Live Preview */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            生成的标准投流追踪链接
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-600 dark:text-emerald-400">已复制链接</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>复制链接</span>
              </>
            )}
          </button>
        </div>
        <div className="overflow-x-auto clean-scroll text-xs font-mono text-blue-700 dark:text-sky-300 break-all">
          {generatedUrl}
        </div>
      </div>
    </div>
  );
};
