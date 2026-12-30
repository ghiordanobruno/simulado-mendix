import { PercentBarChart, ProgressLineChart } from "@/components/Charts";
import { StatCard } from "@/components/StatCard";
import { formatDuration } from "@/lib/attempts/scoring";
import { getAnalytics } from "@/lib/analytics/queries";
import { runWithCert } from "@/lib/cert-context";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage({ params }: { params: Promise<{ cert: string }> }) {
  const { cert } = await params;
  const analytics = await runWithCert(cert, getAnalytics);
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Desempenho</h1>
          <p className="page-subtitle">Estatísticas acumuladas com tamanho de amostra visível.</p>
        </div>
      </div>
      <div className="grid grid-4">
        <StatCard label="Questões respondidas" value={analytics.totalAnswered} />
        <StatCard label="Simulados" value={analytics.attemptCount} />
        <StatCard label="Média geral" value={analytics.averagePercent == null ? "Sem dados" : `${analytics.averagePercent.toFixed(1)}%`} />
        <StatCard label="Tempo típico por questão" value={analytics.medianSecondsPerQuestion == null ? "Sem dados" : formatDuration(analytics.medianSecondsPerQuestion)} detail="Mediana entre simulados" />
      </div>

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2>Evolução ao longo do tempo</h2>
          {analytics.progression.length ? <ProgressLineChart values={analytics.progression} /> : <p className="muted">Finalize simulados para acompanhar evolução.</p>}
        </div>
        <div className="card">
          <h2>Por dificuldade</h2>
          {analytics.byDifficulty.length ? <PercentBarChart data={analytics.byDifficulty} /> : <p className="muted">Sem dados.</p>}
        </div>
      </div>

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2>Por categoria</h2>
          {analytics.byCategory.length ? <PercentBarChart data={analytics.byCategory} /> : <p className="muted">Sem dados.</p>}
        </div>
        <div className="card">
          <h2>Temas</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tema</th>
                  <th>Aproveitamento</th>
                  <th>Amostra</th>
                </tr>
              </thead>
              <tbody>
                {analytics.byTopic.slice(0, 20).map((row) => (
                  <tr key={row.name}>
                    <td>{row.name}</td>
                    <td>{row.percent.toFixed(1)}%</td>
                    <td>
                      {row.total} respostas {row.sampleInsufficient ? <span className="pill warning">Amostra insuficiente</span> : null}
                    </td>
                  </tr>
                ))}
                {!analytics.byTopic.length ? (
                  <tr>
                    <td colSpan={3} className="muted">Sem dados.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
