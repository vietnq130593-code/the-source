// ĐỢT 7H-3 ch3 "Retrieval Units & Contextual Embeddings" (13/12/2026) — ghi DB body ch3
// THEO ĐÚNG 4 mục [7H] kế hoạch cards-7sys-plan.md (TB duyệt 13/12): H1 TriRAG card chính
// §4.2 · H2 Talk2Doc tên §4.5 · H1 SkinMind tên §4.8 · H2 MemFolder card chính §4.9.
// KHÔNG đụng đánh số [1]-[96] (0 marker trích mới — 331 trích lượt giữ nguyên), KHÔNG đụng
// References/Appendix, KHÔNG đổi câu có sẵn — chỉ 4 chèn thuần tại chỗ.
// Guard idempotent + backup (cards-7h3-body-backup.md = body sau rollback) + rollback
// qua cards-7h3-restore.mjs.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/the-source/.env", "utf-8").split(/\r?\n/);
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
const CH = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555"; // Retrieval Units (book Chapter 4, 7H-ch3)

const draft = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h3-draft.md", "utf-8");

// ── kiểm hợp lệ trước khi ghi ──
const secs = [...draft.matchAll(/^## 4\.(\d) /gm)].map((m) => +m[1]);
if (new Set(secs).size !== 9 || secs.join("") !== "123456789") throw new Error("Cấu trúc 9 mục 4.1-4.9 sai");
if (/\{\{|\}\}|TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Body còn placeholder");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Có ký tự Việt/CJK: " + badChars.join(""));
// 4 mảng chèn có mặt đúng 1 lần
for (const s of ["and TriRAG, Hongzhi Zhang and Omair Shafiq's design from the 2025 International Conference on Semantic Computing",
  "In Talk2Doc those historical issues are exactly the inter-issue structure",
  "SkinMind takes both evidence classes through that one multimodal graph",
  "MemFolder, from Xuyang Liu, Chenwen Lu and colleagues including Linfeng Zhang and Honggang Chen"]) {
  if ((draft.split(s).length - 1) !== 1) throw new Error("Mảng chèn sai số lần: " + s.slice(0, 40));
}
// 4 câu neo cũ còn nguyên (chèn SAU câu, không thay thế)
for (const s of ["proposition-specific extraction is its own active line, the finest unit tuned to the finest commitments the domain makes [15].",
  "matching historical issues and structured records to current inquiries [61], and at document scale in regulatory compliance, walking lengthy standards against device evidence [44].",
  "the answer to the agent-system trade-off where memory stores grow continuously and both storage costs and retrieval accuracy are at stake [77]."]) {
  if (!draft.includes(s)) throw new Error("Mất câu neo: " + s.slice(0, 40));
}
// trích: mọi số trong [1]-[96], không treo
const cites = [...draft.matchAll(/\[(\d+(?:, \d+)*)\]/g)];
const nums = cites.flatMap((m) => m[1].split(", ").map(Number));
const uniq = [...new Set(nums)];
const refRow = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
const refNums = [...refRow.contentMd.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
const dangling = uniq.filter((n) => !refSet.has(n) || n > 96);
if (dangling.length) throw new Error("Trích treo/vượt [96]: " + dangling.join(","));
console.log(`refs: ${refNums.length} mục liên tục 1-96: ${refNums.length === 96 && refSet.size === 96 ? "ĐẠT" : "LỖI"} | body: ${cites.length} nhóm trích · ${nums.length} trích lượt · ${uniq.length} nguồn`);

// ── đọc body hiện tại + guard idempotent ──
const cur = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH}` } } });
const curMd = cur.contentMd;
if (curMd.includes("MemFolder, from Xuyang Liu, Chenwen Lu and colleagues")) {
  console.log("ĐÃ GHI đợt 7H-3 rồi (body chứa card MemFolder bản kế hoạch) — thoát, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
// body hiện tại phải == backup (sau rollback = trạng thái đã verify của đợt 7 ch4)
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h3-body-backup.md", "utf-8");
if (curMd !== backup) throw new Error("Body DB ≠ backup — có ghi khác giữa chừng, DỪNG");

const words = (draft.match(/\S+/g) || []).length;
const curWords = (curMd.match(/\S+/g) || []).length;
console.log(`body mới: ${words} từ (trước: ${curWords}, +${words - curWords})`);

// ── ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH}` } },
  data: { contentMd: draft },
});
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH}` } } });
const wAfter = (after.contentMd.match(/\S+/g) || []).length;
console.log(`ĐÃ GHI DB: body:${CH.slice(0, 8)}… = ${wAfter} từ`);
console.log("Rollback nếu cần: node scripts/tmp/cards-7h3-restore.mjs");
await db.$disconnect();
