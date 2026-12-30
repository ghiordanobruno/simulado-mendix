"use client";

import { createContext, useContext, useMemo } from "react";
import { CERTS, type CertConfig, type CertKey } from "@/lib/certs";

interface CertContextValue {
  cert: CertKey;
  config: CertConfig;
  base: string;
  api: string;
}

const CertContext = createContext<CertContextValue | null>(null);

export function CertProvider({ cert, children }: { cert: CertKey; children: React.ReactNode }) {
  const value = useMemo(() => ({ cert, config: CERTS[cert], base: `/${cert}`, api: `/api/${cert}` }), [cert]);
  return <CertContext.Provider value={value}>{children}</CertContext.Provider>;
}

export function useCert() {
  const value = useContext(CertContext);
  if (!value) throw new Error("useCert precisa estar dentro de CertProvider.");
  return value;
}
