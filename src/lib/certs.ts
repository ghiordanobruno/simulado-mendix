import { CANONICAL_CATEGORIES, STANDARD_CATEGORY_DISTRIBUTION, STANDARD_DIFFICULTY_DISTRIBUTION } from "@/lib/questions/categories";

export const CERT_KEYS = ["intermediate", "advanced"] as const;
export type CertKey = (typeof CERT_KEYS)[number];

export interface CertPreset {
  label: string;
  questionCount: number;
  categoryDistribution: Record<string, number>;
  difficultyDistribution: Record<string, number>;
}

export interface CertConfig {
  key: CertKey;
  label: string;
  description: string;
  dbFile: string;
  categories: readonly string[];
  preset: CertPreset;
  /** Parâmetros oficiais da prova, quando conhecidos; habilita a opção "simular prova". */
  exam?: { durationMinutes: number; passingScore: number };
}

export const ADVANCED_CATEGORIES = [
  "Microflow",
  "Domain Model",
  "XPath",
  "Memory",
  "REST API",
  "Error Handling",
  "Security",
  "Application Behavior (Logging)"
] as const;

export const CERTS: Record<CertKey, CertConfig> = {
  intermediate: {
    key: "intermediate",
    label: "Mendix Intermediate",
    description: "Intermediate Developer Certification",
    dbFile: "dev.db",
    categories: CANONICAL_CATEGORIES,
    preset: {
      label: "Preset 100 questões",
      questionCount: 100,
      categoryDistribution: { ...STANDARD_CATEGORY_DISTRIBUTION },
      difficultyDistribution: { ...STANDARD_DIFFICULTY_DISTRIBUTION }
    }
  },
  advanced: {
    key: "advanced",
    label: "Mendix Advanced",
    description: "Advanced Developer Certification (50 questões, 120 min, 75%)",
    dbFile: "advanced.db",
    exam: { durationMinutes: 120, passingScore: 75 },
    categories: ADVANCED_CATEGORIES,
    preset: {
      label: "Preset prova (50 questões)",
      questionCount: 50,
      categoryDistribution: {
        Microflow: 9,
        "Domain Model": 9,
        XPath: 8,
        Memory: 8,
        "REST API": 8,
        "Error Handling": 8,
        Security: 0,
        "Application Behavior (Logging)": 0
      },
      difficultyDistribution: { EASY: 10, MEDIUM: 25, HARD: 15 }
    }
  }
};

export function isCertKey(value: string): value is CertKey {
  return (CERT_KEYS as readonly string[]).includes(value);
}
