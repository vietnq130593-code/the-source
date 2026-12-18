// ĐỢT 2 CH7 "Routers, Active Retrieval & Agentic RAG" (18/12/2026) — BODY 12 MỤC §7.1-§7.12.
// Khuôn c6-r1-finalize.mjs (đã chạy cho ch6) + c7-r0-dump.mjs (kết nối postgres ngoài sandbox).
// Nội dung: hợp nhất 12 bài → body 12 mục viết THEO card (131 ô F baseline) + 7 phụ hệ tầng đoạn.
// Trích: tái dùng [1]-[125] giữ số thật; nguồn mới đánh tạm {{ch7-1..18}} (đợt 3 map [126]+ MỘT lần).
// KHÔNG đụng References/Appendix (đợt 3). Idempotent + backup + verify sau ghi.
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r1-draft.md", "utf-8");

// ── 1. Kiểm tra hợp lệ trước khi ghi ──
const secs = [...draft.matchAll(/^## 7\.(\d+) /gm)].map((m) => +m[1]);
if (secs.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("Cấu trúc 12 mục 7.1-7.12 sai: " + secs.join(","));
if (/^### /m.test(draft)) throw new Error("Có heading ### — body sách 0 heading ###");
// placeholder: CHỈ cho phép {{ch7-n}}; cấm mọi placeholder khác
const braces = [...draft.matchAll(/\{\{([^}]*)\}\}/g)].map((m) => m[1]);
const badPh = braces.filter((b) => !/^ch7-\d+$/.test(b));
if (badPh.length) throw new Error("Placeholder lạ (đợt 3 mới map [126]+): " + JSON.stringify(badPh));
const phNums = [...draft.matchAll(/\{\{ch7-(\d+)\}\}/g)].map((m) => +m[1]);
const phSet = [...new Set(phNums)];
const N = 18; // 18 ứng viên MỚI có nhà tự nhiên (3 ứng viên refs-only ghi chú key-map cho đợt 3)
if (Math.max(...phSet) !== N || Math.min(...phSet) !== 1 || phSet.length !== N)
  throw new Error(`{{ch7-n}} phải đủ 1..${N}: ` + phSet.join(","));
// thứ tự first-appearance phải 1..N liên tục (đợt 3 map [126]+ theo thứ tự này)
const firstSeen = [];
for (const n of phNums) if (!firstSeen.includes(n)) firstSeen.push(n);
if (firstSeen.join(",") !== Array.from({ length: N }, (_, i) => i + 1).join(","))
  throw new Error("First-appearance sai thứ tự: " + firstSeen.join(","));
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Body còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Có ký tự Việt/CJK: " + badChars.join(""));
if (/\bReSearch\b/.test(draft)) throw new Error("Tên hệ 'ReSearch' 0 bằng chứng — cấm name-drop");
const words = (draft.match(/\S+/g) || []).length;
if (words < 5500 || words > 6500) throw new Error(`Tổng ${words} từ ngoài band đợt 2 (5.500-6.500)`);
// trích tái dùng [n]: bóc cả nhóm hỗn hợp [14, {{ch7-1}}] → 14; không vượt [125], không treo
const citeNums = [];
for (const m of draft.matchAll(/\[([^\]\n]+)\]/g)) {
  const g = m[1].replace(/\{\{ch7-\d+\}\}/g, "").trim();
  if (!g || !/^[\d,\s]+$/.test(g)) continue;
  for (const t of g.split(",")) { const n = Number(t.trim()); if (n) citeNums.push(n); }
}
const uniq = [...new Set(citeNums)];
console.log(`draft: ${words} từ | trích tái dùng: ${citeNums.length} lượt / ${uniq.length} nguồn | placeholder mới: ${phNums.length} lượt / ${N} nguồn`);
if (Math.max(...uniq) > 125) throw new Error("Vượt [125] — cấm đợt 2: " + uniq.filter((n) => n > 125).join(","));

// ── 2. Đọc DB: refs sách + body ch7 hiện tại (section có thể chưa tồn tại — ch7 chưa từng có body) ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH7}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const refNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
console.log(`refs sách: ${refNums.length} mục, liên tục 1-125: ${refNums.length === 125 && refSet.size === 125 ? "ĐẠT" : "LỖI"}`);
if (refNums.length !== 125) throw new Error("References kỳ vọng 125 mục — thực tế " + refNums.length);
const dangling = uniq.filter((n) => !refSet.has(n));
if (dangling.length) throw new Error("Trích treo (không có trong refs): " + dangling.join(","));

// ── 3. Guard idempotent: đã ghi đợt 2 chưa? ──
const cur = byKey[`body:${CH7}`] ?? ""; // section body:ch7 chưa tồn tại → "" (0 từ)
const curWords = (cur.match(/\S+/g) || []).length;
console.log(`body:ch7 hiện tại: ${curWords} từ`);
if (cur && cur === draft) {
  console.log("ĐÃ GHI đợt 2 rồi (body byte-khớp draft) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curWords > 0 && !cur.includes("## 7.12")) {
  console.warn(`DỪNG ĐIỀU TRA: body:ch7 có ${curWords} từ nhưng KHÔNG chứa '## 7.12' — nội dung lạ, backup rồi ghi bản draft`);
}
if (curWords > 0 && cur.includes("## 7.12") && cur !== draft) {
  console.warn("body đã ghi bản cũ khác draft (ghi bản sửa sau verify FAIL) — cảnh báo: GHI BẢN SỬA đè lên");
}

// ── 4. Đường rollback: backup body cũ ──
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r1-body-backup.md", cur);
console.log("backup body cũ → c7-r1-body-backup.md (kỳ vọng 0 từ; rollback: ghi lại file này nếu cần)");

// ── 5. Ghi DB (upsert: section body:ch7 có thể chưa tồn tại) ──
await db.bookSection.upsert({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } },
  update: { contentMd: draft },
  create: { bookId: BOOK, key: `body:${CH7}`, contentMd: draft },
});
console.log("body:ch7 → ĐÃ GHI đợt 2 (upsert — chỉ section này, References/Appendix không đổi)");

// ── 6. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const aw = (after.contentMd.match(/\S+/g) || []).length;
const aCite = [];
for (const m of after.contentMd.matchAll(/\[([^\]\n]+)\]/g)) {
  const g = m[1].replace(/\{\{ch7-\d+\}\}/g, "").trim();
  if (!g || !/^[\d,\s]+$/.test(g)) continue;
  for (const t of g.split(",")) { const n = Number(t.trim()); if (n) aCite.push(n); }
}
const aph = [...after.contentMd.matchAll(/\{\{ch7-(\d+)\}\}/g)].map((m) => +m[1]);
const adangling = [...new Set(aCite)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aw} từ | trích tái dùng ${aCite.length} lượt | placeholder ${aph.length} lượt | treo: ${adangling.length ? adangling.join(",") : "không"} | byte-khớp-draft: ${after.contentMd === draft ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== draft) throw new Error("SAU GHI byte LỆCH draft — dừng điều tra");

// đối chiếu chương: đúng title chứa "Routers" + order 6
const ch = await db.chapter.findUnique({ where: { id: CH7 } });
console.log(`chapter #${ch.order} "${ch.title}" — khớp: ${/Routers/i.test(ch.title) && ch.order === 6 ? "ĐÚNG" : "LỖI!"}`);
await db.$disconnect();
