import { AsyncLocalStorage } from "node:async_hooks";
import { notFound } from "next/navigation";
import { CERTS, isCertKey, type CertKey } from "@/lib/certs";

const storage = new AsyncLocalStorage<CertKey>();

export function runWithCert<T>(cert: string, fn: () => T): T {
  if (!isCertKey(cert)) notFound();
  return storage.run(cert, fn);
}

export function currentCert(): CertKey {
  const cert = storage.getStore();
  if (!cert) throw new Error("Certificação não definida para esta requisição.");
  return cert;
}

export function currentCertConfig() {
  return CERTS[currentCert()];
}

type RouteContext = { params: Promise<{ cert: string } & Record<string, string>> };

/** Envolve um route handler para executá-lo no contexto da certificação da URL (/api/[cert]/...). */
export function withCert<A extends unknown[]>(handler: (request: Request, context: any, ...rest: A) => Promise<Response> | Response) {
  return async (request: Request, context: RouteContext, ...rest: A) => {
    const { cert } = await context.params;
    if (!isCertKey(cert)) return Response.json({ error: "Certificação inválida." }, { status: 404 });
    return storage.run(cert, () => handler(request, context, ...rest));
  };
}
