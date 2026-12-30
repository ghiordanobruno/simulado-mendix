import fs from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { parseMarkdownQuestionBank } from "../src/lib/importer/markdown";
import { persistMarkdownImport } from "../src/lib/db/seed";

const prisma = new PrismaClient();

function printReport(report: ReturnType<typeof parseMarkdownQuestionBank>["report"]) {
  console.log("Relatório de importação");
  console.log(`Questões: ${report.totalQuestions}`);
  console.log(`Válidas: ${report.validQuestionCount}`);
  console.log("Por categoria:", JSON.stringify(report.byCategory, null, 2));
  console.log("Por dificuldade:", JSON.stringify(report.byDifficulty, null, 2));
  console.log("Questões sem categoria reconhecida:", report.missingCategory.length ? report.missingCategory.join(", ") : "nenhuma");
  console.log("Questões sem dificuldade:", report.missingDifficulty.length ? report.missingDifficulty.join(", ") : "nenhuma");
  console.log("Questões sem resposta correta:", report.missingCorrectAnswer.length ? report.missingCorrectAnswer.join(", ") : "nenhuma");
  console.log("Questões com quantidade de alternativas inválida:", report.wrongOptionCount.length ? JSON.stringify(report.wrongOptionCount) : "nenhuma");
  console.log(
    "Divergências entre gabarito resumido e comentado:",
    report.summarizedCommentedMismatches.length ? JSON.stringify(report.summarizedCommentedMismatches, null, 2) : "nenhuma"
  );
  if (report.issues.length > 0) {
    console.log("Avisos/erros:");
    for (const issue of report.issues) {
      console.log(`- [${issue.severity}] ${issue.questionNumber ? `Q${issue.questionNumber} ` : ""}${issue.code}: ${issue.message}`);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const reset = args.includes("--reset");
  const fileArg = args.find((arg) => !arg.startsWith("--")) ?? "FonteInicial.md";
  const filePath = path.resolve(process.cwd(), fileArg);
  const markdown = await fs.readFile(filePath, "utf8");
  const result = parseMarkdownQuestionBank(markdown);

  printReport(result.report);
  await persistMarkdownImport(prisma, result, reset);
  console.log("Importação persistida com sucesso.");
}

main()
  .catch(async (error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
