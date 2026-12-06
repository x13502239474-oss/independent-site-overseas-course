import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  Compass,
  FileCheck2,
  HelpCircle,
  Layers,
  ListTree,
  Target,
  Wrench,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CHAPTERS_BY_SLUG, getChapterAdjacent } from '../data/courseIndex';
import { STAGES } from '../data/stages';
import { useLearningStore } from '../store/useLearningStore';
import { CalloutBox } from '../components/reader/CalloutBox';
import { ResponsiveTable } from '../components/reader/ResponsiveTable';
import { CopyTemplateCard } from '../components/reader/CopyTemplateCard';
import { PracticalStepCard } from '../components/reader/PracticalStepCard';
import { FaqAccordion } from '../components/reader/FaqAccordion';
import { ChapterNotesPanel } from '../components/reader/ChapterNotesPanel';
import { ChapterChecklistCard } from '../components/reader/ChapterChecklistCard';
import { UtmBuilderWidget } from '../components/reader/UtmBuilderWidget';
import { FunnelDiagnoserWidget } from '../components/reader/FunnelDiagnoserWidget';
import { CourseDiagram } from '../components/diagrams/CourseDiagram';

export const ChapterPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const chapter = slug ? CHAPTERS_BY_SLUG[slug] : undefined;

  const {
    completedChapters,
    chapterScrolls,
    toggleChapterComplete,
    recordVisit,
    saveChapterScroll,
    toggleBookmark,
    isBookmarked,
  } = useLearningStore();

  const [readProgress, setReadProgress] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const tocItems = useMemo(() => {
    if (!chapter) return [];
    const list = [
      { id: 'sec-objectives', label: '1. 本章学习目标' },
      { id: 'sec-foundations', label: '2. 核心概念中英对照' },
      ...chapter.deepDive.map((d) => ({ id: d.id, label: d.title })),
    ];
    if (chapter.checklistChapterSlug) {
      list.push({ id: 'sec-inline-checklist', label: '实操自查清单' });
    }
    list.push(
      ...chapter.practicalSteps.map((p) => ({ id: p.id, label: `4. ${p.title}` })),
      { id: 'sec-application', label: '5. 实战场景推演' },
      { id: 'sec-faq', label: '6. 常见问题排错' },
      { id: 'sec-summary', label: '7. 本章总结与笔记' }
    );
    return list;
  }, [chapter]);

  // Record visit & restore saved scroll position if no anchor hash
  useEffect(() => {
    if (!chapter) return;
    const hashId = location.hash ? location.hash.replace(/^#/, '') : undefined;
    recordVisit(chapter.slug, hashId);

    if (hashId) {
      const targetEl = document.getElementById(hashId);
      if (targetEl) {
        requestAnimationFrame(() => {
          targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      }
    } else {
      const savedY = chapterScrolls[chapter.slug] ?? 0;
      window.scrollTo({ top: savedY, behavior: 'auto' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter?.slug, location.hash]);

  // Track reading progress + throttled scroll saving
  useEffect(() => {
    if (!chapter) return;
    let timer: number | undefined;
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setReadProgress(pct);

      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        saveChapterScroll(chapter.slug, window.scrollY);
      }, 280);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [chapter, saveChapterScroll]);

  if (!chapter) {
    return (
      <AppShell>
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-8 text-center space-y-4">
          <h1 className="text-xl font-bold">未找到对应课程章节</h1>
          <Link
            to="/catalog"
            className="brand-gradient inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold text-white"
          >
            返回课程目录
          </Link>
        </div>
      </AppShell>
    );
  }

  const stage = STAGES.find((s) => s.id === chapter.stageId);
  const { prev, next } = getChapterAdjacent(chapter.slug);
  const isCompleted = completedChapters.includes(chapter.slug);

  const jumpToSection = (id: string) => {
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AppShell activeChapterSlug={chapter.slug}>
      {/* Fixed thin top reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-transparent pointer-events-none">
        <div
          className="brand-gradient h-full transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl gap-8">
        {/* Main Long-Form Reading Article */}
        <article className="min-w-0 flex-1 max-w-3xl space-y-8">
          {/* Top Breadcrumb + Mobile TOC toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              to="/catalog"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-blue-500 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回课程目录
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                className="xl:hidden inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <ListTree className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                <span>本章索引</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    mobileTocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => toggleChapterComplete(chapter.slug)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-800 dark:text-slate-200 hover:border-emerald-500'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>已完成本章</span>
                  </>
                ) : (
                  <>
                    <Circle className="h-4 w-4" />
                    <span>标记已学完</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {mobileTocOpen && (
            <div className="xl:hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 px-2 pb-1">
                本章快速跳转（当前阅读进度 {readProgress}%）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSection(item.id)}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#172033] px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chapter Hero Header */}
          <header className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-5 sm:p-7 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-700 dark:text-sky-300">
                <Layers className="h-3.5 w-3.5" />
                {stage?.badge ?? `第 ${chapter.number} 章`}
              </span>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                <span>建议阅读 {chapter.readTimeMinutes} 分钟</span>
              </div>
            </div>

            <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-tight">
              {chapter.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {chapter.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/80 dark:border-slate-800">
              <div className="text-xs text-slate-700 dark:text-slate-300">
                <span className="font-bold text-emerald-700 dark:text-emerald-400">实战交付物：</span>
                {chapter.deliverable}
              </div>

              <button
                type="button"
                onClick={() =>
                  toggleBookmark({
                    chapterSlug: chapter.slug,
                    chapterNumber: chapter.number,
                    chapterTitle: chapter.title,
                    sectionId: 'sec-objectives',
                    sectionTitle: chapter.title,
                    excerpt: chapter.deliverable,
                  })
                }
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#172033] px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500 cursor-pointer"
              >
                {isBookmarked(chapter.slug, 'sec-objectives') ? (
                  <>
                    <BookmarkCheck className="h-4 w-4 text-amber-500" />
                    <span>已收藏本章</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    <span>收藏本章</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* 1. Learning Objectives */}
          <section id="sec-objectives" className="section-anchor space-y-3">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600 dark:text-sky-400" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                1. 本章学习目标
              </h2>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5">
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {chapter.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="brand-gradient mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 2. Foundations */}
          <section id="sec-foundations" className="section-anchor space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-600 dark:text-sky-400" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                2. 核心概念与英文术语中英对照
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-base leading-7 text-slate-700 dark:text-slate-300">
              {chapter.foundations.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {chapter.foundations.concepts.map((c) => (
                <div
                  key={c.term}
                  className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {c.term}
                    </span>
                    {c.enTerm && (
                      <span className="rounded-md bg-blue-50 dark:bg-blue-500/15 px-2 py-0.5 text-[11px] font-mono font-semibold text-blue-700 dark:text-sky-300">
                        {c.enTerm}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {c.plainExplain}
                  </p>
                  <p className="text-xs leading-relaxed text-emerald-700 dark:text-emerald-400 font-medium">
                    为什么重要：{c.whyItMatters}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Deep Dive Subsections */}
          <div className="space-y-9">
            {chapter.deepDive.map((sub) => {
              const saved = isBookmarked(chapter.slug, sub.id);
              return (
                <section key={sub.id} id={sub.id} className="section-anchor space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                    <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white leading-snug">
                      {sub.title}
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark({
                          chapterSlug: chapter.slug,
                          chapterNumber: chapter.number,
                          chapterTitle: chapter.title,
                          sectionId: sub.id,
                          sectionTitle: sub.title,
                          excerpt: sub.paragraphs[0]?.slice(0, 90) ?? sub.title,
                        })
                      }
                      aria-label={`收藏小节 ${sub.title}`}
                      className="touch-target flex shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-500 hover:border-blue-500 cursor-pointer"
                    >
                      {saved ? (
                        <BookmarkCheck className="h-4 w-4 text-amber-500" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-3 text-sm sm:text-base leading-7 text-slate-700 dark:text-slate-300">
                    {sub.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {sub.bullets && sub.bullets.length > 0 && (
                    <ul className="space-y-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4 sm:p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {sub.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-sky-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sub.comparisons &&
                    sub.comparisons.map((pair, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden"
                      >
                        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                          {pair.label}
                        </div>
                        <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
                          <div className="p-4 space-y-1.5 bg-rose-50/30 dark:bg-rose-950/10">
                            <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                              {pair.leftTitle}
                            </div>
                            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                              {pair.leftText}
                            </p>
                          </div>
                          <div className="p-4 space-y-1.5 bg-emerald-50/30 dark:bg-emerald-950/10">
                            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                              {pair.rightTitle}
                            </div>
                            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                              {pair.rightText}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}

                  {sub.table && <ResponsiveTable table={sub.table} />}

                  {sub.diagramId && <CourseDiagram id={sub.diagramId} />}

                  {sub.copyTemplates &&
                    sub.copyTemplates.map((tpl) => (
                      <CopyTemplateCard key={tpl.id} template={tpl} />
                    ))}

                  {sub.interactiveWidgetId === 'utm-builder' && <UtmBuilderWidget />}
                  {sub.interactiveWidgetId === 'funnel-diagnoser' && <FunnelDiagnoserWidget />}

                  {sub.callouts &&
                    sub.callouts.map((c, idx) => <CalloutBox key={idx} callout={c} />)}
                </section>
              );
            })}
          </div>

          {/* Inline Synced Checklist (Ch 2, 4, 5, 6) */}
          {chapter.checklistChapterSlug && (
            <section id="sec-inline-checklist" className="section-anchor">
              <ChapterChecklistCard
                chapterSlug={chapter.checklistChapterSlug}
                title={chapter.checklistSectionTitle ?? '本章实操检查清单'}
              />
            </section>
          )}

          {/* 4. Practical Steps */}
          <div className="space-y-6">
            {chapter.practicalSteps.map((block) => (
              <section key={block.id} id={block.id} className="section-anchor space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                    <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                      4. {block.title}
                    </h2>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{block.summary}</p>
                </div>

                <div className="space-y-4">
                  {block.steps.map((step) => (
                    <PracticalStepCard key={step.stepNumber} step={step} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* 5. Real World Application */}
          <section id="sec-application" className="section-anchor space-y-3">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                5. 实际应用场景推演
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4 sm:p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                {chapter.realWorldApplication.scenarioTitle}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white">场景背景：</span>
                {chapter.realWorldApplication.context}
              </p>
              <ol className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {chapter.realWorldApplication.walkthrough.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="brand-gradient mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/20 p-3.5 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                <span className="font-bold">底层原理总结：</span>
                {chapter.realWorldApplication.whyItWorks}
              </div>
            </div>
          </section>

          {/* 6. FAQ */}
          <section id="sec-faq" className="section-anchor space-y-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                6. 新手常见疑问与排错
              </h2>
            </div>
            <FaqAccordion items={chapter.faq} />
          </section>

          {/* 7. Summary & Notes */}
          <section id="sec-summary" className="section-anchor space-y-4">
            <div className="flex items-center gap-2">
              <FileCheck2 className="h-5 w-5 text-blue-600 dark:text-sky-400" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                7. 本章总结与实操笔记
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 sm:p-5 space-y-3">
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {chapter.summary.keyTakeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm font-medium text-blue-700 dark:text-sky-300">
                下一章衔接：{chapter.summary.nextStepHint}
              </p>
            </div>

            <ChapterNotesPanel chapterSlug={chapter.slug} chapterTitle={chapter.title} />
          </section>

          {/* Prev / Next Chapter Navigation */}
          <nav
            aria-label="章节翻页"
            className="grid gap-3 sm:grid-cols-2 pt-4 border-t border-slate-200 dark:border-slate-800"
          >
            {prev ? (
              <Link
                to={`/chapter/${prev.slug}`}
                className="min-w-0 flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 hover:border-blue-500 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 shrink-0 text-slate-400" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">上一章</div>
                  <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                    {prev.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                to={`/chapter/${next.slug}`}
                className="brand-gradient min-w-0 flex items-center justify-between gap-3 rounded-2xl p-4 text-white shadow-xs hover:opacity-95 transition-opacity"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-sky-100">下一章</div>
                  <div className="truncate text-sm font-bold">{next.title}</div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </Link>
            ) : (
              <Link
                to="/checklist"
                className="brand-gradient min-w-0 flex items-center justify-between gap-3 rounded-2xl p-4 text-white shadow-xs hover:opacity-95 transition-opacity"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-sky-100">全书 8 章已完结</div>
                  <div className="truncate text-sm font-bold">核对 4 阶段实战检查清单</div>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </Link>
            )}
          </nav>
        </article>

        {/* Desktop Right Sticky Section Index */}
        <aside className="hidden xl:block w-64 shrink-0">
          <div className="sticky top-[4.5rem] rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4 space-y-3 max-h-[calc(100vh-5.5rem)] overflow-y-auto clean-scroll">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
              <span>本章小节导航</span>
              <span className="text-blue-700 dark:text-sky-400">{readProgress}%</span>
            </div>
            <div className="space-y-1">
              {tocItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToSection(item.id)}
                  className="block w-full rounded-lg px-2.5 py-1.5 text-left text-xs text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-sky-300 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};
