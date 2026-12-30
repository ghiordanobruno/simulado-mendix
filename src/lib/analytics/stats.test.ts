import { describe, expect, it } from "vitest";
import { aggregateAttemptQuestions, bucketToRows } from "@/lib/analytics/stats";

describe("analytics aggregation", () => {
  it("agrega por categoria, dificuldade, percentuais e amostra", () => {
    const aggregate = aggregateAttemptQuestions([
      { snapshotJson: { category: "A", topic: "T1", difficulty: "EASY" }, correctOptionId: "1", answer: { optionIdSnapshot: "1" } },
      { snapshotJson: { category: "A", topic: "T1", difficulty: "EASY" }, correctOptionId: "1", answer: { optionIdSnapshot: "2" } },
      { snapshotJson: { category: "B", topic: "T2", difficulty: "HARD" }, correctOptionId: "3", answer: null }
    ]);
    const rows = bucketToRows(aggregate.byCategory);
    expect(rows.find((row) => row.name === "A")?.percent).toBe(50);
    expect(rows.find((row) => row.name === "B")?.sampleInsufficient).toBe(true);
    expect(bucketToRows(aggregate.byDifficulty).find((row) => row.name === "EASY")?.total).toBe(2);
  });
});
