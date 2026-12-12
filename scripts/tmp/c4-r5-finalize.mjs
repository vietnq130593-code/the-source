// ĐỢT 5 CH4 "Retrieval Units & Contextual Embeddings" (12/12/2026) — MỞ RỘNG A:
// giãn nở §4.1–§4.3 theo worklist đợt 4 (c4-r4-restore-candidates.md, cụm A 20 mục:
// bài 1 Retrieval Units 8 mục · bài 8 Chunk vs Source-Level 8 mục · bài 6 Proposition 4 mục)
// + giãn chiều sâu. Body 3.547 → 7.289 từ. KHÔNG đụng đánh số: tái dùng nguồn sẵn,
// chỉ thêm 2 trích tái dùng đã có sẵn trong References sách: truthfulrag [13] (mục 6.3)
// + memonce [23] (mục 8.7) — không thêm nguồn mới, không đụm References/Appendix.
// Idempotent + đường rollback: backup body cũ ra c4-r5-body-backup.md trước khi ghi.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");

// tự parse .env — sandbox có DATABASE_URL=file:... đè sẵn, --env-file không ghi đè được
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
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";

const draft = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r5-draft.md", "utf-8");

// ── kiểm tra hợp lệ trước khi ghi ──
const secs = [...draft.matchAll(/^## 4\.(\d) /gm)].map((m) => +m[1]);
if (new Set(secs).size !== 9 || secs.join("") !== "123456789") throw new Error("Cấu trúc 9 mục 4.1-4.9 sai");
if (/\{\{|\}\}|TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Body còn placeholder");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Có ký tự Việt/CJK: " + badChars.join(""));
// 3 chuỗi vá đợt 4 phải còn nguyên
for (const s of ["reaches up to 22%", "the gap reaches up to 30%", "by up to 30% [85]"]) {
  if (!draft.includes(s)) throw new Error("Mất chuỗi vá đợt 4: " + s);
}
const citeGroups = [...draft.matchAll(/\[(\d+(?:, \d+)*)\]/g)];
const citeNums = citeGroups.flatMap((m) => m[1].split(", ").map(Number));
const uniq = [...new Set(citeNums)];
const words = (draft.match(/\S+/g) || []).length;
console.log(`body mới: ${words} từ | trích: ${citeNums.length} (nhóm ${citeGroups.length}) | nguồn duy nhất: ${uniq.length}`);

// đọc refs + body hiện tại từ DB
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH4}`] } } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
if (!byKey.references || !byKey[`body:${CH4}`]) throw new Error("Thiếu section references hoặc body:ch4");
const refNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
console.log(`refs sách: ${refNums.length} mục, liên tục 1-96: ${refNums.length === 96 && refSet.size === 96 && Math.min(...refNums) === 1 && Math.max(...refNums) === 96 ? "ĐẠT" : "LỖI"}`);

// mọi số trích phải có mục refs (không treo), không vượt [96], không số mới [97]+
const dangling = uniq.filter((n) => !refSet.has(n));
if (dangling.length) throw new Error("Trích treo: " + dangling.join(","));
const over = uniq.filter((n) => n > 96);
if (over.length) throw new Error("Vượt [96]: " + over.join(","));
if (uniq.includes(13) && !/\[13\] TruthfulRAG/.test(byKey.references)) throw new Error("[13] TruthfulRAG không có trong refs");
if (uniq.includes(23) && !/\[23\] MemOnce/.test(byKey.references)) throw new Error("[23] MemOnce không có trong refs");
console.log(`trích mới tái dùng: [13] truthfulrag ${uniq.includes(13) ? "CÓ" : "không"} · [23] memonce ${uniq.includes(23) ? "CÓ" : "không"} — cả hai đã có sẵn mục refs từ trước, không đụng đánh số`);

// §4.4-§4.9 + intro phải giữ nguyên so với DB (đảm bảo đợt 5 chỉ giãn §4.1-4.3)
const cur = byKey[`body:${CH4}`];
const tailDraft = draft.slice(draft.indexOf("## 4.4 Late Chunking"));
const tailCur = cur.slice(cur.indexOf("## 4.4 Late Chunking"));
if (tailDraft !== tailCur) throw new Error("§4.4-§4.9 bị thay đổi — đợt 5 không được đụng");
const introDraft = draft.slice(0, draft.indexOf("## 4.1 The Unit Problem"));
const introCur = cur.slice(0, cur.indexOf("## 4.1 The Unit Problem"));
if (introDraft !== introCur) throw new Error("Intro bị thay đổi");

// ── guard idempotent: đã ghi đợt 5 chưa? ──
if (cur.includes("planning for that drift is what avoids the re-architecture bill later")) {
  console.log("ĐÃ GHI đợt 5 rồi (body đã chứa câu giãn đợt 5) — thoát, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── đường rollback: backup body cũ ──
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r5-body-backup.md", cur);
console.log("backup body cũ → c4-r5-body-backup.md (rollback: ghi lại tệp này nếu cần)");

// ── ghi DB ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } }, data: { contentMd: draft } });
console.log("body:ch4 → ĐÃ GHI bản giãn nở đợt 5 (chỉ mục này — References/Appendix không đổi)");

// ── verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
const aw = (after.contentMd.match(/\S+/g) || []).length;
const ac = [...after.contentMd.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const adangling = [...new Set(ac)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aw} từ | ${ac.length} trích | treo: ${adangling.length ? adangling.join(",") : "không"} | byte-khớp-draft: ${after.contentMd === draft ? "ĐÚNG" : "LỆCH!"}`);
await db.$disconnect();
