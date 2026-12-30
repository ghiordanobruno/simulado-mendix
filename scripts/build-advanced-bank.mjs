// Gera data/advanced-questions.json a partir de:
//  - data/advanced-questions-initial.json (banco inicial)
//  - "Certificação Advanced/Simulados Completos" e "Simulados Trilhas" (HTML com os dados embutidos)
// Uso: node scripts/build-advanced-bank.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "Certificação Advanced");
const OUT = path.join(ROOT, "data", "advanced-questions.json");

const TRACK_CATEGORY = {
  "simulado-application-behavior.html": "Application Behavior (Logging)",
  "simulado-domain-model.html": "Domain Model",
  "simulado-error-handling.html": "Error Handling",
  "simulado-master-modeling-microflows.html": "Microflow",
  "simulado-rest-api.html": "REST API",
  "simulado-security.html": "Security",
  "simulado-trabalho-com-dados.html": "Memory",
  "simulado-xpath.html": "XPath"
};
const DIFF = { I: "EASY", D: "MEDIUM", MD: "HARD" };

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function decode(s) {
  return s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
}
function toText(html) {
  return decode(
    String(html ?? "")
      .replace(/<\/(p|div|tr|li|pre)>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/t[dh]>/gi, " | ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<[^>]+>/g, "")
  )
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9à-ú]+/g, "");

function scriptOf(file) {
  const html = fs.readFileSync(file, "utf8");
  return /<script[^>]*>([\s\S]*?)<\/script>/.exec(html)[1];
}
function makeCtx() {
  const noop = () => {};
  const ctx = {
    console, setInterval: noop, setTimeout: noop, clearInterval: noop, clearTimeout: noop, requestAnimationFrame: noop,
    document: new Proxy(function () {}, { get: () => () => ({}), apply: () => ({}) }),
    window: {}, localStorage: { getItem: () => null, setItem: noop }
  };
  vm.createContext(ctx);
  return ctx;
}
/** Executa o script até o motor do simulado e devolve Q/EXAMS/D e a função qBody do próprio arquivo. */
function loadSource(file) {
  const js = scriptOf(file);
  let cut = js.indexOf("Motor do simulado");
  cut = cut < 0 ? js.length : js.lastIndexOf("/*", cut);
  const ctx = makeCtx();
  vm.runInContext(js.slice(0, cut) + "\n;globalThis.__R={Q:typeof Q!=='undefined'?Q:null,EXAMS:typeof EXAMS!=='undefined'?EXAMS:null,D:typeof D!=='undefined'?D:null};", ctx);
  const m = /function qBody\(q,i\)\{[\s\S]*?\n  return h\}/.exec(js);
  if (m) vm.runInContext(m[0], ctx);
  return { ctx, ...ctx.__R };
}
function extractTrack(file) {
  const js = scriptOf(file);
  const a = js.indexOf("const Q");
  let b = a + js.slice(a).indexOf("[");
  let depth = 0, inS = null;
  for (let i = b; i < js.length; i++) {
    const ch = js[i];
    if (inS) { if (ch === "\\") { i++; continue; } if (ch === inS) inS = null; continue; }
    if (ch === '"' || ch === "'" || ch === "`") { inS = ch; continue; }
    if (ch === "[") depth++;
    if (ch === "]" && --depth === 0) { b = i + 1; break; }
  }
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(js.slice(a, b).replace("const Q", "globalThis.Q"), ctx);
  return ctx.Q;
}

const out = [];
const seen = new Set();
const stats = { added: {}, dup: 0 };

function push(q, origin) {
  const key = norm(q.statement);
  if (seen.has(key)) { stats.dup++; return; }
  seen.add(key);
  stats.added[origin] = (stats.added[origin] ?? 0) + 1;
  out.push(q);
}

function refsText(D, refs) {
  return (refs ?? []).map((k) => (D?.[k] ? `${D[k][0]} (${D[k][1]})` : k)).join("; ") || null;
}

function richBody(ctx, q, i) {
  if (!(q.svg || q.tbl || q.code)) return null;
  return ctx.qBody(q, i);
}
function plainStatement(q) {
  const parts = [toText(q.q)];
  if (q.tbl) parts.push(toText(q.tbl));
  if (q.code) parts.push(q.code);
  if (q.q2) parts.push(toText(q.q2));
  if (q.svg) parts.push("[Diagram: " + (Array.isArray(q.svg) ? q.svg : [q.svg]).map((s) => s.alt ?? "").filter(Boolean).join("; ") + "]");
  return parts.join("\n\n").trim();
}

// 1) banco inicial (categorias antigas -> módulos da prova)
const initial = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "advanced-questions-initial.json"), "utf8")).questions;
function mapOld(q) {
  const t = q.topic, c = q.category;
  if (c.startsWith("Advanced Domain")) return "Domain Model";
  if (c === "Advanced XPath") return "XPath";
  if (c === "Advanced Security") return "Security";
  if (c === "Microflows e Performance") {
    if (/Error Handling|Rollback|Sub-microflow Error|latestError|Continue/.test(t)) return "Error Handling";
    if (/Retrieve Cache/.test(t)) return "Memory";
    return "Microflow";
  }
  if (t.startsWith("REST")) return "REST API";
  if (/Error Flow/.test(t)) return "Error Handling";
  return "Application Behavior (Logging)";
}
for (const q of initial) {
  push({ ...q, externalNumber: undefined, category: mapOld(q), statementHtml: null, examNotes: "Origem: banco inicial (gerado por Claude, não revisado oficialmente)." }, "inicial");
}

// 2) simulados completos (opts[0] é a correta) e Hard Series
const fullExams = [
  ...fs.readdirSync(path.join(SRC, "Simulados Completos")).filter((f) => f.endsWith(".html")).sort().map((f) => path.join(SRC, "Simulados Completos", f)),
  ...fs.readdirSync(path.join(SRC, "Simulados Trilhas")).filter((f) => /^simulado-completo/.test(f)).sort().map((f) => path.join(SRC, "Simulados Trilhas", f))
];
for (const file of fullExams) {
  const fn = path.basename(file);
  const src = loadSource(file);
  const lang = /advanced\.html$/.test(fn) ? "pt-BR" : "en";
  if (src.EXAMS) {
    for (const exam of src.EXAMS) {
      exam.Q.forEach((q, i) => {
        const options = q.o.map((text, k) => ({ text: toText(text), explanation: q.w?.[k] ? toText(`${q.w[k].d ? q.w[k].d + ": " : ""}${q.w[k].t ?? ""}`) : null }));
        push({
          statement: plainStatement(q), statementHtml: richBody(src.ctx, q, `${exam.id}_${i}`), category: q.m, topic: q.k, difficulty: DIFF[q.d] ?? "MEDIUM",
          options, correct: q.a, sources: refsText(src.D, q.ref), examNotes: `Origem: ${fn} / ${exam.label} (${lang})`
        }, `${fn} ${exam.id}`);
      });
    }
  } else {
    const r = rng(fn.length * 7919 + 13);
    src.Q.forEach((q, i) => {
      const idx = q.opts.map((_, k) => k);
      for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      const options = idx.map((k) => ({ text: toText(q.opts[k]), explanation: q.why?.[k] ? toText(q.why[k]) : null }));
      push({
        statement: plainStatement(q), statementHtml: richBody(src.ctx, q, `${fn}_${i}`), category: q.m, topic: q.k, difficulty: DIFF[q.d] ?? "MEDIUM",
        options, correct: idx.indexOf(0), sources: refsText(src.D, q.ref), examNotes: `Origem: ${fn} (${lang})`
      }, fn);
    });
  }
}

// 3) simulados por trilha
for (const fn of fs.readdirSync(path.join(SRC, "Simulados Trilhas")).filter((f) => TRACK_CATEGORY[f]).sort()) {
  extractTrack(path.join(SRC, "Simulados Trilhas", fn)).forEach((q) => {
    push({
      statement: toText(q.q), statementHtml: null, category: TRACK_CATEGORY[fn], topic: q.t, difficulty: /course quiz/i.test(q.q) ? "EASY" : "MEDIUM",
      options: q.o.map((text, k) => ({ text: toText(text), explanation: k === q.a ? toText(q.e) : null })), correct: q.a, sources: null, examNotes: `Origem: ${fn}`
    }, fn);
  });
}

// 4) normaliza para o formato de importação
const LABELS = "ABCDEF";
const questions = out.map((q, i) => {
  const base = q.options ? q : null;
  const options = (q.options ?? []).map((o, k) => ({ label: LABELS[k], text: o.text, explanation: o.explanation ?? null }));
  return {
    externalNumber: i + 1, statement: q.statement, statementHtml: q.statementHtml ?? null, category: q.category, topic: q.topic, difficulty: q.difficulty,
    explanation: q.explanation ?? null, trap: q.trap ?? null, examNotes: q.examNotes ?? null, sources: q.sources ?? null, active: true,
    correctOptionLabels: base && q.correct !== undefined ? [LABELS[q.correct]] : q.correctOptionLabels,
    options: q.options && q.correct !== undefined ? options : q.options.map((o) => o)
  };
});
for (const q of questions) {
  if (q.options.length < 2 || q.options.length > 6) throw new Error(`Opções inválidas: ${q.topic}`);
  if (q.correctOptionLabels.length !== 1) throw new Error(`Resposta inválida: ${q.topic}`);
}
fs.writeFileSync(OUT, JSON.stringify({ schemaVersion: 1, exportedAt: new Date().toISOString(), questions }, null, 1));
console.log("Total:", questions.length, "| duplicadas descartadas:", stats.dup);
console.log(stats.added);
const byCat = {};
for (const q of questions) byCat[q.category] = (byCat[q.category] ?? 0) + 1;
console.log(byCat, "com diagrama/tabela/código:", questions.filter((q) => q.statementHtml).length);
