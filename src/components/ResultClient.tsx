"use client";
import { QuestionBody } from "@/components/QuestionBody";

import { splitIds } from "@/lib/attempts/choices";
import { useCert } from "@/components/CertProvider";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, CircleSlash, XCircle } from "lucide-react";
import { PercentBarChart } from "@/components/Charts";
import { StatCard } from "@/components/StatCard";
import { DIFFICULTY_LABELS } from "@/lib/questions/categories";
import { formatDuration } from "@/lib/attempts/scoring";

interface ResultQuestion {
  id: string;
  order: number;
  markedForReview: boolean;
  correctOptionId: string;
  correctOptionLabel: string;
  answer?: { optionIdSnapshot: string; optionLabel: string } | null;
  snapshotJson: {
    statement: string;
    statementHtml?: string | null;
    category: string;
    topic: string;
    topicOriginal?: string | null;
    difficulty: "EASY" | "MEDIUM" | "HARD";
    confidence?: string | null;
    explanation?: string | null;
    trap?: string | null;
    examNotes?: string | null;
    sources?: string | null;
    options: Array<{ id: string; label: string; text: string; explanation?: string | null }>;
  };
}

interface Attempt {
  id: string;
  status: string;
  mode: string;
  questionCount: number;
  scoreCorrect: number | null;
  scoreIncorrect: number | null;
  scoreUnanswered: number | null;
  scorePercent: number | null;
  elapsedSeconds: number | null;
  passingScore?: number | null;
  questions: ResultQuestion[];
}

function buildRows(questions: ResultQuestion[], key: "category" | "difficulty") {
  const buckets = new Map<string, { name: string; total: number; correct: number; incorrect: number; unanswered: number; percent: number }>();
  for (const question of questions) {
    const name = question.snapshotJson[key];
    const bucket = buckets.get(name) ?? { name, total: 0, correct: 0, incorrect: 0, unanswered: 0, percent: 0 };
    bucket.total += 1;
    if (!question.answer) bucket.unanswered += 1;
    else if (question.answer.optionIdSnapshot === question.correctOptionId) bucket.correct += 1;
    else bucket.incorrect += 1;
    bucket.percent = bucket.total ? (bucket.correct / bucket.total) * 100 : 0;
    buckets.set(name, bucket);
  }
  return [...buckets.values()].sort((left, right) => right.total - left.total);
}

export function ResultClient({ attemptId }: { attemptId: string }) {
  const { api, base } = useCert();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [topicFilter, setTopicFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");

  useEffect(() => {
    fetch(`${api}/attempts/${attemptId}`)
      .then((response) => response.json())
      .then((data) => setAttempt(data.attempt));
  }, [attemptId]);

  const categoryRows = useMemo(() => (attempt ? buildRows(attempt.questions, "category") : []), [attempt]);
  const difficultyRows = useMemo(() => (attempt ? buildRows(attempt.questions, "difficulty") : []), [attempt]);
  const topics = useMemo(() => [...new Set(attempt?.questions.map((question) => question.snapshotJson.topic) ?? [])].sort(), [attempt]);

  const filtered = useMemo(() => {
    if (!attempt) return [];
    return attempt.questions.filter((question) => {
      const correct = question.answer?.optionIdSnapshot === question.correctOptionId;
      const unanswered = !question.answer;
      if (statusFilter === "wrong" && (correct || unanswered)) return false;
      if (statusFilter === "correct" && !correct) return false;
      if (statusFilter === "unanswered" && !unanswered) return false;
      if (statusFilter === "review" && !question.markedForReview) return false;
      if (categoryFilter && question.snapshotJson.category !== categoryFilter) return false;
      if (topicFilter && question.snapshotJson.topic !== topicFilter) return false;
      if (difficultyFilter && question.snapshotJson.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [attempt, statusFilter, categoryFilter, topicFilter, difficultyFilter]);

  if (!attempt) {
    return (
      <div className="page">
        <div className="card">Carregando resultado...</div>
      </div>
    );
  }

  if (attempt.status === "IN_PROGRESS") {
    return (
      <div className="page">
        <div className="card">
          Esta tentativa ainda está em andamento. <Link href={`${base}/attempts/${attempt.id}`}>Continuar simulado</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Resultado</h1>
          <p className="page-subtitle">Correção imutável baseada nos snapshots gravados ao iniciar a tentativa.</p>
        </div>
        <Link className="button primary" href={`${base}/exams/new`}>
          Criar outro simulado
        </Link>
      </div>

      <div className="grid grid-4">
        <StatCard label="Pontuação" value={`${attempt.scoreCorrect ?? 0}/${attempt.questionCount}`} />
        <StatCard label="Aproveitamento" value={`${attempt.scorePercent?.toFixed(1) ?? "0.0"}%`} />
        <StatCard label="Incorretas" value={attempt.scoreIncorrect ?? 0} />
        <StatCard label="Não respondidas" value={attempt.scoreUnanswered ?? 0} detail={`Tempo ${formatDuration(attempt.elapsedSeconds)}`} />
      </div>

      {attempt.passingScore != null ? (
        <div className={(attempt.scorePercent ?? 0) >= attempt.passingScore ? "success-box" : "error-box"} style={{ marginTop: 16 }}>
          {(attempt.scorePercent ?? 0) >= attempt.passingScore ? "Aprovado" : "Reprovado"} pelo perfil configurado ({attempt.passingScore}%).
        </div>
      ) : null}

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2>Desempenho por categoria</h2>
          <PercentBarChart data={categoryRows} />
        </div>
        <div className="card">
          <h2>Desempenho por dificuldade</h2>
          <PercentBarChart data={difficultyRows.map((row) => ({ ...row, name: DIFFICULTY_LABELS[row.name as keyof typeof DIFFICULTY_LABELS] ?? row.name }))} />
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h2>Revisão questão por questão</h2>
        <div className="toolbar">
          <select className="select" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} style={{ maxWidth: 210 }} aria-label="Filtrar por resultado">
            <option value="all">Todas</option>
            <option value="wrong">Erradas</option>
            <option value="correct">Corretas</option>
            <option value="unanswered">Não respondidas</option>
            <option value="review">Marcadas para revisão</option>
          </select>
          <select className="select" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} style={{ maxWidth: 260 }} aria-label="Filtrar por categoria">
            <option value="">Todas as categorias</option>
            {categoryRows.map((row) => (
              <option key={row.name} value={row.name}>
                {row.name}
              </option>
            ))}
          </select>
          <select className="select" value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)} style={{ maxWidth: 260 }} aria-label="Filtrar por tema">
            <option value="">Todos os temas</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          <select className="select" value={difficultyFilter} onChange={(event) => setDifficultyFilter(event.target.value)} style={{ maxWidth: 170 }} aria-label="Filtrar por dificuldade">
            <option value="">Todas</option>
            <option value="EASY">Fácil</option>
            <option value="MEDIUM">Médio</option>
            <option value="HARD">Difícil</option>
          </select>
        </div>

        {filtered.map((question) => {
          const correct = question.answer?.optionIdSnapshot === question.correctOptionId;
          const unanswered = !question.answer;
          return (
            <article className="review-block card" key={question.id} style={{ boxShadow: "none" }}>
              <div className="toolbar">
                <span className={correct ? "pill success" : unanswered ? "pill warning" : "pill danger"}>
                  {correct ? <CheckCircle2 size={14} aria-hidden /> : unanswered ? <CircleSlash size={14} aria-hidden /> : <XCircle size={14} aria-hidden />}
                  Questão {question.order}
                </span>
                <span className="pill">{question.snapshotJson.category}</span>
                <span className="pill">{question.snapshotJson.topic}</span>
                <span className="pill">{DIFFICULTY_LABELS[question.snapshotJson.difficulty]}</span>
                {question.markedForReview ? <span className="pill warning">Marcada para revisão</span> : null}
              </div>
              <QuestionBody text={question.snapshotJson.statement} html={question.snapshotJson.statementHtml} />
              <div>
                {question.snapshotJson.options.map((option) => {
                  const isCorrect = splitIds(question.correctOptionId).includes(option.id);
                  const isSelected = splitIds(question.answer?.optionIdSnapshot).includes(option.id);
                  return (
                    <div key={option.id} className={`option ${isCorrect ? "correct" : isSelected ? "incorrect" : ""}`}>
                      <span className="option-letter">{option.label}</span>
                      <div>
                        <div>{option.text}</div>
                        {isSelected ? <strong>Sua resposta.</strong> : null} {isCorrect ? <strong>Resposta correta.</strong> : null}
                        {option.explanation ? <p className="muted">{option.explanation}</p> : null}
                      </div>
                    </div>
                  );
                })}
              </div>
              {question.snapshotJson.explanation ? <p><strong>Explicação:</strong> {question.snapshotJson.explanation}</p> : null}
              {question.snapshotJson.trap ? <p><strong>Pegadinha:</strong> {question.snapshotJson.trap}</p> : null}
              {question.snapshotJson.examNotes ? <p><strong>Notas de prova:</strong> {question.snapshotJson.examNotes}</p> : null}
              {question.snapshotJson.sources ? <p className="muted"><strong>Fontes:</strong> {question.snapshotJson.sources}</p> : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
