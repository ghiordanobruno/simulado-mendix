import { withCert } from "@/lib/cert-context";
import { prisma } from "@/lib/prisma";
import { parseQuestionBankImport, persistQuestionInput } from "@/lib/questions/json";
import { jsonError } from "@/lib/exam/service";

async function POST_handler(request: Request) {
  const body = await request.json();
  const parsed = parseQuestionBankImport(body);
  if (!parsed.ok) return jsonError("Importação JSON inválida. Nenhuma alteração foi aplicada.", 422, parsed.errors);

  try {
    const result = await prisma.$transaction(async (tx) => {
      const imported: string[] = [];
      for (const questionInput of parsed.data.questions) {
        const existing = questionInput.externalNumber
          ? await tx.question.findUnique({ where: { externalNumber: questionInput.externalNumber }, select: { id: true } })
          : null;
        const question = await persistQuestionInput(tx, questionInput, existing?.id);
        imported.push(question.id);
      }
      return imported;
    });
    return Response.json({ imported: result.length });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Falha na importação. Nenhuma alteração foi aplicada.", 400);
  }
}

export const POST = withCert(POST_handler);
