import crypto from "node:crypto";
import fs from "node:fs";
import fsp from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { DatabaseSync } = require("node:sqlite") as {
  DatabaseSync: new (file: string) => {
    exec(sql: string): void;
    prepare(sql: string): {
      get(...params: unknown[]): unknown;
      run(...params: unknown[]): unknown;
    };
    close(): void;
  };
};

function readEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=("?)(.+?)\2$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[3];
    }
  }
}

const DB_FILES: Record<string, string> = { intermediate: "dev.db", advanced: "advanced.db" };

async function migrateDatabase(name: string, reset: boolean) {
  const dbPath = path.resolve(process.cwd(), "prisma", DB_FILES[name]);
  const migrationsDir = path.resolve(process.cwd(), "prisma", "migrations");

  await fsp.mkdir(path.dirname(dbPath), { recursive: true });
  if (reset && fs.existsSync(dbPath)) {
    await fsp.rm(dbPath);
  }

  const db = new DatabaseSync(dbPath);
  try {
    db.exec("PRAGMA foreign_keys = ON;");
    db.exec(`
      CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "checksum" TEXT NOT NULL,
        "finished_at" DATETIME,
        "migration_name" TEXT NOT NULL,
        "logs" TEXT,
        "rolled_back_at" DATETIME,
        "started_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "applied_steps_count" INTEGER NOT NULL DEFAULT 0
      );
    `);

    const dirs = (await fsp.readdir(migrationsDir, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    for (const migrationName of dirs) {
      const applied = db.prepare('SELECT "id" FROM "_prisma_migrations" WHERE "migration_name" = ?').get(migrationName);
      if (applied) {
        console.log(`Migration já aplicada: ${migrationName}`);
        continue;
      }

      const sqlPath = path.join(migrationsDir, migrationName, "migration.sql");
      const sql = await fsp.readFile(sqlPath, "utf8");
      const checksum = crypto.createHash("sha256").update(sql).digest("hex");
      console.log(`Aplicando migration: ${migrationName}`);
      db.exec("BEGIN;");
      try {
        db.exec(sql);
        db.prepare(
          'INSERT INTO "_prisma_migrations" ("id", "checksum", "finished_at", "migration_name", "applied_steps_count") VALUES (?, ?, CURRENT_TIMESTAMP, ?, ?)'
        ).run(crypto.randomUUID(), checksum, migrationName, 1);
        db.exec("COMMIT;");
      } catch (error) {
        db.exec("ROLLBACK;");
        throw error;
      }
    }
  } finally {
    db.close();
  }

  console.log(`Banco ${name} migrado em ${dbPath}`);
}

async function main() {
  readEnv();
  const reset = process.argv.includes("--reset");
  const only = process.argv.find((arg) => arg.startsWith("--db="))?.slice("--db=".length);
  if (only && !DB_FILES[only]) throw new Error(`Banco desconhecido: ${only}. Use ${Object.keys(DB_FILES).join(" ou ")}.`);
  if (reset && !only) throw new Error("--reset exige --db=intermediate ou --db=advanced, para não apagar o outro banco por engano.");
  for (const name of only ? [only] : Object.keys(DB_FILES)) {
    await migrateDatabase(name, reset);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
