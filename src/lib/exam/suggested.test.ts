import { describe, expect, it } from "vitest";
import { CANONICAL_CATEGORIES, type DifficultyCode } from "@/lib/questions/categories";
import { buildSuggestedPlan, type PerformanceSample } from "@/lib/exam/suggested";
import type { QuestionForGeneration } from "@/lib/exam/types";

function pool(categories: string[]): QuestionForGeneration[] {
  const difficulties: DifficultyCode[] = ["EASY", "MEDIUM", "HARD"];
  return categories.flatMap((category) =>
    difficulties.flatMap((difficulty) =>
      Array.from({ length: 10 }, (_, index) => ({
        id: `${category}-${difficulty}-${index}`,
        category,
        difficulty,
        active: true
      }))
    )
  );
}

describe("suggested plan", () => {
  it("dá maior peso a áreas de pior desempenho sem supervalorizar amostra mínima", () => {
    const weak = CANONICAL_CATEGORIES[0];
    const strong = CANONICAL_CATEGORIES[1];
    const tiny = CANONICAL_CATEGORIES[2];
    const samples: PerformanceSample[] = [
      { category: weak, difficulty: "MEDIUM", correct: 12, total: 40, recentCorrect: 4, recentTotal: 12 },
      { category: strong, difficulty: "MEDIUM", correct: 36, total: 40, recentCorrect: 11, recentTotal: 12 },
      { category: tiny, difficulty: "MEDIUM", correct: 0, total: 1, recentCorrect: 0, recentTotal: 1 }
    ];
    const suggested = buildSuggestedPlan(pool([weak, strong, tiny]), samples, 18);
    expect(suggested.plan.categoryDistribution[weak]).toBeGreaterThan(suggested.plan.categoryDistribution[strong]);
    expect(suggested.plan.categoryDistribution[tiny]).toBeLessThanOrEqual(suggested.plan.categoryDistribution[weak]);
    expect(Object.values(suggested.plan.difficultyDistribution).reduce((sum, value) => sum + value, 0)).toBe(suggested.plan.questionCount);
  });
});
