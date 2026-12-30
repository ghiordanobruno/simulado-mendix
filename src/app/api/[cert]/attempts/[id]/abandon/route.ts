import { withCert } from "@/lib/cert-context";
import { AttemptStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { jsonError } from "@/lib/exam/service";

async function POST_handler(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const attempt = await prisma.examAttempt.findUnique({ where: { id } });
  if (!attempt) return jsonError("Tentativa não encontrada.", 404);
  if (attempt.status !== AttemptStatus.IN_PROGRESS) return jsonError("Apenas tentativas em andamento podem ser abandonadas.", 409);
  await prisma.examAttempt.update({ where: { id }, data: { status: AttemptStatus.ABANDONED, abandonedAt: new Date() } });
  return Response.json({ ok: true });
}

export const POST = withCert(POST_handler);
