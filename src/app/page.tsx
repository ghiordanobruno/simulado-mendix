import Link from "next/link";
import { Trophy } from "lucide-react";
import { runWithCert } from "@/lib/cert-context";
import { CERT_KEYS, CERTS } from "@/lib/certs";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function questionCount(cert: string) {
  try {
    return await runWithCert(cert, () => prisma.question.count({ where: { active: true } }));
  } catch {
    return null;
  }
}

export default async function LandingPage() {
  const counts = await Promise.all(CERT_KEYS.map((key) => questionCount(key)));
  return (
    <main className="main" style={{ maxWidth: 900, margin: "0 auto" }}>
      <div className="page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Simulados Mendix</h1>
            <p className="page-subtitle">Escolha a certificação. Cada uma tem seu próprio banco de questões, histórico e estatísticas.</p>
          </div>
        </div>
        <div className="grid grid-2">
          {CERT_KEYS.map((key, index) => (
            <Link key={key} href={`/${key}`} className="card" style={{ display: "block" }}>
              <h2>
                <Trophy size={20} aria-hidden /> {CERTS[key].label}
              </h2>
              <p className="muted">{CERTS[key].description}</p>
              <p>
                <strong>{counts[index] ?? "—"}</strong> questões ativas
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
