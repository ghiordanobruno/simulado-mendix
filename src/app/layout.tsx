import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simulados Mendix",
  description: "Plataforma local de estudos e simulados para as certificações Mendix Intermediate e Advanced."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
