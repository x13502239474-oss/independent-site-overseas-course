import React from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  Info,
  Lightbulb,
} from 'lucide-react';
import { CalloutKind, CourseCallout } from '../../types/course';

const STYLE_MAP: Record<
  CalloutKind,
  {
    wrapper: string;
    badge: string;
    badgeText: string;
    icon: React.ReactNode;
  }
> = {
  'verified-2026': {
    wrapper:
      'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/20',
    badge: 'bg-emerald-600 text-white',
    badgeText: '内容更新 · 官方核实',
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />,
  },
  supplement: {
    wrapper:
      'border-sky-200 dark:border-sky-500/30 bg-sky-50/70 dark:bg-sky-950/20',
    badge: 'bg-sky-600 text-white',
    badgeText: '补充说明（辅助理解）',
    icon: <Info className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0" />,
  },
  'benchmark-note': {
    wrapper:
      'border-blue-200 dark:border-blue-500/30 bg-blue-50/70 dark:bg-blue-950/20',
    badge: 'bg-blue-700 text-white',
    badgeText: '实盘数据拆解',
    icon: <BarChart3 className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />,
  },
  warning: {
    wrapper:
      'border-amber-300 dark:border-amber-500/40 bg-amber-50/80 dark:bg-amber-950/20',
    badge: 'bg-amber-600 text-white',
    badgeText: '重点避坑 / 合规红线',
    icon: <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />,
  },
  tip: {
    wrapper:
      'border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-950/20',
    badge: 'bg-indigo-600 text-white',
    badgeText: '实操经验技巧',
    icon: <Lightbulb className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />,
  },
};

export const CalloutBox: React.FC<{ callout: CourseCallout }> = ({ callout }) => {
  const s = STYLE_MAP[callout.kind];

  return (
    <div className={`my-4 rounded-2xl border p-4 sm:p-5 ${s.wrapper}`}>
      <div className="flex flex-wrap items-center gap-2">
        {s.icon}
        <span
          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${s.badge}`}
        >
          {s.badgeText}
        </span>
        {callout.verifiedDate && (
          <span className="inline-flex items-center rounded-md bg-white/80 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
            核实日期：{callout.verifiedDate}
          </span>
        )}
      </div>

      <h4 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
        {callout.title}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
        {callout.body}
      </p>

      {callout.sourceUrl && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/60">
          <a
            href={callout.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline break-all"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            <span>官方核实参考：{callout.sourceLabel ?? callout.sourceUrl}</span>
          </a>
        </div>
      )}
    </div>
  );
};
