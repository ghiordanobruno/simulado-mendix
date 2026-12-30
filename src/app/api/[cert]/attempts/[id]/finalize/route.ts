import { withCert } from "@/lib/cert-context";
import { finalizeAttempt, jsonError } from "@/lib/exam/service";

async function POST_handler(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const attempt = await finalizeAttempt(id);
    return Response.json({ attempt });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Falha ao finalizar tentativa.", 400);
  }
}

export const POST = withCert(POST_handler);
