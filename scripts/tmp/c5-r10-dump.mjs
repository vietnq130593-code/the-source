// ĐỢT 10 CH5 (15/12/2026) — DUMP BODY:CH5 POST-ĐỢT-9 (input cho mở rộng cụm F §5.11 + §5.12).
// CHỈ ĐỌC — khuôn c5-r9-dump.mjs. Outputs: c5-r10-body-post-r9.md + c5-r10-cur-s511.md +
// c5-r10-cur-s512.md + console: số từ, lượt trích, pool nguồn 2 vùng, first-appearance [97]+.
// Ràng buộc cụm F (worklist): §5.11 đích 3.400–3.600 (pool b3 đã map key-map bảng B:
// [2] Graph RAG · [3] LightRAG/Simple · [6] STAR-RAG · [9] SimGRAG · [12] ToG 2.0 · [13] TruthfulRAG
// · [15] mKG-RAG · [28] Temporal-Causal · [33] Document KG · [43] HybridRAG · [87] HippoRAG 2
// · [92] Intelligent decision support · [108] ICCAMS) · §5.12 đích 500–700 (chốt + transition ch6,
// không trích mới ngoài tổng hợp — [2] b3[3] cho mầm self-correcting nếu cần).
// [108] ICCAMS first-appear @§5.11 — PHẢI giữ (5 lượt có sẵn ở skeleton); cấm trích [108] trước §5.11.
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r10-body-post-r9.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch5 post-đợt-9: ${wc(t)} từ · ${idx.length} mục`);
const g = (n) => idx.find((x) => x.s === String(n));
const s11 = g(11), s12 = g(12);
const sec511 = t.slice(s11.i, s12.i);
const sec512 = t.slice(s12.i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r10-cur-s511.md", sec511);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r10-cur-s512.md", sec512);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
for (const [name, sec, dest] of [["§5.11", sec511, "3.400–3.600"], ["§5.12", sec512, "500–700"]]) {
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
console.log(`mở §5.11: ${JSON.stringify(t.slice(s11.i, s11.i + 300))}`);
console.log(`mở §5.12: ${JSON.stringify(t.slice(s12.i, s12.i + 300))}`);
console.log(`kết §5.12 (300 ký cuối): ${JSON.stringify(t.slice(t.length - 300))}`);
await db.$disconnect();
