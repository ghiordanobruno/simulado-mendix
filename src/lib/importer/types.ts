import type { CanonicalCategory, DifficultyCode } from "@/lib/questions/categories";

export type OptionLabel = "A" | "B" | "C" | "D";

export interface ParsedOption {
  label: OptionLabel;
  text: string;
  explanation?: string;
}

export interface ParsedQuestion {
  externalNumber: number;
  statement: string;
  options: ParsedOption[];
  correctLabel: OptionLabel | null;
  summarizedCorrectLabel: OptionLabel | null;
  commentedCorrectLabel: OptionLabel | null;
  category: CanonicalCategory;
  categoryRecognized: boolean;
  categoryMappingReason: string;
  topic: string;
  topicOriginal: string | null;
  difficulty: DifficultyCode | null;
  difficultyOriginal: string | null;
  confidence: string | null;
  explanation: string | null;
  optionExplanations: Partial<Record<OptionLabel, string>>;
  trap: string | null;
  examNotes: string | null;
  sources: string | null;
}

export interface ImportIssue {
  severity: "error" | "warning";
  questionNumber?: number;
  code: string;
  message: string;
}

export interface ImportReport {
  totalQuestions: number;
  validQuestionCount: number;
  byCategory: Record<string, number>;
  byTopic: Record<string, number>;
  byDifficulty: Record<string, number>;
  missingCategory: number[];
  missingDifficulty: number[];
  missingCorrectAnswer: number[];
  wrongOptionCount: Array<{ questionNumber: number; optionCount: number }>;
  summarizedCommentedMismatches: Array<{
    questionNumber: number;
    summarized: OptionLabel | null;
    commented: OptionLabel | null;
  }>;
  issues: ImportIssue[];
}

export interface MarkdownImportResult {
  questions: ParsedQuestion[];
  report: ImportReport;
}
