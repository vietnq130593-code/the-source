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
const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const chs = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true } });
const CH3 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";
const body3 = byKey[`body:${CH3}`];

// 1) §3.7 listwise — nội dung hiện tại
const i37 = body3.indexOf("## 3.7 ");
const i38 = body3.indexOf("## 3.8 ");
console.log("=== §3.7 HIỆN TẠI (listwise) ===");
console.log(body3.slice(i37, i38).slice(0, 2600));

// 2) 'lexical' trong body ch3 — có chỗ nào nói lexical = sparse?
const lex = (body3.match(/lexical/gi) || []).length;
console.log("\n=== 'lexical' trong body ch3:", lex, "lần ===");
const posLex = body3.search(/lexical/i);
console.log(body3.slice(Math.max(0, posLex - 80), posLex + 150).replace(/\s+/g, " "));

// 3) attention/transformer được giới thiệu ở ch1/ch2 chưa?
for (const ch of chs.slice(0, 2)) {
  const b = byKey[`body:${ch.id}`] ?? "";
  const att = (b.match(/attention/gi) || []).length;
  console.log(`\nch "${ch.title.slice(0, 26)}": attention ${att} lần`);
  if (att) {
    const p = b.search(/attention/gi);
    console.log("   … " + b.slice(Math.max(0, p - 100), p + 180).replace(/\s+/g, " "));
  }
}
// 4) refs liên quan
const refs = byKey["references"];
console.log("\n=== REFS LIÊN QUAN ===");
for (const n of [1, 3, 6, 9, 10, 12, 18, 44, 68, 75, 79, 80, 17, 57, 70, 71, 74]) {
  const m = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  console.log(`[${n}] ${m ? m[1].slice(0, 100) : "KHÔNG TÌM THẤY"}`);
}
await db.$disconnect();
