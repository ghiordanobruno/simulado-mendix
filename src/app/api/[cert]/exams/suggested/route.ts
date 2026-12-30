import { withCert } from "@/lib/cert-context";
import { ExamMode } from "@prisma/client";
import { allocateCategoryDifficultyMatrix } from "@/lib/exam/generator";
import { buildPlanFromRequest } from "@/lib/exam/service";
import { prisma } from "@/lib/prisma";

async function GET_handler(request: Request) {
  const { searchParams } = new URL(request.url);
  const total = Number(searchParams.get("total") ?? 40);
  const plan = await buildPlanFromRequest({ mode: ExamMode.SUGGESTED, questionCount: total });
  const questions = await prisma.question.findMany({ select: { id: true, category: true, difficulty: true, active: true } });
  const allocation = allocateCategoryDifficultyMatrix(plan.plan, questions);
  return Response.json({ ...plan, allocation: allocation.report });
}

export const GET = withCert(GET_handler);
