// ĐỢT 11 CH6 (18/12/2026) — DUMP BODY:CH6 POST-ĐỢT-10 (input cho cổng sàn + gap-scan + verify đợt 11).
// Khuôn c6-r9-dump.mjs nhưng CHỈ ĐỌC toàn chương (đợt 11 không mở rộng — chỉ kiểm soát).
// Outputs: c6-r10-body-dump.md (backup/rollback + nguyên liệu soi adjudication) + console:
// tổng từ (kỳ 20.438) · 10 mục từng mục từ/trích (kỳ 3457/1584/2799/1545/1193/3117/2322/1290/2301/552)
// · FA_SEC bất biến · guard 6 câu đợt 5–10 đúng 1 lần · 衜 dự trữ 5 chuỗi 0 lượt · SkinMind/TRIO/
// UC Berkeley · byte sizes ch0–ch5 nguyên vẹn. Sai số → DỪNG điều tra, không ghi DB.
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
  console.error("DATABASE_URL không phải postgresql:// — restore từ /tmp/my-project/.env rồi chạy lại");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const t = r.contentMd;
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r10-body-dump.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(t);
console.log(`body:ch6 post-đợt-10: ${words} từ (kỳ vọng 20.438) · ${t.length} chars`);
if (words < 20380 || words > 20495) { console.error("★ Sai số từ — DỪNG điều tra (kỳ 20.438, band 20.380–20.495)"); process.exit(1); }
const idx = [...t.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
if (idx.length !== 10) { console.error("★ Sai số mục — DỪNG (kỳ 10)"); process.exit(1); }
const g = (n) => idx.find((x) => x.s === String(n));
const secEnd = (n) => (g(n + 1) ? g(n + 1).i : t.length);
const EXPECT_W = { 1: 3457, 2: 1584, 3: 2799, 4: 1545, 5: 1193, 6: 3117, 7: 2322, 8: 1290, 9: 2301, 10: 552 };
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
let secAllOK = true;
const totCites = cite(t);
console.log("từng mục (từ · trích — kỳ vọng đợt 10):");
for (let n = 1; n <= 10; n++) {
  const sec = t.slice(g(n).i, secEnd(n));
  const w = wc(sec), c = cite(sec).length;
  const ok = w === EXPECT_W[n];
  if (!ok) secAllOK = false;
  console.log(`  §6.${n}: ${w} từ · ${c} trích ${ok ? "" : `★ KỲ ${EXPECT_W[n]}`}`);
}
const intro = wc(t.slice(0, g(1).i));
console.log(`intro: ${intro} từ`);
if (!secAllOK) { console.error("★ Section word counts sai lệch đợt 10 — DỪNG"); process.exit(1); }
console.log(`toàn body trích: ${totCites.length} lượt / ${new Set(totCites).size} nguồn (kỳ 728 lượt / 42 nguồn)`);
// ── FA_SEC bất biến (map MỘT lần đợt 3) ──
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 109 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
const FA_SEC = { 109: "1", 110: "1", 111: "1", 112: "1", 113: "1", 114: "1", 115: "2", 116: "2", 117: "4", 118: "5", 119: "6", 120: "6", 121: "6", 122: "6", 123: "6", 124: "9", 125: "9" };
let faOK = true;
for (const [n, sec] of Object.entries(FA_SEC)) if (secOf(first.get(+n)) !== sec) { faOK = false; console.error(`  ★ [${n}] first @§6.${secOf(first.get(+n))} kỳ §6.${sec}`); }
console.log(`FA_SEC [109]–[125] bất biến: ${faOK ? "PASS" : "FAIL"}`);
if (!faOK) process.exit(1);
// ── guard 6 câu mở khối đợt 5–10 (mỗi câu đúng 1 lần) ──
const GUARDS = [
  ["A1.1 (đợt 5)", "holding a working memory of the thought process"],
  ["B1.6 (đợt 6)", "the recognition that retrieval can fail is becoming part of what a serious pipeline assumes"],
  ["C1.8 (đợt 7)", "What the framework adds up to is a discipline rather than a toolkit"],
  ["D1.1 (đợt 8)", "calibration a pipeline problem rather than a scoring problem"],
  ["E1.1 (đợt 9)", "The gate exists because the pool will not clean itself"],
  ["F-guard (đợt 10)", "routing decision in miniature"],
];
for (const [name, s] of GUARDS) {
  const n = t.split(s).length - 1;
  console.log(`guard ${name}: ${n} lượt ${n === 1 ? "" : "★ KỲ 1"}`);
  if (n !== 1) process.exit(1);
}
// ── 衜 dự trữ 6 cụm — kiểm 0 lượt (chỉ tiêu khi cổng sàn <18.000) ──
for (const s of ["From RAG to Memory", "non-parametric", "schema-driven", "community structures", "educational"])
  console.log(`衜 '${s}': ${t.split(s).length - 1} lượt (kỳ 0)`);
console.log(`衜 'fact-checking': ${t.split("fact-checking").length - 1} lượt (kỳ 3 @§6.8)`);
console.log(`'police equipment': ${t.split("police equipment").length - 1} lượt (kỳ 1 — skeleton)`);
console.log(`'fraud detection': ${t.split("fraud detection").length - 1} lượt (kỳ 0 @§6.6)`);
// ── counts kiểm soát đặc thù ──
console.log(`'SkinMind' toàn body: ${(t.match(/SkinMind/g) || []).length} lượt (kỳ 1 @§6.9)`);
console.log(`'TRIO': ${(t.match(/TRIO/g) || []).length} lượt (kỳ 2 @§6.6)`);
console.log(`'UC Berkeley': ${(t.match(/UC Berkeley/g) || []).length} lượt (kỳ 1 @§6.8)`);
console.log(`'Reciprocal Rank Fusion': ${(t.match(/Reciprocal Rank Fusion/g) || []).length} lượt (kỳ 1 @§6.7 — role, không công thức)`);
console.log(`công thức CRAG fenced: ${t.includes("```\nFinal Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency\n```") ? "còn nguyên" : "★ MẤT"}`);
console.log(`prompt verbatim: ${t.split("How confident are you in this answer? (0-100%)").length - 1} lượt (kỳ 1 @§6.6)`);
// ── byte sizes ch0–ch5 nguyên vẹn (bảo chứng 10 đợt không đụng chương cũ) ──
const SIZES = { ch0: ["e34477c1-4c33-474f-83f1-84854b8bf911", 50036], ch1: ["a558759c-d86b-44e0-88d2-3e1d21184537", 42782], ch2: ["cfbc638f-4c75-4655-ac7c-aaf5c4bce555", 82425], ch3: ["da3926a2-b18c-4be0-938e-ad0a3c7010e0", 73682], ch5: ["39d8dddf-f073-44fd-b44a-804384e22be1", 143222] };
let sizesOK = true;
for (const [k, [id, v]] of Object.entries(SIZES)) {
  const c = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } })).contentMd.length;
  console.log(`${k}: ${c} chars ${c === v ? "" : `★ KỲ ${v}`}`);
  if (c !== v) sizesOK = false;
}
if (!sizesOK) { console.error("★ Chương cũ bị đụng — DỪNG điều tra"); process.exit(1); }
console.log("\n✓ DUMP ĐỢT 11 OK — body khớp đợt 10 trọn vẹn, tiếp tục cổng sàn");
await db.$disconnect();
