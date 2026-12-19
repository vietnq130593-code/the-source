import fs from "node:fs";

const DIR = "/home/z/my-project/scripts/tmp";
const PRISMA_LINE_RE = /^[ \t]*const \{ PrismaClient \} = require\("@prisma\/client"\);[ \t]*\r?\n/m;
const NEWDB_LINE_RE = /^[ \t]*const db = new PrismaClient\(\{ datasources: \{ db: \{ url: env\.DATABASE_URL \} \} \}\);[ \t]*\r?$/m;
const IMPORT_LINE = 'import { makeDb } from "./c7-r7-rest-db.mjs";';
const FIN_OLD = "bun scripts/tmp/c7-r7-finalize.mjs";
const FIN_NEW = "bun scripts/tmp/c7-r7-finalize-rest.mjs";

for (const base of ["c7-r7-dump", "c7-r7-finalize", "c7-r7-verify", "c7-r7-numcheck"]) {
  const src = `${DIR}/${base}.mjs`;
  const dst = `${DIR}/${base}-rest.mjs`;
  let t = fs.readFileSync(src, "utf8");

  if (!PRISMA_LINE_RE.test(t)) throw new Error(`${base}: không khớp dòng require("@prisma/client")`);
  t = t.replace(PRISMA_LINE_RE, "");

  if (!NEWDB_LINE_RE.test(t)) throw new Error(`${base}: không khớp dòng new PrismaClient(...)`);
  t = t.replace(NEWDB_LINE_RE, "const db = makeDb(env);");

  const lines = t.split("\n");
  let lastImport = -1;
  for (let i = 0; i < lines.length; i++) if (/^import\s/.test(lines[i])) lastImport = i;
  if (lastImport < 0) throw new Error(`${base}: không tìm thấy import nào`);
  lines.splice(lastImport + 1, 0, IMPORT_LINE);
  t = lines.join("\n");

  if (base === "c7-r7-verify") {
    if (!t.includes(FIN_OLD)) throw new Error(`${base}: không tìm thấy lệnh bun finalize`);
    t = t.replaceAll(FIN_OLD, FIN_NEW);
  }

  fs.writeFileSync(dst, t);
  console.log(`wrote ${dst}`);
}
console.log("done — 4 variants");
