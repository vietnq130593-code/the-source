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
const CH3 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";
const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const body3 = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]))[`body:${CH3}`];
const heads = [...body3.matchAll(/^## 3\.(\d) /gm)].map((m) => ({ n: m[1], idx: m.index }));
const secOf = (pos) => { let s = "intro"; for (const h of heads) if (h.idx <= pos) s = "3." + h.n; return s; };
for (const term of [/bi-?encoder/gi, /cross-?encoder/gi, /tagrag/gi, /star-?\s?rag/gi, /tor-?\s?rag/gi, /schema[- ]?match\w*/gi, /mmrag/gi, /ms ?marco/gi, /natural questions/gi, /community ?kg/gi]) {
  term.lastIndex = 0;
  const marks = [];
  let m;
  while ((m = term.exec(body3))) marks.push({ i: m.index, s: m[0] });
  if (marks.length) {
    const secs = marks.map((x) => secOf(x.i));
    console.log(`${marks[0].s}: ${marks.length} lần → các mục: ${[...new Set(secs)].join(", ")} (lần đầu: ${secs[0]})`);
  }
}
// đoạn TagRAG/ToR-RAG nằm ở mục nào + toàn câu
const p = body3.search(/tag- and tree-structured/i);
console.log("\nTagRAG/ToR-RAG câu đầy đủ (mục " + secOf(p) + "):");
console.log("… " + body3.slice(p - 200, p + 350).replace(/\s+/g, " "));
await db.$disconnect();
