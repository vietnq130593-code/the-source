// ĐỢT 9 CH5 (15/12/2026) — DUMP BODY:CH5 POST-ĐỢT-8 (input cho mở rộng cụm E §5.8 + §5.10).
// CHỈ ĐỌC — khuôn c5-r8-dump.mjs. Outputs: c5-r9-body-post-r8.md + c5-r9-cur-s58.md +
// c5-r9-cur-s510.md + console: số từ, lượt trích, pool nguồn 2 vùng, first-appearance [97]+.
// Ràng buộc cụm E (worklist): §5.8 đích 1.200–1.400 (pool b9: [102] HippoRAG · [6] STAR-RAG
// · [9] SimGRAG thuần · [3] LightRAG · [12] ToG 2.0 · [37] FRAG · [5] CommunityKG · [18] mmRAG)
// · §5.10 đích 1.250–1.450 (pool b7: [87] HippoRAG 2 · [102] HippoRAG · [94] MIRIX-2.0 ·
// [23] MemOnce · [76] HiVe-Mem · [107] MeMAT · [77] MemFolder). [107] first-appear @§5.10 —
// KHÔNG trích [107] trong §5.8 mới; [108] first @§5.11 cấm cả 2 vùng.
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r9-body-post-r8.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch5 post-đợt-8: ${wc(t)} từ · ${idx.length} mục`);
const g = (n) => idx.find((x) => x.s === String(n));
const s8 = g(8), s9 = g(9), s10 = g(10), s11 = g(11);
const sec58 = t.slice(s8.i, s9.i);
const sec510 = t.slice(s10.i, s11.i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r9-cur-s58.md", sec58);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r9-cur-s510.md", sec510);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
for (const [name, sec, dest] of [["§5.8", sec58, "1.200–1.400"], ["§5.10", sec510, "1.250–1.450"]]) {
  const c = cite(sec);
  const hi97 = c.filter((n) => n >= 97);
  console.log(`${name} hiện tại: ${wc(sec)} từ · ${c.length} lượt/${new Set(c).size} nguồn → đích ${dest}`);
  console.log(`  pool:`, [...new Set(c)].sort((a, b) => a - b).join(",") || "(trống)");
  console.log(`  lượt [97]+ trong vùng: ${hi97.length} (${hi97.join(",")})`);
  const per = {};
  for (const n of c) per[n] = (per[n] || 0) + 1;
  console.log("  đếm từng nguồn:", Object.entries(per).map(([k, v]) => `[${k}]:${v}`).join(" "));
}
// first-appearance order [97]+ toàn body + mục chứa first (giữ nguyên thứ tự đợt 3)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
const ord = [...first.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
console.log(`first-appearance [97]+: ${ord.join(",")} ${ord.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108" ? "(ĐÚNG thứ tự đợt 3)" : "(LỆCH!)"}`);
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §5.${secOf(i)}`);
console.log(`mở §5.9: ${JSON.stringify(t.slice(s9.i, s9.i + 200))}`);
console.log(`mở §5.11: ${JSON.stringify(t.slice(s11.i, s11.i + 200))}`);
await db.$disconnect();
