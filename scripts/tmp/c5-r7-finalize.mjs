// ĐỢT 7 CH5 (15/12/2026) — MỞ RỘNG CỤM C: §5.4 GraphRAG (b4) + §5.5 LightRAG (b6) + §5.6 LazyGraphRAG (b5).
// Khuôn c5-r6-finalize.mjs (guard idempotent + backup + verify sau ghi).
// Nội dung: giãn §5.4 533→~1.695 (7 khối C1.1–C1.7) + §5.5 471→~1.510 (6 khối C2.1–C2.6)
// + §5.6 475→~1.526 (6 khối C3.1–C3.6) theo worklist c5-r0-worklist.md cụm C;
// KHÔNG đụng đánh số (refs nguyên vẹn 108, 0 nguồn mới — trích thẳng [1]–[96] trong pool key-map);
// xử DEFERRED đợt 4 (ghi worklist mục 8 cụm C): financial use-case §5.5 cân [74] theo a06 dòng 70
// — câu "finance sits with manufacturing and technical documentation among the ideal use cases ...
// squarely in the 10,000–100,000 band where the design's advantages are most pronounced [74]".
// HỒI QUY P1–P5 đợt 4 (nằm trong vùng §5.5 bị thay): draft GIỮ NGUYÊN VĂN 5 câu P1–P5.
// Splice 1 VÙNG: §5.4→trước §5.7 — head (intro+§5.1–§5.3) + tail (§5.7–§5.12) byte-identical.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r7-draft.md", "utf-8");

// ── 1. Kiểm tra draft trước khi ghi ──
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
if (headsD.join(",") !== "5.4,5.5,5.6") throw new Error("Draft phải có đúng 3 heading 5.4,5.5,5.6: " + headsD.join(","));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
if (/\b28%/.test(draft)) throw new Error("Draft chứa 28% — số cấm ch2 §3.2");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const d4 = draft.indexOf("## 5.4 "), d5 = draft.indexOf("## 5.5 "), d6 = draft.indexOf("## 5.6 ");
const w54 = wc(draft.slice(d4, d5)), w55 = wc(draft.slice(d5, d6)), w56 = wc(draft.slice(d6));
console.log(`draft: §5.4 ${w54} (đích 1.650–1.850) · §5.5 ${w55} (đích 1.500–1.700) · §5.6 ${w56} (đích 1.500–1.700)`);
if (w54 < 1650 || w54 > 1850) throw new Error(`§5.4 ${w54} ngoài band 1.650–1.850`);
if (w55 < 1500 || w55 > 1700) throw new Error(`§5.5 ${w55} ngoài band 1.500–1.700`);
if (w56 < 1500 || w56 > 1700) throw new Error(`§5.6 ${w56} ngoài band 1.500–1.700`);
const cites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
const over = uniq.filter((n) => n > 108);
if (over.length) throw new Error("Số vượt [108] — cấm thêm nguồn mới: " + over.join(","));
const hi97 = uniq.filter((n) => n >= 97);
if (hi97.length) throw new Error("Cụm C KHÔNG được trích [97]+ (giữ first-appearance): " + hi97.join(","));
// pool trích cụm C theo key-map bảng B (b4: 42,5,8,17,15,64 · b6: 10,3,74,41 · b5: 5,42,6,10,13,1,18,74,8)
const c54 = [...draft.slice(d4, d5).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c55 = [...draft.slice(d5, d6).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c56 = [...draft.slice(d6).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const pool54 = new Set([5, 8, 15, 17, 42, 64]);
const pool55 = new Set([3, 10, 41, 74]);
const pool56 = new Set([1, 5, 6, 8, 10, 13, 18, 42, 74]);
const off54 = [...new Set(c54)].filter((n) => !pool54.has(n));
const off55 = [...new Set(c55)].filter((n) => !pool55.has(n));
const off56 = [...new Set(c56)].filter((n) => !pool56.has(n));
if (off54.length) throw new Error("§5.4 trích ngoài pool cụm C: " + off54.join(","));
if (off55.length) throw new Error("§5.5 trích ngoài pool cụm C: " + off55.join(","));
if (off56.length) throw new Error("§5.6 trích ngoài pool cụm C: " + off56.join(","));
console.log(`trích: §5.4 ${c54.length} lượt/${new Set(c54).size} nguồn · §5.5 ${c55.length} lượt/${new Set(c55).size} nguồn · §5.6 ${c56.length} lượt/${new Set(c56).size} nguồn — trong pool`);
// HỒI QUY P1–P5 (đợt 4 vá — nằm trong §5.5): phải còn nguyên văn trong draft
const P = [
  ["P1", "and updates as documents arrive or change [3]."],
  ["P2", "relationship-aware precision that pure vector search cannot match [3], while"],
  ["P3", "incremental updates without graph rebuilds remain a practical edge [3]."],
  ["P4", "and quality procedures update frequently instead of opportunistically [3],"],
  ["P5", "stay queryable precisely because maintenance is affordable [3]."],
];
for (const [n, s] of P) if (!draft.includes(s)) throw new Error(`Draft thiếu hồi quy ${n} đợt 4`);
// DEFERRED financial [74] (a06 dòng 70): câu ideal-use-case band phải có, trích [74]
const defi = draft.indexOf("squarely in the 10,000–100,000 band where the design's advantages are most pronounced [74]");
if (defi < 0) throw new Error("Draft thiếu câu deferred financial [74] (a06 dòng 70)");
// N-cấm không name-drop
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  if (new RegExp(`\\b${banned}\\b`).test(draft)) throw new Error(`N-cấm "${banned}" xuất hiện trong draft`);
}
// TagRAG/STAR-RAG/TruthfulRAG: §5.6 mỗi tên đúng 1 lần (đúng key-map quy tắc name)
const tg = (draft.match(/TagRAG/g) || []).length;
const sr = (draft.match(/STAR-RAG/g) || []).length;
const tr = (draft.match(/TruthfulRAG/g) || []).length;
if (tg !== 1 || sr !== 1 || tr !== 1) throw new Error(`Name-count sai: TagRAG ${tg} STAR-RAG ${sr} TruthfulRAG ${tr} (kỳ 1/1/1)`);

// ── 2. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH5}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(rNums);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 108)`);
if (rNums.length !== 108) throw new Error("Refs phải nguyên vẹn 108 — thực " + rNums.length);
const dangling = uniq.filter((n) => !refSet.has(n));
if (dangling.length) throw new Error("Trích treo: " + dangling.join(","));

const cur = byKey[`body:${CH5}`];
if (!cur) throw new Error("body:ch5 không tồn tại");
const curW = wc(cur);
console.log(`body:ch5 hiện tại: ${curW} từ (kỳ vọng sau đợt 6 = 10.760)`);

// ── 3. Guard idempotent ──
if (cur.includes("the Leiden algorithm groups related entities")) {
  console.log("ĐÃ GHI đợt 7 rồi (body chứa câu C1.2 'the Leiden algorithm groups related entities') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curW < 10700 || curW > 10820) throw new Error(`Body kỳ vọng 10.700–10.820 từ (post-đợt-6), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c5-r7-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r7-backups/body-before-expand.md", cur);
console.log("backup body cũ → c5-r7-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice 1 vùng (§5.4–§5.6) ──
const i54 = cur.indexOf("## 5.4 ");
const i57 = cur.indexOf("## 5.7 ");
if (i54 < 0 || i57 < 0 || i54 >= i57) throw new Error("Không tìm thấy ranh giới §5.4/§5.7 trong body");
const head = cur.slice(0, i54);            // intro + §5.1–§5.3
const tail = cur.slice(i57);              // §5.7–§5.12
const next = head + draft.trimEnd() + "\n\n" + tail;
const headOK = next.slice(0, i54) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: đầu ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · đuôi ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (band đợt 7 kế hoạch 13.860–14.260 · +${delta} — cụm C band ước +3.100–3.500)`);
if (nextW < 13860 || nextW > 14260) throw new Error(`Tổng ${nextW} ngoài band kế hoạch 13.860–14.260`);
if (delta < 3100 - 60 || delta > 3500 + 60) throw new Error(`Cụm C +${delta} lệch band ước +3.100–3.500 (dung sai ±60)`);
// kiểm 12 mục còn nguyên
const headsN = [...next.matchAll(/^## 5\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
// trích + treo sau ghép
const nCites = [...next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// first-appearance [97]+ giữ thứ tự
const first = new Map();
for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !first.has(n)) first.set(n, m.index);
const order = [...first.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
if (order.join(",") !== "97,98,99,100,101,102,103,104,105,106,107,108")
  throw new Error("Thứ tự xuất hiện đầu [97]→[108] bị phá: " + order.join(","));
// P1–P5 sau ghép
for (const [n, s] of P) if (!next.includes(s)) throw new Error(`Sau ghép thiếu hồi quy ${n}`);
// deferred [74] sau ghép
if (!next.includes("squarely in the 10,000–100,000 band where the design's advantages are most pronounced [74]"))
  throw new Error("Sau ghép thiếu câu deferred financial [74]");

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ GHI ĐỢT 7 (chỉ section body:ch5 — References/Appendix/head+tail không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệp với nội dung ghép — cần rollback!");
console.log("OK — chạy c5-r7-verify.mjs để verify đầy đủ");
await db.$disconnect();
