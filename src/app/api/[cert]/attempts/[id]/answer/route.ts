import { withCert } from "@/lib/cert-context";
import { AttemptStatus } from "@prisma/client";
import { splitIds } from "@/lib/attempts/choices";
import { prisma } from "@/lib/prisma";
import { jsonError } from "@/lib/exam/service";

async function POST_handler(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = (await request.json()) as { attemptQuestionId?: string; optionIdSnapshot?: string; optionLabel?: string };
  if (!body.attemptQuestionId || body.optionIdSnapshot === undefined || body.optionLabel === undefined) return jsonError("Resposta incompleta.", 422);

  const attemptQuestion = await prisma.examAttemptQuestion.findUnique({
    where: { id: body.attemptQuestionId },
    include: { attempt: true }
  });
  if (!attemptQuestion || attemptQuestion.attemptId !== id) return jsonError("Questão da tentativa não encontrada.", 404);
  if (attemptQuestion.attempt.status !== AttemptStatus.IN_PROGRESS) return jsonError("Tentativa finalizada não pode ser alterada.", 409);
  if (attemptQuestion.attempt.pausedAt) return jsonError("Retome o simulado antes de alterar respostas.", 409);

  if (body.optionIdSnapshot === "") {
    await prisma.examAnswer.deleteMany({ where: { attemptQuestionId: attemptQuestion.id } });
    await prisma.examAttemptQuestion.update({ where: { id: attemptQuestion.id }, data: { answeredAt: null } });
    return Response.json({ answer: null });
  }

  const snapshot = attemptQuestion.snapshotJson as { options?: Array<{ id: string; label: string }> };
  const ids = splitIds(body.optionIdSnapshot);
  const labels = splitIds(body.optionLabel);
  const expectedLabels = ids.map((id) => snapshot.options?.find((option) => option.id === id)?.label);
  if (ids.length === 0 || expectedLabels.some((label) => !label) || [...(expectedLabels as string[])].sort().join(",") !== [...labels].sort().join(",")) {
    return jsonError("Alternativa não pertence ao snapshot desta tentativa.", 422);
  }

  const answer = await prisma.examAnswer.upsert({
    where: { attemptQuestionId: attemptQuestion.id },
    update: { optionIdSnapshot: body.optionIdSnapshot, optionLabel: body.optionLabel, answeredAt: new Date() },
    create: { attemptQuestionId: attemptQuestion.id, optionIdSnapshot: body.optionIdSnapshot, optionLabel: body.optionLabel }
  });
  await prisma.examAttemptQuestion.update({ where: { id: attemptQuestion.id }, data: { answeredAt: answer.answeredAt } });
  return Response.json({ answer });
}

export const POST = withCert(POST_handler);
