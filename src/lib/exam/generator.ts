import { CANONICAL_CATEGORIES, DIFFICULTIES, type DifficultyCode } from "@/lib/questions/categories";
import type {
  AllocationMatrix,
  ExamGenerationPlan,
  GeneratedExamSelection,
  GenerationProblem,
  GenerationReport,
  QuestionForGeneration
} from "@/lib/exam/types";

function sumValues(record: Record<string, number>) {
  return Object.values(record).reduce((sum, value) => sum + value, 0);
}

function buildAvailability(questions: QuestionForGeneration[]) {
  const activeQuestions = questions.filter((question) => question.active);
  const byCategory: Record<string, number> = {};
  const byDifficulty: Record<string, number> = {};
  const byCell: Record<string, Record<string, number>> = {};

  for (const question of activeQuestions) {
    byCategory[question.category] = (byCategory[question.category] ?? 0) + 1;
    byDifficulty[question.difficulty] = (byDifficulty[question.difficulty] ?? 0) + 1;
    byCell[question.category] ??= {};
    byCell[question.category][question.difficulty] = (byCell[question.category][question.difficulty] ?? 0) + 1;
  }

  return { activeQuestions, byCategory, byDifficulty, byCell };
}

function generateCategoryCombinations(
  category: string,
  target: number,
  remainingDifficulty: Record<DifficultyCode, number>,
  availabilityByCell: Record<string, Record<string, number>>
) {
  const combos: Array<Record<DifficultyCode, number>> = [];
  const easyMax = Math.min(target, remainingDifficulty.EASY, availabilityByCell[category]?.EASY ?? 0);
  for (let easy = 0; easy <= easyMax; easy += 1) {
    const mediumMax = Math.min(target - easy, remainingDifficulty.MEDIUM, availabilityByCell[category]?.MEDIUM ?? 0);
    for (let medium = 0; medium <= mediumMax; medium += 1) {
      const hard = target - easy - medium;
      if (hard < 0) continue;
      if (hard <= remainingDifficulty.HARD && hard <= (availabilityByCell[category]?.HARD ?? 0)) {
        combos.push({ EASY: easy, MEDIUM: medium, HARD: hard });
      }
    }
  }

  return combos.sort((left, right) => {
    const leftSpread = Math.max(left.EASY, left.MEDIUM, left.HARD) - Math.min(left.EASY, left.MEDIUM, left.HARD);
    const rightSpread = Math.max(right.EASY, right.MEDIUM, right.HARD) - Math.min(right.EASY, right.MEDIUM, right.HARD);
    return leftSpread - rightSpread;
  });
}

function canRemainingCategoriesSatisfy(
  categories: string[],
  startIndex: number,
  categoryDistribution: Record<string, number>,
  remainingDifficulty: Record<DifficultyCode, number>,
  availabilityByCell: Record<string, Record<string, number>>
) {
  for (const difficulty of DIFFICULTIES) {
    const maxAvailable = categories
      .slice(startIndex)
      .reduce((sum, category) => sum + Math.min(categoryDistribution[category] ?? 0, availabilityByCell[category]?.[difficulty] ?? 0), 0);
    if (remainingDifficulty[difficulty] > maxAvailable) return false;
  }
  return true;
}

export function allocateCategoryDifficultyMatrix(
  plan: ExamGenerationPlan,
  questions: QuestionForGeneration[]
): { matrix: AllocationMatrix | null; report: GenerationReport } {
  const { byCategory, byDifficulty, byCell } = buildAvailability(questions);
  const problems: GenerationProblem[] = [];
  const requestedCategoryTotal = sumValues(plan.categoryDistribution);
  const requestedDifficultyTotal = sumValues(plan.difficultyDistribution);

  if (requestedCategoryTotal !== plan.questionCount) {
    problems.push({
      code: "CATEGORY_TOTAL_MISMATCH",
      message: `A soma por categoria (${requestedCategoryTotal}) difere do total solicitado (${plan.questionCount}).`,
      requested: plan.questionCount,
      available: requestedCategoryTotal
    });
  }
  if (requestedDifficultyTotal !== plan.questionCount) {
    problems.push({
      code: "DIFFICULTY_TOTAL_MISMATCH",
      message: `A soma por dificuldade (${requestedDifficultyTotal}) difere do total solicitado (${plan.questionCount}).`,
      requested: plan.questionCount,
      available: requestedDifficultyTotal
    });
  }

  for (const [category, requested] of Object.entries(plan.categoryDistribution)) {
    const available = byCategory[category] ?? 0;
    if (requested > available) {
      problems.push({
        code: "INSUFFICIENT_CATEGORY",
        message: `${category}: solicitadas ${requested}, disponíveis ${available}.`,
        category,
        requested,
        available
      });
    }
  }

  for (const difficulty of DIFFICULTIES) {
    const requested = plan.difficultyDistribution[difficulty] ?? 0;
    const available = byDifficulty[difficulty] ?? 0;
    if (requested > available) {
      problems.push({
        code: "INSUFFICIENT_DIFFICULTY",
        message: `${difficulty}: solicitadas ${requested}, disponíveis ${available}.`,
        difficulty,
        requested,
        available
      });
    }
  }

  const categories = Object.keys(plan.categoryDistribution).filter((category) => (plan.categoryDistribution[category] ?? 0) > 0);
  const matrix: AllocationMatrix = {};
  const remainingDifficulty: Record<DifficultyCode, number> = { ...plan.difficultyDistribution };

  function recurse(index: number): boolean {
    if (index >= categories.length) {
      return DIFFICULTIES.every((difficulty) => remainingDifficulty[difficulty] === 0);
    }

    const category = categories[index];
    const target = plan.categoryDistribution[category] ?? 0;
    const combinations = generateCategoryCombinations(category, target, remainingDifficulty, byCell);

    for (const combo of combinations) {
      for (const difficulty of DIFFICULTIES) remainingDifficulty[difficulty] -= combo[difficulty];
      if (canRemainingCategoriesSatisfy(categories, index + 1, plan.categoryDistribution, remainingDifficulty, byCell)) {
        matrix[category] = combo;
        if (recurse(index + 1)) return true;
        delete matrix[category];
      }
      for (const difficulty of DIFFICULTIES) remainingDifficulty[difficulty] += combo[difficulty];
    }

    return false;
  }

  const found = problems.length === 0 && recurse(0);
  if (!found && problems.length === 0) {
    problems.push({
      code: "NO_FEASIBLE_MATRIX",
      message:
        "Não existe combinação simultânea de categoria e dificuldade com o banco atual. Revise as células categoria+dificuldade disponíveis."
    });
  }

  return {
    matrix: found ? matrix : null,
    report: {
      plan,
      availabilityByCategory: byCategory,
      availabilityByDifficulty: byDifficulty,
      availabilityByCell: byCell,
      allocation: found ? matrix : undefined,
      problems
    }
  };
}

function questionRandomScore(question: QuestionForGeneration, deprioritizeRecent: boolean) {
  const recencyPenalty = deprioritizeRecent ? (question.recentSeenCount ?? 0) * 3 + (question.lastSeenAt ? 1 : 0) : 0;
  return Math.random() - recencyPenalty;
}

export function generateExamSelection(plan: ExamGenerationPlan, questions: QuestionForGeneration[]): GeneratedExamSelection {
  const { matrix, report } = allocateCategoryDifficultyMatrix(plan, questions);
  if (!matrix) {
    return {
      questionIds: [],
      report
    };
  }

  const selectedIds = new Set<string>();
  for (const [category, difficulties] of Object.entries(matrix)) {
    for (const difficulty of DIFFICULTIES) {
      const count = difficulties[difficulty] ?? 0;
      if (count <= 0) continue;
      const pool = questions
        .filter(
          (question) =>
            question.active && question.category === category && question.difficulty === difficulty && !selectedIds.has(question.id)
        )
        .sort((left, right) => questionRandomScore(right, Boolean(plan.deprioritizeRecent)) - questionRandomScore(left, Boolean(plan.deprioritizeRecent)));
      for (const question of pool.slice(0, count)) {
        selectedIds.add(question.id);
      }
    }
  }

  const questionIds = [...selectedIds];
  if (questionIds.length !== plan.questionCount) {
    report.problems.push({
      code: "SELECTION_SIZE_MISMATCH",
      message: `A alocação solicitou ${plan.questionCount} questões, mas o sorteio selecionou ${questionIds.length}.`,
      requested: plan.questionCount,
      available: questionIds.length
    });
  }

  return { questionIds, report };
}

export function emptyDistribution<T extends readonly string[]>(keys: T) {
  return Object.fromEntries(keys.map((key) => [key, 0])) as Record<T[number], number>;
}

export function defaultCategoryDistribution(total: number, availableCategories = CANONICAL_CATEGORIES) {
  const distribution: Record<string, number> = {};
  const base = Math.floor(total / availableCategories.length);
  let remaining = total;
  for (const category of availableCategories) {
    distribution[category] = base;
    remaining -= base;
  }
  for (let index = 0; remaining > 0; index = (index + 1) % availableCategories.length) {
    distribution[availableCategories[index]] += 1;
    remaining -= 1;
  }
  return distribution;
}
