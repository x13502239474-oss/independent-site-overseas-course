import React from 'react';
import {
  AlertCircle,
  CheckCircle,
  Compass,
  Settings2,
  Sparkles,
} from 'lucide-react';
import { PracticalStepItem } from '../../types/course';

export const PracticalStepCard: React.FC<{ step: PracticalStepItem }> = ({ step }) => {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 space-y-3.5 shadow-xs">
      <div className="flex items-start gap-3">
        <span className="brand-gradient flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs">
          {step.stepNumber}
        </span>
        <div>
          <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
            第 {step.stepNumber} 步：{step.title}
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            为什么要做：{step.why}
          </p>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Compass className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
            <span>后台入口路径</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {step.entryPath}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 p-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Settings2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>关键选项与参数</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {step.settings}
          </p>
        </div>

        <div className="rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-500/20 p-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>预期完成效果</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {step.expectedResult}
          </p>
        </div>

        <div className="rounded-xl bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-500/20 p-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800 dark:text-sky-300">
            <CheckCircle className="h-3.5 w-3.5 shrink-0" />
            <span>如何验证设置正确</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {step.verifySuccess}
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-500/30 p-3 flex items-start gap-2">
        <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-amber-900 dark:text-amber-200">
          <span className="font-bold">常见错误与排错：</span>
          {step.troubleshooting}
        </p>
      </div>
    </div>
  );
};
