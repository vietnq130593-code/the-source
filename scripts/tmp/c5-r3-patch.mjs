// ĐỢT 4 CH5 (15/12/2026) — VÁ 6 LƯỢT TRÍCH DẪN (P1–P6, xem c5-r3-review.md phần E).
// KHÔNG đụng đánh số: mọi lượt vá đổi/thêm trích vào số ĐÃ CÓ [1]–[108]; không đụng
// references/appendix. Guard idempotent + backup + verify byte-khớp sau ghi (khuôn c3-r5/c4-r5).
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
const T = "/home/z/my-project/scripts/tmp";

// ── 1. Đọc body hiện tại ──
const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
if (!sec) throw new Error("không tìm thấy body:ch5");
const body0 = sec.contentMd;
const words0 = (body0.match(/\S+/g) || []).length;

// ── 2. Guard idempotent: nếu cả 6 vá đã áp thì thoát ──
const PATCHES = [
  // [tên, chuỗi-tìm-ĐÚNG-1-lần, chuỗi-thay, lý do ngắn]
  ["P1 §5.5 workhorse [10]→[3]",
   "and updates as documents arrive or change [10].",
   "and updates as documents arrive or change [3].",
   "a06 trích [2]→[3] (Simple Is Effective) cho workhorse local-tier; worklist C2.2 ghi [2]"],
  ["P2 §5.5 hybrid thêm [3] cho local-precision",
   "relationship-aware precision that pure vector search cannot match, while",
   "relationship-aware precision that pure vector search cannot match [3], while",
   "a06: local precision ← [2]→[3]; câu gộp cần đủ [3]+[10]+[74]"],
  ["P3 §5.5 below-10K [10]→[3]",
   "incremental updates without graph rebuilds remain a practical edge [10].",
   "incremental updates without graph rebuilds remain a practical edge [3].",
   "a06: fewer than 10,000… less pronounced [2]→[3]; worklist C2.4 ghi [2]"],
  ["P4 §5.5 manufacturing [10]→[3]",
   "and quality procedures update frequently instead of opportunistically [10],",
   "and quality procedures update frequently instead of opportunistically [3],",
   "a06: lower computational requirements enable more frequent updates [2]→[3]"],
  ["P5 §5.5 financial [41]→[3]",
   "stay queryable precisely because maintenance is affordable [41].",
   "stay queryable precisely because maintenance is affordable [3].",
   "a06 trích [7] cho claim này nhưng refs b6 KHÔNG có mục [7] (dangling) → cơ chế [2]→[3]; [41]=KG-Anchored power-systems sai đất"],
  ["P6 §5.7 static-hierarchy [88]→[105]",
   "mismatching broad questions and specific ones alike [88].",
   "mismatching broad questions and specific ones alike [105].",
   "a11: static/predetermined/mismatch ← [9]→[105] Zhang; [88] không tự phê phán RAPTOR"],
];

const appliedCount = PATCHES.filter(([, find]) => !body0.includes(find)).length;
if (appliedCount === PATCHES.length) {
  console.log("ĐÃ VÁ đợt 4 rồi (không còn chuỗi-tìm nào trong body) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 3. Áp từng vá: chuỗi-tìm phải có mặt ĐÚNG 1 LẦN, chuỗi-thay chưa có mặt ──
let body1 = body0;
for (const [name, find, repl, why] of PATCHES) {
  const nFind = body1.split(find).length - 1;
  if (nFind === 0 && body1.includes(repl)) { console.log(`   ${name}: đã vá trước đó — bỏ qua`); continue; }
  if (nFind !== 1) throw new Error(`${name}: chuỗi-tìm xuất hiện ${nFind} lần (kỳ vọng 1) — dừng an toàn`);
  if (body1.includes(repl)) throw new Error(`${name}: chuỗi-thay đã có mặt trước khi vá — double-check`);
  body1 = body1.replace(find, repl);
  console.log(`   ${name}: VÁ OK — ${why}`);
}
if (body1 === body0) throw new Error("không có thay đổi nào được áp — logic lỗi");

// ── 4. Kiểm băng + không đụng cấu trúc ──
const words1 = (body1.match(/\S+/g) || []).length;
if (Math.abs(words1 - words0) > 10) throw new Error(`body đổi độ dài bất thường: ${words0} → ${words1} (kỳ vọng ±≤10 — chỉ thêm 1 bracket)`);
const cites1 = [...body1.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const dang = [...new Set(cites1)].filter((n) => n < 1 || n > 108);
if (dang.length) throw new Error("trích ngoài [1]-[108] sau vá: " + dang.join(","));
const heads = [...body1.matchAll(/^## 5\.(\d+)/gm)].map((m) => +m[1]);
if (heads.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 heading sai sau vá: " + heads.join(","));
const cjk = body1.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (cjk) throw new Error("ký tự Việt/CJK sau vá: " + cjk.join(""));
if (/\{\{ch5-/.test(body1)) throw new Error("placeholder {{ch5- còn sót");
if (body1.includes("TODO") || body1.includes("XXX")) throw new Error("TODO/XXX xuất hiện");
console.log(`body sau vá: ${words0} → ${words1} từ (±${Math.abs(words1 - words0)}) | trích ${cites1.length} lượt / ${new Set(cites1).size} nguồn | 12 heading OK | 0 Việt/CJK | 0 placeholder`);

// ── 5. Backup ──
fs.mkdirSync(`${T}/c5-r3-backups`, { recursive: true });
fs.writeFileSync(`${T}/c5-r3-backups/body-before-patch.md`, body0);
console.log("backup → c5-r3-backups/body-before-patch.md (rollback: ghi lại file này nếu cần)");

// ── 6. GHI 1 lần ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } }, data: { contentMd: body1 } });
console.log("GHI body:ch5 xong (6 vá trích dẫn P1–P6)");

// ── 7. Verify byte-khớp sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
console.log(`byte-khớp sau ghi: ${after.contentMd === body1 ? "ĐÚNG" : "LỆCH!"}`);
// không đụng refs/appendix
const refs = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
const rNums = [...refs.contentMd.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log(`refs nguyên vẹn: ${rNums.length} mục (kỳ vọng 108) — ${rNums.length === 108 ? "ĐẠT" : "LỆCH!"} (đợt 4 không đụng)`);
await db.$disconnect();
