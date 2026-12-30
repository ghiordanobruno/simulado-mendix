import type { DifficultyCode } from "@/lib/questions/categories";
import type { QuestionForGeneration } from "@/lib/exam/types";

export interface WrongQuestionAttemptRow {
  questionId: string | null;
  correctOptionId: string;
  answer?: { optionIdSnapshot: string } | null;
  attempt: {
    completedAt: Date | null;
    startedAt: Date;
  };
  question?: {
    id: string;
    category: string;
    difficulty: DifficultyCode;
    active: boolean;
  } | null;
}

function attemptTimestamp(row: WrongQuestionAttemptRow) {
  return (row.attempt.completedAt ?? row.attempt.startedAt).getTime();
}

export function selectLatestIncorrectQuestions(rows: WrongQuestionAttemptRow[]): QuestionForGeneration[] {
  const latestByQuestion = new Map<string, WrongQuestionAttemptRow>();

  for (const row of [...rows].sort((left, right) => attemptTimestamp(right) - attemptTimestamp(left))) {
    if (!row.questionId || !row.question?.active || latestByQuestion.has(row.questionId)) continue;
    latestByQuestion.set(row.questionId, row);
  }

  return [...latestByQuestion.values()]
    .filter((row) => row.answer && row.answer.optionIdSnapshot !== row.correctOptionId)
    .map((row) => ({
      id: row.question!.id,
      category: row.question!.category,
      difficulty: row.question!.difficulty,
      active: row.question!.active
    }));
}
