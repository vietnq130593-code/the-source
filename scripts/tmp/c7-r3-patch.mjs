// ĐỢT 4 CH7 (18/12/2026) — VÁ 8 LƯỢT TRÍCH DẪN BODY (P1–P8, xem c7-r3-review.md phần E).
// KHÔNG đụng đánh số: mọi lượt vá đổi/thêm/bỏ trích vào số ĐÃ CÓ [1]–[143] (chỉ tái dùng [1]–[125]);
// KHÔNG đụng references, KHÔNG đụng appendix (0 chú giải [126]–[143] mô tả mảng bị vá — đã kiểm,
// xem review E). Guard idempotent + backup + verify byte-khớp sau ghi (khuôn c6-r3-patch.mjs).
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp";

// ── 1. Đọc body hiện tại ──
const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
if (!sec) throw new Error("không tìm thấy body:ch7");
const body0 = sec.contentMd;
const words0 = (body0.match(/\S+/g) || []).length;

// ── 2. Guard idempotent: nếu cả 8 vá đã áp thì thoát (TRƯỚC mọi validate — khuôn c6-r3) ──
const PATCHES = [
  // [tên, chuỗi-tìm-ĐÚNG-1-lần, chuỗi-thay, lý do ngắn (bài gốc tự trích)]
  ["P1 §7.3 future thêm [18]",
   "plus temporal-causal encoding for narrative documents [28], and tailored deployments",
   "plus temporal-causal encoding for narrative documents [18, 28], and tailored deployments",
   "b6 dòng 'Future research is focusing on reducing the computational overhead... more efficient data structures and query optimization [8]→[18]' — clause cheaper-structures/defer thiếu nguồn; [7]→[28] chỉ neo temporal-causal"],
  ["P2 §7.4 when-how thêm [37]",
   "the field split over when and how to retrieve during reasoning [12, 3].",
   "the field split over when and how to retrieve during reasoning [12, 3, 37].",
   "b3 dòng 'fundamental differences in when and how retrieval operations are performed [2,4]→[3],[37]' — [37]=b3[4] bị thiếu cho claim when-and-how"],
  ["P3 §7.4 Ahead bỏ [3]",
   "precedent alignment in law [12, 3, 37].",
   "precedent alignment in law [12, 37].",
   "b3 §Future chỉ trích [1,4]→[12],[37] cho finer-models + hybrid + domain-checks; [2]→[3] chỉ neo knowledge-density/crude-threshold (đã neo riêng câu 'honest edges') — [3] thừa ở đây"],
  ["P4 §7.7 education thêm [108]",
   "education sizing retrieval depth to the student;",
   "education sizing retrieval depth to the student [108];",
   "b11 dòng 'educational RAG systems could provide more appropriate scaffolding and support [7]→[108]' — clause education thiếu nguồn trong chuỗi liệt kê"],
  ["P5 §7.9 adaptation bỏ [14]",
   "one mechanism regardless of complexity [65, 14];",
   "one mechanism regardless of complexity [65];",
   "b4 dòng 'agentic approaches allow for dynamic adaptation of retrieval strategies... [10]→[65]' — [8]→[14] chỉ neo iterative-refinement (clause 1) + individual-optimization (clause 4), không neo adaptation — [14] thừa ở clause này"],
  ["P6 §7.10 navigation thêm [12]",
   "the speed and the quality of what the system knows [24].",
   "the speed and the quality of what the system knows [24, 12].",
   "b1 dòng 'Efficient navigation through this cycle determines the quality and speed of knowledge acquisition [2]→[12]' — claim navigation-decides-speed-quality thiếu nguồn; [3]→[24] chỉ neo cycle-định nghĩa"],
  ["P7 §7.10 gap-narrows thêm [21, 12]",
   "a gap strategic sparse-plus-knowledge-guided implementation narrows [16].",
   "a gap strategic sparse-plus-knowledge-guided implementation narrows [16, 21, 12].",
   "b1 dòng 'strategic implementation of sparse reading and knowledge-guided retrieval can substantially narrow this performance gap... [1,2]→[21],[12]' — clause narrows thiếu 2 nguồn; [5]→[16] chỉ neo frameworks-score-lower"],
  ["P8 §7.10 road-ahead bỏ [24]",
   "self-improving frameworks that learn from their own outcomes [21, 12, 24].",
   "self-improving frameworks that learn from their own outcomes [21, 12].",
   "b1 §Future trích [1,2]→[21],[12] cho hybrid + 4 hướng (adaptive/KG/cross-modal/self-improving); [3]→[24] chỉ neo limitations (đã neo riêng câu 'What remains hard') — [24] thừa ở đây"],
];

const allApplied = (text) => PATCHES.every(([, find]) => !text.includes(find));
if (allApplied(body0)) {
  console.log("ĐÃ VÁ đợt 4 rồi (không còn chuỗi-tìm nào) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
console.log(`body trước vá: ${words0} từ (kỳ vọng 6.421)`);
if (words0 !== 6421) throw new Error(`body trước vá ${words0} ≠ 6.421 — dừng điều tra`);

// ── 3. Áp từng vá: chuỗi-tìm phải có mặt ĐÚNG 1 LẦN ──
let out = body0;
for (const [name, find, repl, why] of PATCHES) {
  const nFind = out.split(find).length - 1;
  if (nFind === 0 && out.includes(repl)) { console.log(`   ${name}: đã vá trước đó — bỏ qua`); continue; }
  if (nFind !== 1) throw new Error(`${name}: chuỗi-tìm xuất hiện ${nFind} lần (kỳ vọng 1) — dừng an toàn`);
  if (out.includes(repl)) throw new Error(`${name}: chuỗi-thay đã có mặt trước khi vá — double-check`);
  out = out.replace(find, repl);
  console.log(`   ${name}: VÁ OK — ${why}`);
}
if (out === body0) throw new Error("không có thay đổi nào được áp — logic lỗi");

// ── 4. Kiểm băng + không đụng cấu trúc ──
const words1 = (out.match(/\S+/g) || []).length;
if (Math.abs(words1 - words0) > 10) throw new Error(`body đổi độ dài bất thường: ${words0} → ${words1} (kỳ vọng +1 — chỉ P4 thêm token)`);
const cites1 = [...out.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq1 = [...new Set(cites1)];
const dang = uniq1.filter((n) => n < 1 || n > 143);
if (dang.length) throw new Error("trích ngoài [1]-[143] sau vá: " + dang.join(","));
const newCited = uniq1.filter((n) => n >= 126);
if (newCited.length !== 18) throw new Error("18 nguồn mới [126]-[143] thiếu mặt sau vá: " + newCited.join(","));
const heads = [...out.matchAll(/^## 7\.(\d+)/gm)].map((m) => +m[1]);
if (heads.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 heading sai sau vá: " + heads.join(","));
const cjk = out.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (cjk) throw new Error("ký tự Việt/CJK sau vá: " + cjk.join(""));
if (/\{\{ch7-/.test(out)) throw new Error("placeholder {{ch7- còn sót");
if (out.includes("TODO") || out.includes("XXX")) throw new Error("TODO/XXX xuất hiện");
// lượt từng nguồn mới [126]-[143] phải KHÔNG đổi ( vá chỉ đụng tái dùng [1]-[125] )
const expectedNew = { 126: 3, 127: 2, 128: 1, 129: 7, 130: 3, 131: 3, 132: 1, 133: 2, 134: 1, 135: 1, 136: 1, 137: 3, 138: 2, 139: 4, 140: 1, 141: 11, 142: 2, 143: 3 };
const gotNew = {};
for (const n of cites1.filter((n) => n >= 126)) gotNew[n] = (gotNew[n] || 0) + 1;
const diffNew = Object.entries(expectedNew).filter(([n, c]) => gotNew[n] !== c);
if (diffNew.length) throw new Error("lượt nguồn mới [126]-[143] đổi sau vá: " + JSON.stringify(diffNew));
console.log(`body sau vá: ${words0} → ${words1} từ (±${Math.abs(words1 - words0)}) | trích ${cites1.length} lượt / ${uniq1.length} nguồn | 18 nguồn mới [126]-[143] lượt KHÔNG đổi | 12 heading OK | 0 Việt/CJK | 0 placeholder`);

// ── 5. Backup ──
fs.mkdirSync(`${T}/c7-r3-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r3-backups/body-before-patch.md`, body0);
console.log("backup → c7-r3-backups/body-before-patch.md (6.421 từ — rollback: ghi lại file này nếu cần)");

// ── 6. GHI 1 lần body (appendix + references KHÔNG đụng) ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } }, data: { contentMd: out } });
console.log("GHI body:ch7 xong (P1–P8)");

// ── 7. Verify byte-khớp sau ghi + không đụng section khác ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
console.log(`byte-khớp body sau ghi: ${after.contentMd === out ? "ĐÚNG" : "LỆCH!"}`);
const refs = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
const rNums = [...refs.contentMd.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log(`refs nguyên vẹn: ${rNums.length} mục (kỳ vọng 143) — ${rNums.length === 143 ? "ĐẠT" : "LỆCH!"} (đợt 4 không đụng)`);
const apx = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "appendix" } } });
console.log(`appendix nguyên vẹn: ${apx.contentMd.length} chars (đợt 4 không đụng — 0 chú giải [126]-[143] mô tả mảng bị vá)`);
await db.$disconnect();
