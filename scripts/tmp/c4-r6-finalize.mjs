// ĐỢT 6 CH4 "Retrieval Units & Contextual Embeddings" (12/12/2026) — MỞ RỘNG B:
// giãn nở §4.4–§4.9 theo worklist đợt 4 (c4-r4-restore-candidates.md, cụm B 22 mục:
// bài 0 Context-Augmented 6 · bài 2 Late Chunking 3 · bài 3 ColPali 3
// · bài 4 Contextual Retrieval 4 · bài 5 LongRAG/MemoRAG 3 · bài 7 Segmentation 3)
// + giãn chiều sâu. Body 7.289 → ~10.984 từ. KHÔNG đụng đánh số: tái dùng nguồn sẵn,
// thêm 1 trích tái dùng đã có sẵn mục References từ khối ch3: bandit-rag [81] (§4.5
// cân bằng trọng số BM25/contextual — non-stationary selection). KHÔNG thêm nguồn mới
// (8 mục đệm ngoài trọng tâm không chạm nội dung khôi phục — nguyên tắc TB không padding).
// Idempotent + đường rollback: backup body cũ ra c4-r6-body-backup.md trước khi ghi.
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

const draft = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r6-draft.md", "utf-8");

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
if (uniq.includes(81) && !/\[81\] Adapting to Non-Stationary Environments: Multi-Armed Bandit Enhanced RAG/.test(byKey.references)) throw new Error("[81] Bandit-RAG không có trong refs");
if (uniq.includes(13) && !/\[13\] TruthfulRAG/.test(byKey.references)) throw new Error("[13] TruthfulRAG không có trong refs");
if (uniq.includes(23) && !/\[23\] MemOnce/.test(byKey.references)) throw new Error("[23] MemOnce không có trong refs");
console.log(`trích tái dùng đợt 6: [81] bandit-rag ${uniq.includes(81) ? "CÓ" : "không"} — mục refs sẵn từ khối ch3, không đụng đánh số`);

// intro + §4.1–§4.3 phải giữ nguyên so với DB (đảm bảo đợt 6 chỉ giãn §4.4-4.9)
const cur = byKey[`body:${CH4}`];
const headDraft = draft.slice(0, draft.indexOf("## 4.4 "));
const headCur = cur.slice(0, cur.indexOf("## 4.4 "));
if (headDraft !== headCur) throw new Error("Intro/§4.1-§4.3 bị thay đổi — đợt 6 không được đụng");

// ── guard idempotent: đã ghi đợt 6 chưa? ──
if (cur.includes("the bandit line that treats strategy choice as a sequential decision under a drifting query distribution")) {
  console.log("ĐÃ GHI đợt 6 rồi (body đã chứa câu giãn đợt 6) — thoát, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── backup trước khi ghi (đường rollback) ──
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r6-body-backup.md", cur);
console.log("backup body cũ → scripts/tmp/c4-r6-body-backup.md");

// ── ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } },
  data: { contentMd: draft },
});
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
const wAfter = (after.contentMd.match(/\S+/g) || []).length;
console.log(`ĐÃ GHI DB: body:${CH4.slice(0, 8)}… = ${wAfter} từ (trước: ${(cur.match(/\S+/g) || []).length})`);
console.log("Rollback nếu cần: node scripts/tmp/c4-r6-restore.mjs (ghi lại backup)");
await db.$disconnect();
