import { AttemptStatus } from "@prisma/client";
import { HistoryClient } from "@/components/HistoryClient";
import { runWithCert } from "@/lib/cert-context";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HistoryPage({ params }: { params: Promise<{ cert: string }> }) {
  const { cert } = await params;
  const attempts = await runWithCert(cert, () => prisma.examAttempt.findMany({
    where: { status: AttemptStatus.COMPLETED },
    orderBy: { completedAt: "desc" },
    select: {
      id: true,
      mode: true,
      completedAt: true,
      questionCount: true,
      scoreCorrect: true,
      scorePercent: true,
      elapsedSeconds: true,
      profile: { select: { name: true } }
    }
  }));
  return <HistoryClient initialAttempts={attempts.map((attempt) => ({ ...attempt, completedAt: (attempt.completedAt ?? new Date(0)).toISOString() }))} />;
}
