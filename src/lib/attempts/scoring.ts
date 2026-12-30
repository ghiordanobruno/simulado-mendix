export interface AttemptSnapshotOption {
  id: string;
  label: string;
  text: string;
  explanation?: string | null;
}

export interface AttemptQuestionSnapshot {
  id: string;
  externalNumber: number | null;
  statement: string;
  statementHtml?: string | null;
  category: string;
  topic: string;
  topicOriginal?: string | null;
  difficulty: string;
  difficultyOriginal?: string | null;
  confidence?: string | null;
  explanation?: string | null;
  trap?: string | null;
  examNotes?: string | null;
  sources?: string | null;
  options: AttemptSnapshotOption[];
  correctOptionId: string;
}

export interface ScoreInputQuestion {
  correctOptionId: string;
  answer?: { optionIdSnapshot: string; optionLabel: string } | null;
}

export function calculateScore(questions: ScoreInputQuestion[]) {
  const correct = questions.filter((question) => question.answer?.optionIdSnapshot === question.correctOptionId).length;
  const unanswered = questions.filter((question) => !question.answer).length;
  const incorrect = questions.length - correct - unanswered;
  const percent = questions.length > 0 ? (correct / questions.length) * 100 : 0;
  return { correct, incorrect, unanswered, percent };
}

export function formatDuration(totalSeconds: number | null | undefined) {
  const value = Math.max(0, Math.floor(totalSeconds ?? 0));
  const hours = Math.floor(value / 3600);
  const minutes = Math.floor((value % 3600) / 60);
  const seconds = value % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}
