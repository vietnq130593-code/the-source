// ĐỢT 1 CH6 — dump References + Appendix hiện hành của sách từ DB (17/12 vérifie reuse [1]-[108])
// CHỈ ĐỌC. Kết quả: c6-r0-book-refs.txt (đối chiếu tái dùng nguồn đợt 3)
import { createRequire } from "module";
import { writeFileSync } from "fs";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const secs = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true } });
console.log("keys:", secs.map(s => s.key).join(", "));
const out = [];
for (const k of ["references", "appendix", "references:book", "appendix:book"]) {
  const s = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: k } } });
  if (s) { out.push(`@@@@ KEY: ${k} (${s.contentMd.length} chars)\n${s.contentMd}`); console.log(`đã lấy ${k} — ${s.contentMd.length} chars`); }
}
writeFileSync("/home/z/my-project/scripts/tmp/c6-r0-book-refs.txt", out.join("\n\n"));
await db.$disconnect();
