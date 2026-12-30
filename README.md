# Simulados Mendix (Intermediate e Advanced)

Aplicação web local para estudar e realizar simulados das certificações Mendix Intermediate e Advanced Developer. Cada certificação tem rota (`/intermediate`, `/advanced`), banco SQLite (`prisma/dev.db` e `prisma/advanced.db`), categorias, histórico e estatísticas próprios. O banco Advanced atual tem apenas questões de resposta única (o app ainda suporta múltipla resposta se você cadastrar uma) e o modo "Simular a prova" (120 min, 75%). As questões vêm de `data/intermediate-questions.json` (400) e `data/advanced-questions.json` (1.237, das quais 854 ativas). Os bancos SQLite e o histórico de tentativas não são versionados. A aplicação gera simulados, salva progresso, corrige tentativas, mostra revisão comentada, histórico e estatísticas acumuladas.

## Requisitos

- Node.js 24+
- pnpm 11+
- Nenhum serviço externo pago ou API externa

> Atenção: `pnpm db:reset`/`db:seed` `db:reset` recria o banco Intermediate e apaga o histórico; rode `pnpm export:questions` antes para não perder edições feitas pelo app.

## Instalação e execução

```bash
pnpm install
pnpm prisma:generate
pnpm db:migrate --db=intermediate
pnpm seed:intermediate
pnpm db:migrate --db=advanced
pnpm seed:advanced
pnpm dev
```

A aplicação abre em `http://localhost:3000`.

Depois de editar questões pelo app, grave-as em `data/` com `pnpm export:questions`.

Se quiser reconstruir o banco do zero:

```bash
pnpm db:reset
```

## Comandos úteis

```bash
pnpm dev              # servidor local
pnpm build            # build Next.js
pnpm lint             # ESLint
pnpm typecheck        # TypeScript
pnpm test             # testes Vitest
pnpm db:migrate       # aplica migrations SQLite locais
pnpm seed:intermediate   # importa data/intermediate-questions.json
pnpm seed:advanced       # importa data/advanced-questions.json
pnpm export:questions    # grava as questões atuais em data/
pnpm validate:seed    # valida 4 alternativas e resposta correta por questão
```

## Estrutura

```text
prisma/
  schema.prisma
  migrations/
scripts/
  apply-migrations.ts
  import-markdown.ts
  validate-seed.ts
src/
  app/                 # páginas e APIs Next.js
  components/          # UI cliente
  lib/
    importer/          # parser Markdown
    exam/              # geração e sugestão
    attempts/          # correção/duração
    analytics/         # agregações
    questions/         # categorias, validação e JSON
```

## Importação inicial

`FonteInicial.md` foi a fonte inicial (100 questões) e não é mais usado na instalação. O importador (`pnpm import:markdown`) lê:

- seção `## Questões`;
- `# Gabarito resumido`;
- `# Gabarito comentado`;
- dificuldade, tema, confiança, explicação, justificativas, pegadinhas, notas e fontes.

O Markdown não é lido em runtime. A aplicação usa o SQLite em `prisma/dev.db` e `prisma/advanced.db`.

Validações executadas pelo importador:

- total de questões;
- quatro alternativas por questão;
- uma resposta correta;
- divergências entre gabarito resumido e comentado;
- dificuldade;
- categoria normalizada;
- distribuição por categoria, tema e dificuldade.

## Categorias e dificuldade

Categorias canônicas:

1. Microflows, nanoflows, application logic e transactions
2. Domain model e data modeling
3. XPath e security
4. Pages e UI
5. Integrations, mappings e external data
6. Version control e colaboração
7. Agile/Scrum
8. Languages e outros temas

O tema original do Markdown é preservado em `topicOriginal`; a categoria é derivada por uma camada explícita de mapeamento em `src/lib/questions/categories.ts`.

Dificuldades normalizadas:

- `EASY` = Fácil
- `MEDIUM` = Médio
- `HARD` = Difícil

## Modelos de simulado

- **Modelo personalizado**: permite configurar total, categorias e dificuldades, com validação das somas. O botão “Preset 100 questões” preenche a distribuição padrão de 100 questões; se o banco não tiver combinações suficientes, a tela mostra exatamente os déficits.
- **Questões erradas**: monta um simulado com as questões cuja última tentativa finalizada foi incorreta.
- **Modelo sugerido**: usa uma heurística estatística transparente com média suavizada, desempenho recente/histórico, tamanho de amostra e disponibilidade no banco.

O gerador aloca simultaneamente categoria e dificuldade por matriz categoria+dificuldade, evitando repetir questão dentro da tentativa e rejeitando configurações impossíveis.

## Tentativas e snapshots

Ao iniciar um simulado, cada questão selecionada é copiada para `ExamAttemptQuestion.snapshotJson`. Assim, se uma questão for editada depois, tentativas antigas continuam mostrando exatamente o conteúdo usado na época.

Estados:

- `IN_PROGRESS`
- `COMPLETED`
- `ABANDONED`

Tentativas `COMPLETED` não aceitam novas respostas.

## Import/export JSON

O Banco de questões possui exportação e importação JSON.

Schema:

```ts
{
  schemaVersion: 1,
  exportedAt?: string,
  questions: Array<{
    externalNumber?: number | null,
    statement: string,
    category: string,
    topic: string,
    topicOriginal?: string | null,
    difficulty: "EASY" | "MEDIUM" | "HARD",
    difficultyOriginal?: string | null,
    confidence?: string | null,
    explanation?: string | null,
    trap?: string | null,
    examNotes?: string | null,
    sources?: string | null,
    active?: boolean,
    correctOptionLabel: "A" | "B" | "C" | "D",
    options: Array<{
      label: "A" | "B" | "C" | "D",
      text: string,
      explanation?: string | null
    }>
  }>
}
```

A importação valida tudo antes de gravar e roda em transação.

## Banco de questões

A área permite:

- listar, pesquisar (enunciado, tema, alternativas) e filtrar por categoria e dificuldade;
- criar e editar;
- ativar/desativar;
- excluir com confirmação;
- cadastrar alternativa correta;
- cadastrar explicação geral e por alternativa;
- cadastrar categoria, tema, dificuldade, fontes, notas e pegadinhas.

## Limitações conhecidas

- O “Modelo padrão” de 100 questões pode ser impossível com a distribuição real do banco; nesse caso a aplicação mostra os déficits em vez de alterar metadados.
- `node:sqlite` é usado apenas no script local de aplicação de migrations porque o `prisma migrate dev` falhou sem detalhes neste ambiente; o runtime da aplicação usa Prisma Client normalmente.
- Tentativas antigas dos modelos “Padrão” e “Oficial” continuam no histórico, mas esses modelos não podem mais ser criados.
