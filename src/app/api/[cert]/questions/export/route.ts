import { withCert } from "@/lib/cert-context";
import { prisma } from "@/lib/prisma";
import { buildQuestionBankExport } from "@/lib/questions/json";

async function GET_handler() {
  const questions = await prisma.question.findMany({
    include: { options: true },
    orderBy: [{ externalNumber: "asc" }, { createdAt: "asc" }]
  });
  return Response.json(buildQuestionBankExport(questions));
}

export const GET = withCert(GET_handler);
