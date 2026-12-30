export const CANONICAL_CATEGORIES = [
  "Microflows, nanoflows, application logic e transactions",
  "Domain model e data modeling",
  "XPath e security",
  "Pages e UI",
  "Integrations, mappings e external data",
  "Version control e colaboração",
  "Agile/Scrum",
  "Languages e outros temas"
] as const;

export type CanonicalCategory = (typeof CANONICAL_CATEGORIES)[number];

export const DIFFICULTIES = ["EASY", "MEDIUM", "HARD"] as const;
export type DifficultyCode = (typeof DIFFICULTIES)[number];

export const DIFFICULTY_LABELS: Record<DifficultyCode, string> = {
  EASY: "Fácil",
  MEDIUM: "Médio",
  HARD: "Difícil"
};

export const STANDARD_CATEGORY_DISTRIBUTION: Record<CanonicalCategory, number> = {
  "Microflows, nanoflows, application logic e transactions": 25,
  "Domain model e data modeling": 20,
  "XPath e security": 15,
  "Pages e UI": 12,
  "Integrations, mappings e external data": 10,
  "Version control e colaboração": 10,
  "Agile/Scrum": 4,
  "Languages e outros temas": 4
};

export const STANDARD_DIFFICULTY_DISTRIBUTION: Record<DifficultyCode, number> = {
  EASY: 20,
  MEDIUM: 55,
  HARD: 25
};

export function normalizeDifficulty(value: string | undefined | null): DifficultyCode | null {
  if (!value) return null;
  const normalized = value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim()
    .toLowerCase();

  if (["facil", "easy", "baixa", "baixo"].includes(normalized)) return "EASY";
  if (["medio", "media", "medium", "intermediario", "intermediaria"].includes(normalized)) return "MEDIUM";
  if (["dificil", "hard", "alta", "alto"].includes(normalized)) return "HARD";
  return null;
}

export interface CategoryMappingResult {
  category: CanonicalCategory;
  recognized: boolean;
  reason: string;
}

function includesAny(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term));
}

export function mapTopicToCategory(topic: string | undefined | null): CategoryMappingResult {
  const raw = topic?.trim() ?? "";
  const text = raw
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

  if (!text) {
    return {
      category: "Languages e outros temas",
      recognized: false,
      reason: "Tema ausente; classificado como outros para manter o dado importável."
    };
  }

  if (
    includesAny(text, [
      "agile",
      "scrum",
      "story points",
      "daily scrum",
      "sprint review",
      "sprint planning",
      "retrospective"
    ])
  ) {
    return { category: "Agile/Scrum", recognized: true, reason: "Tema Agile/Scrum." };
  }

  if (
    includesAny(text, [
      "version control",
      "team server",
      "git",
      "branch",
      "branches",
      "conflict",
      "conflicts",
      "pull/update",
      "revert",
      "app creation",
      "development database",
      "data snapshot",
      "excluded documents"
    ])
  ) {
    return { category: "Version control e colaboração", recognized: true, reason: "Tema de versionamento/colaboração." };
  }

  if (
    includesAny(text, [
      "published rest",
      "consumed rest",
      "rest",
      "odata",
      "external entit",
      "import mapping",
      "export mapping",
      "mapping",
      "headers",
      "external data",
      "write data"
    ])
  ) {
    return {
      category: "Integrations, mappings e external data",
      recognized: true,
      reason: "Tema de integração, mapping ou dados externos."
    };
  }

  if (
    includesAny(text, [
      "security",
      "xpath",
      "access",
      "user role",
      "user roles",
      "anonymous",
      "production security",
      "microflow access",
      "entity access",
      "currentuser"
    ])
  ) {
    return { category: "XPath e security", recognized: true, reason: "Tema de XPath ou segurança." };
  }

  if (
    includesAny(text, [
      "pages",
      "page ",
      "page templates",
      "page template",
      "layout",
      "snippet",
      "data view",
      "list widgets",
      "ui ",
      "ui security",
      "reference selector",
      "reference set selector",
      "react client",
      "offline pages",
      "context"
    ])
  ) {
    return { category: "Pages e UI", recognized: true, reason: "Tema de páginas ou interface." };
  }

  if (
    includesAny(text, [
      "domain model",
      "domain modeling",
      "persistability",
      "association",
      "reference set",
      "cardinality",
      "validation rules",
      "validation",
      "entity",
      "npe retrieval",
      "delete behavior",
      "calculated attributes",
      "generalization"
    ])
  ) {
    return { category: "Domain model e data modeling", recognized: true, reason: "Tema de modelagem de dados." };
  }

  if (
    includesAny(text, [
      "microflow",
      "nanoflow",
      "transactions",
      "transaction",
      "error handling",
      "rules",
      "expressions",
      "task queue",
      "change object",
      "create object",
      "rollback",
      "commit",
      "decision",
      "parameters",
      "application logic",
      "npe - commit",
      "current user"
    ])
  ) {
    return {
      category: "Microflows, nanoflows, application logic e transactions",
      recognized: true,
      reason: "Tema de lógica de aplicação, microflows/nanoflows ou transações."
    };
  }

  if (
    includesAny(text, [
      "languages",
      "language",
      "performance",
      "indexes",
      "database access",
      "architecture",
      "modules",
      "studio pro",
      "resources"
    ])
  ) {
    return {
      category: "Languages e outros temas",
      recognized: true,
      reason: "Tema canônico residual: linguagens, performance, arquitetura ou assuntos gerais."
    };
  }

  return {
    category: "Languages e outros temas",
    recognized: false,
    reason: "Tema não reconhecido pela camada explícita de mapeamento; preservado como tópico original."
  };
}
