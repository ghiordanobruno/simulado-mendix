import { withCert } from "@/lib/cert-context";
import { prisma } from "@/lib/prisma";
import { jsonError } from "@/lib/exam/service";

async function GET_handler(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const attempt = await prisma.examAttempt.findUnique({
    where: { id },
    include: {
      questions: {
        include: { answer: true },
        orderBy: { order: "asc" }
      },
      profile: true
    }
  });
  if (!attempt) return jsonError("Tentativa não encontrada.", 404);
  return Response.json({ attempt });
}

async function DELETE_handler(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const attempt = await prisma.examAttempt.findUnique({
    where: { id },
    select: { id: true }
  });

  if (!attempt) return jsonError("Tentativa não encontrada.", 404);

  await prisma.examAttempt.delete({ where: { id } });
  return Response.json({ ok: true });
}

export const GET = withCert(GET_handler);
export const DELETE = withCert(DELETE_handler);
