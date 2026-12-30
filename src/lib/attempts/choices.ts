/** Respostas múltiplas são guardadas como IDs ordenados separados por vírgula, o que mantém a comparação de igualdade de texto válida. */
export function splitIds(value?: string | null): string[] {
  return value ? value.split(",").filter(Boolean) : [];
}

export function joinIds(ids: string[]): string {
  return [...new Set(ids)].sort().join(",");
}

export function isMultiple(correctOptionId?: string | null) {
  return splitIds(correctOptionId).length > 1;
}
