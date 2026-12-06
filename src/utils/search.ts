import { CHAPTERS } from '../data/courseIndex';
import { GLOSSARY } from '../data/glossary';

export interface SearchResult {
  id: string;
  kind: 'chapter' | 'glossary';
  chapterSlug: string;
  chapterNumber?: number;
  chapterTitle: string;
  sectionId?: string;
  sectionTitle: string;
  snippet: string;
  score: number;
}

function makeSnippet(text: string, queryLower: string): string {
  const idx = text.toLowerCase().indexOf(queryLower);
  if (idx === -1) return text.slice(0, 120) + (text.length > 120 ? '...' : '');
  const start = Math.max(0, idx - 34);
  const end = Math.min(text.length, idx + queryLower.length + 78);
  return `${start > 0 ? '...' : ''}${text.slice(start, end)}${end < text.length ? '...' : ''}`;
}

export function searchCourse(rawQuery: string): SearchResult[] {
  const q = rawQuery.trim();
  if (!q) return [];
  const qLower = q.toLowerCase();
  const results: SearchResult[] = [];

  for (const ch of CHAPTERS) {
    // Chapter title & subtitle
    if (
      ch.title.toLowerCase().includes(qLower) ||
      ch.subtitle.toLowerCase().includes(qLower) ||
      ch.deliverable.toLowerCase().includes(qLower)
    ) {
      results.push({
        id: `ch-${ch.slug}`,
        kind: 'chapter',
        chapterSlug: ch.slug,
        chapterNumber: ch.number,
        chapterTitle: ch.title,
        sectionId: 'sec-objectives',
        sectionTitle: '章节导览与核心交付',
        snippet: makeSnippet(`${ch.title} — ${ch.subtitle}（交付：${ch.deliverable}）`, qLower),
        score: 100,
      });
    }

    // Foundations concepts
    for (const c of ch.foundations.concepts) {
      const combined = `${c.term} ${c.enTerm ?? ''} ${c.plainExplain} ${c.whyItMatters}`;
      if (combined.toLowerCase().includes(qLower)) {
        results.push({
          id: `found-${ch.slug}-${c.term}`,
          kind: 'chapter',
          chapterSlug: ch.slug,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          sectionId: 'sec-foundations',
          sectionTitle: `核心概念 · ${c.term}`,
          snippet: makeSnippet(combined, qLower),
          score: 85,
        });
      }
    }

    // Deep dive subsections
    for (const sub of ch.deepDive) {
      const parts: string[] = [sub.title, ...sub.paragraphs, ...(sub.bullets ?? [])];
      if (sub.table) {
        parts.push(sub.table.caption ?? '', ...sub.table.headers, ...sub.table.rows.flat());
      }
      if (sub.callouts) {
        sub.callouts.forEach((c) => parts.push(c.title, c.body));
      }
      if (sub.comparisons) {
        sub.comparisons.forEach((p) =>
          parts.push(p.label, p.leftTitle, p.leftText, p.rightTitle, p.rightText)
        );
      }
      if (sub.copyTemplates) {
        sub.copyTemplates.forEach((t) => parts.push(t.title, t.context, t.content, t.notes ?? ''));
      }
      const joined = parts.join(' ');
      if (joined.toLowerCase().includes(qLower)) {
        results.push({
          id: `deep-${ch.slug}-${sub.id}`,
          kind: 'chapter',
          chapterSlug: ch.slug,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          sectionId: sub.id,
          sectionTitle: sub.title,
          snippet: makeSnippet(joined, qLower),
          score: sub.title.toLowerCase().includes(qLower) ? 95 : 80,
        });
      }
    }

    // Practical steps
    for (const block of ch.practicalSteps) {
      const text = [
        block.title,
        block.summary,
        ...block.steps.map(
          (s) =>
            `${s.title} ${s.why} ${s.entryPath} ${s.settings} ${s.expectedResult} ${s.verifySuccess} ${s.troubleshooting}`
        ),
      ].join(' ');
      if (text.toLowerCase().includes(qLower)) {
        results.push({
          id: `prac-${ch.slug}-${block.id}`,
          kind: 'chapter',
          chapterSlug: ch.slug,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          sectionId: block.id,
          sectionTitle: `实操步骤 · ${block.title}`,
          snippet: makeSnippet(text, qLower),
          score: 78,
        });
      }
    }

    // Real-world application
    const appText = `${ch.realWorldApplication.scenarioTitle} ${ch.realWorldApplication.context} ${ch.realWorldApplication.walkthrough.join(' ')} ${ch.realWorldApplication.whyItWorks}`;
    if (appText.toLowerCase().includes(qLower)) {
      results.push({
        id: `app-${ch.slug}`,
        kind: 'chapter',
        chapterSlug: ch.slug,
        chapterNumber: ch.number,
        chapterTitle: ch.title,
        sectionId: 'sec-application',
        sectionTitle: `实战推演 · ${ch.realWorldApplication.scenarioTitle}`,
        snippet: makeSnippet(appText, qLower),
        score: 72,
      });
    }

    // FAQ
    for (const f of ch.faq) {
      const faqText = `${f.question} ${f.cause} ${f.solution}`;
      if (faqText.toLowerCase().includes(qLower)) {
        results.push({
          id: `faq-${ch.slug}-${f.question.slice(0, 12)}`,
          kind: 'chapter',
          chapterSlug: ch.slug,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          sectionId: 'sec-faq',
          sectionTitle: `常见问题 · ${f.question}`,
          snippet: makeSnippet(faqText, qLower),
          score: 70,
        });
      }
    }
  }

  // Glossary
  for (const g of GLOSSARY) {
    const gText = `${g.term} ${g.enTerm} ${g.plainDefinition} ${g.dualTrackContext}`;
    if (gText.toLowerCase().includes(qLower)) {
      results.push({
        id: `gloss-${g.enTerm}`,
        kind: 'glossary',
        chapterSlug: g.chapterSlug,
        chapterTitle: '英文专业术语中英对照',
        sectionId: 'sec-foundations',
        sectionTitle: `${g.term} (${g.enTerm})`,
        snippet: makeSnippet(gText, qLower),
        score: 88,
      });
    }
  }

  // Deduplicate by chapterSlug + sectionId keeping highest score
  const dedup = new Map<string, SearchResult>();
  for (const r of results) {
    const key = `${r.kind}:${r.chapterSlug}:${r.sectionId ?? ''}`;
    const existing = dedup.get(key);
    if (!existing || r.score > existing.score) {
      dedup.set(key, r);
    }
  }

  return Array.from(dedup.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, 40);
}
