import { withCert } from "@/lib/cert-context";
import { AttemptStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

async function GET_handler() {
  const attempt = await prisma.examAttempt.findFirst({
    where: { status: AttemptStatus.IN_PROGRESS },
    orderBy: { startedAt: "desc" },
    include: { _count: { select: { questions: true } } }
  });
  return Response.json({ attempt });
}

export const GET = withCert(GET_handler);
