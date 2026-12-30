import {
  mapTopicToCategory,
  normalizeDifficulty,
  type DifficultyCode
} from "@/lib/questions/categories";
import type {
  ImportIssue,
  ImportReport,
  MarkdownImportResult,
  OptionLabel,
  ParsedOption,
  ParsedQuestion
} from "@/lib/importer/types";

const OPTION_LABELS: OptionLabel[] = ["A", "B", "C", "D"];

interface RawCommentary {
  correctLabel: OptionLabel | null;
  difficultyOriginal: string | null;
  difficulty: DifficultyCode | null;
  topicOriginal: string | null;
  confidence: string | null;
  explanation: string | null;
  optionExplanations: Partial<Record<OptionLabel, string>>;
  trap: string | null;
  examNotes: string | null;
  sources: string | null;
  raw: string;
}

function cleanText(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function stripMarkdownBreaks(text: string) {
  return cleanText(text.replace(/ {2,}$/gm, ""));
}

function readSection(markdown: string, startHeading: string, endHeading?: RegExp) {
  const startIndex = markdown.search(new RegExp(`^${startHeading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m"));
  if (startIndex < 0) return "";
  const afterStart = markdown.slice(startIndex).replace(new RegExp(`^${startHeading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\n?`, "m"), "");
  if (!endHeading) return afterStart;
  const endIndex = afterStart.search(endHeading);
  return endIndex >= 0 ? afterStart.slice(0, endIndex) : afterStart;
}

function splitNumberedBlocks(section: string, headingRegex: RegExp) {
  const matches = [...section.matchAll(headingRegex)];
  return matches.map((match, index) => {
    const start = (match.index ?? 0) + match[0].length;
    const end = index + 1 < matches.length ? matches[index + 1].index ?? section.length : section.length;
    return {
      number: Number(match[1]),
      body: stripMarkdownBreaks(section.slice(start, end))
    };
  });
}

function parseQuestionBlock(number: number, body: string): Pick<ParsedQuestion, "externalNumber" | "statement" | "options"> {
  const optionMatches = [...body.matchAll(/^([A-D])\)\s+/gm)];
  const options: ParsedOption[] = optionMatches.map((match, index) => {
    const label = match[1] as OptionLabel;
    const start = (match.index ?? 0) + match[0].length;
    const end = index + 1 < optionMatches.length ? optionMatches[index + 1].index ?? body.length : body.length;
    return {
      label,
      text: stripMarkdownBreaks(body.slice(start, end))
    };
  });
  const statementEnd = optionMatches[0]?.index ?? body.length;
  return {
    externalNumber: number,
    statement: stripMarkdownBreaks(body.slice(0, statementEnd)),
    options
  };
}

function parseSummarizedAnswers(section: string) {
  const map = new Map<number, OptionLabel>();
  for (const match of section.matchAll(/^(\d+)\.\s*([A-D])\b/gm)) {
    map.set(Number(match[1]), match[2] as OptionLabel);
  }
  return map;
}

function readField(body: string, label: string) {
  const match = body.match(new RegExp(`^${label}:\\s*(.+)$`, "im"));
  return match?.[1]?.trim() ?? null;
}

function appendText(current: string | undefined, addition: string) {
  const cleaned = addition.trim();
  if (!cleaned) return current;
  return current ? `${current}\n\n${cleaned}` : cleaned;
}

function parseCommentaryBlock(body: string): RawCommentary {
  const paragraphs = body
    .split(/\n{2,}/)
    .map((paragraph) => stripMarkdownBreaks(paragraph))
    .filter(Boolean);

  const correctText = readField(body, "Resposta correta");
  const difficultyOriginal = readField(body, "Dificuldade");
  const topicOriginal = readField(body, "Tema");
  const commentary: RawCommentary = {
    correctLabel: correctText && /^[A-D]$/.test(correctText) ? (correctText as OptionLabel) : null,
    difficultyOriginal,
    difficulty: normalizeDifficulty(difficultyOriginal),
    topicOriginal,
    confidence: readField(body, "Confiança"),
    explanation: null,
    optionExplanations: {},
    trap: null,
    examNotes: null,
    sources: null,
    raw: stripMarkdownBreaks(body)
  };

  for (const paragraph of paragraphs) {
    if (/^Resposta correta:/i.test(paragraph) || /^Dificuldade:/i.test(paragraph) || /^Tema:/i.test(paragraph) || /^Confiança:/i.test(paragraph)) {
      continue;
    }

    if (/^Explicação:/i.test(paragraph)) {
      commentary.explanation = appendText(commentary.explanation ?? undefined, paragraph.replace(/^Explicação:\s*/i, "")) ?? null;
      continue;
    }

    if (/^Pegadinha/i.test(paragraph)) {
      commentary.trap = appendText(commentary.trap ?? undefined, paragraph.replace(/^Pegadinha(?: da questão| importante para prova)?\s*:\s*/i, "")) ?? null;
      continue;
    }

    if (/^(O que preciso saber|Observa[cç][aã]o|Observa[cç][oõ]es)/i.test(paragraph)) {
      commentary.examNotes =
        appendText(
          commentary.examNotes ?? undefined,
          paragraph.replace(/^(O que preciso saber(?: para a prova)?|Observa[cç][aã]o(?: importante)?|Observa[cç][oõ]es)\s*:\s*/i, "")
        ) ?? null;
      continue;
    }

    if (/^Fonte principal:/i.test(paragraph) || /^Fontes?:/i.test(paragraph)) {
      commentary.sources = appendText(commentary.sources ?? undefined, paragraph.replace(/^Fonte principal:\s*/i, "").replace(/^Fontes?:\s*/i, "")) ?? null;
      continue;
    }

    const whyMatch = paragraph.match(/^Por que\s+([A-D])\s+(.+)$/i);
    if (whyMatch) {
      const label = whyMatch[1].toUpperCase() as OptionLabel;
      commentary.optionExplanations[label] = appendText(commentary.optionExplanations[label], whyMatch[2]);
      continue;
    }

    const directMatch = paragraph.match(/^([A-D])(?:\)|\s+)(.+)$/);
    if (directMatch) {
      const label = directMatch[1] as OptionLabel;
      commentary.optionExplanations[label] = appendText(commentary.optionExplanations[label], directMatch[2]);
    }
  }

  return commentary;
}

function countBy<T extends string>(items: T[]) {
  return items.reduce<Record<string, number>>((acc, item) => {
    acc[item] = (acc[item] ?? 0) + 1;
    return acc;
  }, {});
}

export function buildImportReport(questions: ParsedQuestion[]): ImportReport {
  const issues: ImportIssue[] = [];
  const missingCategory: number[] = [];
  const missingDifficulty: number[] = [];
  const missingCorrectAnswer: number[] = [];
  const wrongOptionCount: Array<{ questionNumber: number; optionCount: number }> = [];
  const summarizedCommentedMismatches: ImportReport["summarizedCommentedMismatches"] = [];

  if (questions.length !== 100) {
    issues.push({
      severity: "error",
      code: "QUESTION_COUNT",
      message: `Esperadas 100 questões, encontradas ${questions.length}.`
    });
  }

  for (const question of questions) {
    if (!question.categoryRecognized) {
      missingCategory.push(question.externalNumber);
      issues.push({
        severity: "warning",
        questionNumber: question.externalNumber,
        code: "UNRECOGNIZED_CATEGORY",
        message: `Tema "${question.topicOriginal ?? ""}" não foi reconhecido pela camada de mapeamento.`
      });
    }
    if (!question.difficulty) {
      missingDifficulty.push(question.externalNumber);
      issues.push({
        severity: "error",
        questionNumber: question.externalNumber,
        code: "MISSING_DIFFICULTY",
        message: "Questão sem dificuldade normalizada."
      });
    }
    if (!question.correctLabel) {
      missingCorrectAnswer.push(question.externalNumber);
      issues.push({
        severity: "error",
        questionNumber: question.externalNumber,
        code: "MISSING_CORRECT_ANSWER",
        message: "Questão sem resposta correta."
      });
    }
    if (question.options.length !== 4 || OPTION_LABELS.some((label) => !question.options.some((option) => option.label === label))) {
      wrongOptionCount.push({ questionNumber: question.externalNumber, optionCount: question.options.length });
      issues.push({
        severity: "error",
        questionNumber: question.externalNumber,
        code: "OPTION_COUNT",
        message: `Questão possui ${question.options.length} alternativas; esperado A, B, C e D.`
      });
    }
    if (question.summarizedCorrectLabel !== question.commentedCorrectLabel) {
      summarizedCommentedMismatches.push({
        questionNumber: question.externalNumber,
        summarized: question.summarizedCorrectLabel,
        commented: question.commentedCorrectLabel
      });
      issues.push({
        severity: "error",
        questionNumber: question.externalNumber,
        code: "ANSWER_MISMATCH",
        message: `Gabarito resumido (${question.summarizedCorrectLabel ?? "ausente"}) diverge do comentado (${question.commentedCorrectLabel ?? "ausente"}).`
      });
    }
  }

  return {
    totalQuestions: questions.length,
    validQuestionCount: questions.filter(
      (question) => question.options.length === 4 && question.correctLabel && question.difficulty && question.summarizedCorrectLabel === question.commentedCorrectLabel
    ).length,
    byCategory: countBy(questions.map((question) => question.category)),
    byTopic: countBy(questions.map((question) => question.topicOriginal ?? question.topic)),
    byDifficulty: countBy(questions.map((question) => question.difficulty ?? "UNKNOWN")),
    missingCategory,
    missingDifficulty,
    missingCorrectAnswer,
    wrongOptionCount,
    summarizedCommentedMismatches,
    issues
  };
}

export function parseMarkdownQuestionBank(markdown: string): MarkdownImportResult {
  const normalized = cleanText(markdown);
  const questionsSection = readSection(normalized, "## Questões", /^# Gabarito resumido\s*$/m);
  const summarizedSection = readSection(normalized, "# Gabarito resumido", /^# Gabarito comentado\s*$/m);
  const commentarySection = readSection(normalized, "# Gabarito comentado", /^# Análise geral do simulado\s*$/m);

  const rawQuestions = splitNumberedBlocks(questionsSection, /^### Questão\s+(\d+)\s*$/gm);
  const summarizedAnswers = parseSummarizedAnswers(summarizedSection);
  const rawCommentaries = new Map(
    splitNumberedBlocks(commentarySection, /^## Questão\s+(\d+)\s*$/gm).map((block) => [block.number, parseCommentaryBlock(block.body)])
  );

  const questions: ParsedQuestion[] = rawQuestions.map((block) => {
    const base = parseQuestionBlock(block.number, block.body);
    const commentary = rawCommentaries.get(block.number);
    const topicOriginal = commentary?.topicOriginal ?? null;
    const categoryMapping = mapTopicToCategory(topicOriginal);
    const summarizedCorrectLabel = summarizedAnswers.get(block.number) ?? null;
    const commentedCorrectLabel = commentary?.correctLabel ?? null;
    const correctLabel = summarizedCorrectLabel === commentedCorrectLabel ? summarizedCorrectLabel : commentedCorrectLabel ?? summarizedCorrectLabel;
    const optionExplanations = commentary?.optionExplanations ?? {};

    return {
      ...base,
      options: base.options.map((option) => ({
        ...option,
        explanation: optionExplanations[option.label]
      })),
      correctLabel: correctLabel ?? null,
      summarizedCorrectLabel,
      commentedCorrectLabel,
      category: categoryMapping.category,
      categoryRecognized: categoryMapping.recognized,
      categoryMappingReason: categoryMapping.reason,
      topic: topicOriginal ?? "Sem tema",
      topicOriginal,
      difficulty: commentary?.difficulty ?? null,
      difficultyOriginal: commentary?.difficultyOriginal ?? null,
      confidence: commentary?.confidence ?? null,
      explanation: commentary?.explanation ?? null,
      optionExplanations,
      trap: commentary?.trap ?? null,
      examNotes: commentary?.examNotes ?? null,
      sources: commentary?.sources ?? null,
    };
  });

  return {
    questions,
    report: buildImportReport(questions)
  };
}
