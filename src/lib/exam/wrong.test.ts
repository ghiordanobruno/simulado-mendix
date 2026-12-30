import { describe, expect, it } from "vitest";
import { selectLatestIncorrectQuestions, type WrongQuestionAttemptRow } from "@/lib/exam/wrong";

const baseQuestion = {
  category: "Domain model e data modeling",
  difficulty: "MEDIUM" as const,
  active: true
};

type RowOverrides = Omit<Partial<WrongQuestionAttemptRow>, "question"> & {
  questionId: string;
  answerLabel?: string | null;
  correctLabel?: string;
  day: number;
  question?: Partial<NonNullable<WrongQuestionAttemptRow["question"]>>;
};

function row(overrides: RowOverrides): WrongQuestionAttemptRow {
  const correctOptionId = overrides.correctLabel ?? "A";
  return {
    questionId: overrides.questionId,
    correctOptionId,
    answer: overrides.answerLabel === null ? null : { optionIdSnapshot: overrides.answerLabel ?? "B" },
    attempt: {
      completedAt: new Date(`2026-09-${String(overrides.day).padStart(2, "0")}T12:00:00.000Z`),
      startedAt: new Date(`2026-09-${String(overrides.day).padStart(2, "0")}T11:00:00.000Z`)
    },
    question: {
      ...baseQuestion,
      id: overrides.questionId,
      ...(overrides.question ?? {})
    }
  };
}

describe("wrong question selection", () => {
  it("mantém apenas questões cuja última tentativa finalizada foi incorreta", () => {
    const questions = selectLatestIncorrectQuestions([
      row({ questionId: "wrong-now", answerLabel: "B", correctLabel: "A", day: 20 }),
      row({ questionId: "fixed-later", answerLabel: "B", correctLabel: "A", day: 18 }),
      row({ questionId: "fixed-later", answerLabel: "A", correctLabel: "A", day: 21 }),
      row({ questionId: "unanswered-later", answerLabel: "B", correctLabel: "A", day: 19 }),
      row({ questionId: "unanswered-later", answerLabel: null, correctLabel: "A", day: 22 })
    ]);

    expect(questions.map((question) => question.id)).toEqual(["wrong-now"]);
  });

  it("ignora questões inativas", () => {
    const questions = selectLatestIncorrectQuestions([
      row({ questionId: "inactive", answerLabel: "B", correctLabel: "A", day: 20, question: { ...baseQuestion, active: false } })
    ]);

    expect(questions).toHaveLength(0);
  });
});
