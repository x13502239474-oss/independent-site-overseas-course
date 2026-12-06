import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  BookMarked,
  Check,
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  FileCheck2,
  FileText,
  RotateCcw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { searchCourse } from '../utils/search';
import { GLOSSARY } from '../data/glossary';
import { CONTENT_MAP, VERIFIED_UPDATES } from '../data/contentMap';
import { useLearningStore } from '../store/useLearningStore';

type HubTab = 'search' | 'bookmarks' | 'notes' | 'glossary' | 'audit';

export const LearningHubPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as HubTab) || 'search';
  const [tab, setTab] = useState<HubTab>(
    ['search', 'bookmarks', 'notes', 'glossary', 'audit'].includes(initialTab)
      ? initialTab
      : 'search'
  );

  const [query, setQuery] = useState('');
  const [glossaryFilter, setGlossaryFilter] = useState('全部');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editNoteText, setEditNoteText] = useState('');
  const [copiedMd, setCopiedMd] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const {
    bookmarks,
    notes,
    removeBookmark,
    upsertNote,
    deleteNote,
    exportNotesMarkdown,
    resetProgress,
  } = useLearningStore();

  useEffect(() => {
    const paramTab = searchParams.get('tab') as HubTab | null;
    if (
      paramTab &&
      ['search', 'bookmarks', 'notes', 'glossary', 'audit'].includes(paramTab) &&
      paramTab !== tab
    ) {
      setTab(paramTab);
    }
  }, [searchParams, tab]);

  const switchTab = (next: HubTab) => {
    setTab(next);
    setSearchParams({ tab: next }, { replace: true });
  };

  const searchResults = useMemo(() => searchCourse(query), [query]);

  const categories = useMemo(
    () => ['全部', ...Array.from(new Set(GLOSSARY.map((g) => g.category)))],
    []
  );

  const filteredGlossary = useMemo(
    () =>
      glossaryFilter === '全部'
        ? GLOSSARY
        : GLOSSARY.filter((g) => g.category === glossaryFilter),
    [glossaryFilter]
  );

  const handleExport = async () => {
    const md = exportNotesMarkdown();
    try {
      await navigator.clipboard.writeText(md);
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 2000);
    } catch {
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'independent-site-course-notes.md';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
            学习中心：全文搜索、收藏、笔记与原手册对照
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            全部数据保存在本机浏览器，无需注册账号；支持离线随时查阅与一键导出 Markdown 笔记。
          </p>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3">
          {[
            { id: 'search', label: '全文搜索', icon: Search },
            { id: 'bookmarks', label: `我的收藏 (${bookmarks.length})`, icon: BookMarked },
            { id: 'notes', label: `学习笔记 (${notes.length})`, icon: FileText },
            { id: 'glossary', label: '英文术语表', icon: BookMarked },
            { id: 'audit', label: '手册映射与核实', icon: FileCheck2 },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id as HubTab)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'brand-gradient text-white shadow-xs'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 hover:border-blue-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Full-Text Search */}
        {tab === 'search' && (
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="输入关键词搜索全书（如：Cloudflare、Turnstile、SPF、LCP、UTM、Klaviyo、ROAS、12项终检）"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
              />
            </div>

            {!query.trim() ? (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-5 space-y-3">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  常用高频关键词快捷搜索：
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Cloudflare',
                    'DMARC',
                    'Stripe',
                    '黄金 7 屏',
                    'Clarity',
                    'CAPI',
                    'Schema',
                    'UTM',
                    'Klaviyo',
                    '冷库',
                  ].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setQuery(kw)}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500 cursor-pointer"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                未找到包含 “{query}” 的课程内容，建议换用英文缩写或更简短关键词。
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  共找到 {searchResults.length} 条匹配结果：
                </div>
                {searchResults.map((res) => (
                  <Link
                    key={res.id}
                    to={`/chapter/${res.chapterSlug}${res.sectionId ? `#${res.sectionId}` : ''}`}
                    className="block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 hover:border-blue-500 transition-colors space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-blue-700 dark:text-sky-400">
                        {res.chapterTitle}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        <span>直达知识点</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {res.sectionTitle}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {res.snippet}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Bookmarks */}
        {tab === 'bookmarks' && (
          <div className="space-y-3">
            {bookmarks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                暂无收藏。阅读章节时点击标题旁的书签按钮即可将重点章节或小节收藏到这里。
              </div>
            ) : (
              bookmarks.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 flex items-start justify-between gap-3"
                >
                  <Link
                    to={`/chapter/${b.chapterSlug}#${b.sectionId}`}
                    className="min-w-0 flex-1 space-y-1"
                  >
                    <div className="text-xs font-bold text-blue-700 dark:text-sky-400">
                      第 {b.chapterNumber} 章 · {b.chapterTitle}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white hover:underline">
                      {b.sectionTitle}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {b.excerpt}
                    </p>
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeBookmark(b.id)}
                    aria-label="删除收藏"
                    className="touch-target flex items-center justify-center rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Notes */}
        {tab === 'notes' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                可在任意章节末尾添加笔记，或在此处统一编辑、导出 Markdown。
              </span>
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] px-3.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500 cursor-pointer"
              >
                {copiedMd ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>已复制 Markdown 笔记</span>
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                    <span>导出全部笔记 (Markdown)</span>
                  </>
                )}
              </button>
            </div>

            {notes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                暂无个人笔记。进入任意章节底部“本章实操学习笔记”即可新增。
              </div>
            ) : (
              notes.map((n) => {
                const isEditing = editingNoteId === n.id;
                return (
                  <div
                    key={n.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/chapter/${n.chapterSlug}#sec-summary`}
                        className="text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline"
                      >
                        {n.chapterTitle}
                      </Link>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {new Date(n.updatedAt).toLocaleString('zh-CN')}
                      </span>
                    </div>

                    {isEditing ? (
                      <div className="space-y-2">
                        <textarea
                          value={editNoteText}
                          onChange={(e) => setEditNoteText(e.target.value)}
                          rows={3}
                          className="w-full rounded-xl border border-blue-400 bg-slate-50 dark:bg-[#0b1120] p-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (!editNoteText.trim()) return;
                              upsertNote(n.chapterSlug, n.chapterTitle, editNoteText, n.id);
                              setEditingNoteId(null);
                            }}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white cursor-pointer"
                          >
                            <Save className="h-3.5 w-3.5" />
                            <span>保存修改</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingNoteId(null)}
                            className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
                          >
                            取消
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                          {n.content}
                        </p>
                        <div className="flex items-center gap-3 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingNoteId(n.id);
                              setEditNoteText(n.content);
                            }}
                            className="inline-flex items-center gap-1 text-blue-600 dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>编辑</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteNote(n.id)}
                            className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>删除</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 4: Glossary */}
        {tab === 'glossary' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGlossaryFilter(cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    glossaryFilter === cat
                      ? 'brand-gradient text-white'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {filteredGlossary.map((g) => (
                <div
                  key={g.enTerm}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {g.term}
                      </div>
                      <div className="text-xs font-mono font-semibold text-blue-700 dark:text-sky-400">
                        {g.enTerm}
                      </div>
                    </div>
                    <Link
                      to={`/chapter/${g.chapterSlug}`}
                      className="text-[11px] font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-400 shrink-0"
                    >
                      所在章节 →
                    </Link>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {g.plainDefinition}
                  </p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
                    实战应用：{g.dualTrackContext}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Content Mapping & 2026 Verified Updates */}
        {tab === 'audit' && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-base font-bold text-slate-950 dark:text-white">
                原手册内容映射与覆盖核对清单（100% 全量落地）
              </h2>
              <div className="space-y-2.5">
                {CONTENT_MAP.map((row) => (
                  <div
                    key={row.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {row.sourceSection}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        {row.status}
                      </span>
                    </div>
                    <div className="text-xs text-blue-700 dark:text-sky-400 font-semibold">
                      对应课程章节：
                      <Link to={`/chapter/${row.targetChapterSlug}`} className="hover:underline">
                        {row.targetChapterTitle}
                      </Link>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {row.notes}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-base font-bold text-slate-950 dark:text-white">
                平台时效性核实与内容更新汇总（核实日期：2026-12-06）
              </h2>
              <div className="space-y-2.5">
                {VERIFIED_UPDATES.map((u) => (
                  <div
                    key={u.id}
                    className="rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {u.chapter} · {u.topic}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        已核实 · {u.verifiedDate}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-semibold">原手册表述：</span>
                      {u.originalText}
                    </p>
                    <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                      <span className="font-semibold">官方核实更新：</span>
                      {u.verifiedUpdate}
                    </p>
                    <a
                      href={u.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>官方参考链接</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Danger Zone: Reset Local Progress */}
        <section className="rounded-2xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
              重置本地学习进度与实操数据
            </h3>
            <p className="text-xs text-rose-700 dark:text-rose-300">
              将清空已读章节标记、阅读位置记忆、收藏、笔记及全部实操清单勾选（仅影响当前浏览器）。
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-rose-300 dark:border-rose-600 bg-white dark:bg-rose-950/40 px-3.5 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>重置进度</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="inline-flex min-h-[40px] items-center rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                确认清空全部记录
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                取消
              </button>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
};
