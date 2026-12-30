import { PrismaClient, Prisma, type Difficulty } from "@prisma/client";
import type { MarkdownImportResult, ParsedQuestion } from "@/lib/importer/types";

type PrismaExecutor = PrismaClient | Prisma.TransactionClient;

function assertImportCanBePersisted(result: MarkdownImportResult) {
  const errors = result.report.issues.filter((issue) => issue.severity === "error");
  if (errors.length > 0) {
    const preview = errors
      .slice(0, 20)
      .map((issue) => `Q${issue.questionNumber ?? "-"} ${issue.code}: ${issue.message}`)
      .join("\n");
    throw new Error(`Importação inválida. Corrija as divergências antes de persistir.\n${preview}`);
  }
}

async function clearImportedData(prisma: PrismaExecutor) {
  await prisma.examAnswer.deleteMany();
  await prisma.examAttemptQuestion.deleteMany();
  await prisma.examAttempt.deleteMany();
  await prisma.questionOption.deleteMany();
  await prisma.question.deleteMany();
}

async function createQuestion(prisma: PrismaExecutor, question: ParsedQuestion) {
  if (!question.difficulty || !question.correctLabel) {
    throw new Error(`Questão ${question.externalNumber} não possui dificuldade ou resposta correta.`);
  }

  const created = await prisma.question.create({
    data: {
      externalNumber: question.externalNumber,
      statement: question.statement,
      category: question.category,
      topic: question.topic,
      topicOriginal: question.topicOriginal,
      difficulty: question.difficulty as Difficulty,
      difficultyOriginal: question.difficultyOriginal,
      confidence: question.confidence,
      explanation: question.explanation,
      trap: question.trap,
      examNotes: question.examNotes,
      sources: question.sources,
      active: true,
      options: {
        create: question.options.map((option) => ({
          label: option.label,
          text: option.text,
          explanation: option.explanation
        }))
      }
    },
    include: {
      options: true
    }
  });

  const correctOption = created.options.find((option) => option.label === question.correctLabel);
  if (!correctOption) {
    throw new Error(`Questão ${question.externalNumber}: alternativa correta ${question.correctLabel} não foi encontrada.`);
  }

  await prisma.question.update({
    where: { id: created.id },
    data: { correctOptionId: correctOption.id }
  });
}

export async function persistMarkdownImport(prisma: PrismaClient, result: MarkdownImportResult, reset: boolean) {
  assertImportCanBePersisted(result);

  await prisma.$transaction(async (tx) => {
    if (reset) {
      await clearImportedData(tx);
    }

    for (const question of result.questions) {
      const existing = await tx.question.findUnique({
        where: { externalNumber: question.externalNumber },
        select: { id: true }
      });
      if (existing) {
        await tx.questionOption.deleteMany({ where: { questionId: existing.id } });
        await tx.question.delete({ where: { id: existing.id } });
      }
      await createQuestion(tx, question);
    }
  });
}
