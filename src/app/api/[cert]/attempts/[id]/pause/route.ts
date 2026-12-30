import { withCert } from "@/lib/cert-context";
import { AttemptStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { jsonError } from "@/lib/exam/service";

const attemptSelect = {
  id: true,
  status: true,
  startedAt: true,
  pausedAt: true,
  pausedDurationSeconds: true,
  durationLimitMinutes: true
} as const;

async function POST_handler(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = (await request.json()) as { paused?: boolean };
  if (typeof body.paused !== "boolean") return jsonError("Estado de pausa inválido.", 422);

  const attempt = await prisma.examAttempt.findUnique({
    where: { id },
    select: attemptSelect
  });

  if (!attempt) return jsonError("Tentativa não encontrada.", 404);
  if (attempt.status !== AttemptStatus.IN_PROGRESS) return jsonError("Apenas tentativas em andamento podem ser pausadas.", 409);

  if (body.paused) {
    if (attempt.pausedAt) return Response.json({ attempt });

    const updated = await prisma.examAttempt.update({
      where: { id },
      data: { pausedAt: new Date() },
      select: attemptSelect
    });
    return Response.json({ attempt: updated });
  }

  if (!attempt.pausedAt) return Response.json({ attempt });

  const now = new Date();
  const pausedSeconds = Math.max(0, Math.floor((now.getTime() - attempt.pausedAt.getTime()) / 1000));
  const updated = await prisma.examAttempt.update({
    where: { id },
    data: {
      pausedAt: null,
      pausedDurationSeconds: { increment: pausedSeconds }
    },
    select: attemptSelect
  });

  return Response.json({ attempt: updated });
}

export const POST = withCert(POST_handler);
