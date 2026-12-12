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
// đoạn research directions nằm ở mục nào?
const iw = body3.indexOf("The research directions the weighting");
const heads = [...body3.matchAll(/^## 3\.(\d) (.+)$/gm)].map((m) => ({ n: m[1], t: m[2], idx: m.index }));
let sec = "?";
for (const h of heads) if (h.idx < iw) sec = "3." + h.n;
console.log("Đoạn 'research directions (temporal/active/self/standardised)' nằm ở §" + sec);
console.log("... " + body3.slice(iw - 100, iw + 1500).replace(/\s+/g, " "));
// refs [76]-[78] + [5], [43]
const refs = byKey["references"];
for (const n of [5, 43, 49, 76, 77, 78]) {
  const m = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  console.log(`\n[${n}] ${m ? m[1].slice(0, 95) : "KHÔNG THẤY"}`);
}
// mục lục ch3
console.log("\n=== 9 MỤC CH3 ===");
for (const h of heads) console.log(`3.${h.n} ${h.t}`);
await db.$disconnect();
