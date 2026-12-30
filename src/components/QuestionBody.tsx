/** Corpo da questão: usa o HTML rico (diagramas, tabelas, código) quando existir; senão o texto simples. */
function sanitize(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, "")
    .replace(/javascript:/gi, "");
}

export function QuestionBody({ text, html, as: Tag = "h3" }: { text: string; html?: string | null; as?: "h1" | "h3" }) {
  if (html) {
    return <div className="rich" dangerouslySetInnerHTML={{ __html: sanitize(html) }} />;
  }
  return <Tag style={Tag === "h1" ? { fontSize: 22, lineHeight: 1.35 } : undefined}>{text}</Tag>;
}
