import { describe, expect, it } from "vitest";
import { CANONICAL_CATEGORIES, type DifficultyCode } from "@/lib/questions/categories";
import { allocateCategoryDifficultyMatrix, generateExamSelection } from "@/lib/exam/generator";
import type { QuestionForGeneration } from "@/lib/exam/types";

function makeQuestions(counts: Array<[string, DifficultyCode, number]>, active = true): QuestionForGeneration[] {
  return counts.flatMap(([category, difficulty, count]) =>
    Array.from({ length: count }, (_, index) => ({
      id: `${category}-${difficulty}-${index}`,
      category,
      difficulty,
      active
    }))
  );
}

describe("exam generator", () => {
  it("respeita total, categoria, dificuldade e não repete questão", () => {
    const [categoryA, categoryB] = CANONICAL_CATEGORIES;
    const questions = makeQuestions([
      [categoryA, "EASY", 2],
      [categoryA, "MEDIUM", 2],
      [categoryB, "MEDIUM", 2],
      [categoryB, "HARD", 2]
    ]);
    const plan = {
      questionCount: 4,
      categoryDistribution: { [categoryA]: 2, [categoryB]: 2 },
      difficultyDistribution: { EASY: 1, MEDIUM: 2, HARD: 1 }
    };
    const selection = generateExamSelection(plan, questions);
    expect(selection.report.problems).toHaveLength(0);
    expect(selection.questionIds).toHaveLength(4);
    expect(new Set(selection.questionIds).size).toBe(4);
  });

  it("falha de forma explicativa quando a distribuição é impossível", () => {
    const category = CANONICAL_CATEGORIES[0];
    const questions = makeQuestions([[category, "EASY", 1]]);
    const result = allocateCategoryDifficultyMatrix(
      {
        questionCount: 2,
        categoryDistribution: { [category]: 2 },
        difficultyDistribution: { EASY: 2, MEDIUM: 0, HARD: 0 }
      },
      questions
    );
    expect(result.matrix).toBeNull();
    expect(result.report.problems.some((problem) => problem.code === "INSUFFICIENT_CATEGORY")).toBe(true);
  });

  it("não seleciona questões inativas", () => {
    const category = CANONICAL_CATEGORIES[0];
    const inactive = makeQuestions([[category, "EASY", 3]], false);
    const selection = generateExamSelection(
      {
        questionCount: 1,
        categoryDistribution: { [category]: 1 },
        difficultyDistribution: { EASY: 1, MEDIUM: 0, HARD: 0 }
      },
      inactive
    );
    expect(selection.questionIds).toHaveLength(0);
    expect(selection.report.problems.length).toBeGreaterThan(0);
  });
});
