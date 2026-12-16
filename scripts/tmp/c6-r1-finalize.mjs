// ĐỢT 2 CH6 "Self-Reflection & Retrieval Error Correction" (17/12/2026) — BODY 10 MỤC §6.1-§6.10.
// Khuôn c5-r1-finalize.mjs (đã chạy cho ch5) + c6-r0-dump.mjs (kết nối postgres ngoài sandbox).
// Nội dung: hợp nhất 9 bài → body 10 mục viết THEO card (105 ô F baseline) + phụ hệ tầng đoạn.
// Trích: tái dùng [1]-[108] giữ số thật; nguồn mới đánh tạm {{ch6-1..17}} (đợt 3 map [109]+ MỘT lần).
// KHÔNG đụng References/Appendix. Idempotent + backup + verify sau ghi.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");

// tự parse .env — sandbox có DATABASE_URL file: đè sẵn, --env-file không ghi đè được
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
  console.error("DATABASE_URL trong .env không phải postgresql:// — dừng");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r1-draft.md", "utf-8");

// ── 1. Kiểm tra hợp lệ trước khi ghi ──
const secs = [...draft.matchAll(/^## 6\.(\d+) /gm)].map((m) => +m[1]);
if (secs.join(",") !== "1,2,3,4,5,6,7,8,9,10") throw new Error("Cấu trúc 10 mục 6.1-6.10 sai: " + secs.join(","));
// placeholder: CHỈ cho phép {{ch6-n}}; cấm mọi placeholder khác
const braces = [...draft.matchAll(/\{\{([^}]*)\}\}/g)].map((m) => m[1]);
const badPh = braces.filter((b) => !/^ch6-\d+$/.test(b));
if (badPh.length) throw new Error("Placeholder lạ (đợt 3 mới map [109]+): " + JSON.stringify(badPh));
const phNums = [...draft.matchAll(/\{\{ch6-(\d+)\}\}/g)].map((m) => +m[1]);
const phSet = [...new Set(phNums)];
if (Math.max(...phSet) !== 17 || Math.min(...phSet) !== 1 || phSet.length !== 17)
  throw new Error("{{ch6-n}} phải đủ 1..17: " + phSet.join(","));
// thứ tự first-appearance phải 1..17 liên tục (đợt 3 map [109]+ theo thứ tự này)
const firstSeen = [];
for (const n of phNums) if (!firstSeen.includes(n)) firstSeen.push(n);
if (firstSeen.join(",") !== Array.from({ length: 17 }, (_, i) => i + 1).join(","))
  throw new Error("First-appearance sai thứ tự: " + firstSeen.join(","));
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Body còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Có ký tự Việt/CJK: " + badChars.join(""));
const words = (draft.match(/\S+/g) || []).length;
if (words < 5500 || words > 6500) throw new Error(`Tổng ${words} từ ngoài band đợt 2 (5.500-6.500)`);
// trích tái dùng [n]: không vượt [108], không treo
const citeNums = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(citeNums)];
console.log(`draft: ${words} từ | trích tái dùng: ${citeNums.length} lượt / ${uniq.length} nguồn | placeholder mới: ${phNums.length} lượt / 17 nguồn`);

// ── 2. Đọc DB: refs sách + body ch6 hiện tại (section có thể chưa tồn tại — ch6 chưa từng có body) ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const refNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
console.log(`refs sách: ${refNums.length} mục, liên tục 1-108: ${refNums.length === 108 && refSet.size === 108 ? "ĐẠT" : "LỖI"}`);
const dangling = uniq.filter((n) => !refSet.has(n));
if (dangling.length) throw new Error("Trích treo (không có trong refs): " + dangling.join(","));
const over = uniq.filter((n) => n > 108);
if (over.length) throw new Error("Vượt [108] — cấm đợt 2: " + over.join(","));

// ── 3. Guard idempotent: đã ghi đợt 2 chưa? ──
const cur = byKey[`body:${CH6}`] ?? ""; // section body:ch6 chưa tồn tại → "" (0 từ)
const curWords = (cur.match(/\S+/g) || []).length;
console.log(`body:ch6 hiện tại: ${curWords} từ`);
if (cur.includes("## 6.10 The Rest of the Mirror")) {
  console.log("ĐÃ GHI đợt 2 rồi (body chứa §6.10) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curWords > 0) throw new Error(`Body ch6 kỳ vọng 0 từ trước đợt 2, thực tế ${curWords} — dừng để điều tra`);

// ── 4. Đường rollback: backup body cũ ──
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r1-body-backup.md", cur);
console.log("backup body cũ → c6-r1-body-backup.md (rollback: ghi lại file này nếu cần)");

// ── 5. Ghi DB (upsert: section body:ch6 có thể chưa tồn tại) ──
await db.bookSection.upsert({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } },
  update: { contentMd: draft },
  create: { bookId: BOOK, key: `body:${CH6}`, contentMd: draft },
});
console.log("body:ch6 → ĐÃ GHI đợt 2 (upsert — chỉ section này, References/Appendix không đổi)");

// ── 6. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const aw = (after.contentMd.match(/\S+/g) || []).length;
const ac = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aph = [...after.contentMd.matchAll(/\{\{ch6-(\d+)\}\}/g)].map((m) => +m[1]);
const adangling = [...new Set(ac)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aw} từ | trích tái dùng ${ac.length} lượt | placeholder ${aph.length} lượt | treo: ${adangling.length ? adangling.join(",") : "không"} | byte-khớp-draft: ${after.contentMd === draft ? "ĐÚNG" : "LỆCH!"}`);

// đối chiếu chương: đúng title "Self-Reflection"
const ch = await db.chapter.findUnique({ where: { id: CH6 } });
console.log(`chapter #${ch.order} "${ch.title}" — khớp: ${/Self-Reflection/i.test(ch.title) ? "ĐÚNG" : "LỖI!"}`);
await db.$disconnect();
