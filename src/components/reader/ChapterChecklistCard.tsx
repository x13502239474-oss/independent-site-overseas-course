import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckSquare, Square } from 'lucide-react';
import { CHECKLIST_TASKS } from '../../data/checklist';
import { useLearningStore } from '../../store/useLearningStore';

export const ChapterChecklistCard: React.FC<{
  chapterSlug: string;
  title: string;
}> = ({ chapterSlug, title }) => {
  const { completedTasks, toggleTask } = useLearningStore();
  const tasks = CHECKLIST_TASKS.filter((t) => t.chapterSlug === chapterSlug);

  if (tasks.length === 0) return null;

  const doneCount = tasks.filter((t) => completedTasks.includes(t.id)).length;

  return (
    <div className="my-6 rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50/40 dark:bg-slate-900/80 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
            {title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            已勾选 {doneCount} / {tasks.length} 项（与“实战清单”页面实时同步保存在本地）
          </p>
        </div>
        <Link
          to="/checklist"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
        >
          <span>查看全部 4 阶段清单</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="space-y-2">
        {tasks.map((task) => {
          const checked = completedTasks.includes(task.id);
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleTask(task.id)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                checked
                  ? 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] hover:border-blue-400'
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {checked ? (
                  <CheckSquare className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Square className="h-4.5 w-4.5 text-slate-400" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className={`text-xs sm:text-sm font-semibold leading-snug ${
                    checked
                      ? 'line-through text-slate-500 dark:text-slate-400'
                      : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {task.title}
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {task.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
