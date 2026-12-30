import Link from "next/link";
import { notFound } from "next/navigation";
import { BarChart3, BookOpen, ClipboardList, History, Home, Repeat, Trophy } from "lucide-react";
import { CertProvider } from "@/components/CertProvider";
import { CERT_KEYS, CERTS, isCertKey } from "@/lib/certs";

export default async function CertLayout({ children, params }: { children: React.ReactNode; params: Promise<{ cert: string }> }) {
  const { cert } = await params;
  if (!isCertKey(cert)) notFound();
  const base = `/${cert}`;
  const navItems = [
    { href: base, label: "Início", icon: Home },
    { href: `${base}/exams/new`, label: "Novo simulado", icon: ClipboardList },
    { href: `${base}/questions`, label: "Banco de questões", icon: BookOpen },
    { href: `${base}/history`, label: "Histórico", icon: History },
    { href: `${base}/analytics`, label: "Desempenho", icon: BarChart3 }
  ];
  const others = CERT_KEYS.filter((key) => key !== cert);

  return (
    <CertProvider cert={cert}>
      <div className="app-shell">
        <aside className="sidebar">
          <Link className="brand" href={base}>
            <span className="brand-mark">
              <Trophy size={21} aria-hidden />
            </span>
            <span>{CERTS[cert].label}</span>
          </Link>
          <nav className="nav" aria-label="Navegação principal">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Icon size={18} aria-hidden />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            {others.map((key) => (
              <Link key={key} href={`/${key}`}>
                <Repeat size={18} aria-hidden />
                <span>Ir para {CERTS[key].label}</span>
              </Link>
            ))}
          </nav>
        </aside>
        <main className="main">{children}</main>
      </div>
    </CertProvider>
  );
}
