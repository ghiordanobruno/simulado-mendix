import { withCert } from "@/lib/cert-context";
import { prisma } from "@/lib/prisma";
import { persistQuestionInput } from "@/lib/questions/json";
import { questionInputSchema } from "@/lib/questions/validation";
import { jsonError } from "@/lib/exam/service";

async function GET_handler(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const question = await prisma.question.findUnique({ where: { id }, include: { options: true } });
  if (!question) return jsonError("Questão não encontrada.", 404);
  return Response.json({ question });
}

async function PUT_handler(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json();
  const parsed = questionInputSchema.safeParse(body);
  if (!parsed.success) return jsonError("Questão inválida.", 422, parsed.error.flatten());
  const exists = await prisma.question.findUnique({ where: { id }, select: { id: true } });
  if (!exists) return jsonError("Questão não encontrada.", 404);
  try {
    const question = await prisma.$transaction((tx) => persistQuestionInput(tx, parsed.data, id));
    return Response.json({ question });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Falha ao atualizar questão.", 400);
  }
}

async function DELETE_handler(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  await prisma.question.delete({ where: { id } });
  return Response.json({ ok: true });
}

export const GET = withCert(GET_handler);
export const PUT = withCert(PUT_handler);
export const DELETE = withCert(DELETE_handler);
