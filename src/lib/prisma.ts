import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { currentCert } from "@/lib/cert-context";
import { CERTS, type CertKey } from "@/lib/certs";

const globalForPrisma = globalThis as unknown as { prismaClients?: Partial<Record<CertKey, PrismaClient>> };

export function databaseUrl(cert: CertKey) {
  return `file:${path.resolve(process.cwd(), "prisma", CERTS[cert].dbFile).replace(/\\/g, "/")}`;
}

export function prismaFor(cert: CertKey) {
  const clients = (globalForPrisma.prismaClients ??= {});
  return (clients[cert] ??= new PrismaClient({
    datasources: { db: { url: databaseUrl(cert) } },
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"]
  }));
}

/** Cliente Prisma da certificação da requisição atual (resolvido via AsyncLocalStorage). */
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = prismaFor(currentCert());
    const value = Reflect.get(client, property);
    return typeof value === "function" ? value.bind(client) : value;
  }
});
