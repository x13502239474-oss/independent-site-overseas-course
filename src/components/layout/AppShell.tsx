import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Download,
  Globe,
  Home,
  ListChecks,
  Menu,
  Moon,
  RefreshCw,
  Search,
  Share,
  Sun,
  UserCheck,
  WifiOff,
  X,
} from 'lucide-react';
import { STAGES } from '../../data/stages';
import { CHAPTERS, CHAPTERS_BY_SLUG } from '../../data/courseIndex';
import { useLearningStore } from '../../store/useLearningStore';
import { usePwaInstall } from '../../hooks/usePwaInstall';
import { usePwaUpdate } from '../../hooks/usePwaUpdate';

interface AppShellProps {
  children: React.ReactNode;
  activeChapterSlug?: string;
}

export const AppShell: React.FC<AppShellProps> = ({ children, activeChapterSlug }) => {
  const { completedChapters, theme, toggleTheme } = useLearningStore();
  const { isInstalled, isIosSafari, triggerInstall } = usePwaInstall();
  const {
    isOnline,
    offlineReady,
    needRefresh,
    updateServiceWorker,
    dismissOfflineReady,
    dismissUpdate,
  } = usePwaUpdate();
  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [installModal, setInstallModal] = useState<'none' | 'ios' | 'manual'>('none');
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(STAGES.map((s) => [s.id, true]))
  );

  // Close drawer when route changes
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Close drawer or install modal on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setInstallModal('none');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleStage = (stageId: string) => {
    setExpandedStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const handleInstallClick = async () => {
    const res = await triggerInstall();
    if (res === 'ios-guide') setInstallModal('ios');
    else if (res === 'manual-guide') setInstallModal('manual');
  };

  const progressPct = Math.round((completedChapters.length / CHAPTERS.length) * 100);

  const renderCourseTree = () => (
    <div className="space-y-3">
      {STAGES.map((stage) => {
        const isOpen = expandedStages[stage.id] ?? true;
        return (
          <div
            key={stage.id}
            className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-[#111827] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggleStage(stage.id)}
              className="flex w-full min-h-[44px] items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-blue-700 dark:text-sky-400 truncate">
                  {stage.badge}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                  {stage.title}
                </div>
              </div>
              {isOpen ? (
                <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              )}
            </button>

            {isOpen && (
              <div className="border-t border-slate-100 dark:border-slate-800/80 p-1.5 space-y-1">
                {stage.chapterSlugs.map((slug) => {
                  const ch = CHAPTERS_BY_SLUG[slug];
                  if (!ch) return null;
                  const isActive =
                    activeChapterSlug === slug || location.pathname === `/chapter/${slug}`;
                  const isDone = completedChapters.includes(slug);
                  return (
                    <Link
                      key={slug}
                      to={`/chapter/${slug}`}
                      className={`flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                        isActive
                          ? 'brand-gradient-soft border border-blue-300/80 dark:border-sky-500/40 font-semibold text-slate-950 dark:text-white'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                              isActive
                                ? 'brand-gradient text-white'
                                : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {ch.number}
                          </span>
                        )}
                      </span>
                      <span className="leading-snug">{ch.title}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0b1120] text-slate-900 dark:text-slate-100">
      {/* Sticky Top Header with iPhone safe-area-inset-top */}
      <header className="sticky top-0 z-40 safe-top safe-x border-b border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#0b1120]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="打开课程目录抽屉"
              className="touch-target flex lg:hidden items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <span className="brand-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-xs">
                <Globe className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold tracking-tight text-slate-950 dark:text-white">
                  海外独立站实战课程
                </div>
                <div className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400">
                  已完成 {completedChapters.length}/{CHAPTERS.length} 章 · 进度 {progressPct}%
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Top Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: '/', label: '课程工作台' },
              { to: '/catalog', label: '课程目录' },
              { to: '/checklist', label: '实操清单' },
              { to: '/hub', label: '学习中心' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'brand-gradient-soft text-blue-700 dark:text-sky-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <Link
              to="/hub?tab=search"
              aria-label="全文搜索"
              className="touch-target flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Search className="h-4.5 w-4.5" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? '切换浅色阅读模式' : '切换深色阅读模式'}
              className="touch-target flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#111827] px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                <span>{isIosSafari ? '添加到主屏幕' : '安装 PWA'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Network / PWA Update Banners */}
        {!isOnline && (
          <div
            role="status"
            className="border-t border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-950/60 px-3 py-2 text-xs text-amber-900 dark:text-amber-200"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center">
              <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                当前处于离线状态：已自动加载本地离线缓存课程内容，离线期间无法实时核对平台最新费率与政策变更。
              </span>
            </div>
          </div>
        )}

        {needRefresh && (
          <div
            role="alert"
            className="border-t border-blue-200 dark:border-sky-500/30 bg-blue-50 dark:bg-sky-950/60 px-3 py-2 text-xs text-blue-950 dark:text-sky-100"
          >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
                <span>检测到课程新版本已就绪，点击立即刷新以应用最新内容与修复。</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateServiceWorker(true)}
                  className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
                >
                  立即更新
                </button>
                <button
                  type="button"
                  onClick={dismissUpdate}
                  className="rounded-lg border border-blue-200 dark:border-sky-700 px-2.5 py-1 text-xs text-blue-800 dark:text-sky-200 cursor-pointer"
                >
                  稍后
                </button>
              </div>
            </div>
          </div>
        )}

        {offlineReady && !needRefresh && (
          <div
            role="status"
            className="border-t border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 text-xs text-emerald-900 dark:text-emerald-200"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
              <span>课程核心页面与图片资源已缓存完毕，现在支持离线打开阅读。</span>
              <button
                type="button"
                onClick={dismissOfflineReady}
                aria-label="关闭离线缓存提示"
                className="text-emerald-700 dark:text-emerald-300 font-semibold cursor-pointer"
              >
                知道了
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area + Desktop Left Sidebar */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 safe-x">
        <aside className="hidden lg:block w-72 shrink-0 border-r border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0e1526] p-4">
          <div className="sticky top-[4.5rem] max-h-[calc(100vh-5.5rem)] overflow-y-auto clean-scroll pr-1 space-y-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">全书学习进度</span>
                <span className="font-bold text-blue-700 dark:text-sky-400">{progressPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="brand-gradient h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                4 阶段 · {CHAPTERS.length} 大核心章节（B2B + DTC 双轨）
              </div>
            </div>

            {renderCourseTree()}
          </div>
        </aside>

        {/* Main Viewport: extra bottom padding on mobile for sticky bottom tab bar + iPhone Home Indicator */}
        <main className="min-w-0 flex-1 px-3.5 py-5 sm:px-6 lg:px-8 pb-24 md:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (safe-area-inset-bottom aware) */}
      <nav
        aria-label="移动端主导航"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 safe-bottom safe-x border-t border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-[#0b1120]/95 backdrop-blur-md"
      >
        <div className="grid grid-cols-4 h-14">
          {[
            { to: '/', label: '工作台', icon: Home },
            { to: '/catalog', label: '目录', icon: BookOpen },
            { to: '/checklist', label: '清单', icon: ListChecks },
            { to: '/hub', label: '学习中心', icon: UserCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'text-blue-700 dark:text-sky-400 font-semibold'
                      : 'text-slate-500 dark:text-slate-400'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Mobile Slide-Over Catalog Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex w-[84vw] max-w-xs flex-col bg-white dark:bg-[#0b1120] border-r border-slate-200 dark:border-slate-800 safe-top safe-bottom safe-x shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="brand-gradient flex h-7 w-7 items-center justify-center rounded-lg text-white">
                  <Globe className="h-4 w-4" />
                </span>
                <span className="text-sm font-bold">课程目录导航</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="关闭目录抽屉"
                className="touch-target flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto clean-scroll p-3.5 space-y-4">
              {!isInstalled && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    handleInstallClick();
                  }}
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl brand-gradient px-3 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>{isIosSafari ? '添加到 iPhone 主屏幕' : '安装离线学习 PWA'}</span>
                </button>
              )}
              {renderCourseTree()}
            </div>
          </div>
        </div>
      )}

      {/* Install Guide Modal (iOS Safari / Desktop Fallback) */}
      {installModal !== 'none' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 safe-top safe-bottom safe-x"
          onClick={() => setInstallModal('none')}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {installModal === 'ios' ? '在 iPhone Safari 添加到主屏幕' : '安装独立站实战 PWA'}
              </h3>
              <button
                type="button"
                onClick={() => setInstallModal('none')}
                className="touch-target flex items-center justify-center rounded-xl text-slate-500 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {installModal === 'ios' ? (
              <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="brand-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    点击 Safari 底部（或顶部）的 <Share className="inline h-4 w-4 text-blue-600" />「分享」图标。
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="brand-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
                    2
                  </span>
                  <span>向上滑动菜单，选择「添加到主屏幕（Add to Home Screen）」。</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="brand-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
                    3
                  </span>
                  <span>点击右上角「添加」，即可全屏离线随时翻看建站、埋点与投流 SOP。</span>
                </li>
              </ol>
            ) : (
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                在桌面端 Chrome / Edge 地址栏右侧点击「安装应用」图标，或在手机浏览器菜单选择「安装应用 / 添加到主屏幕」，即可离线打开本课程。
              </p>
            )}

            <button
              type="button"
              onClick={() => setInstallModal('none')}
              className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold cursor-pointer"
            >
              <CheckSquare className="h-4 w-4" />
              <span>知道了</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
