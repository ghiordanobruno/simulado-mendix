import { describe, expect, it } from "vitest";
import { calculateScore } from "@/lib/attempts/scoring";

describe("calculateScore", () => {
  it("calcula corretas, incorretas, sem resposta e percentual", () => {
    const score = calculateScore([
      { correctOptionId: "a", answer: { optionIdSnapshot: "a", optionLabel: "A" } },
      { correctOptionId: "b", answer: { optionIdSnapshot: "c", optionLabel: "C" } },
      { correctOptionId: "d", answer: null }
    ]);
    expect(score.correct).toBe(1);
    expect(score.incorrect).toBe(1);
    expect(score.unanswered).toBe(1);
    expect(score.percent).toBeCloseTo(100 / 3);
  });
});
