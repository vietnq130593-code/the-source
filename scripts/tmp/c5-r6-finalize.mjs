// ĐỢT 6 CH5 (15/12/2026) — MỞ RỘNG CỤM B: §5.3 HippoRAG 1 (b2) + §5.9 HippoRAG 2 (b10).
// Khuôn c5-r5-finalize.mjs (guard idempotent + backup + verify sau ghi).
// Nội dung: giãn §5.3 555→~1.740 từ (8 khối B1.1–B1.8) + §5.9 474→~1.580 từ (6 khối B2.1–B2.6)
// theo worklist c5-r0-worklist.md cụm B; KHÔNG đụng đánh số (refs nguyên vẹn 108,
// 0 nguồn mới — trích thẳng [1]–[108]); xử deferred đợt 4 B2.5 ô15: câu baseline
// "in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining
// knowledge over time, with reduced degradation... compared to both the original
// HippoRAG and standard RAG systems" trích [87] theo a10.
// Splice 2 VÙNG: §5.3→trước §5.4 + §5.9→trước §5.10 — phần còn lại byte-identical.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r6-draft.md", "utf-8");

// ── 1. Kiểm tra draft trước khi ghi ──
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
if (headsD.join(",") !== "5.3,5.9") throw new Error("Draft phải có đúng 2 heading 5.3,5.9: " + headsD.join(","));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
if (/\b28%/.test(draft)) throw new Error("Draft chứa 28% — số cấm ch2 §3.2");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const d3 = draft.indexOf("## 5.3 "), d9 = draft.indexOf("## 5.9 ");
const w53 = wc(draft.slice(d3, d9)), w59 = wc(draft.slice(d9));
console.log(`draft: §5.3 ${w53} từ (đích 1.650–1.850) · §5.9 ${w59} từ (đích 1.550–1.750)`);
if (w53 < 1650 || w53 > 1850) throw new Error(`§5.3 ${w53} ngoài band 1.650–1.850`);
if (w59 < 1550 || w59 > 1750) throw new Error(`§5.9 ${w59} ngoài band 1.550–1.750`);
const cites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
const over = uniq.filter((n) => n > 108);
if (over.length) throw new Error("Số vượt [108] — cấm thêm nguồn mới: " + over.join(","));
// pool trích cụm B theo worklist + key-map (b2: [94,100,101,6,51,76,38,103,104,102 có sẵn] · b10: [87,28,6,8])
const c53 = [...draft.slice(d3, d9).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c59 = [...draft.slice(d9).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const pool53 = new Set([6, 38, 51, 76, 94, 100, 101, 102, 103, 104]);
const pool59 = new Set([6, 8, 28, 87]);
const off53 = [...new Set(c53)].filter((n) => !pool53.has(n));
const off59 = [...new Set(c59)].filter((n) => !pool59.has(n));
if (off53.length) throw new Error("§5.3 trích ngoài pool cụm B: " + off53.join(","));
if (off59.length) throw new Error("§5.9 trích ngoài pool cụm B: " + off59.join(","));
console.log(`trích: §5.3 ${c53.length} lượt/${new Set(c53).size} nguồn · §5.9 ${c59.length} lượt/${new Set(c59).size} nguồn — trong pool`);
// deferred B2.5: câu empirical baseline phải có, trích [87]
if (!draft.includes("in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time"))
  throw new Error("Draft thiếu câu deferred B2.5 (empirical evaluations baseline)");
// HiVe-Mem: tên đúng 1 lần trong draft
const hv = (draft.match(/HiVe-Mem/g) || []).length;
if (hv !== 1) throw new Error("HiVe-Mem phải đúng 1 tên trong draft — thực " + hv);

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
console.log(`body:ch5 hiện tại: ${curW} từ (kỳ vọng sau đợt 5 = 8.467)`);

// ── 3. Guard idempotent ──
if (cur.includes("the graph's edges are the memory")) {
  console.log("ĐÃ GHI đợt 6 rồi (body chứa câu B1.3 'graph's edges are the memory') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curW < 8400 || curW > 8500) throw new Error(`Body kỳ vọng 8.400–8.500 từ (post-đợt-5), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c5-r6-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r6-backups/body-before-expand.md", cur);
console.log("backup body cũ → c5-r6-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice 2 vùng ──
const i53 = cur.indexOf("## 5.3 HippoRAG");
const i54 = cur.indexOf("## 5.4 ");
const i59 = cur.indexOf("## 5.9 HippoRAG 2");
const i510 = cur.indexOf("## 5.10 ");
if (i53 < 0 || i54 < 0 || i59 < 0 || i510 < 0 || i53 >= i54 || i59 >= i510 || i54 > i59)
  throw new Error("Không tìm thấy ranh giới §5.3/§5.4/§5.9/§5.10 trong body");
const head = cur.slice(0, i53);            // intro + §5.1 + §5.2
const mid = cur.slice(i54, i59);          // §5.4 – §5.8
const tail = cur.slice(i510);             // §5.10 – §5.12
const d53 = draft.slice(d3, d9).trimEnd(); // §5.3 mới
const d59 = draft.slice(d9).trimEnd();     // §5.9 mới
const next = head + d53 + "\n\n" + mid + d59 + "\n\n" + tail;
const headOK = next.slice(0, i53) === head;
const midOK = next.slice(next.indexOf("## 5.4 "), next.indexOf("## 5.9 ")) === mid;
const tailOK = next.slice(next.indexOf("## 5.10 ")) === tail;
console.log(`splice: đầu ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · giữa ${mid.length} chars ${midOK ? "OK" : "LỆCH!"} · đuôi ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !midOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (band đợt 6 kế hoạch 10.600–11.100 · +${delta} — cụm B ước +2.200–2.600)`);
if (nextW < 10600 || nextW > 11100) throw new Error(`Tổng ${nextW} ngoài band kế hoạch 10.600–11.100`);
if (delta < 2200 - 60 || delta > 2600 + 60) throw new Error(`Cụm B +${delta} lệch band ước +2.200–2.600 (dung sai ±60)`);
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
// deferred B2.5 sau ghép
if (!next.includes("in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time"))
  throw new Error("Sau ghép thiếu câu deferred B2.5");

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ GHI ĐỢT 6 (chỉ section body:ch5 — References/Appendix/đầu-giữa-đuôi không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệp với nội dung ghép — cần rollback!");
console.log("OK — chạy c5-r6-verify.mjs để verify đầy đủ");
await db.$disconnect();
