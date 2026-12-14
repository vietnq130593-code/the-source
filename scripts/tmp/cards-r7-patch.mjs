// PHASE 7 VÁ LẶP — TriRAG ch2 §3.3 (13/12/2026).
// Phát hiện rà lặp Phase 7 (shingle 10-từ chéo chương): chuỗi attribution TriRAG
// "Hongzhi Zhang and Omair Shafiq's design from the 2025 International Conference on
// Semantic Computing, with a journal extension that October" xuất hiện NGUYÊN VĂN ở
// cả ch2 §3.3 (định danh) và ch3 §4.2 (card chính 7H-3) — vi phạm nguyên tắc
// "nói sâu 1 chỗ, chỗ khác tham chiếu không lặp nguyên văn" (plan mục 4-E).
// Vá: nén attribution ở ch2 về mức định danh + tham chiếu Chapter 4 (voice sẵn của sách:
// "Chapter 4 treats/questions/takes..."); tác giả + venue + extension GIỮ nguyên ở card
// chính ch3 §4.2. KHÔNG đụng ch3. Band Phase 7 ±0 — đây là "vá lặp nếu có" được phép.
//
// GUARD: (1) body ch2 DB == backup dump cards-r7-body-ch2.md (không ai đụng body giữa
// dump và vá) · (2) chuỗi vá xuất hiện đúng 1 lần · (3) idempotent: chạy lần 2 không đổi.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const TMP = "/home/z/my-project/scripts/tmp";
const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH2 = "b78d70b3-5eeb-4523-8a1b-99c976c98d09"; // sẽ xác minh theo order
const wc = (s) => (s.match(/\S+/g) || []).length;

// xác minh id chương #2 theo order (không tin cứng id)
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true } });
const ch2Id = chapters.find((c) => c.order === 2).id;
console.log(`ch2 id=${ch2Id}`);
const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${ch2Id}` } } });
const body = sec.contentMd;
const backup = fs.readFileSync(`${TMP}/cards-r7-body-ch2.md`, "utf-8");

const OLD = "TriRAG, Hongzhi Zhang and Omair Shafiq's design from the 2025 International Conference on Semantic Computing, with a journal extension that October:";
const NEW = "TriRAG, a 2025 Semantic Computing design Chapter 4 treats in full:";

// 1) guard: DB == backup
if (body !== backup) { console.error("GUARD LỖI: DB body ch2 != backup dump — DỪNG (ai đó đã đụng body)."); process.exit(1); }
console.log("1) ✓ guard DB == backup dump");

// 2) idempotent: chuỗi NEW đã có → thoát an toàn
const nNew = body.split(NEW).length - 1;
if (nNew === 1) { console.log("2) ĐÃ VÁ TRƯỚC ĐÓ (idempotent) — không làm gì thêm."); await db.$disconnect(); process.exit(0); }

// 3) anchor: OLD đúng 1 lần
const nOld = body.split(OLD).length - 1;
if (nOld !== 1) { console.error(`GUARD LỖI: chuỗi vá xuất hiện ${nOld} lần (phải 1).`); process.exit(1); }
console.log(`2) ✓ anchor OLD 1 lần`);

// 4) ghi DB
const patched = body.replace(OLD, NEW);
fs.writeFileSync(`${TMP}/cards-r7-ch2-before-vaplap.md`, body); // backup riêng cho restore
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${ch2Id}` } }, data: { contentMd: patched } });
fs.writeFileSync(`${TMP}/cards-r7-ch2-after-vaplap.md`, patched);
console.log(`3) ✓ ghi DB: ch2 ${wc(body)} → ${wc(patched)} từ (${wc(patched) - wc(body)})`);

// 5) tái đọc xác minh reconstruct
const sec2 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${ch2Id}` } } });
const ok = sec2.contentMd === patched && backup.replace(OLD, NEW) === sec2.contentMd;
console.log(`4) ${ok ? "✓" : "✗"} reconstruct: backup.replace(OLD→NEW) === DB — ${ok ? "ĐẠT" : "LỆCH!"}`);
console.log(ok ? "\n=== VÁ LẶP TRIRAG HOÀN TẤT ===" : "\n=== LỖI — CHẠY cards-r7-restore.mjs ===");
await db.$disconnect();
process.exit(ok ? 0 : 1);
