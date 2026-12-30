import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardList } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { PercentBarChart } from "@/components/Charts";
import { runWithCert } from "@/lib/cert-context";
import { getOverview } from "@/lib/analytics/queries";

export const dynamic = "force-dynamic";

export default async function HomePage({ params }: { params: Promise<{ cert: string }> }) {
  const { cert } = await params;
  const base = `/${cert}`;
  const { activeQuestions, totalQuestions, inProgressAttempt, analytics, reviewCategories } = await runWithCert(cert, getOverview);
  const last = analytics.progression.at(-1);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Preparação Mendix {cert === "advanced" ? "Advanced" : "Intermediate"}</h1>
          <p className="page-subtitle">Banco local, simulados persistentes, correção comentada e estatísticas acumuladas.</p>
        </div>
        <div className="toolbar">
          <Link className="button primary" href={`${base}/exams/new`}>
            <ClipboardList size={18} aria-hidden /> Novo simulado
          </Link>
          <Link className="button" href={`${base}/questions`}>
            <BookOpen size={18} aria-hidden /> Banco de questões
          </Link>
        </div>
      </div>

      {inProgressAttempt ? (
        <div className="success-box" style={{ marginBottom: 16 }}>
          Há um simulado em andamento com {inProgressAttempt.questionCount} questões.
          <Link href={`${base}/attempts/${inProgressAttempt.id}`} style={{ marginLeft: 10, fontWeight: 800 }}>
            Continuar <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      ) : null}

      <div className="grid grid-4">
        <StatCard label="Questões disponíveis" value={activeQuestions} detail={`${totalQuestions} no banco`} />
        <StatCard label="Simulados realizados" value={analytics.attemptCount} />
        <StatCard label="Média geral" value={analytics.averagePercent == null ? "Sem dados" : `${analytics.averagePercent.toFixed(1)}%`} />
        <StatCard label="Último simulado" value={last == null ? "Sem tentativas" : `${last.toFixed(1)}%`} />
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h2>Prioridade de revisão</h2>
        {reviewCategories.length ? (
          <PercentBarChart data={reviewCategories} />
        ) : (
          <p className="muted">Finalize simulados para gerar recomendações. Veja mais em Desempenho.</p>
        )}
      </div>
    </div>
  );
}
