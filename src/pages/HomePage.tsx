import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Layers,
  ListChecks,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { STAGES } from '../data/stages';
import { CHAPTERS, CHAPTERS_BY_SLUG } from '../data/courseIndex';
import { CHECKLIST_TASKS } from '../data/checklist';
import { useLearningStore } from '../store/useLearningStore';

export const HomePage: React.FC = () => {
  const { completedChapters, lastRead, bookmarks, notes, completedTasks } = useLearningStore();

  const progressPct = Math.round((completedChapters.length / CHAPTERS.length) * 100);
  const lastChapter = lastRead ? CHAPTERS_BY_SLUG[lastRead.chapterSlug] : CHAPTERS[0];
  const lastTargetHref = lastRead?.sectionId
    ? `/chapter/${lastChapter.slug}#${lastRead.sectionId}`
    : `/chapter/${lastChapter.slug}`;
  const checklistPct = Math.round((completedTasks.length / CHECKLIST_TASKS.length) * 100);

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Course Workspace Overview Header */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#111827] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-800 dark:text-sky-300 border border-blue-200/80 dark:border-sky-500/30">
              <Compass className="h-3.5 w-3.5" />
              <span>VOL. 06 · 海外独立站从建站到运营与投流全案实战课程</span>
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              4 阶段 · {CHAPTERS.length} 大章节 · B2B 询盘站 + DTC 零售站双轨 SOP
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
              海外电商独立站建站、运营与广告投放实战手册
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              将《海外独立站从建站到运营与投流全案实战手册》完整转化为面向零基础用户的实战学习底座：从模式选型、Cloudflare 加速与合规、黄金 7 屏高转化建站、GTM+GA4+CAPI 埋点、Google SEO，到全域投流 UTM 与 90 天双实盘复盘，随时随地离线查阅。
            </p>
          </div>

          {/* Resume + Quick Actions */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-1">
            <Link
              to={lastTargetHref}
              className="brand-gradient min-w-0 sm:col-span-2 flex items-center justify-between gap-3 rounded-2xl p-4 text-white shadow-sm hover:opacity-95 transition-opacity"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-[11px] font-semibold text-sky-100 uppercase tracking-wider">
                  {lastRead ? '继续上次阅读位置' : '从第 1 章开始学习'}
                </div>
                <div className="truncate text-sm sm:text-base font-bold">
                  {lastChapter.title}
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>

            <Link
              to="/checklist"
              className="min-w-0 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#172033] p-4 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>上线与实操清单</span>
                <ListChecks className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {completedTasks.length}/{CHECKLIST_TASKS.length}
                </span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {checklistPct}% 已检
                </span>
              </div>
            </Link>

            <Link
              to="/hub?tab=search"
              className="min-w-0 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#172033] p-4 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>全文检索 / 笔记收藏</span>
                <Search className="h-4 w-4 text-blue-600 dark:text-sky-400" />
              </div>
              <div className="mt-2 flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <Bookmark className="h-3.5 w-3.5 text-amber-500" />
                  {bookmarks.length} 收藏
                </span>
                <span>·</span>
                <span>{notes.length} 笔记</span>
              </div>
            </Link>
          </div>
        </section>

        {/* Overall Course Progress */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                学习进度总览（本地自动保存）
              </h2>
            </div>
            <span className="text-xs font-bold text-blue-700 dark:text-sky-400">
              已完成 {completedChapters.length} / {CHAPTERS.length} 章（{progressPct}%）
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="brand-gradient h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </section>

        {/* Four-Stage Full-Stack Roadmap */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4.5 w-4.5 text-blue-600 dark:text-sky-400" />
              <h2 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                全书四阶段 · 八大核心章节地图
              </h2>
            </div>
            <Link
              to="/catalog"
              className="text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
            >
              展开全部章节详情 →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {STAGES.map((stage) => {
              const stageChapters = stage.chapterSlugs
                .map((slug) => CHAPTERS_BY_SLUG[slug])
                .filter(Boolean);
              const stageDoneCount = stageChapters.filter((c) =>
                completedChapters.includes(c.slug)
              ).length;

              return (
                <div
                  key={stage.id}
                  className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-xs"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-blue-50 dark:bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 dark:text-sky-300">
                        {stage.badge}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {stageDoneCount}/{stageChapters.length} 已完成
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {stage.goal}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    {stageChapters.map((ch) => {
                      const done = completedChapters.includes(ch.slug);
                      return (
                        <Link
                          key={ch.slug}
                          to={`/chapter/${ch.slug}`}
                          className="min-w-0 flex items-center justify-between gap-2 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 px-3 py-2.5 hover:border-blue-400 transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <span className="brand-gradient flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
                                {ch.number}
                              </span>
                            )}
                            <span className="truncate text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                              {ch.title}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
                            <Clock className="h-3 w-3" />
                            {ch.readTimeMinutes}m
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Dual-Track Reference + Verification Transparency */}
        <section className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-4 w-4 text-blue-600 dark:text-sky-400" />
              <span>手册内置交互工具直达</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              课程内嵌入了两款严格基于原手册规则的实操工具，学习或日常投流时可直接点开使用：
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/chapter/ch6-omnichannel-ads#sec-6-3-utm"
                className="inline-flex items-center gap-1 rounded-xl border border-blue-200 dark:border-sky-500/30 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-blue-700 dark:text-sky-300 hover:border-blue-500"
              >
                <span>6 平台标准 UTM 生成器</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/chapter/ch7-edm-operations#sec-7-2-diagnostics"
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:border-emerald-500"
              >
                <span>B2B/DTC 漏斗健康诊断器</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>原手册对照清单与 2026 时效核实</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              全书 100% 保留原手册章节顺序、参数表格与实盘数据，并在“学习中心”公开《内容映射清单》及 Cloudflare Auto Minify 下线等 2026-12-06 官方核实记录。
            </p>
            <div className="pt-1">
              <Link
                to="/hub?tab=audit"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500"
              >
                <FileCheck2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>查看手册覆盖对照与更新记录</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
};
