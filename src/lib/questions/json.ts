import { splitIds, joinIds } from "@/lib/attempts/choices";
import { currentCertConfig } from "@/lib/cert-context";
import { Prisma, type Question, type QuestionOption } from "@prisma/client";
import { correctLabelsOf, questionBankExportSchema, type OptionLabel, type QuestionBankExport, type QuestionInput } from "@/lib/questions/validation";

export function questionToInput(question: Question & { options: QuestionOption[] }): QuestionInput {
  const correctIds = splitIds(question.correctOptionId);
  const correctLabels = question.options.filter((option) => correctIds.includes(option.id)).map((option) => option.label as OptionLabel).sort();
  return {
    externalNumber: question.externalNumber,
    statement: question.statement,
    statementHtml: question.statementHtml,
    category: question.category as QuestionInput["category"],
    topic: question.topic,
    topicOriginal: question.topicOriginal,
    difficulty: question.difficulty,
    difficultyOriginal: question.difficultyOriginal,
    confidence: question.confidence,
    explanation: question.explanation,
    trap: question.trap,
    examNotes: question.examNotes,
    sources: question.sources,
    active: question.active,
    correctOptionLabels: correctLabels.length ? correctLabels : ["A"],
    options: question.options
      .slice()
      .sort((left, right) => left.label.localeCompare(right.label))
      .map((option) => ({
        label: option.label as OptionLabel,
        text: option.text,
        explanation: option.explanation
      }))
  };
}

export function buildQuestionBankExport(questions: Array<Question & { options: QuestionOption[] }>): QuestionBankExport {
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    questions: questions.map(questionToInput)
  };
}

export function parseQuestionBankImport(input: unknown) {
  const parsed = questionBankExportSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      errors: parsed.error.issues.map((issue) => `${issue.path.join(".") || "arquivo"}: ${issue.message}`)
    };
  }
  return { ok: true as const, data: parsed.data };
}

export async function persistQuestionInput(tx: Prisma.TransactionClient, input: QuestionInput, existingId?: string) {
  if (!currentCertConfig().categories.includes(input.category)) throw new Error(`Categoria inválida para esta certificação: ${input.category}`);
  const data = {
    externalNumber: input.externalNumber ?? undefined,
    statement: input.statement,
    statementHtml: input.statementHtml ?? undefined,
    category: input.category,
    topic: input.topic,
    topicOriginal: input.topicOriginal || input.topic,
    difficulty: input.difficulty,
    difficultyOriginal: input.difficultyOriginal || input.difficulty,
    confidence: input.confidence || null,
    explanation: input.explanation || null,
    trap: input.trap || null,
    examNotes: input.examNotes || null,
    sources: input.sources || null,
    active: input.active ?? true,
  };

  const question = existingId
    ? await tx.question.update({ where: { id: existingId }, data })
    : await tx.question.create({ data });

  if (existingId) {
    await tx.questionOption.deleteMany({ where: { questionId: question.id } });
  }

  const options = await Promise.all(
    input.options.map((option) =>
      tx.questionOption.create({
        data: {
          questionId: question.id,
          label: option.label,
          text: option.text,
          explanation: option.explanation || null
        }
      })
    )
  );
  const wanted = correctLabelsOf(input);
  const correctOptions = options.filter((option) => wanted.includes(option.label as OptionLabel));
  if (correctOptions.length === 0 || correctOptions.length !== wanted.length) throw new Error("Alternativa correta inválida.");

  return tx.question.update({
    where: { id: question.id },
    data: { correctOptionId: joinIds(correctOptions.map((option) => option.id)) },
    include: { options: true }
  });
}
