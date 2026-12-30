import { z } from "zod";
import { DIFFICULTIES } from "@/lib/questions/categories";

export const OPTION_LABELS = ["A", "B", "C", "D", "E", "F"] as const;
export type OptionLabel = (typeof OPTION_LABELS)[number];

export const optionInputSchema = z.object({
  id: z.string().optional(),
  label: z.enum(OPTION_LABELS),
  text: z.string().trim().min(1, "Alternativa não pode estar vazia."),
  explanation: z.string().trim().optional().nullable()
});

export const questionInputSchema = z
  .object({
    externalNumber: z.number().int().positive().optional().nullable(),
    statement: z.string().trim().min(1, "Enunciado não pode estar vazio."),
    statementHtml: z.string().optional().nullable(),
    category: z.string().trim().min(1, "Categoria obrigatória."),
    topic: z.string().trim().min(1, "Tema não pode estar vazio."),
    topicOriginal: z.string().trim().optional().nullable(),
    difficulty: z.enum(DIFFICULTIES),
    difficultyOriginal: z.string().trim().optional().nullable(),
    confidence: z.string().trim().optional().nullable(),
    explanation: z.string().trim().optional().nullable(),
    trap: z.string().trim().optional().nullable(),
    examNotes: z.string().trim().optional().nullable(),
    sources: z.string().trim().optional().nullable(),
    active: z.boolean().optional(),
    /** Formato antigo (uma resposta). Use correctOptionLabels para uma ou mais respostas. */
    correctOptionLabel: z.enum(OPTION_LABELS).optional(),
    correctOptionLabels: z.array(z.enum(OPTION_LABELS)).optional(),
    options: z.array(optionInputSchema).min(2, "Informe ao menos duas alternativas.").max(6, "No máximo seis alternativas.")
  })
  .superRefine((question, ctx) => {
    const labels = question.options.map((option) => option.label);
    if (new Set(labels).size !== labels.length) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Alternativas duplicadas." });
    OPTION_LABELS.slice(0, labels.length).forEach((label) => {
      if (!labels.includes(label)) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Alternativa ${label} ausente.` });
    });
    const correct = question.correctOptionLabels ?? (question.correctOptionLabel ? [question.correctOptionLabel] : []);
    if (correct.length === 0) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Marque ao menos uma alternativa correta." });
    if (correct.some((label) => !labels.includes(label))) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Alternativa correta inexistente." });
  });

export function correctLabelsOf(question: { correctOptionLabel?: OptionLabel; correctOptionLabels?: OptionLabel[] }): OptionLabel[] {
  return question.correctOptionLabels ?? (question.correctOptionLabel ? [question.correctOptionLabel] : []);
}

export const questionBankExportSchema = z.object({
  schemaVersion: z.literal(1),
  exportedAt: z.string().optional(),
  questions: z.array(questionInputSchema)
});

export type QuestionInput = z.infer<typeof questionInputSchema>;
export type QuestionBankExport = z.infer<typeof questionBankExportSchema>;
