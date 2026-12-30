import { withCert } from "@/lib/cert-context";
import { buildPlanFromRequest, createAttemptFromPlan, jsonError } from "@/lib/exam/service";

async function POST_handler(request: Request) {
  try {
    const plan = await buildPlanFromRequest(await request.json());
    const attempt = await createAttemptFromPlan(plan);
    if (!attempt.ok) return jsonError("Não foi possível montar o simulado com a configuração solicitada.", 422, attempt.report);
    return Response.json({ attemptId: attempt.attemptId, report: attempt.report });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Falha ao gerar simulado.", 400);
  }
}

export const POST = withCert(POST_handler);
