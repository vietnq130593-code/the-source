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
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const body3 = byKey[`body:${CH3}`];
// §3.8 listwise
const i38 = body3.indexOf("## 3.8 ");
const i39 = body3.indexOf("## 3.9 ");
console.log("=== §3.8 HIỆN TẠI (listwise LLM) ===");
console.log(body3.slice(i38, i39));
console.log("\n=== §3.9 (đoạn schema-matching + research directions cuối) ===");
const i39end = body3.indexOf("## 3.9 ");
const tail = body3.slice(i39end);
const sm = tail.search(/schema[- ]matching/i);
console.log("… " + tail.slice(Math.max(0, sm - 350), sm + 250).replace(/\s+/g, " "));
// §3.3 research directions 4 thuật ngữ
const iw = tail.search(/The research directions/i);
console.log("\n=== research directions (§3.9?) ===");
console.log("… " + tail.slice(iw, iw + 700).replace(/\s+/g, " "));
// refs chứa rerank/ranking
const refs = byKey["references"];
console.log("\n=== REFS CHỨA 'RERANK/RANKING/LISTWISE' ===");
for (const m of refs.matchAll(/^\[(\d+)\] (.+?) —/gm)) {
  if (/rerank|ranking|listwise|ColBERT|fusion|hybrid|cross-modal|weighted/i.test(m[2])) console.log(`[${m[1]}] ${m[2].slice(0, 95)}`);
}
await db.$disconnect();
