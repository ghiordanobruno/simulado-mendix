"use client";

import { useCert } from "@/components/CertProvider";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Play, RotateCcw, SlidersHorizontal } from "lucide-react";
import { DIFFICULTIES, DIFFICULTY_LABELS } from "@/lib/questions/categories";

interface AvailabilitySummary {
  total: number;
  byCategory: Record<string, number>;
  byDifficulty: Record<string, number>;
  byCell: Record<string, Record<string, number>>;
}

interface Availability extends AvailabilitySummary {
  wrongQuestionAvailability: AvailabilitySummary;
}

type Mode = "CUSTOM" | "SUGGESTED" | "WRONG";

interface GenerationDetails {
  problems?: Array<{ message: string }>;
}

function emptyCategoryDistribution(categories: readonly string[]) {
  return Object.fromEntries(categories.map((category) => [category, 0]));
}

function emptyDifficultyDistribution() {
  return { EASY: 0, MEDIUM: 0, HARD: 0 };
}

export function NewExamClient() {
  const { api, base, config } = useCert();
  const categories = config.categories;
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [mode, setMode] = useState<Mode>("SUGGESTED");
  const [questionCount, setQuestionCount] = useState(40);
  const [categoryDistribution, setCategoryDistribution] = useState<Record<string, number>>(emptyCategoryDistribution(categories));
  const [difficultyDistribution, setDifficultyDistribution] = useState<Record<string, number>>({ EASY: 8, MEDIUM: 22, HARD: 10 });
  const [suggested, setSuggested] = useState<{ plan: { categoryDistribution: Record<string, number>; difficultyDistribution: Record<string, number>; questionCount: number }; suggestedReasons?: string[] } | null>(null);
  const [simulateExam, setSimulateExam] = useState(false);
  const [error, setError] = useState("");
  const [details, setDetails] = useState<GenerationDetails | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch(`${api}/exams/availability`)
      .then((response) => response.json())
      .then((data) => {
        setAvailability(data);
        setCategoryDistribution(data.byCategory);
      });
  }, []);

  useEffect(() => {
    if (mode !== "SUGGESTED") return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`${api}/exams/suggested?total=${questionCount}`, { signal: controller.signal })
        .then((response) => response.json())
        .then(setSuggested)
        .catch(() => undefined);
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [mode, questionCount]);

  const categoryTotal = useMemo(() => Object.values(categoryDistribution).reduce((sum, value) => sum + Number(value || 0), 0), [categoryDistribution]);
  const difficultyTotal = useMemo(() => Object.values(difficultyDistribution).reduce((sum, value) => sum + Number(value || 0), 0), [difficultyDistribution]);
  const wrongQuestionAvailability = availability?.wrongQuestionAvailability;
  const wrongQuestionCount = wrongQuestionAvailability?.total ?? 0;
  const impossibleCustom = mode === "CUSTOM" && (categoryTotal !== questionCount || difficultyTotal !== questionCount);
  const impossibleWrong = mode === "WRONG" && (!availability || wrongQuestionCount === 0);

  function useRealDistribution() {
    if (!availability) return;
    setQuestionCount(availability.total);
    setCategoryDistribution(Object.fromEntries(categories.map((category) => [category, availability.byCategory[category] ?? 0])));
    setDifficultyDistribution({
      EASY: availability.byDifficulty.EASY ?? 0,
      MEDIUM: availability.byDifficulty.MEDIUM ?? 0,
      HARD: availability.byDifficulty.HARD ?? 0
    });
  }

  function useStandardPreset() {
    setQuestionCount(config.preset.questionCount);
    setCategoryDistribution({ ...emptyCategoryDistribution(categories), ...config.preset.categoryDistribution });
    setDifficultyDistribution({ ...config.preset.difficultyDistribution });
  }

  function resetCustom() {
    setQuestionCount(40);
    setCategoryDistribution(emptyCategoryDistribution(categories));
    setDifficultyDistribution(emptyDifficultyDistribution());
  }

  async function startExam() {
    setError("");
    setDetails(null);
    const payload =
      mode === "CUSTOM"
        ? { mode, questionCount, categoryDistribution, difficultyDistribution, simulateExam: simulateExam && Boolean(config.exam) }
        : mode === "SUGGESTED"
          ? { mode, questionCount }
          : { mode };
    const response = await fetch(`${api}/exams/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error ?? "Não foi possível gerar o simulado.");
      setDetails(data.details);
      return;
    }
    router.push(`${base}/attempts/${data.attemptId}`);
  }

  const emptyPlan = { questionCount: 0, categoryDistribution: emptyCategoryDistribution(categories), difficultyDistribution: emptyDifficultyDistribution() };
  let activePlan: { questionCount: number; categoryDistribution: Record<string, number>; difficultyDistribution: Record<string, number> };
  if (mode === "SUGGESTED") activePlan = suggested?.plan ?? { questionCount, categoryDistribution, difficultyDistribution };
  else if (mode === "WRONG") {
    activePlan = wrongQuestionAvailability
      ? { questionCount: wrongQuestionAvailability.total, categoryDistribution: wrongQuestionAvailability.byCategory, difficultyDistribution: wrongQuestionAvailability.byDifficulty }
      : emptyPlan;
  } else activePlan = { questionCount, categoryDistribution, difficultyDistribution };
  const displayAvailability = mode === "WRONG" ? wrongQuestionAvailability : availability;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Novo simulado</h1>
          <p className="page-subtitle">Escolha o perfil e valide a disponibilidade antes de iniciar.</p>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", marginBottom: 16 }}>
        {[
          ["SUGGESTED", "Modelo sugerido"],
          ["WRONG", "Questões erradas"],
          ["CUSTOM", "Modelo personalizado"]
        ].map(([value, label]) => (
          <button key={value} className={`card compact-card ${mode === value ? "option selected" : ""}`} type="button" onClick={() => setMode(value as Mode)}>
            <strong>{label}</strong>
          </button>
        ))}
      </div>

      {mode === "WRONG" ? (
        <div className={!availability || wrongQuestionCount > 0 ? "success-box" : "error-box"} style={{ marginBottom: 16 }}>
          <strong>
            {availability
              ? wrongQuestionCount > 0
                ? `${wrongQuestionCount} questões erradas disponíveis.`
                : "Nenhuma questão errada disponível."
              : "Carregando histórico de questões erradas..."}
          </strong>
          <p style={{ marginBottom: 0 }}>Base: última tentativa finalizada por questão.</p>
        </div>
      ) : null}

      {mode === "CUSTOM" ? (
        <div className="grid grid-2">
          <div className="card">
            <h2>Configuração</h2>
            <div className="form-grid">
              <label>
                Total de questões
                <input className="input" type="number" min="1" max={availability?.total ?? 100} value={questionCount} onChange={(event) => setQuestionCount(Number(event.target.value))} />
              </label>
              <div className="toolbar">
                <button className="button" type="button" onClick={useStandardPreset}>
                  <SlidersHorizontal size={17} aria-hidden /> {config.preset.label}
                </button>
                <button className="button" type="button" onClick={useRealDistribution}>
                  <SlidersHorizontal size={17} aria-hidden /> Usar distribuição real
                </button>
                <button className="button" type="button" onClick={resetCustom}>
                  <RotateCcw size={17} aria-hidden /> Resetar
                </button>
              </div>
            </div>
          </div>
          <div className="card">
            <h2>Validação</h2>
            {config.exam ? (
              <label style={{ display: "block", marginBottom: 8 }}>
                <input type="checkbox" checked={simulateExam} onChange={(event) => setSimulateExam(event.target.checked)} /> Simular a prova: {config.exam.durationMinutes} min e nota mínima de {config.exam.passingScore}%
              </label>
            ) : null}
            <p className={categoryTotal === questionCount ? "pill success" : "pill warning"}>Categorias: {categoryTotal}/{questionCount}</p>{" "}
            <p className={difficultyTotal === questionCount ? "pill success" : "pill warning"}>Dificuldades: {difficultyTotal}/{questionCount}</p>
            {impossibleCustom ? <p className="muted">O botão de iniciar fica bloqueado até as somas baterem com o total.</p> : null}
          </div>
        </div>
      ) : null}

      {mode === "SUGGESTED" ? (
        <div className="card" style={{ marginBottom: 16 }}>
          <h2>Por que esta distribuição foi sugerida?</h2>
          <label style={{ display: "block", maxWidth: 220 }}>
            Total desejado
            <input className="input" type="number" min="1" max={availability?.total ?? 100} value={questionCount} onChange={(event) => setQuestionCount(Number(event.target.value))} />
          </label>
          <ul>
            {(suggested?.suggestedReasons ?? []).slice(0, 8).map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {(
        <div className="grid grid-2" style={{ marginTop: 16 }}>
          <div className="card">
            <h2>Distribuição por categoria</h2>
            <div className="form-grid">
              {categories.map((categoryName) => (
                <label key={categoryName}>
                  {categoryName} <span className="muted">disponíveis: {displayAvailability?.byCategory[categoryName] ?? 0}</span>
                  <input
                    className="input"
                    type="number"
                    min="0"
                    disabled={mode !== "CUSTOM"}
                    value={activePlan.categoryDistribution[categoryName] ?? 0}
                    onChange={(event) => setCategoryDistribution((current) => ({ ...current, [categoryName]: Number(event.target.value) }))}
                  />
                </label>
              ))}
            </div>
          </div>
          <div className="card">
            <h2>Distribuição por dificuldade</h2>
            <div className="form-grid">
              {DIFFICULTIES.map((difficulty) => (
                <label key={difficulty}>
                  {DIFFICULTY_LABELS[difficulty]} <span className="muted">disponíveis: {displayAvailability?.byDifficulty[difficulty] ?? 0}</span>
                  <input
                    className="input"
                    type="number"
                    min="0"
                    disabled={mode !== "CUSTOM"}
                    value={activePlan.difficultyDistribution[difficulty] ?? 0}
                    onChange={(event) => setDifficultyDistribution((current) => ({ ...current, [difficulty]: Number(event.target.value) }))}
                  />
                </label>
              ))}
            </div>
            <div className="toolbar" style={{ marginTop: 16 }}>
              <button className="button primary" type="button" disabled={impossibleCustom || impossibleWrong} onClick={() => void startExam()}>
                <Play size={18} aria-hidden /> Iniciar simulado
              </button>
            </div>
          </div>
        </div>
      )}

      {error ? (
        <div className="error-box" style={{ marginTop: 16 }}>
          <strong>
            <AlertCircle size={16} aria-hidden /> {error}
          </strong>
          {details?.problems?.length ? (
            <ul>
              {details.problems.map((problem, index) => (
                <li key={index}>{problem.message}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
