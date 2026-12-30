// Importa/atualiza data/<cert>-questions.json no banco da certificação (upsert por externalNumber).
// Uso: tsx scripts/seed-questions.ts intermediate|advanced
import fs from "node:fs/promises";
import path from "node:path";
import { runWithCert } from "../src/lib/cert-context";
import { isCertKey } from "../src/lib/certs";
import { parseQuestionBankImport, persistQuestionInput } from "../src/lib/questions/json";
import { prismaFor } from "../src/lib/prisma";

async function main() {
  const cert = process.argv[2];
  if (!cert || !isCertKey(cert)) throw new Error("Informe a certificação: intermediate ou advanced.");
  const file = path.resolve("data", `${cert}-questions.json`);
  const parsed = parseQuestionBankImport(JSON.parse(await fs.readFile(file, "utf8")));
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  const prisma = prismaFor(cert);
  await runWithCert(cert, () =>
    prisma.$transaction(
      async (tx) => {
        for (const input of parsed.data.questions) {
          const existing = input.externalNumber
            ? await tx.question.findUnique({ where: { externalNumber: input.externalNumber }, select: { id: true } })
            : null;
          await persistQuestionInput(tx, input, existing?.id);
        }
      },
      { maxWait: 10_000, timeout: 300_000 }
    )
  );
  console.log(`${parsed.data.questions.length} questões (${cert}) importadas/atualizadas.`);
  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
