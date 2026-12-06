import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CHAPTERS } from '../data/courseIndex';

export interface BookmarkItem {
  id: string;
  chapterSlug: string;
  chapterNumber: number;
  chapterTitle: string;
  sectionId: string;
  sectionTitle: string;
  excerpt: string;
  createdAt: string;
}

export interface NoteItem {
  id: string;
  chapterSlug: string;
  chapterTitle: string;
  content: string;
  updatedAt: string;
}

export interface RecentVisit {
  chapterSlug: string;
  chapterNumber: number;
  chapterTitle: string;
  sectionId?: string;
  visitedAt: string;
}

export type ReadingTheme = 'light' | 'dark';

export interface PersistedLearningState {
  completedChapters: string[];
  lastRead: {
    chapterSlug: string;
    sectionId?: string;
    updatedAt: string;
  } | null;
  recentHistory: RecentVisit[];
  chapterScrolls: Record<string, number>;
  bookmarks: BookmarkItem[];
  notes: NoteItem[];
  completedTasks: string[];
  theme: ReadingTheme;
}

const STORAGE_KEY = 'independent-site-course-v1';

const DEFAULT_STATE: PersistedLearningState = {
  completedChapters: [],
  lastRead: null,
  recentHistory: [],
  chapterScrolls: {},
  bookmarks: [],
  notes: [],
  completedTasks: [],
  theme: 'light',
};

function loadInitialState(): PersistedLearningState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedLearningState>;
    return {
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      lastRead: parsed.lastRead ?? null,
      recentHistory: Array.isArray(parsed.recentHistory) ? parsed.recentHistory : [],
      chapterScrolls:
        parsed.chapterScrolls && typeof parsed.chapterScrolls === 'object'
          ? parsed.chapterScrolls
          : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      completedTasks: Array.isArray(parsed.completedTasks) ? parsed.completedTasks : [],
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface LearningContextValue extends PersistedLearningState {
  toggleChapterComplete: (slug: string) => void;
  recordVisit: (chapterSlug: string, sectionId?: string) => void;
  saveChapterScroll: (chapterSlug: string, scrollY: number) => void;
  toggleBookmark: (payload: Omit<BookmarkItem, 'id' | 'createdAt'>) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (chapterSlug: string, sectionId: string) => boolean;
  upsertNote: (chapterSlug: string, chapterTitle: string, content: string, noteId?: string) => void;
  deleteNote: (id: string) => void;
  toggleTask: (taskId: string) => void;
  toggleTheme: () => void;
  exportNotesMarkdown: () => string;
  resetProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

function syncDocumentTheme(theme: ReadingTheme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? '#0b1120' : '#ffffff');
  }
}

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedLearningState>(() => loadInitialState());

  useEffect(() => {
    syncDocumentTheme(state.theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const toggleChapterComplete = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.completedChapters.includes(slug);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((item) => item !== slug)
          : [...prev.completedChapters, slug],
      };
    });
  }, []);

  const recordVisit = useCallback((chapterSlug: string, sectionId?: string) => {
    const chapter = CHAPTERS.find((c) => c.slug === chapterSlug);
    if (!chapter) return;

    const now = new Date().toISOString();
    setState((prev) => {
      const filteredHistory = prev.recentHistory.filter(
        (item) => item.chapterSlug !== chapterSlug
      );
      const nextHistory: RecentVisit[] = [
        {
          chapterSlug: chapter.slug,
          chapterNumber: chapter.number,
          chapterTitle: chapter.title,
          sectionId,
          visitedAt: now,
        },
        ...filteredHistory,
      ].slice(0, 12);

      return {
        ...prev,
        lastRead: {
          chapterSlug,
          sectionId,
          updatedAt: now,
        },
        recentHistory: nextHistory,
      };
    });
  }, []);

  const saveChapterScroll = useCallback((chapterSlug: string, scrollY: number) => {
    setState((prev) => ({
      ...prev,
      chapterScrolls: {
        ...prev.chapterScrolls,
        [chapterSlug]: Math.max(0, Math.round(scrollY)),
      },
    }));
  }, []);

  const toggleBookmark = useCallback(
    (payload: Omit<BookmarkItem, 'id' | 'createdAt'>) => {
      setState((prev) => {
        const existing = prev.bookmarks.find(
          (b) => b.chapterSlug === payload.chapterSlug && b.sectionId === payload.sectionId
        );
        if (existing) {
          return {
            ...prev,
            bookmarks: prev.bookmarks.filter((b) => b.id !== existing.id),
          };
        }
        const nextItem: BookmarkItem = {
          ...payload,
          id: `${payload.chapterSlug}:${payload.sectionId}`,
          createdAt: new Date().toISOString(),
        };
        return {
          ...prev,
          bookmarks: [nextItem, ...prev.bookmarks],
        };
      });
    },
    []
  );

  const removeBookmark = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.filter((b) => b.id !== id),
    }));
  }, []);

  const isBookmarked = useCallback(
    (chapterSlug: string, sectionId: string) =>
      state.bookmarks.some(
        (b) => b.chapterSlug === chapterSlug && b.sectionId === sectionId
      ),
    [state.bookmarks]
  );

  const upsertNote = useCallback(
    (chapterSlug: string, chapterTitle: string, content: string, noteId?: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      const now = new Date().toISOString();
      setState((prev) => {
        if (noteId) {
          return {
            ...prev,
            notes: prev.notes.map((n) =>
              n.id === noteId
                ? { ...n, chapterSlug, chapterTitle, content: trimmed, updatedAt: now }
                : n
            ),
          };
        }
        const newNote: NoteItem = {
          id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          chapterSlug,
          chapterTitle,
          content: trimmed,
          updatedAt: now,
        };
        return {
          ...prev,
          notes: [newNote, ...prev.notes],
        };
      });
    },
    []
  );

  const deleteNote = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setState((prev) => {
      const exists = prev.completedTasks.includes(taskId);
      return {
        ...prev,
        completedTasks: exists
          ? prev.completedTasks.filter((t) => t !== taskId)
          : [...prev.completedTasks, taskId],
      };
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const exportNotesMarkdown = useCallback(() => {
    const lines: string[] = [
      '# 海外独立站建站、运营与广告投放实战课程 · 学习笔记与收藏',
      `导出时间：${new Date().toLocaleString('zh-CN')}`,
      `已完成章节：${state.completedChapters.length} / ${CHAPTERS.length}`,
      '',
      '## 个人学习笔记',
    ];
    if (state.notes.length === 0) {
      lines.push('暂无笔记。');
    } else {
      state.notes.forEach((n, idx) => {
        lines.push(`### ${idx + 1}. ${n.chapterTitle}`);
        lines.push(`更新时间：${new Date(n.updatedAt).toLocaleString('zh-CN')}`);
        lines.push('');
        lines.push(n.content);
        lines.push('');
      });
    }
    lines.push('## 重点知识收藏');
    if (state.bookmarks.length === 0) {
      lines.push('暂无收藏。');
    } else {
      state.bookmarks.forEach((b) => {
        lines.push(`- **第${b.chapterNumber}章 · ${b.sectionTitle}**：${b.excerpt}`);
      });
    }
    return lines.join('\n');
  }, [state.completedChapters.length, state.notes, state.bookmarks]);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
    }));
  }, []);

  return (
    <LearningContext.Provider
      value={{
        ...state,
        toggleChapterComplete,
        recordVisit,
        saveChapterScroll,
        toggleBookmark,
        removeBookmark,
        isBookmarked,
        upsertNote,
        deleteNote,
        toggleTask,
        toggleTheme,
        exportNotesMarkdown,
        resetProgress,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearningStore(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearningStore must be used inside LearningProvider');
  }
  return ctx;
}
