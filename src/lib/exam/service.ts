import { ExamMode, AttemptStatus, Prisma, type Difficulty } from "@prisma/client";
import { splitIds } from "@/lib/attempts/choices";
import { currentCertConfig } from "@/lib/cert-context";
import { prisma } from "@/lib/prisma";
import { DIFFICULTIES } from "@/lib/questions/categories";
import { buildSuggestedPlan } from "@/lib/exam/suggested";
import { generateExamSelection } from "@/lib/exam/generator";
import { selectLatestIncorrectQuestions } from "@/lib/exam/wrong";
import type { ExamGenerationPlan, QuestionForGeneration } from "@/lib/exam/types";
import type { AttemptQuestionSnapshot } from "@/lib/attempts/scoring";
import { calculateScore } from "@/lib/attempts/scoring";
import { getAttemptActiveElapsedSeconds, getAttemptPausedDurationSeconds } from "@/lib/attempts/timing";

export function jsonError(message: string, status = 400, details?: unknown) {
  return Response.json({ error: message, details }, { status });
}

async function generationQuestions(): Promise<QuestionForGeneration[]> {
  const questions = await prisma.question.findMany({
    select: { id: true, category: true, difficulty: true, active: true }
  });
  const attempts = await prisma.examAttemptQuestion.findMany({
    where: { questionId: { not: null } },
    select: {
      questionId: true,
      attempt: { select: { startedAt: true, status: true } }
    },
    orderBy: { attempt: { startedAt: "desc" } }
  });
  const recentCutoff = Date.now() - 1000 * 60 * 60 * 24 * 14;
  const byQuestion = new Map<string, { lastSeenAt: Date | null; recentSeenCount: number }>();
  for (const attemptQuestion of attempts) {
    if (!attemptQuestion.questionId) continue;
    const current = byQuestion.get(attemptQuestion.questionId) ?? { lastSeenAt: null, recentSeenCount: 0 };
    if (!current.lastSeenAt || attemptQuestion.attempt.startedAt > current.lastSeenAt) current.lastSeenAt = attemptQuestion.attempt.startedAt;
    if (attemptQuestion.attempt.startedAt.getTime() >= recentCutoff) current.recentSeenCount += 1;
    byQuestion.set(attemptQuestion.questionId, current);
  }

  return questions.map((question) => ({
    id: question.id,
    category: question.category,
    difficulty: question.difficulty,
    active: question.active,
    lastSeenAt: byQuestion.get(question.id)?.lastSeenAt ?? null,
    recentSeenCount: byQuestion.get(question.id)?.recentSeenCount ?? 0
  }));
}

function summarizeGenerationAvailability(questions: Array<Pick<QuestionForGeneration, "category" | "difficulty">>) {
  const byCategory: Record<string, number> = {};
  const byDifficulty: Record<string, number> = Object.fromEntries(DIFFICULTIES.map((difficulty) => [difficulty, 0]));
  const byCell: Record<string, Record<string, number>> = {};

  for (const question of questions) {
    byCategory[question.category] = (byCategory[question.category] ?? 0) + 1;
    byDifficulty[question.difficulty] = (byDifficulty[question.difficulty] ?? 0) + 1;
    byCell[question.category] ??= {};
    byCell[question.category][question.difficulty] = (byCell[question.category][question.difficulty] ?? 0) + 1;
  }

  return {
    total: questions.length,
    byCategory,
    byDifficulty,
    byCell
  };
}

async function wrongQuestionPool(): Promise<QuestionForGeneration[]> {
  const rows = await prisma.examAttemptQuestion.findMany({
    where: {
      attempt: { status: AttemptStatus.COMPLETED },
      questionId: { not: null },
      question: { is: { active: true } }
    },
    select: {
      questionId: true,
      correctOptionId: true,
      answer: { select: { optionIdSnapshot: true } },
      attempt: { select: { completedAt: true, startedAt: true } },
      question: { select: { id: true, category: true, difficulty: true, active: true } }
    }
  });

  return selectLatestIncorrectQuestions(rows);
}

export async function getAvailability() {
  const questions = await prisma.question.findMany({
    where: { active: true },
    select: { category: true, topic: true, difficulty: true }
  });
  const byTopic: Record<string, number> = {};
  for (const question of questions) {
    byTopic[question.topic] = (byTopic[question.topic] ?? 0) + 1;
  }
  const activeAvailability = summarizeGenerationAvailability(questions);
  return {
    ...activeAvailability,
    byTopic,
    wrongQuestionAvailability: summarizeGenerationAvailability(await wrongQuestionPool())
  };
}

function snapshotQuestion(question: Prisma.QuestionGetPayload<{ include: { options: true } }>): AttemptQuestionSnapshot {
  return {
    id: question.id,
    externalNumber: question.externalNumber,
    statement: question.statement,
    statementHtml: question.statementHtml,
    category: question.category,
    topic: question.topic,
    topicOriginal: question.topicOriginal,
    difficulty: question.difficulty,
    difficultyOriginal: question.difficultyOriginal,
    confidence: question.confidence,
    explanation: question.explanation,
    trap: question.trap,
    examNotes: question.examNotes,
    sources: question.sources,
    correctOptionId: question.correctOptionId ?? "",
    options: question.options
      .slice()
      .sort((left, right) => left.label.localeCompare(right.label))
      .map((option) => ({
        id: option.id,
        label: option.label,
        text: option.text,
        explanation: option.explanation
      }))
  };
}

async function performanceSamples() {
  const completed = await prisma.examAttemptQuestion.findMany({
    where: { attempt: { status: AttemptStatus.COMPLETED } },
    include: { answer: true }
  });
  const recentCompleted = completed.slice(-80);
  const map = new Map<string, { category: string; difficulty: Difficulty; correct: number; total: number; recentCorrect: number; recentTotal: number }>();
  const touch = (category: string, difficulty: Difficulty) => {
    const key = `${category}||${difficulty}`;
    if (!map.has(key)) map.set(key, { category, difficulty, correct: 0, total: 0, recentCorrect: 0, recentTotal: 0 });
    return map.get(key)!;
  };
  for (const question of completed) {
    const snapshot = question.snapshotJson as { category: string; difficulty: Difficulty };
    const bucket = touch(snapshot.category, snapshot.difficulty);
    bucket.total += 1;
    if (question.answer?.optionIdSnapshot === question.correctOptionId) bucket.correct += 1;
  }
  for (const question of recentCompleted) {
    const snapshot = question.snapshotJson as { category: string; difficulty: Difficulty };
    const bucket = touch(snapshot.category, snapshot.difficulty);
    bucket.recentTotal += 1;
    if (question.answer?.optionIdSnapshot === question.correctOptionId) bucket.recentCorrect += 1;
  }
  return [...map.values()];
}

interface BuiltExamPlan {
  mode: ExamMode;
  durationLimitMinutes?: number | null;
  passingScore?: number | null;
  plan: ExamGenerationPlan;
  suggestedReasons?: string[];
  questionPool?: QuestionForGeneration[];
}

export async function buildPlanFromRequest(body: unknown): Promise<BuiltExamPlan> {
  const input = body as {
    mode?: ExamMode;
    questionCount?: number;
    simulateExam?: boolean;
    categoryDistribution?: Record<string, number>;
    difficultyDistribution?: Record<string, number>;
  };
  const mode = input.mode ?? ExamMode.SUGGESTED;
  if (mode === ExamMode.CUSTOM) {
    const questionCount = Number(input.questionCount ?? 0);
    if (!Number.isInteger(questionCount) || questionCount <= 0) throw new Error("Quantidade total inválida.");
    const exam = input.simulateExam ? currentCertConfig().exam : undefined;
    return {
      mode,
      durationLimitMinutes: exam?.durationMinutes ?? null,
      passingScore: exam?.passingScore ?? null,
      plan: {
        questionCount,
        categoryDistribution: Object.fromEntries(currentCertConfig().categories.map((category) => [category, Number(input.categoryDistribution?.[category] ?? 0)])),
        difficultyDistribution: Object.fromEntries(DIFFICULTIES.map((difficulty) => [difficulty, Number(input.difficultyDistribution?.[difficulty] ?? 0)])) as Record<
          "EASY" | "MEDIUM" | "HARD",
          number
        >
      }
    };
  }
  if (mode === ExamMode.WRONG) {
    const questionPool = await wrongQuestionPool();
    if (questionPool.length === 0) {
      throw new Error("Ainda não há questões respondidas incorretamente em tentativas finalizadas.");
    }
    const availability = summarizeGenerationAvailability(questionPool);
    return {
      mode,
      questionPool,
      plan: {
        questionCount: availability.total,
        categoryDistribution: availability.byCategory,
        difficultyDistribution: {
          EASY: availability.byDifficulty.EASY ?? 0,
          MEDIUM: availability.byDifficulty.MEDIUM ?? 0,
          HARD: availability.byDifficulty.HARD ?? 0
        }
      },
      suggestedReasons: [`Inclui ${availability.total} questões cuja última tentativa finalizada foi incorreta.`]
    };
  }

  const questions = await generationQuestions();
  const suggested = buildSuggestedPlan(questions, await performanceSamples(), Number(input.questionCount ?? 40));
  return {
    mode: ExamMode.SUGGESTED,
    plan: suggested.plan,
    suggestedReasons: suggested.reasons
  };
}

export async function createAttemptFromPlan(input: BuiltExamPlan) {
  const generationPool = input.questionPool ?? (await generationQuestions());
  const generated = generateExamSelection(input.plan, generationPool);
  if (generated.report.problems.length > 0 || generated.questionIds.length === 0) {
    return { ok: false as const, report: generated.report };
  }

  const selected = await prisma.question.findMany({
    where: { id: { in: generated.questionIds } },
    include: { options: true }
  });
  const selectedById = new Map(selected.map((question) => [question.id, question]));
  const ordered = generated.questionIds.map((id) => selectedById.get(id)).filter((question): question is NonNullable<typeof question> => Boolean(question));

  const attempt = await prisma.examAttempt.create({
    data: {
      mode: input.mode,
      durationLimitMinutes: input.durationLimitMinutes ?? null,
      passingScore: input.passingScore ?? null,
      status: AttemptStatus.IN_PROGRESS,
      questionCount: ordered.length,
      categoryDistributionJson: input.plan.categoryDistribution,
      difficultyDistributionJson: input.plan.difficultyDistribution,
      generatorReportJson: {
        ...generated.report,
        suggestedReasons: input.suggestedReasons ?? []
      } as unknown as Prisma.InputJsonValue,
      questions: {
        create: ordered.map((question, index) => {
          const snapshot = snapshotQuestion(question);
          const correctIds = splitIds(question.correctOptionId);
          const correctLabels = question.options.filter((option) => correctIds.includes(option.id)).map((option) => option.label).sort().join(",");
          return {
            order: index + 1,
            questionId: question.id,
            snapshotJson: snapshot as unknown as Prisma.InputJsonValue,
            correctOptionId: snapshot.correctOptionId,
            correctOptionLabel: correctLabels
          };
        })
      }
    }
  });

  return { ok: true as const, attemptId: attempt.id, report: generated.report };
}

export async function finalizeAttempt(attemptId: string) {
  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: { questions: { include: { answer: true } } }
  });
  if (!attempt) throw new Error("Tentativa não encontrada.");
  if (attempt.status !== AttemptStatus.IN_PROGRESS) throw new Error("Apenas tentativas em andamento podem ser finalizadas.");

  const score = calculateScore(attempt.questions);
  const now = new Date();
  const elapsedSeconds = getAttemptActiveElapsedSeconds(attempt, now);
  const pausedDurationSeconds = getAttemptPausedDurationSeconds(attempt, now);
  return prisma.examAttempt.update({
    where: { id: attemptId },
    data: {
      status: AttemptStatus.COMPLETED,
      completedAt: now,
      pausedAt: null,
      pausedDurationSeconds,
      scoreCorrect: score.correct,
      scoreIncorrect: score.incorrect,
      scoreUnanswered: score.unanswered,
      scorePercent: score.percent,
      elapsedSeconds
    }
  });
}
