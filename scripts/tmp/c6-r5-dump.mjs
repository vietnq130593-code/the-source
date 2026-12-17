// ĐỢT 6 CH6 (18/12/2026) — DUMP BODY:CH6 POST-ĐỢT-5 (input cho mở rộng cụm B §6.2 + §6.5).
// CHỈ ĐỌC — khuôn c6-r4-dump.mjs. Outputs: c6-r5-body-backup.md (toàn body — rollback) +
// c6-r5-cur-s62.md + c6-r5-cur-s65.md (2 vùng mở rộng) + console: số từ, lượt trích,
// pool nguồn từng vùng, first-appearance [109]+ theo mục, ranh giới splice, câu mở vùng kế.
// Ràng buộc cụm B: §6.2 pool b5 ([13][11][6][15][18][40][115][116]) · §6.5 pool b6
// ([1][6][8][37][75][118]) — KHÔNG trích [117] (first @§6.4) hay [119]+ (first @§6.6+).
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const t = r.contentMd;
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r5-body-backup.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch6 post-đợt-5: ${wc(t)} từ (kỳ vọng 9.048) · ${idx.length} mục`);
if (idx.length !== 10) { console.error("★ Sai số mục — dừng"); process.exit(1); }
const g = (n) => idx.find((x) => x.s === String(n));
const s62 = t.slice(g(2).i, g(3).i);
const s65 = t.slice(g(5).i, g(6).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r5-cur-s62.md", s62.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r5-cur-s65.md", s65.trimEnd() + "\n");
console.log(`§6.2 hiện tại: ${wc(s62)} từ (đích cụm B 1.550–1.750)`);
console.log(`§6.5 hiện tại: ${wc(s65)} từ (đích cụm B 1.150–1.350)`);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
for (const [nm, sec] of [["§6.2", s62], ["§6.5", s65]]) {
  const c = cite(sec);
  console.log(`${nm} trích: ${c.length} lượt / ${new Set(c).size} nguồn → pool:`, [...new Set(c)].sort((a, b) => a - b).join(","));
}
// first-appearance [109]+ toàn body + mục chứa first (FA_SEC bất biến)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 109 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
console.log("first-appearance [109]+ theo mục (FA_SEC đợt 3 phải bất biến):");
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §6.${secOf(i)}`);
// ranh giới splice 2 vùng
console.log(`mở §6.2: ${JSON.stringify(t.slice(g(2).i, g(2).i + 140))}`);
console.log(`đuôi §6.1 (head giữ nguyên): ${JSON.stringify(t.slice(g(2).i - 110, g(2).i))}`);
console.log(`mở §6.3 (giữa 2 vùng — giữ nguyên): ${JSON.stringify(t.slice(g(3).i, g(3).i + 140))}`);
console.log(`mở §6.6 (tail giữ nguyên): ${JSON.stringify(t.slice(g(6).i, g(6).i + 140))}`);
// số đoạn từng vùng
for (const [nm, sec] of [["§6.2", s62], ["§6.5", s65]]) {
  const paras = sec.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`${nm} hiện có ${paras.length} khối — từng khối ${paras.map((p) => wc(p)).join("/")} từ`);
}
await db.$disconnect();
