// Exporta as questões dos bancos locais (estado atual, inclusive desativadas) para data/.
// Tentativas e histórico não são exportados. Uso: pnpm export:questions
import fs from "node:fs/promises";
import path from "node:path";
import { CERT_KEYS } from "../src/lib/certs";
import { buildQuestionBankExport, parseQuestionBankImport } from "../src/lib/questions/json";
import { prismaFor } from "../src/lib/prisma";

async function main() {
  for (const cert of CERT_KEYS) {
    const prisma = prismaFor(cert);
    const questions = await prisma.question.findMany({ include: { options: true }, orderBy: { externalNumber: "asc" } });
    const bank = buildQuestionBankExport(questions);
    const checked = parseQuestionBankImport(bank);
    if (!checked.ok) throw new Error(`${cert}: ${checked.errors.slice(0, 10).join("\n")}`);
    const missing = questions.filter((q) => q.externalNumber === null).length;
    if (missing) throw new Error(`${cert}: ${missing} questões sem externalNumber (a reimportação as duplicaria).`);
    await fs.writeFile(path.resolve("data", `${cert}-questions.json`), JSON.stringify(bank, null, 1), "utf8");
    console.log(`${cert}: ${questions.length} questões (${questions.filter((q) => q.active).length} ativas)`);
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
