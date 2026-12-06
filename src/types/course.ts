export type DiagramId =
  | 'b2b-vs-dtc-matrix'
  | 'domain-cloudflare-dns'
  | 'homepage-7-screens'
  | 'gtm-tracking-hub'
  | 'seo-three-pillars'
  | 'omnichannel-retargeting-funnel'
  | 'edm-automation-flows'
  | 'dual-90day-timeline';

export type CalloutKind =
  | 'verified-2026'
  | 'supplement'
  | 'warning'
  | 'tip'
  | 'benchmark-note';

export interface CourseTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface CourseCallout {
  kind: CalloutKind;
  title: string;
  body: string;
  verifiedDate?: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

export interface ComparisonPair {
  label: string;
  leftTitle: string;
  leftText: string;
  rightTitle: string;
  rightText: string;
}

export interface CopyTemplate {
  id: string;
  title: string;
  badge: string;
  context: string;
  content: string;
  notes?: string;
}

export interface DeepDiveSubSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: CourseTable;
  diagramId?: DiagramId;
  callouts?: CourseCallout[];
  comparisons?: ComparisonPair[];
  copyTemplates?: CopyTemplate[];
  interactiveWidgetId?: 'utm-builder' | 'funnel-diagnoser';
}

export interface FoundationConcept {
  term: string;
  enTerm?: string;
  plainExplain: string;
  whyItMatters: string;
}

export interface PracticalStepItem {
  stepNumber: number;
  title: string;
  why: string;
  entryPath: string;
  settings: string;
  expectedResult: string;
  verifySuccess: string;
  troubleshooting: string;
}

export interface PracticalBlock {
  id: string;
  title: string;
  summary: string;
  steps: PracticalStepItem[];
}

export interface FaqItem {
  question: string;
  cause: string;
  solution: string;
}

export interface ChapterData {
  id: string;
  number: number;
  slug: string;
  stageId: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  deliverable: string;
  learningObjectives: string[];
  foundations: {
    intro: string[];
    concepts: FoundationConcept[];
  };
  deepDive: DeepDiveSubSection[];
  checklistChapterSlug?: string;
  checklistSectionTitle?: string;
  practicalSteps: PracticalBlock[];
  realWorldApplication: {
    scenarioTitle: string;
    context: string;
    walkthrough: string[];
    whyItWorks: string;
  };
  faq: FaqItem[];
  summary: {
    keyTakeaways: string[];
    nextStepHint: string;
  };
}

export interface StageMeta {
  id: string;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  goal: string;
  chapterSlugs: string[];
}

export interface ChecklistTask {
  id: string;
  stageId: string;
  chapterSlug: string;
  sectionId: string;
  title: string;
  detail: string;
  tag: string;
}

export interface GlossaryEntry {
  term: string;
  enTerm: string;
  category: string;
  plainDefinition: string;
  dualTrackContext: string;
  chapterSlug: string;
}

export interface ContentMapItem {
  id: string;
  sourceDoc: string;
  sourceSection: string;
  targetChapterSlug: string;
  targetChapterTitle: string;
  status: '已完整保留并教学化展开' | '已保留原文并附时效更新说明' | '已保留原文并附合规提醒';
  notes: string;
}
