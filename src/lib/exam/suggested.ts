import { DIFFICULTIES, type DifficultyCode } from "@/lib/questions/categories";
import type { DifficultyDistribution, ExamGenerationPlan, QuestionForGeneration } from "@/lib/exam/types";
import { allocateCategoryDifficultyMatrix } from "@/lib/exam/generator";

export interface PerformanceSample {
  category: string;
  difficulty: DifficultyCode;
  correct: number;
  total: number;
  recentCorrect: number;
  recentTotal: number;
}

export interface SuggestedPlanResult {
  plan: ExamGenerationPlan;
  reasons: string[];
}

function smoothedRate(correct: number, total: number, prior = 0.72, priorWeight = 6) {
  return (correct + prior * priorWeight) / (total + priorWeight);
}

function normalizeWeightedCounts(weights: Record<string, number>, total: number, caps: Record<string, number>) {
  const entries = Object.entries(weights).filter(([key]) => (caps[key] ?? 0) > 0);
  const distribution: Record<string, number> = Object.fromEntries(entries.map(([key]) => [key, 0]));
  let remaining = Math.min(total, entries.reduce((sum, [key]) => sum + (caps[key] ?? 0), 0));
  const totalWeight = entries.reduce((sum, [, weight]) => sum + weight, 0) || 1;

  for (const [key, weight] of entries) {
    const count = Math.min(caps[key] ?? 0, Math.floor((weight / totalWeight) * remaining));
    distribution[key] = count;
  }
  remaining -= Object.values(distribution).reduce((sum, value) => sum + value, 0);

  while (remaining > 0) {
    const candidate = entries
      .filter(([key]) => distribution[key] < (caps[key] ?? 0))
      .sort((left, right) => {
        const leftNeed = left[1] / Math.max(1, distribution[left[0]] + 1);
        const rightNeed = right[1] / Math.max(1, distribution[right[0]] + 1);
        return rightNeed - leftNeed;
      })[0];
    if (!candidate) break;
    distribution[candidate[0]] += 1;
    remaining -= 1;
  }

  return distribution;
}

function availabilityCaps(questions: QuestionForGeneration[]) {
  const categoryCaps: Record<string, number> = {};
  const difficultyCaps: Record<string, number> = {};
  for (const question of questions.filter((item) => item.active)) {
    categoryCaps[question.category] = (categoryCaps[question.category] ?? 0) + 1;
    difficultyCaps[question.difficulty] = (difficultyCaps[question.difficulty] ?? 0) + 1;
  }
  return { categoryCaps, difficultyCaps };
}

export function buildSuggestedPlan(
  questions: QuestionForGeneration[],
  samples: PerformanceSample[],
  desiredTotal = 40
): SuggestedPlanResult {
  const activeCount = questions.filter((question) => question.active).length;
  const questionCount = Math.max(1, Math.min(desiredTotal, activeCount));
  const { categoryCaps, difficultyCaps } = availabilityCaps(questions);
  const byCategory = new Map<string, PerformanceSample[]>();
  for (const sample of samples) {
    byCategory.set(sample.category, [...(byCategory.get(sample.category) ?? []), sample]);
  }

  const categoryWeights: Record<string, number> = {};
  const reasons: string[] = [];

  for (const category of [...new Set(questions.map((question) => question.category))].sort()) {
    const categorySamples = byCategory.get(category) ?? [];
    const total = categorySamples.reduce((sum, sample) => sum + sample.total, 0);
    const correct = categorySamples.reduce((sum, sample) => sum + sample.correct, 0);
    const recentTotal = categorySamples.reduce((sum, sample) => sum + sample.recentTotal, 0);
    const recentCorrect = categorySamples.reduce((sum, sample) => sum + sample.recentCorrect, 0);
    const historical = smoothedRate(correct, total);
    const recent = recentTotal >= 6 ? smoothedRate(recentCorrect, recentTotal, historical, 4) : historical;
    const sampleConfidence = Math.min(1, total / 20);
    const deficit = Math.max(0, 0.86 - recent);
    const coverageBoost = total < 8 ? 0.25 : 0;
    const reviewFloor = 0.35;
    categoryWeights[category] = reviewFloor + deficit * (2.8 * sampleConfidence + 1) + coverageBoost;

    if (total < 4) {
      reasons.push(`${category} recebeu peso moderado porque a amostra ainda é pequena (${total} respostas).`);
    } else if (recent < 0.62) {
      reasons.push(`${category} recebeu maior peso porque a taxa suavizada recente/histórica está em ${(recent * 100).toFixed(0)}%.`);
    } else if (recent > 0.86 && total >= 12) {
      reasons.push(`${category} teve participação reduzida porque o desempenho está consistente em ${(recent * 100).toFixed(0)}%, mantendo revisão mínima.`);
    } else {
      reasons.push(`${category} recebeu peso intermediário com desempenho suavizado de ${(recent * 100).toFixed(0)}% em ${total} respostas.`);
    }
  }

  let categoryDistribution = normalizeWeightedCounts(categoryWeights, questionCount, categoryCaps);

  const overallTotal = samples.reduce((sum, sample) => sum + sample.total, 0);
  const overallCorrect = samples.reduce((sum, sample) => sum + sample.correct, 0);
  const overallRate = smoothedRate(overallCorrect, overallTotal);
  const difficultyWeights: Record<DifficultyCode, number> =
    overallRate < 0.62
      ? { EASY: 0.38, MEDIUM: 0.47, HARD: 0.15 }
      : overallRate < 0.8
        ? { EASY: 0.22, MEDIUM: 0.55, HARD: 0.23 }
        : { EASY: 0.14, MEDIUM: 0.48, HARD: 0.38 };
  let difficultyDistribution = normalizeWeightedCounts(difficultyWeights, questionCount, difficultyCaps) as DifficultyDistribution;

  let plan: ExamGenerationPlan = {
    questionCount,
    categoryDistribution,
    difficultyDistribution,
    deprioritizeRecent: true
  };

  if (allocateCategoryDifficultyMatrix(plan, questions).matrix) {
    return { plan, reasons };
  }

  // If independent normalized distributions cannot form a matrix, derive a conservative matrix from availability while preserving category weights.
  const fallbackCategoryDistribution = normalizeWeightedCounts(categoryWeights, questionCount, categoryCaps);
  const fallbackDifficulty: Record<DifficultyCode, number> = { EASY: 0, MEDIUM: 0, HARD: 0 };
  for (const [category, count] of Object.entries(fallbackCategoryDistribution)) {
    const pool = questions.filter((question) => question.active && question.category === category);
    const orderedDifficulties =
      overallRate < 0.62 ? (["EASY", "MEDIUM", "HARD"] as DifficultyCode[]) : (["MEDIUM", "HARD", "EASY"] as DifficultyCode[]);
    let remaining = count;
    for (const difficulty of orderedDifficulties) {
      const available = pool.filter((question) => question.difficulty === difficulty).length;
      const take = Math.min(remaining, available);
      fallbackDifficulty[difficulty] += take;
      remaining -= take;
      if (remaining === 0) break;
    }
  }

  categoryDistribution = fallbackCategoryDistribution;
  difficultyDistribution = fallbackDifficulty;
  plan = {
    questionCount: Object.values(categoryDistribution).reduce((sum, value) => sum + value, 0),
    categoryDistribution,
    difficultyDistribution,
    deprioritizeRecent: true
  };
  reasons.push("A distribuição foi ajustada para respeitar as combinações categoria+dificuldade disponíveis no banco.");
  return { plan, reasons };
}

export function emptyDifficultyDistribution(): DifficultyDistribution {
  return Object.fromEntries(DIFFICULTIES.map((difficulty) => [difficulty, 0])) as DifficultyDistribution;
}
