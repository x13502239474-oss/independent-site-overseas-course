import { CHAPTER_1 } from './chapters/chapter1';
import { CHAPTER_2 } from './chapters/chapter2';
import { CHAPTER_3 } from './chapters/chapter3';
import { CHAPTER_4 } from './chapters/chapter4';
import { CHAPTER_5 } from './chapters/chapter5';
import { CHAPTER_6 } from './chapters/chapter6';
import { CHAPTER_7 } from './chapters/chapter7';
import { CHAPTER_8 } from './chapters/chapter8';
import { ChapterData } from '../types/course';

export const CHAPTERS: ChapterData[] = [
  CHAPTER_1,
  CHAPTER_2,
  CHAPTER_3,
  CHAPTER_4,
  CHAPTER_5,
  CHAPTER_6,
  CHAPTER_7,
  CHAPTER_8,
];

export const CHAPTERS_BY_SLUG: Record<string, ChapterData> = Object.fromEntries(
  CHAPTERS.map((ch) => [ch.slug, ch])
);

export function getChapterAdjacent(slug: string): {
  prev: ChapterData | null;
  next: ChapterData | null;
} {
  const index = CHAPTERS.findIndex((c) => c.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? CHAPTERS[index - 1] : null,
    next: index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : null,
  };
}
