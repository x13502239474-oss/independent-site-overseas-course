import React, { useState } from 'react';
import { Edit3, Plus, Save, Trash2 } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

export const ChapterNotesPanel: React.FC<{
  chapterSlug: string;
  chapterTitle: string;
}> = ({ chapterSlug, chapterTitle }) => {
  const { notes, upsertNote, deleteNote } = useLearningStore();
  const chapterNotes = notes.filter((n) => n.chapterSlug === chapterSlug);

  const [draft, setDraft] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    upsertNote(chapterSlug, chapterTitle, draft);
    setDraft('');
  };

  const handleSaveEdit = (id: string) => {
    if (!editValue.trim()) return;
    upsertNote(chapterSlug, chapterTitle, editValue, id);
    setEditingId(null);
    setEditValue('');
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111827] p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            本章实操学习笔记（自动保存在本机）
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            可记录你们团队的域名、GTM ID、主推产品词或测试踩坑记录，可在“学习中心”统一导出。
          </p>
        </div>
      </div>

      <form onSubmit={handleAdd} className="space-y-2.5">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={3}
          placeholder="写下本章落地要点、待办或参数记录..."
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b1120] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="brand-gradient inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>保存本章笔记</span>
        </button>
      </form>

      {chapterNotes.length > 0 && (
        <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
          {chapterNotes.map((note) => {
            const isEditing = editingId === note.id;
            return (
              <div
                key={note.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#172033] p-3.5 space-y-2"
              >
                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      rows={3}
                      className="w-full rounded-lg border border-blue-400 bg-slate-50 dark:bg-[#0b1120] p-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(note.id)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-semibold text-white cursor-pointer"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>保存</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                      {note.content}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>更新于 {new Date(note.updatedAt).toLocaleString('zh-CN')}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(note.id);
                            setEditValue(note.content);
                          }}
                          className="inline-flex items-center gap-1 text-blue-600 dark:text-sky-400 hover:underline cursor-pointer"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>编辑</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteNote(note.id)}
                          className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>删除</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
