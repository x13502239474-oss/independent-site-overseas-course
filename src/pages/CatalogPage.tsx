import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Layers,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { STAGES } from '../data/stages';
import { CHAPTERS_BY_SLUG } from '../data/courseIndex';
import { useLearningStore } from '../store/useLearningStore';

export const CatalogPage: React.FC = () => {
  const { completedChapters, lastRead } = useLearningStore();
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      STAGES.flatMap((s) => s.chapterSlugs.map((slug) => [slug, true]))
    )
  );

  const toggleChapter = (slug: string) => {
    setOpenChapters((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const visibleStages =
    stageFilter === 'all' ? STAGES : STAGES.filter((s) => s.id === stageFilter);

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400">
            <Layers className="h-4 w-4" />
            <span>完整课程目录（严格遵循原手册 4 阶段 8 章结构）</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
            海外独立站实战课程目录
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            支持按阶段筛选、展开/收起每章小节目录，点击任意小节直达对应知识点。
          </p>
        </div>

        {/* Stage Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              stageFilter === 'all'
                ? 'brand-gradient text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300'
            }`}
          >
            全部 4 阶段（8 章）
          </button>
          {STAGES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStageFilter(s.id)}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                stageFilter === s.id
                  ? 'brand-gradient text-white'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300'
              }`}
            >
              {s.badge}
            </button>
          ))}
        </div>

        {/* Stage & Chapter Accordion Cards */}
        <div className="space-y-6">
          {visibleStages.map((stage) => (
            <section key={stage.id} className="space-y-3">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#111827] p-4">
                <div className="text-xs font-bold text-blue-700 dark:text-sky-400">
                  {stage.badge}
                </div>
                <h2 className="mt-0.5 text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                  {stage.title}
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {stage.subtitle} · {stage.goal}
                </p>
              </div>

              <div className="space-y-3">
                {stage.chapterSlugs.map((slug) => {
                  const ch = CHAPTERS_BY_SLUG[slug];
                  if (!ch) return null;
                  const isDone = completedChapters.includes(ch.slug);
                  const isCurrent = lastRead?.chapterSlug === ch.slug;
                  const isOpen = openChapters[ch.slug] ?? true;

                  return (
                    <div
                      key={ch.slug}
                      className={`rounded-2xl border bg-white dark:bg-[#111827] overflow-hidden shadow-xs ${
                        isCurrent
                          ? 'border-blue-400 dark:border-sky-500/60'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="p-4 sm:p-5 flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="brand-gradient inline-flex h-6 px-2.5 items-center rounded-full text-[11px] font-bold text-white">
                              第 {ch.number} 章
                            </span>
                            {isDone && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" />
                                已学完
                              </span>
                            )}
                            {isCurrent && (
                              <span className="inline-flex items-center rounded-full bg-amber-50 dark:bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                                最近阅读
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                              <Clock className="h-3.5 w-3.5" />
                              约 {ch.readTimeMinutes} 分钟
                            </span>
                          </div>

                          <Link
                            to={`/chapter/${ch.slug}`}
                            className="block text-base sm:text-lg font-bold text-slate-950 dark:text-white hover:text-blue-700 dark:hover:text-sky-400 transition-colors"
                          >
                            {ch.title}
                          </Link>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                            {ch.subtitle}
                          </p>
                          <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                            实战交付：{ch.deliverable}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleChapter(ch.slug)}
                            aria-label={isOpen ? '收起小节' : '展开小节'}
                            className="touch-target flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            {isOpen ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </button>

                          <Link
                            to={`/chapter/${ch.slug}`}
                            className="brand-gradient inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                          >
                            <span>进入学习</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 sm:px-5">
                          <div className="grid gap-1.5 sm:grid-cols-2">
                            {ch.deepDive.map((sub) => (
                              <Link
                                key={sub.id}
                                to={`/chapter/${ch.slug}#${sub.id}`}
                                className="min-w-0 flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-sky-300 transition-colors"
                              >
                                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-blue-500" />
                                <span className="truncate">{sub.title}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
