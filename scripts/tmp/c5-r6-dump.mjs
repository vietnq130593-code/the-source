// ĐỢT 6 CH5 (15/12/2026) — DUMP BODY:CH5 POST-ĐỢT-5 (input cho mở rộng cụm B).
// CHỈ ĐỌC — khuôn c5-r5-dump.mjs. Outputs: c5-r6-cur-s53.md + c5-r6-cur-s59.md
// + console: số từ, lượt trích, first-appearance order [100]+ theo mục (giữ nguyên thứ tự đợt 3).
import { createRequire } from "module";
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) {
  console.error("DATABASE_URL không phải postgresql:// — dừng");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const t = r.contentMd;
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch5 post-đợt-5: ${wc(t)} từ · ${idx.length} mục`);
const s3 = idx.find((x) => x.s === "3"), s4 = idx.find((x) => x.s === "4");
const s9 = idx.find((x) => x.s === "9"), s10 = idx.find((x) => x.s === "10");
const s53 = t.slice(s3.i, s4.i), s59 = t.slice(s9.i, s10.i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r6-cur-s53.md", s53);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r6-cur-s59.md", s59);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c3 = cite(s53), c9 = cite(s59);
console.log(`§5.3 hiện tại: ${wc(s53)} từ · ${c3.length} lượt/${new Set(c3).size} nguồn → đích 1.650–1.850`);
console.log(`  pool:`, [...new Set(c3)].sort((a, b) => a - b).join(","));
console.log(`§5.9 hiện tại: ${wc(s59)} từ · ${c9.length} lượt/${new Set(c9).size} nguồn → đích 1.550–1.750`);
console.log(`  pool:`, [...new Set(c9)].sort((a, b) => a - b).join(","));

// first-appearance order [97]+ toàn body + mục chứa first
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
const ord = [...first.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
console.log(`first-appearance [97]+: ${ord.join(",")} ${ord.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108" ? "(ĐÚNG thứ tự đợt 3)" : "(LỆCH!)"}`);
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §5.${secOf(i)}`);
// trong vùng đợt 6 đụng (§5.3+§5.9): thứ tự các số 100+ xuất hiện
const reg = s53 + s59;
const fReg = new Map();
for (const m of reg.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 100 && !fReg.has(n)) fReg.set(n, m.index);
console.log(`trong §5.3+§5.9, 100+ xuất hiện lần đầu:`, [...fReg.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]).join(","));
await db.$disconnect();
