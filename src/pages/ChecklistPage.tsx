import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckSquare, ListChecks, Square } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CHECKLIST_TASKS } from '../data/checklist';
import { STAGES } from '../data/stages';
import { useLearningStore } from '../store/useLearningStore';

export const ChecklistPage: React.FC = () => {
  const { completedTasks, toggleTask } = useLearningStore();
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');

  const doneCount = completedTasks.length;
  const totalCount = CHECKLIST_TASKS.length;
  const pct = Math.round((doneCount / totalCount) * 100);

  const visibleTasks = CHECKLIST_TASKS.filter((t) => {
    if (stageFilter !== 'all' && t.stageId !== stageFilter) return false;
    const isDone = completedTasks.includes(t.id);
    if (statusFilter === 'todo' && isDone) return false;
    if (statusFilter === 'done' && !isDone) return false;
    return true;
  });

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
            <ListChecks className="h-4 w-4" />
            <span>四阶段实操与上线终检对照表（含第 4 章 12 项上线终检）</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
            独立站建站、上线与投流实操清单
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            严格对应原手册各章动作与第 4.4 节上线 12 项终检清单，所有勾选状态实时保存在本地浏览器。
          </p>
        </div>

        {/* Progress Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#111827] p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <span className="font-bold text-slate-900 dark:text-white">
              总落地完成度：{doneCount} / {totalCount} 项
            </span>
            <span className="font-extrabold text-emerald-600 dark:text-emerald-400">{pct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setStageFilter('all')}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                stageFilter === 'all'
                  ? 'brand-gradient text-white'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300'
              }`}
            >
              全部阶段
            </button>
            {STAGES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStageFilter(s.id)}
                className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  stageFilter === s.id
                    ? 'brand-gradient text-white'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300'
                }`}
              >
                {s.badge}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] p-1">
            {[
              { id: 'all', label: '全部' },
              { id: 'todo', label: '未完成' },
              { id: 'done', label: '已完成' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id as 'all' | 'todo' | 'done')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  statusFilter === item.id
                    ? 'bg-slate-900 dark:bg-sky-500 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-2.5">
          {visibleTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              当前筛选条件下暂无清单项目。
            </div>
          ) : (
            visibleTasks.map((task) => {
              const checked = completedTasks.includes(task.id);
              return (
                <div
                  key={task.id}
                  className={`rounded-2xl border p-4 transition-colors ${
                    checked
                      ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      aria-label={`勾选 ${task.title}`}
                      className="mt-0.5 shrink-0 cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-400" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex rounded-md bg-blue-50 dark:bg-blue-500/15 px-2 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-sky-300">
                          {task.tag}
                        </span>
                        <Link
                          to={`/chapter/${task.chapterSlug}#${task.sectionId}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
                        >
                          <span>回看教程</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className={`block text-left text-sm sm:text-base font-bold leading-snug cursor-pointer ${
                          checked
                            ? 'line-through text-slate-500 dark:text-slate-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {task.title}
                      </button>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {task.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </AppShell>
  );
};
