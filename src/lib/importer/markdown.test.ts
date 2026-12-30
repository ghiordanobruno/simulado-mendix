import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { parseMarkdownQuestionBank } from "@/lib/importer/markdown";

describe("parseMarkdownQuestionBank", () => {
  const markdown = fs.readFileSync("FonteInicial.md", "utf8");
  const result = parseMarkdownQuestionBank(markdown);

  it("identifica as 100 questões", () => {
    expect(result.report.totalQuestions).toBe(100);
    expect(result.report.validQuestionCount).toBe(100);
  });

  it("extrai quatro alternativas e resposta correta", () => {
    expect(result.questions.every((question) => question.options.length === 4)).toBe(true);
    expect(result.questions.every((question) => question.correctLabel)).toBe(true);
  });

  it("cruza gabarito resumido e comentado sem divergências", () => {
    expect(result.report.summarizedCommentedMismatches).toHaveLength(0);
    expect(result.report.issues.filter((issue) => issue.severity === "error")).toHaveLength(0);
  });

  it("extrai dificuldade, tema e metadados comentados", () => {
    const first = result.questions[0];
    expect(first.difficulty).toBe("MEDIUM");
    expect(first.topicOriginal).toBe("Version Control - Conflicts");
    expect(first.explanation).toContain("conflito");
    expect(first.optionExplanations.C).toBeTruthy();
    expect(first.sources).toBeTruthy();
  });
});
