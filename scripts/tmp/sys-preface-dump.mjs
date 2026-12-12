// Dump preface + liệt kê mọi section key của sách (đọc thôi, không ghi).
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/the-source/.env", "utf-8").split(/\r?\n/);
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
const sections = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true } });
console.log("SECTION KEYS:", sections.map((s) => s.key).join(" · "));
const pre = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "preface" } } });
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/sys-preface.md", pre.contentMd);
console.log("preface dumped:", (pre.contentMd.match(/\S+/g) || []).length, "từ");
// In nguyên 2 câu chứa thương hiệu
for (const m of pre.contentMd.matchAll(/[^.!?\n][^.!?\n]*\bThe Source\b[^.!?\n]*[.!?]/g)) {
  console.log("\n>>> " + m[0].replace(/\s+/g, " ").trim());
}
await db.$disconnect();
