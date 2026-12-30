import type { CanonicalCategory, DifficultyCode } from "@/lib/questions/categories";

export interface QuestionForGeneration {
  id: string;
  category: CanonicalCategory | string;
  difficulty: DifficultyCode;
  active: boolean;
  lastSeenAt?: Date | null;
  recentSeenCount?: number;
}

export type CategoryDistribution = Record<string, number>;
export type DifficultyDistribution = Record<DifficultyCode, number>;

export interface ExamGenerationPlan {
  questionCount: number;
  categoryDistribution: CategoryDistribution;
  difficultyDistribution: DifficultyDistribution;
  deprioritizeRecent?: boolean;
}

export interface AllocationMatrix {
  [category: string]: Partial<Record<DifficultyCode, number>>;
}

export interface GenerationProblem {
  code: string;
  message: string;
  category?: string;
  difficulty?: DifficultyCode;
  requested?: number;
  available?: number;
}

export interface GenerationReport {
  plan: ExamGenerationPlan;
  availabilityByCategory: Record<string, number>;
  availabilityByDifficulty: Record<string, number>;
  availabilityByCell: Record<string, Record<string, number>>;
  allocation?: AllocationMatrix;
  problems: GenerationProblem[];
}

export interface GeneratedExamSelection {
  questionIds: string[];
  report: GenerationReport;
}
