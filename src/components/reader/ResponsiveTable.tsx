import React from 'react';
import { CourseTable } from '../../types/course';

export const ResponsiveTable: React.FC<{ table: CourseTable }> = ({ table }) => {
  return (
    <div className="my-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-xs">
      {table.caption && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/80 px-4 py-2.5">
          <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
            {table.caption}
          </span>
          <span className="sm:hidden text-[11px] text-slate-500 dark:text-slate-400">
            ← 左右滑动查看完整列 →
          </span>
        </div>
      )}
      <div className="overflow-x-auto clean-scroll">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-3.5 py-3 font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-3.5 py-3 align-top leading-relaxed whitespace-pre-line ${
                      cIdx === 0
                        ? 'font-semibold text-slate-900 dark:text-slate-100 min-w-[130px]'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
