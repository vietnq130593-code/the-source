// ĐỢT 8 CH6 (18/12/2026) — DUMP BODY:CH6 POST-ĐỢT-7 (input cho mở rộng cụm D §6.6).
// CHỈ ĐỌC — khuôn c6-r6-dump.mjs, vùng ĐƠN §6.6. Outputs: c6-r7-body-backup.md (toàn
// body — rollback) + c6-r7-cur-s66.md (vùng mở rộng) + console: số từ, lượt trích,
// pool nguồn vùng, first-appearance [109]+ theo mục, ranh giới splice, câu mở vùng kế.
// Ràng buộc cụm D: §6.6 pool b7 ([14][15][12][3][65] tái dùng + [119][120][121][122][123]
// MỚI b7) — [119]-[123] first @§6.6; KHÔNG trích [109]–[118] (§6.1/§6.2/§6.5) · [124]
// (§6.9) · [125] (§6.9); KHÔNG đụng đánh số. Artifact giữ nguyên: prompt verbatim
// "How confident are you in this answer? (0-100%)" + TRIO [14] — KHÔNG diễn lại.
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r7-body-backup.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch6 post-đợt-7: ${wc(t)} từ (kỳ vọng 13.755) · ${idx.length} mục`);
if (idx.length !== 10) { console.error("★ Sai số mục — dừng"); process.exit(1); }
const g = (n) => idx.find((x) => x.s === String(n));
const s66 = t.slice(g(6).i, g(7).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r7-cur-s66.md", s66.trimEnd() + "\n");
console.log(`§6.6 hiện tại: ${wc(s66)} từ (đích cụm D 3.000–3.200)`);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c66 = cite(s66);
const per66 = {};
for (const n of c66) per66[n] = (per66[n] || 0) + 1;
console.log(`§6.6 trích: ${c66.length} lượt / ${new Set(c66).size} nguồn → pool:`, [...new Set(c66)].sort((a, b) => a - b).join(","));
console.log(`   lượt từng nguồn: ` + Object.entries(per66).map(([k, v]) => `[${k}]:${v}`).join(" "));
const pool66 = new Set([3, 12, 14, 15, 65, 119, 120, 121, 122, 123]);
const off66 = [...new Set(c66)].filter((n) => !pool66.has(n));
if (off66.length) console.log("★ §6.6 có nguồn NGOÀI pool b7: " + off66.join(",") + " — rà kỹ trước khi mở rộng");
// first-appearance [109]+ toàn body + mục chứa first (FA_SEC bất biến)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 109 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
console.log("first-appearance [109]+ theo mục (FA_SEC đợt 3 phải bất biến):");
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §6.${secOf(i)}`);
// ranh giới splice 1 vùng đơn (head trước §6.6 · tail từ §6.7)
console.log(`mở §6.6: ${JSON.stringify(t.slice(g(6).i, g(6).i + 140))}`);
console.log(`đuôi §6.5 (head giữ nguyên): ${JSON.stringify(t.slice(g(6).i - 110, g(6).i))}`);
console.log(`mở §6.7 (tail giữ nguyên): ${JSON.stringify(t.slice(g(7).i, g(7).i + 140))}`);
// số đoạn vùng + artifact
const paras = s66.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
console.log(`§6.6 hiện có ${paras.length} khối — từng khối ${paras.map((p) => wc(p)).join("/")} từ`);
console.log(`prompt verbatim còn nguyên: ${s66.includes("How confident are you in this answer? (0-100%)")}`);
console.log(`TRIO tên hiện §6.6: ${(s66.match(/TRIO/g) || []).length} lượt`);
// 90% + 0-100% + số đặc thù b7 trong vùng
for (const s of ["90%", "0-100%", "abstain", "abstention"]) console.log(`chuỗi '${s}' trong §6.6: ${(s66.match(new RegExp(s, "g")) || []).length} lượt`);
await db.$disconnect();
