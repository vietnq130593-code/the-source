// ĐỢT 8 CH5 (15/12/2026) — DUMP BODY:CH5 POST-ĐỢT-7 (input cho mở rộng cụm D §5.7).
// CHỈ ĐỌC — khuôn c5-r7-dump.mjs. Outputs: c5-r8-cur-s57.md + console: số từ, lượt trích,
// pool nguồn §5.7, lượt [97]+ trong vùng, first-appearance order [97]+ toàn chương.
// Ràng buộc cụm D: §5.7 là vùng MỞ RỘNG (b11 pool: [106] SiReRAG · [105] Zhang · [88] RAPTOR
// · [13] TruthfulRAG · [5] CommunityKG · [15] mKG-RAG · [43] HybridRAG · [28] Temporal-Causal
// · [87] HippoRAG 2). KHÔNG trích [97]–[104] (first @§5.3) và [107]/[108] (first @§5.10/§5.11)
// trong §5.7 mới — giữ nguyên thứ tự first-appearance [97]→[108] đợt 3.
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r8-body-post-r7.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch5 post-đợt-7: ${wc(t)} từ · ${idx.length} mục`);
const g = (n) => idx.find((x) => x.s === String(n));
const s7 = g(7), s8 = g(8);
const s57 = t.slice(s7.i, s8.i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r8-cur-s57.md", s57);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c = cite(s57);
const hi97 = c.filter((n) => n >= 97);
console.log(`§5.7 hiện tại: ${wc(s57)} từ · ${c.length} lượt/${new Set(c).size} nguồn → đích 2.900–3.100`);
console.log(`  pool:`, [...new Set(c)].sort((a, b) => a - b).join(",") || "(trống)");
console.log(`  lượt [97]+ trong vùng: ${hi97.length} (${hi97.join(",")})`);
const per = {};
for (const n of c) per[n] = (per[n] || 0) + 1;
console.log("  đếm từng nguồn:", Object.entries(per).map(([k, v]) => `[${k}]:${v}`).join(" "));

// first-appearance order [97]+ toàn body + mục chứa first (giữ nguyên thứ tự đợt 3)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
const ord = [...first.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
console.log(`first-appearance [97]+: ${ord.join(",")} ${ord.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108" ? "(ĐÚNG thứ tự đợt 3)" : "(LỆCH!)"}`);
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §5.${secOf(i)}`);

// vị trí first của [105]/[106] TRONG §5.7 (phải giữ thứ tự tương đối khi mở rộng)
const f105 = s57.indexOf("[105]"), f106 = s57.indexOf("[106]");
console.log(`§5.7 first [105] @${f105} · first [106] @${f106} → ${f105 >= 0 && f106 >= 0 && f105 < f106 ? "[105] TRƯỚC [106] (giữ thứ tự này)" : "KIỂM TRA!"}`);
console.log(`mở §5.8: ${JSON.stringify(t.slice(s8.i, s8.i + 220))}`);
await db.$disconnect();
