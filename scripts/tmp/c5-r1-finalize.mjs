// ĐỢT 2 CH5 "Summary Trees & Knowledge Graphs" (15/12/2026) — BODY 12 MỤC §5.1-§5.12.
// Khuôn c4-r5-finalize.mjs + c5-r0-dump.mjs (kết nối post-recycle: postgres ngoài sandbox).
// Nội dung: hợp nhất 11 bài → body 12 mục viết THEO card (127 ô F baseline) + phụ hệ tầng đoạn.
// Trích: tái dùng [1]-[96] giữ số thật; nguồn mới đánh tạm {{ch5-1..12}} (đợt 3 map [97]+).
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r1-draft.md", "utf-8");

// ── 1. Kiểm tra hợp lệ trước khi ghi ──
const secs = [...draft.matchAll(/^## 5\.(\d+) /gm)].map((m) => +m[1]);
if (secs.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("Cấu trúc 12 mục 5.1-5.12 sai: " + secs.join(","));
// placeholder: CHỈ cho phép {{ch5-n}}; cấm mọi placeholder khác
const braces = [...draft.matchAll(/\{\{([^}]*)\}\}/g)].map((m) => m[1]);
const badPh = braces.filter((b) => !/^ch5-\d+$/.test(b));
if (badPh.length) throw new Error("Placeholder lạ (đợt 3 mới map [97]+): " + JSON.stringify(badPh));
const phNums = [...draft.matchAll(/\{\{ch5-(\d+)\}\}/g)].map((m) => +m[1]);
const phSet = [...new Set(phNums)];
if (Math.max(...phSet) !== 12 || Math.min(...phSet) !== 1 || phSet.length !== 12)
  throw new Error("{{ch5-n}} phải đủ 1..12: " + phSet.join(","));
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Body còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Có ký tự Việt/CJK: " + badChars.join(""));
const words = (draft.match(/\S+/g) || []).length;
if (words < 5500 || words > 6500) throw new Error(`Tổng ${words} từ ngoài band đợt 2 (5.500-6.500)`);
// trích tái dùng [n]: không vượt [96], không treo
const citeNums = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(citeNums)];
console.log(`draft: ${words} từ | trích tái dùng: ${citeNums.length} lượt / ${uniq.length} nguồn | placeholder mới: ${phNums.length} lượt / 12 nguồn`);

// ── 2. Đọc DB: refs sách + body ch5 hiện tại (section có thể chưa tồn tại — ch5 chưa từng có body) ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH5}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const refNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
console.log(`refs sách: ${refNums.length} mục, liên tục 1-96: ${refNums.length === 96 && refSet.size === 96 ? "ĐẠT" : "LỖI"}`);
const dangling = uniq.filter((n) => !refSet.has(n));
if (dangling.length) throw new Error("Trích treo (không có trong refs): " + dangling.join(","));
const over = uniq.filter((n) => n > 96);
if (over.length) throw new Error("Vượt [96] — cấm đợt 2: " + over.join(","));

// ── 3. Guard idempotent: đã ghi đợt 2 chưa? ──
const cur = byKey[`body:${CH5}`] ?? ""; // section body:ch5 chưa tồn tại → "" (0 từ)
const curWords = (cur.match(/\S+/g) || []).length;
console.log(`body:ch5 hiện tại: ${curWords} từ`);
if (cur.includes("## 5.12 The Rest of the Intervention Map")) {
  console.log("ĐÃ GHI đợt 2 rồi (body chứa §5.12) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curWords > 0) throw new Error(`Body ch5 kỳ vọng 0 từ trước đợt 2, thực tế ${curWords} — dừng để điều tra`);

// ── 4. Đường rollback: backup body cũ ──
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r1-body-backup.md", cur);
console.log("backup body cũ → c5-r1-body-backup.md (rollback: ghi lại file này nếu cần)");

// ── 5. Ghi DB (upsert: section body:ch5 có thể chưa tồn tại) ──
await db.bookSection.upsert({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  update: { contentMd: draft },
  create: { bookId: BOOK, key: `body:${CH5}`, contentMd: draft },
});
console.log("body:ch5 → ĐÃ GHI đợt 2 (upsert — chỉ section này, References/Appendix không đổi)");

// ── 6. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aw = (after.contentMd.match(/\S+/g) || []).length;
const ac = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aph = [...after.contentMd.matchAll(/\{\{ch5-(\d+)\}\}/g)].map((m) => +m[1]);
const adangling = [...new Set(ac)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aw} từ | trích tái dùng ${ac.length} lượt | placeholder ${aph.length} lượt | treo: ${adangling.length ? adangling.join(",") : "không"} | byte-khớp-draft: ${after.contentMd === draft ? "ĐÚNG" : "LỆCH!"}`);

// đối chiếu chương: đúng title "Summary Trees"
const ch = await db.chapter.findUnique({ where: { id: CH5 } });
console.log(`chapter #${ch.order} "${ch.title}" — khớp: ${/Summary Trees/i.test(ch.title) ? "ĐÚNG" : "LỆCH!"}`);
await db.$disconnect();
