import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const questions = await prisma.question.findMany({
    include: { options: true },
    orderBy: { externalNumber: "asc" }
  });
  const badOptions = questions.filter((question) => question.options.length !== 4);
  const missingCorrect = questions.filter((question) => !question.correctOptionId || !question.options.some((option) => option.id === question.correctOptionId));

  const byCategory = await prisma.question.groupBy({
    by: ["category"],
    _count: true
  });
  const byDifficulty = await prisma.question.groupBy({
    by: ["difficulty"],
    _count: true
  });

  console.log(`Questões: ${questions.length}`);
  console.log(`Alternativas por questão inválidas: ${badOptions.length}`);
  console.log(`Questões sem exatamente uma alternativa correta persistida: ${missingCorrect.length}`);
  console.log("Distribuição por categoria:", JSON.stringify(byCategory, null, 2));
  console.log("Distribuição por dificuldade:", JSON.stringify(byDifficulty, null, 2));

  if (questions.length === 0 || badOptions.length > 0 || missingCorrect.length > 0) {
    process.exitCode = 1;
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
