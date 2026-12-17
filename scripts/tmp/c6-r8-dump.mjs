// ĐỢT 9 CH6 (18/12/2026) — DUMP BODY:CH6 POST-ĐỢT-8 (input cho mở rộng cụm E §6.7+§6.8).
// CHỈ ĐỌC — khuôn c6-r7-dump.mjs, 2 VÙNG LIỀN KỀ §6.7+§6.8 (splice 1 mối như đợt 7).
// Outputs: c6-r8-body-backup.md (toàn body — rollback) + c6-r8-cur-s67.md + c6-r8-cur-s68.md
// + console: số từ, lượt trích, pool nguồn từng vùng, first-appearance [109]+ theo mục,
// ranh giới splice, artifact kiểm (Paris/quadratic/40%/ratio 30-70).
// Ràng buộc cụm E: §6.7 pool b8 ([8][12][37][38] tái dùng + [116] Bridging Legal MỚI-chung
// 4 bài, first @§6.2 nên tái dùng hợp lệ) · §6.8 pool b4 ([37][17]) — KHÔNG trích [109]–[125]
// nào khác ngoài [116] trong §6.7/§6.8 (FA_SEC đợt 3 bất biến: [124]/[125] first @§6.9 cấm
// trước đó; [119]–[123] first @§6.6 — thuộc b7, ngoài pool cụm E). KHÔNG đụng đánh số.
// Artifact giữ nguyên: "Paris is the capital of Germany" [38] đúng 1 + quadratic [37] đúng 1
// · HyDE nối "Chapter 2" KHÔNG diễn lại cơ chế · công thức RRF giữ ch2 (KHÔNG công thức).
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r8-body-backup.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch6 post-đợt-8: ${wc(t)} từ (kỳ vọng 16.085) · ${idx.length} mục`);
if (idx.length !== 10) { console.error("★ Sai số mục — dừng"); process.exit(1); }
const g = (n) => idx.find((x) => x.s === String(n));
const s67 = t.slice(g(7).i, g(8).i);
const s68 = t.slice(g(8).i, g(9).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r8-cur-s67.md", s67.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r8-cur-s68.md", s68.trimEnd() + "\n");
console.log(`§6.7 hiện tại: ${wc(s67)} từ (đích cụm E 2.200–2.400 · bảng 2.3)`);
console.log(`§6.8 hiện tại: ${wc(s68)} từ (đích cụm E 1.250–1.400 · bảng 2.3)`);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
for (const [name, sec, poolArr] of [["§6.7", s67, [8, 12, 37, 38, 116]], ["§6.8", s68, [17, 37]]]) {
  const c = cite(sec);
  const per = {};
  for (const n of c) per[n] = (per[n] || 0) + 1;
  console.log(`${name} trích: ${c.length} lượt / ${new Set(c).size} nguồn → pool:`, [...new Set(c)].sort((a, b) => a - b).join(","));
  console.log(`   lượt từng nguồn: ` + Object.entries(per).map(([k, v]) => `[${k}]:${v}`).join(" "));
  const pool = new Set(poolArr);
  const off = [...new Set(c)].filter((n) => !pool.has(n));
  if (off.length) console.log(`★ ${name} có nguồn NGOÀI pool: ` + off.join(",") + " — rà kỹ trước khi mở rộng");
  const faBan = c.filter((n) => (n >= 109 && n <= 125) && n !== 116);
  if (faBan.length) console.log(`★ ${name} trích [109]+ ngoài [116]: ` + [...new Set(faBan)].join(","));
}
// first-appearance [109]+ toàn body + mục chứa first (FA_SEC bất biến)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 109 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
console.log("first-appearance [109]+ theo mục (FA_SEC đợt 3 phải bất biến):");
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §6.${secOf(i)}`);
// ranh giới splice 1 mối (head trước §6.7 · tail từ §6.9)
console.log(`mở §6.7: ${JSON.stringify(t.slice(g(7).i, g(7).i + 130))}`);
console.log(`đuôi §6.6 (head giữ nguyên): ${JSON.stringify(t.slice(g(7).i - 110, g(7).i))}`);
console.log(`mở §6.9 (tail giữ nguyên): ${JSON.stringify(t.slice(g(9).i, g(9).i + 130))}`);
// số đoạn vùng + artifact
for (const [name, sec] of [["§6.7", s67], ["§6.8", s68]]) {
  const paras = sec.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`${name} hiện có ${paras.length} khối — từng khối ${paras.map((p) => wc(p)).join("/")} từ`);
}
// artifact kiểm cụm E (giữ nguyên đúng số lượt)
for (const s of ['"Paris is the capital of Germany"', "quadratically or worse", "40%", "30%-distractor-to-70%-relevant", "Chapter 3 details with its formula", "UC Berkeley"])
  console.log(`chuỗi ${JSON.stringify(s)} trong vùng §6.7+§6.8: ${(s67 + "\n" + s68).split(s).length - 1} lượt`);
console.log(`'Reciprocal Rank Fusion' toàn vùng: ${((s67 + "\n" + s68).match(/Reciprocal Rank Fusion/g) || []).length} lượt (2 câu vai trò — KHÔNG công thức)`);
await db.$disconnect();
