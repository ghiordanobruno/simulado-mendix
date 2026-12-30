"use client";

import { useCert } from "@/components/CertProvider";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Save } from "lucide-react";
import { splitIds } from "@/lib/attempts/choices";
import { DIFFICULTIES, DIFFICULTY_LABELS } from "@/lib/questions/categories";

type Label = "A" | "B" | "C" | "D" | "E" | "F";
const ALL_LABELS: Label[] = ["A", "B", "C", "D", "E", "F"];
type OptionInput = { label: Label; text: string; explanation?: string | null };

interface QuestionInput {
  externalNumber?: number | null;
  statement: string;
  category: string;
  topic: string;
  topicOriginal?: string | null;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  difficultyOriginal?: string | null;
  confidence?: string | null;
  explanation?: string | null;
  trap?: string | null;
  examNotes?: string | null;
  sources?: string | null;
  active: boolean;
  correctOptionLabels: Label[];
  options: OptionInput[];
}

const emptyQuestion: QuestionInput = {
  statement: "",
  category: "",
  topic: "",
  topicOriginal: "",
  difficulty: "MEDIUM",
  difficultyOriginal: "Médio",
  confidence: "",
  explanation: "",
  trap: "",
  examNotes: "",
  sources: "",
  active: true,
  correctOptionLabels: ["A"],
  options: ALL_LABELS.slice(0, 4).map((label) => ({ label, text: "", explanation: "" }))
};

export function QuestionFormClient({ questionId }: { questionId?: string }) {
  const { api, base, config } = useCert();
  const [form, setForm] = useState<QuestionInput>({ ...emptyQuestion, category: config.categories[0] });
  const [error, setError] = useState("");
  const router = useRouter();
  const title = useMemo(() => (questionId ? "Editar questão" : "Nova questão"), [questionId]);

  useEffect(() => {
    if (!questionId) return;
    fetch(`${api}/questions/${questionId}`)
      .then((response) => response.json())
      .then((data) => {
        const question = data.question;
        const sortedOptions = question.options.slice().sort((a: OptionInput, b: OptionInput) => a.label.localeCompare(b.label));
        const correctIds = splitIds(question.correctOptionId);
        const correctLabels = question.options.filter((option: { id: string }) => correctIds.includes(option.id)).map((option: OptionInput) => option.label);
        setForm({
          externalNumber: question.externalNumber,
          statement: question.statement,
          category: question.category,
          topic: question.topic,
          topicOriginal: question.topicOriginal,
          difficulty: question.difficulty,
          difficultyOriginal: question.difficultyOriginal,
          confidence: question.confidence,
          explanation: question.explanation,
          trap: question.trap,
          examNotes: question.examNotes,
          sources: question.sources,
          active: question.active,
          correctOptionLabels: correctLabels.length ? correctLabels : ["A"],
          options: sortedOptions.map((option: OptionInput) => ({ label: option.label, text: option.text, explanation: option.explanation ?? "" }))
        });
      });
  }, [questionId]);

  function update<K extends keyof QuestionInput>(key: K, value: QuestionInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updateOption(index: number, key: keyof OptionInput, value: string) {
    setForm((current) => ({
      ...current,
      options: current.options.map((option, optionIndex) => (optionIndex === index ? { ...option, [key]: value } : option))
    }));
  }

  function toggleCorrect(label: Label) {
    setForm((current) => ({
      ...current,
      correctOptionLabels: current.correctOptionLabels.includes(label)
        ? current.correctOptionLabels.filter((item) => item !== label)
        : [...current.correctOptionLabels, label].sort() as Label[]
    }));
  }

  function addOption() {
    setForm((current) =>
      current.options.length >= 6 ? current : { ...current, options: [...current.options, { label: ALL_LABELS[current.options.length], text: "", explanation: "" }] }
    );
  }

  function removeLastOption() {
    setForm((current) => {
      if (current.options.length <= 2) return current;
      const removed = current.options[current.options.length - 1].label;
      return { ...current, options: current.options.slice(0, -1), correctOptionLabels: current.correctOptionLabels.filter((label) => label !== removed) };
    });
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch(questionId ? `${api}/questions/${questionId}` : `${api}/questions`, {
      method: questionId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error ?? "Falha ao salvar.");
      return;
    }
    router.push(`${base}/questions`);
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">A tentativa antiga usa snapshot, então edições futuras não alteram resultados já finalizados.</p>
        </div>
        <Link className="button" href={`${base}/questions`}>
          Voltar
        </Link>
      </div>

      {error ? <div className="error-box" style={{ marginBottom: 16 }}>{error}</div> : null}

      <form className="card form-grid" onSubmit={(event) => void submit(event)}>
        <div className="form-row">
          <label htmlFor="statement">Enunciado</label>
          <textarea id="statement" className="textarea" value={form.statement} onChange={(event) => update("statement", event.target.value)} required />
        </div>
        <div className="form-row">
          <label htmlFor="category">Categoria</label>
          <select id="category" className="select" value={form.category} onChange={(event) => update("category", event.target.value)}>
            {config.categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label htmlFor="topic">Tema</label>
          <input id="topic" className="input" value={form.topic} onChange={(event) => update("topic", event.target.value)} required />
        </div>
        <div className="form-row">
          <label htmlFor="difficulty">Dificuldade</label>
          <select id="difficulty" className="select" value={form.difficulty} onChange={(event) => update("difficulty", event.target.value as QuestionInput["difficulty"])}>
            {DIFFICULTIES.map((item) => (
              <option key={item} value={item}>
                {DIFFICULTY_LABELS[item]}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Alternativas</label>
          <div className="grid">
            {form.options.map((option, index) => (
              <div key={option.label} className="card compact-card" style={{ boxShadow: "none" }}>
                <label>
                  <input type="checkbox" checked={form.correctOptionLabels.includes(option.label)} onChange={() => toggleCorrect(option.label)} />{" "}
                  Alternativa {option.label} correta
                </label>
                <input className="input" value={option.text} onChange={(event) => updateOption(index, "text", event.target.value)} required style={{ marginTop: 8 }} />
                <textarea
                  className="textarea"
                  value={option.explanation ?? ""}
                  onChange={(event) => updateOption(index, "explanation", event.target.value)}
                  placeholder="Explicação desta alternativa"
                  style={{ marginTop: 8 }}
                />
              </div>
            ))}
          </div>
          <div className="toolbar" style={{ marginTop: 8, marginBottom: 0 }}>
            <button className="button" type="button" onClick={addOption} disabled={form.options.length >= 6}>
              Adicionar alternativa
            </button>
            <button className="button" type="button" onClick={removeLastOption} disabled={form.options.length <= 2}>
              Remover última
            </button>
            <span className="muted">Marque mais de uma alternativa correta para questões de múltipla resposta.</span>
          </div>
        </div>
        <div className="form-row">
          <label htmlFor="explanation">Explicação geral</label>
          <textarea id="explanation" className="textarea" value={form.explanation ?? ""} onChange={(event) => update("explanation", event.target.value)} />
        </div>
        <div className="form-row">
          <label htmlFor="trap">Pegadinhas/observações</label>
          <textarea id="trap" className="textarea" value={form.trap ?? ""} onChange={(event) => update("trap", event.target.value)} />
        </div>
        <div className="form-row">
          <label htmlFor="examNotes">Notas de prova</label>
          <textarea id="examNotes" className="textarea" value={form.examNotes ?? ""} onChange={(event) => update("examNotes", event.target.value)} />
        </div>
        <div className="form-row">
          <label htmlFor="sources">Fontes</label>
          <textarea id="sources" className="textarea" value={form.sources ?? ""} onChange={(event) => update("sources", event.target.value)} />
        </div>
        <div className="form-row">
          <label htmlFor="active">Status</label>
          <label style={{ paddingTop: 9 }}>
            <input id="active" type="checkbox" checked={form.active} onChange={(event) => update("active", event.target.checked)} /> Questão ativa
          </label>
        </div>
        <div className="toolbar" style={{ justifyContent: "flex-end", marginBottom: 0 }}>
          <button className="button primary" type="submit">
            <Save size={18} aria-hidden /> Salvar
          </button>
        </div>
      </form>
    </div>
  );
}
