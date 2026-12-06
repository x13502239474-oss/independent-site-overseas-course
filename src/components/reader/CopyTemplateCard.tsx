import React, { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { CopyTemplate } from '../../types/course';

export const CopyTemplateCard: React.FC<{ template: CopyTemplate }> = ({ template }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(template.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="my-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#172033] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <FileText className="h-4 w-4 text-blue-600 dark:text-sky-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
            {template.title}
          </span>
          <span className="hidden sm:inline-flex rounded-md bg-blue-50 dark:bg-blue-500/15 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-sky-300">
            {template.badge}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 cursor-pointer transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">已复制</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>一键复制</span>
            </>
          )}
        </button>
      </div>

      <div className="p-4 space-y-2.5">
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {template.context}
        </p>
        <pre className="overflow-x-auto clean-scroll rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0b1120] p-3.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200 font-mono whitespace-pre">
          {template.content}
        </pre>
        {template.notes && (
          <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded-lg px-3 py-2 border border-amber-200/70 dark:border-amber-500/30 leading-relaxed">
            {template.notes}
          </p>
        )}
      </div>
    </div>
  );
};
