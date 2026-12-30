import type { DifficultyCode } from "@/lib/questions/categories";

interface StatBucket {
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
}

export interface AnalyticsAttemptQuestion {
  snapshotJson: unknown;
  correctOptionId: string;
  answer?: { optionIdSnapshot: string } | null;
}

function emptyBucket(): StatBucket {
  return { total: 0, correct: 0, incorrect: 0, unanswered: 0 };
}

function addToBucket(bucket: StatBucket, isCorrect: boolean, isUnanswered: boolean) {
  bucket.total += 1;
  if (isUnanswered) bucket.unanswered += 1;
  else if (isCorrect) bucket.correct += 1;
  else bucket.incorrect += 1;
}

export function percent(correct: number, total: number) {
  return total > 0 ? (correct / total) * 100 : 0;
}

export function aggregateAttemptQuestions(questions: AnalyticsAttemptQuestion[]) {
  const byCategory: Record<string, StatBucket> = {};
  const byTopic: Record<string, StatBucket> = {};
  const byDifficulty: Record<DifficultyCode | string, StatBucket> = {};

  for (const question of questions) {
    const snapshot = question.snapshotJson as { category?: string; topic?: string; difficulty?: string };
    const category = snapshot.category ?? "Sem categoria";
    const topic = snapshot.topic ?? "Sem tema";
    const difficulty = snapshot.difficulty ?? "UNKNOWN";
    const unanswered = !question.answer;
    const isCorrect = question.answer?.optionIdSnapshot === question.correctOptionId;

    byCategory[category] ??= emptyBucket();
    byTopic[topic] ??= emptyBucket();
    byDifficulty[difficulty] ??= emptyBucket();
    addToBucket(byCategory[category], isCorrect, unanswered);
    addToBucket(byTopic[topic], isCorrect, unanswered);
    addToBucket(byDifficulty[difficulty], isCorrect, unanswered);
  }

  return {
    byCategory,
    byTopic,
    byDifficulty
  };
}

export function bucketToRows(buckets: Record<string, StatBucket>) {
  return Object.entries(buckets)
    .map(([name, bucket]) => ({
      name,
      ...bucket,
      percent: percent(bucket.correct, bucket.total),
      sampleInsufficient: bucket.total < 5
    }))
    .sort((left, right) => right.total - left.total || left.name.localeCompare(right.name));
}
