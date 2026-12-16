// ĐỢT 5 CH6 (18/12/2026) — DUMP BODY:CH6 POST-ĐỢT-4 (input cho mở rộng cụm A §6.1).
// CHỈ ĐỌC — khuôn c5-r8-dump.mjs. Outputs: c6-r4-body-backup.md (toàn body — rollback) +
// c6-r4-cur-s61.md (§6.1 hiện tại) + console: số từ, lượt trích, pool nguồn §6.1,
// first-appearance [109]+ theo mục, ranh giới splice, câu mở §6.2 (transition).
// Ràng buộc cụm A: §6.1 là vùng MỞ RỘNG (b1 pool đã map đợt 3: [109] b1[1] · [110] b1[2] ·
// [111] b1[7] · [112] b1[5] · [113] b1[14] · [114] b1[3] · [1] b1[8] · [21] b1[11] ·
// [42] b1[9] · [49] b1[4]). KHÔNG trích [115]–[125] trong §6.1 mới (first @§6.2+ theo
// key-map đợt 3) — giữ FA_SEC bất biến. First [112] phải SAU first [113] trong §6.1
// (hậu quả có chủ đích P2/P3 đợt 4).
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r4-body-backup.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch6 post-đợt-4: ${wc(t)} từ (kỳ vọng 6.495) · ${idx.length} mục`);
if (idx.length !== 10) { console.error("★ Sai số mục — dừng"); process.exit(1); }
const g = (n) => idx.find((x) => x.s === String(n));
const s61 = t.slice(g(1).i, g(2).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r4-cur-s61.md", s61.trimEnd() + "\n");
console.log(`§6.1 hiện tại: ${wc(s61)} từ (kỳ vọng 904) · đích cụm A 3.400–3.600 (+2.700–3.000 ước band)`);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c = cite(s61);
console.log(`  trích: ${c.length} lượt / ${new Set(c).size} nguồn → pool:`, [...new Set(c)].sort((a, b) => a - b).join(","));
const off = [...new Set(c)].filter((n) => (n >= 115 && n <= 125));
if (off.length) console.log(`  ★ CẢNH BÁO: §6.1 đang trích [115]+ (${off.join(",")}) — phải bỏ khi mở rộng`);
// first-appearance [109]+ toàn body + mục chứa first (FA_SEC bất biến)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 109 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
console.log("first-appearance [109]+ theo mục (FA_SEC đợt 3 phải bất biến):");
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §6.${secOf(i)}`);
// vị trí first [112]/[113] TRONG §6.1 (bất biến P2/P3: [112] SAU [113])
const f113 = s61.indexOf("[113]"), f112 = s61.indexOf("[112]");
console.log(`§6.1 first [113] @${f113} · first [112] @${f112} → ${f113 >= 0 && f112 >= 0 && f113 < f112 ? "[113] TRƯỚC [112] (bất biến P2/P3 — giữ)" : "KIỂM TRA!"}`);
// câu mở §6.2 (transition sau vùng thay thế)
console.log(`mở §6.2: ${JSON.stringify(t.slice(g(2).i, g(2).i + 160))}`);
// đuôi intro (trước §6.1 — byte-identical head)
console.log(`đuôi intro: ${JSON.stringify(t.slice(g(1).i - 130, g(1).i))}`);
// số đoạn §6.1 hiện tại
const paras = s61.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
console.log(`§6.1 hiện có ${paras.length} đoạn văn — từng đoạn ${paras.map((p) => wc(p)).join("/")} từ`);
await db.$disconnect();
