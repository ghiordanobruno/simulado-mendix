import { AttemptStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { aggregateAttemptQuestions, bucketToRows } from "@/lib/analytics/stats";

function median(values: number[]) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export async function getAnalytics() {
  const attempts = await prisma.examAttempt.findMany({
    where: { status: AttemptStatus.COMPLETED },
    orderBy: { completedAt: "asc" },
    select: {
      id: true,
      scorePercent: true,
      elapsedSeconds: true,
      questionCount: true,
      questions: { select: { snapshotJson: true, correctOptionId: true, answer: { select: { optionIdSnapshot: true } } } }
    }
  });
  const aggregate = aggregateAttemptQuestions(attempts.flatMap((attempt) => attempt.questions));
  const secondsPerQuestion = attempts
    .filter((attempt) => attempt.elapsedSeconds && attempt.questionCount > 0)
    .map((attempt) => (attempt.elapsedSeconds ?? 0) / attempt.questionCount);

  return {
    totalAnswered: attempts.reduce((sum, attempt) => sum + attempt.questions.filter((question) => question.answer).length, 0),
    attemptCount: attempts.length,
    averagePercent: attempts.length > 0 ? attempts.reduce((sum, attempt) => sum + (attempt.scorePercent ?? 0), 0) / attempts.length : null,
    progression: attempts.map((attempt) => attempt.scorePercent),
    byCategory: bucketToRows(aggregate.byCategory),
    byTopic: bucketToRows(aggregate.byTopic),
    byDifficulty: bucketToRows(aggregate.byDifficulty),
    medianSecondsPerQuestion: median(secondsPerQuestion)
  };
}

export async function getOverview() {
  const [activeQuestions, totalQuestions, inProgressAttempt, analytics] = await Promise.all([
    prisma.question.count({ where: { active: true } }),
    prisma.question.count(),
    prisma.examAttempt.findFirst({
      where: { status: AttemptStatus.IN_PROGRESS },
      orderBy: { startedAt: "desc" },
      select: { id: true, questionCount: true }
    }),
    getAnalytics()
  ]);
  const reviewCategories = analytics.byCategory
    .filter((row) => !row.sampleInsufficient)
    .sort((a, b) => a.percent - b.percent)
    .slice(0, 3);
  return { activeQuestions, totalQuestions, inProgressAttempt, analytics, reviewCategories };
}
