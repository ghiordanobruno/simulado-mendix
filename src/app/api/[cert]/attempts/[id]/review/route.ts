import { withCert } from "@/lib/cert-context";
import { AttemptStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { jsonError } from "@/lib/exam/service";

async function POST_handler(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = (await request.json()) as { attemptQuestionId?: string; markedForReview?: boolean };
  if (!body.attemptQuestionId) return jsonError("Questão da tentativa ausente.", 422);
  const attemptQuestion = await prisma.examAttemptQuestion.findUnique({ where: { id: body.attemptQuestionId }, include: { attempt: true } });
  if (!attemptQuestion || attemptQuestion.attemptId !== id) return jsonError("Questão da tentativa não encontrada.", 404);
  if (attemptQuestion.attempt.status !== AttemptStatus.IN_PROGRESS) return jsonError("Tentativa finalizada não pode ser alterada.", 409);
  if (attemptQuestion.attempt.pausedAt) return jsonError("Retome o simulado antes de marcar revisão.", 409);
  const updated = await prisma.examAttemptQuestion.update({
    where: { id: attemptQuestion.id },
    data: { markedForReview: Boolean(body.markedForReview) }
  });
  return Response.json({ attemptQuestion: updated });
}

export const POST = withCert(POST_handler);
