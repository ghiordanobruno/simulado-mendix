"use client";

import { splitIds } from "@/lib/attempts/choices";
import { useCert } from "@/components/CertProvider";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download, Edit, Plus, Search, Trash2, Upload } from "lucide-react";
import { DIFFICULTY_LABELS } from "@/lib/questions/categories";

interface Question {
  id: string;
  externalNumber: number | null;
  statement: string;
  category: string;
  topic: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  active: boolean;
  correctOptionId: string | null;
  options: Array<{ id: string; label: string; text: string; explanation?: string | null }>;
}

export function QuestionsClient() {
  const { api, base } = useCert();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [categories, setCategories] = useState<Array<{ category: string; _count: number }>>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [message, setMessage] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (difficulty) params.set("difficulty", difficulty);
    return params.toString();
  }, [search, category, difficulty]);

  const load = useCallback(() => {
    fetch(`${api}/questions?${query}`)
      .then((response) => response.json())
      .then((data) => {
        setQuestions(data.questions);
        setCategories(data.categories);
      });
  }, [query]);

  useEffect(() => {
    load();
  }, [load]);

  async function removeQuestion(id: string) {
    if (!confirm("Excluir esta questão? Tentativas antigas continuam preservadas por snapshot.")) return;
    const response = await fetch(`${api}/questions/${id}`, { method: "DELETE" });
    if (response.ok) load();
  }

  async function exportJson() {
    const response = await fetch(`${api}/questions/export`);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "mendix-question-bank.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function importJson(file: File) {
    setMessage("");
    const content = await file.text();
    const response = await fetch(`${api}/questions/import`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: content
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error ?? "Falha na importação.");
      return;
    }
    setMessage(`${data.imported} questões importadas/atualizadas.`);
    load();
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Banco de questões</h1>
          <p className="page-subtitle">Questões estruturadas, com alternativa correta, comentários e metadados preservados.</p>
        </div>
        <div className="toolbar">
          <Link className="button primary" href={`${base}/questions/new`}>
            <Plus size={18} aria-hidden /> Nova questão
          </Link>
          <button className="button" type="button" onClick={exportJson}>
            <Download size={18} aria-hidden /> Exportar JSON
          </button>
          <button className="button" type="button" onClick={() => fileRef.current?.click()}>
            <Upload size={18} aria-hidden /> Importar JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void importJson(file);
              event.currentTarget.value = "";
            }}
          />
        </div>
      </div>

      {message ? <div className="success-box" style={{ marginBottom: 16 }}>{message}</div> : null}

      <div className="toolbar">
        <div style={{ flex: "1 1 260px" }}>
          <label className="muted" htmlFor="question-search">
            Pesquisar (enunciado, tema, alternativas)
          </label>
          <div style={{ position: "relative" }}>
            <Search size={17} aria-hidden style={{ position: "absolute", top: 12, left: 10, color: "#5f6b7a" }} />
            <input id="question-search" className="input" style={{ paddingLeft: 34 }} value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <label className="muted" htmlFor="category-filter">
            Categoria
          </label>
          <select id="category-filter" className="select" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">Todas</option>
            {categories.map((item) => (
              <option key={item.category} value={item.category}>
                {item.category} ({item._count})
              </option>
            ))}
          </select>
        </div>
        <div style={{ flex: "0 0 170px" }}>
          <label className="muted" htmlFor="difficulty-filter">
            Dificuldade
          </label>
          <select id="difficulty-filter" className="select" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
            <option value="">Todas</option>
            <option value="EASY">Fácil</option>
            <option value="MEDIUM">Médio</option>
            <option value="HARD">Difícil</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Questão</th>
              <th>Categoria</th>
              <th>Tema</th>
              <th>Dificuldade</th>
              <th>Correta</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((question) => {
              const correctIds = splitIds(question.correctOptionId);
              const correctLabels = question.options.filter((option) => correctIds.includes(option.id)).map((option) => option.label).sort().join(", ");
              return (
                <tr key={question.id}>
                  <td>{question.externalNumber ?? "-"}</td>
                  <td>{question.statement.slice(0, 160)}{question.statement.length > 160 ? "..." : ""}</td>
                  <td>{question.category}</td>
                  <td>{question.topic}</td>
                  <td>{DIFFICULTY_LABELS[question.difficulty]}</td>
                  <td><span className="pill success">{correctLabels || "?"}</span></td>
                  <td>{question.active ? <span className="pill success">Ativa</span> : <span className="pill warning">Inativa</span>}</td>
                  <td>
                    <div className="toolbar" style={{ marginBottom: 0 }}>
                      <Link className="button" href={`${base}/questions/${question.id}`} aria-label="Editar questão">
                        <Edit size={16} aria-hidden />
                      </Link>
                      <button className="button danger" type="button" onClick={() => void removeQuestion(question.id)} aria-label="Excluir questão">
                        <Trash2 size={16} aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {questions.length === 0 ? (
              <tr>
                <td colSpan={8} className="muted">
                  Nenhuma questão encontrada.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
