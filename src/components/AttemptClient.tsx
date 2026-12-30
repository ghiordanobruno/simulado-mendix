"use client";
import { QuestionBody } from "@/components/QuestionBody";

import { isMultiple, joinIds, splitIds } from "@/lib/attempts/choices";
import { useCert } from "@/components/CertProvider";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, Check, ChevronLeft, ChevronRight, Flag, Pause, Play, Send } from "lucide-react";
import { DIFFICULTY_LABELS } from "@/lib/questions/categories";
import { formatDuration } from "@/lib/attempts/scoring";
import { getAttemptTimerSeconds } from "@/lib/attempts/timing";

interface AttemptQuestion {
  id: string;
  order: number;
  markedForReview: boolean;
  correctOptionId: string;
  answer?: { optionIdSnapshot: string; optionLabel: string } | null;
  snapshotJson: {
    statement: string;
    statementHtml?: string | null;
    category: string;
    topic: string;
    difficulty: "EASY" | "MEDIUM" | "HARD";
    options: Array<{ id: string; label: string; text: string }>;
  };
}

interface Attempt {
  id: string;
  status: "IN_PROGRESS" | "COMPLETED" | "ABANDONED";
  startedAt: string;
  pausedAt?: string | null;
  pausedDurationSeconds?: number | null;
  durationLimitMinutes?: number | null;
  questions: AttemptQuestion[];
}

export function AttemptClient({ attemptId }: { attemptId: string }) {
  const { api, base } = useCert();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [pauseBusy, setPauseBusy] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch(`${api}/attempts/${attemptId}`)
      .then((response) => response.json())
      .then((data) => {
        setAttempt(data.attempt);
        if (data.attempt?.status === "COMPLETED") router.replace(`${base}/attempts/${attemptId}/result`);
      });
  }, [attemptId, router]);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const current = attempt?.questions[currentIndex];
  const timerSeconds = useMemo(() => {
    if (!attempt) return 0;
    return getAttemptTimerSeconds(attempt, now);
  }, [attempt, now]);
  const isPaused = Boolean(attempt?.pausedAt);
  const timerLabel = attempt?.durationLimitMinutes ? "Tempo restante" : "Tempo decorrido";

  async function togglePause() {
    if (!attempt) return;

    const paused = !attempt.pausedAt;
    setPauseBusy(true);
    try {
      const response = await fetch(`${api}/attempts/${attempt.id}/pause`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paused })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Não foi possível alterar a pausa.");
      setAttempt((currentAttempt) => (currentAttempt ? { ...currentAttempt, ...data.attempt } : currentAttempt));
      setNow(Date.now());
    } catch (error) {
      alert(error instanceof Error ? error.message : "Não foi possível alterar a pausa.");
    } finally {
      setPauseBusy(false);
    }
  }

  async function answer(option: { id: string; label: string }) {
    if (!attempt || !current || isPaused) return;
    const selected = splitIds(current.answer?.optionIdSnapshot);
    const nextIds = !isMultiple(current.correctOptionId)
      ? [option.id]
      : selected.includes(option.id)
        ? selected.filter((id) => id !== option.id)
        : [...selected, option.id];
    const optionIdSnapshot = joinIds(nextIds);
    const optionLabel = current.snapshotJson.options
      .filter((item) => nextIds.includes(item.id))
      .map((item) => item.label)
      .sort()
      .join(",");
    setAttempt({
      ...attempt,
      questions: attempt.questions.map((question) =>
        question.id === current.id ? { ...question, answer: nextIds.length ? { optionIdSnapshot, optionLabel } : null } : question
      )
    });
    await fetch(`${api}/attempts/${attempt.id}/answer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptQuestionId: current.id, optionIdSnapshot, optionLabel })
    });
  }

  async function markForReview() {
    if (!attempt || !current || isPaused) return;
    const markedForReview = !current.markedForReview;
    setAttempt({
      ...attempt,
      questions: attempt.questions.map((question) => (question.id === current.id ? { ...question, markedForReview } : question))
    });
    await fetch(`${api}/attempts/${attempt.id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attemptQuestionId: current.id, markedForReview })
    });
  }

  async function finalize() {
    if (!attempt) return;
    const answered = attempt.questions.filter((question) => question.answer).length;
    const unanswered = attempt.questions.length - answered;
    const review = attempt.questions.filter((question) => question.markedForReview).length;
    const ok = confirm(`Finalizar simulado?\n\nRespondidas: ${answered}\nNão respondidas: ${unanswered}\nMarcadas para revisão: ${review}\n${timerLabel}: ${formatDuration(timerSeconds)}`);
    if (!ok) return;
    const response = await fetch(`${api}/attempts/${attempt.id}/finalize`, { method: "POST" });
    if (response.ok) router.push(`${base}/attempts/${attempt.id}/result`);
  }

  if (!attempt || !current) {
    return (
      <div className="page">
        <div className="card">Carregando simulado...</div>
      </div>
    );
  }

  const answered = attempt.questions.filter((question) => question.answer).length;

  return (
    <div className="page">
      <div className="exam-header">
        <div>
          <strong>Simulado em andamento</strong>
          <div className="muted">
            Questão {currentIndex + 1} de {attempt.questions.length} · {answered} respondidas
          </div>
        </div>
        <div>
          <div className="stat-label">{timerLabel}</div>
          <div className="timer">{formatDuration(timerSeconds)}</div>
          {isPaused ? <div className="timer-status">Pausado</div> : null}
        </div>
        <div className="toolbar exam-actions">
          <button className="button" type="button" onClick={() => void togglePause()} disabled={pauseBusy} aria-pressed={isPaused}>
            {isPaused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
            {isPaused ? "Retomar" : "Pausar"}
          </button>
          <button className="button primary" type="button" onClick={() => void finalize()}>
            <Send size={18} aria-hidden /> Finalizar simulado
          </button>
        </div>
      </div>

      <div className="exam-layout">
        <section className="card">
          {isPaused ? (
            <div className="pause-banner">
              <Pause size={17} aria-hidden /> Simulado pausado. Retome para responder ou navegar.
            </div>
          ) : null}
          <div className="toolbar">
            <span className="pill">{current.snapshotJson.category}</span>
            <span className="pill">{current.snapshotJson.topic}</span>
            <span className="pill">{DIFFICULTY_LABELS[current.snapshotJson.difficulty]}</span>
          </div>
          <QuestionBody as="h1" text={current.snapshotJson.statement} html={current.snapshotJson.statementHtml} />
          {isMultiple(current.correctOptionId) ? (
            <p className="muted">
              <strong>Selecione {splitIds(current.correctOptionId).length} alternativas.</strong>
            </p>
          ) : null}
          <div role={isMultiple(current.correctOptionId) ? "group" : "radiogroup"} aria-label={`Alternativas da questão ${current.order}`}>
            {current.snapshotJson.options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`option ${splitIds(current.answer?.optionIdSnapshot).includes(option.id) ? "selected" : ""}`}
                role={isMultiple(current.correctOptionId) ? "checkbox" : "radio"}
                aria-checked={splitIds(current.answer?.optionIdSnapshot).includes(option.id)}
                disabled={isPaused}
                onClick={() => void answer(option)}
              >
                <span className="option-letter">{option.label}</span>
                <span>{option.text}</span>
              </button>
            ))}
          </div>
          <div className="toolbar" style={{ justifyContent: "space-between", marginTop: 18, marginBottom: 0 }}>
            <button className="button" type="button" onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))} disabled={isPaused || currentIndex === 0}>
              <ChevronLeft size={18} aria-hidden /> Anterior
            </button>
            <button className="button" type="button" onClick={() => void markForReview()} disabled={isPaused}>
              <Bookmark size={18} aria-hidden /> {current.markedForReview ? "Remover revisão" : "Marcar para revisão"}
            </button>
            <button
              className="button"
              type="button"
              onClick={() => setCurrentIndex((value) => Math.min(attempt.questions.length - 1, value + 1))}
              disabled={isPaused || currentIndex === attempt.questions.length - 1}
            >
              Próxima <ChevronRight size={18} aria-hidden />
            </button>
          </div>
        </section>

        <aside className="card question-index">
          <h2>Índice</h2>
          <div className="index-grid" aria-label="Índice de questões">
            {attempt.questions.map((question, index) => (
              <button
                key={question.id}
                type="button"
                className={`index-button ${index === currentIndex ? "current" : ""} ${question.answer ? "answered" : ""} ${question.markedForReview ? "review" : ""}`}
                onClick={() => setCurrentIndex(index)}
                disabled={isPaused}
                aria-label={`Ir para questão ${index + 1}`}
              >
                {index + 1}
                {question.answer ? " ✓" : ""}
                {question.markedForReview ? " ⚑" : ""}
              </button>
            ))}
          </div>
          <div className="grid" style={{ marginTop: 14 }}>
            <span className="pill">Atual: borda azul</span>
            <span className="pill success"><Check size={13} aria-hidden /> Respondida</span>
            <span className="pill warning"><Flag size={13} aria-hidden /> Revisão</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
