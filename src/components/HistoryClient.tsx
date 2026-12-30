"use client";

import { useCert } from "@/components/CertProvider";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { formatDuration } from "@/lib/attempts/scoring";

interface AttemptRow {
  id: string;
  mode: string;
  completedAt: string;
  questionCount: number;
  scoreCorrect: number | null;
  scorePercent: number | null;
  elapsedSeconds: number | null;
  profile?: { name: string } | null;
}

const MODE_LABELS: Record<string, string> = {
  STANDARD: "Modelo padrão",
  CUSTOM: "Personalizado",
  SUGGESTED: "Sugerido",
  OFFICIAL: "Oficial",
  WRONG: "Questões erradas"
};

export function HistoryClient({ initialAttempts }: { initialAttempts: AttemptRow[] }) {
  const { api, base } = useCert();
  const [attempts, setAttempts] = useState<AttemptRow[]>(initialAttempts);
  const [mode, setMode] = useState("");
  const [minPercent, setMinPercent] = useState("");
  const [message, setMessage] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      attempts.filter((attempt) => {
        if (mode && attempt.mode !== mode) return false;
        if (minPercent && (attempt.scorePercent ?? 0) < Number(minPercent)) return false;
        return true;
      }),
    [attempts, mode, minPercent]
  );

  async function removeAttempt(attempt: AttemptRow) {
    const completedAt = new Date(attempt.completedAt).toLocaleString("pt-BR");
    if (!confirm(`Excluir a tentativa de ${completedAt}? Essa ação remove o resultado do histórico e das estatísticas.`)) return;

    setMessage("");
    setDeletingId(attempt.id);

    const response = await fetch(`${api}/attempts/${attempt.id}`, { method: "DELETE" });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setMessage(data.error ?? "Falha ao excluir tentativa.");
      setDeletingId(null);
      return;
    }

    setAttempts((current) => current.filter((item) => item.id !== attempt.id));
    setDeletingId(null);
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Histórico</h1>
          <p className="page-subtitle">Tentativas finalizadas permanecem imutáveis e podem ser revisadas a qualquer momento.</p>
        </div>
      </div>
      <div className="toolbar">
        <select className="select" value={mode} onChange={(event) => setMode(event.target.value)} style={{ maxWidth: 220 }} aria-label="Filtrar por modelo">
          <option value="">Todos os modelos</option>
          <option value="STANDARD">Modelo padrão (antigo)</option>
          <option value="CUSTOM">Personalizado</option>
          <option value="SUGGESTED">Sugerido</option>
          <option value="WRONG">Questões erradas</option>
          <option value="OFFICIAL">Oficial (antigo)</option>
        </select>
        <input className="input" value={minPercent} onChange={(event) => setMinPercent(event.target.value)} placeholder="Percentual mínimo" type="number" min="0" max="100" style={{ maxWidth: 180 }} />
      </div>
      {message ? <div className="error-box" style={{ marginBottom: 16 }}>{message}</div> : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Modelo</th>
              <th>Questões</th>
              <th>Pontuação</th>
              <th>Percentual</th>
              <th>Tempo</th>
              <th>Abrir</th>
              <th>Excluir</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((attempt) => (
              <tr key={attempt.id}>
                <td>{new Date(attempt.completedAt).toLocaleString("pt-BR")}</td>
                <td>{attempt.profile?.name ?? MODE_LABELS[attempt.mode] ?? attempt.mode}</td>
                <td>{attempt.questionCount}</td>
                <td>
                  {attempt.scoreCorrect ?? 0}/{attempt.questionCount}
                </td>
                <td>{attempt.scorePercent?.toFixed(1) ?? "0.0"}%</td>
                <td>{formatDuration(attempt.elapsedSeconds)}</td>
                <td>
                  <Link className="button" href={`${base}/attempts/${attempt.id}/result`} aria-label="Abrir resultado" title="Abrir resultado">
                    <Eye size={16} aria-hidden />
                  </Link>
                </td>
                <td>
                  <button className="button danger" type="button" onClick={() => void removeAttempt(attempt)} disabled={deletingId === attempt.id} aria-label="Excluir tentativa" title="Excluir tentativa">
                    <Trash2 size={16} aria-hidden />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="muted">
                  Nenhuma tentativa finalizada encontrada.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
