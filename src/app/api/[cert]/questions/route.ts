import { withCert } from "@/lib/cert-context";
import { Difficulty, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { persistQuestionInput } from "@/lib/questions/json";
import { questionInputSchema } from "@/lib/questions/validation";
import { jsonError } from "@/lib/exam/service";

async function GET_handler(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim();
  const category = searchParams.get("category")?.trim();
  const difficulty = searchParams.get("difficulty")?.trim();
  const active = searchParams.get("active");

  const where: Prisma.QuestionWhereInput = {
    ...(category ? { category } : {}),
    ...(difficulty ? { difficulty: difficulty as Difficulty } : {}),
    ...(active === "true" ? { active: true } : active === "false" ? { active: false } : {}),
    ...(search
      ? {
          OR: [
            { statement: { contains: search } },
            { topic: { contains: search } },
            { explanation: { contains: search } },
            { options: { some: { text: { contains: search } } } }
          ]
        }
      : {})
  };

  const [questions, categories] = await Promise.all([
    prisma.question.findMany({
      where,
      include: { options: true },
      orderBy: [{ externalNumber: "asc" }, { createdAt: "asc" }]
    }),
    prisma.question.groupBy({ by: ["category"], _count: true, orderBy: { category: "asc" } })
  ]);

  return Response.json({ questions, categories });
}

async function POST_handler(request: Request) {
  const body = await request.json();
  const parsed = questionInputSchema.safeParse(body);
  if (!parsed.success) return jsonError("Questão inválida.", 422, parsed.error.flatten());

  try {
    const question = await prisma.$transaction((tx) => persistQuestionInput(tx, parsed.data));
    return Response.json({ question }, { status: 201 });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Falha ao criar questão.", 400);
  }
}

export const GET = withCert(GET_handler);
export const POST = withCert(POST_handler);
