// ĐỢT 9 CH5 (15/12/2026) — MỞ RỘNG CỤM E: §5.8 GNN/PPR (b9) + §5.10 MemGPT/Mem0/Zep (b7).
// Khuôn c5-r8-finalize.mjs (guard idempotent + backup + verify sau ghi).
// Nội dung: giãn §5.8 429→~1.304 + §5.10 484→~1.365 theo worklist c5-r0-worklist.md cụm E
// (6 khối E1.1–E1.6 + 6 khối E2.1–E2.6); KHÔNG đụng đánh số (refs nguyên vẹn 108,
// 0 nguồn mới — trích thẳng pool đã map:
// b9: [1]→[102] HippoRAG · [2]→[6] STAR-RAG · [3]→[9] SimGRAG thuần · [4]→[3] LightRAG
//     · [6]→[12] ToG 2.0 · [7]→[37] FRAG (đối chứng TÁI DÙNG ch2)
// b7: [1]→[87] HippoRAG 2 · [2]→[102] HippoRAG · [3]→[94] MIRIX-2.0 · [4]/[5]→[23] MemOnce
//     · [6]→[76] HiVe-Mem (SỐ, cấm name — name 1 lượt @§5.3) · [7]→[107] MeMAT
//     · [8]→[77] MemFolder thuần).
// Ràng buộc đặc thù: §5.8 KHÔNG trích [107] (first @§5.10) và không trích [108] (first @§5.11);
// §5.10 PHẢI giữ [107] (E2.2 short/long/working [94, 107]) để first-appearance [97]→[108]
// đợt 3 nguyên vẹn. HỒI QUY trong vùng thay thế: câu mở §5.8 "Once the graph is built,
// retrieval must choose a piece of it" (đối âm §5.7 kết, probe đợt 8) + các câu nền đợt 2
// lồng đúng khối E. Splice 2 VÙNG: head (intro+§5.1–§5.7) + mid (§5.9) + tail (§5.11–§5.12)
// byte-identical.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r9-draft.md", "utf-8");

// ── 1. Kiểm tra draft trước khi ghi ──
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
if (headsD.join(",") !== "5.8,5.10") throw new Error("Draft phải có đúng 2 heading 5.8 + 5.10: " + headsD.join(","));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
if (/\b28%/.test(draft)) throw new Error("Draft chứa 28% — số cấm ch2 §3.2");
if (/\b42%/.test(draft)) throw new Error("Draft chứa 42% — 42% chỉ 1 lượt @§5.3");
if (/\b35%/.test(draft)) throw new Error("Draft chứa 35% — 35% chỉ 1 lượt @§5.3");
if (/34%/.test(draft)) throw new Error("Draft chứa 34% — 34% chỉ 2 lượt @§5.3+§5.7");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const di58 = draft.indexOf("## 5.8 "), di510 = draft.indexOf("## 5.10 ");
const d58 = draft.slice(di58, di510).trimEnd();
const d510 = draft.slice(di510).trimEnd();
const w58 = wc(d58), w510 = wc(d510);
console.log(`draft: §5.8 ${w58} từ (đích 1.200–1.400) · §5.10 ${w510} từ (đích 1.250–1.450)`);
if (w58 < 1200 || w58 > 1400) throw new Error(`§5.8 ${w58} ngoài band 1.200–1.400`);
if (w510 < 1250 || w510 > 1450) throw new Error(`§5.10 ${w510} ngoài band 1.250–1.450`);
const cites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
const over = uniq.filter((n) => n > 108);
if (over.length) throw new Error("Số vượt [108] — cấm thêm nguồn mới: " + over.join(","));
// pool cụm E đã map (key-map bảng B + bảng map cuối đợt 3)
const pool58 = new Set([3, 6, 9, 12, 37, 102]); // b9
const pool510 = new Set([23, 76, 77, 87, 94, 102, 107]); // b7
const c58 = [...new Set([...d58.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)))];
const c510 = [...new Set([...d510.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)))];
const off58 = c58.filter((n) => !pool58.has(n));
if (off58.length) throw new Error("§5.8 trích ngoài pool b9 đã map: " + off58.join(","));
const off510 = c510.filter((n) => !pool510.has(n));
if (off510.length) throw new Error("§5.10 trích ngoài pool b7 đã map: " + off510.join(","));
if (c58.includes(107)) throw new Error("§5.8 KHÔNG được trích [107] (first @§5.10)");
if (uniq.includes(108)) throw new Error("Cả 2 vùng KHÔNG được trích [108] (first @§5.11)");
if (!c510.includes(107)) throw new Error("§5.10 PHẢI giữ [107] (MeMAT) — else first-appearance vỡ");
// N-cấm không name-drop trong 2 vùng
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG", "HiVe-Mem", "RAG-Fus", "TagRAG", "SimGRAG", "MemFolder"]) {
  if (new RegExp(`\\b${banned}\\b`).test(draft)) throw new Error(`N-cấm "${banned}" xuất hiện trong draft`);
}
if (/3 pipeline/.test(draft)) throw new Error("Không dùng '3 pipeline'");
// Hồi quy câu mở §5.8 (probe đợt 8 — đối âm §5.7 kết)
const OPEN58 = "Once the graph is built, retrieval must choose a piece of it";
if (!d58.includes(OPEN58)) throw new Error("Draft §5.8 thiếu câu mở (transition §5.7)");
// tên hệ chính 2 mục
for (const sys of ["KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep", "Letta", "Graphiti", "FRAG", "HippoRAG"]) {
  if (!draft.includes(sys)) throw new Error(`Thiếu tên hệ "${sys}" trong draft`);
}
console.log(`trích: ${cites.length} lượt — §5.8 pool ${c58.sort((a,b)=>a-b).join(",")} · §5.10 pool ${c510.sort((a,b)=>a-b).join(",")} — [107] chỉ @§5.10 OK`);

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
console.log(`body:ch5 hiện tại: ${curW} từ (kỳ vọng sau đợt 8 = 16.332)`);

// ── 3. Guard idempotent ──
if (cur.includes("the portfolio beats the bet")) {
  console.log("ĐÃ GHI đợt 9 rồi (body chứa câu E1.6 'the portfolio beats the bet') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curW < 16250 || curW > 16420) throw new Error(`Body kỳ vọng 16.250–16.420 từ (post-đợt-8), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c5-r9-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r9-backups/body-before-expand.md", cur);
console.log("backup body cũ → c5-r9-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice 2 vùng (§5.8→trước §5.9 · §5.10→trước §5.11) ──
const i58 = cur.indexOf("## 5.8 ");
const i59 = cur.indexOf("## 5.9 ");
const i510 = cur.indexOf("## 5.10 ");
const i511 = cur.indexOf("## 5.11 ");
if (i58 < 0 || i59 < 0 || i510 < 0 || i511 < 0 || !(i58 < i59 && i59 < i510 && i510 < i511)) {
  throw new Error("Không tìm thấy ranh giới §5.8/§5.9/§5.10/§5.11 đúng thứ tự trong body");
}
const head = cur.slice(0, i58);   // intro + §5.1–§5.7
const mid = cur.slice(i59, i510); // §5.9 nguyên vẹn
const tail = cur.slice(i511);     // §5.11–§5.12
const next = head + d58 + "\n\n" + mid + d510 + "\n\n" + tail;
const headOK = next.slice(0, i58) === head;
const midOK = next.slice(next.indexOf("## 5.9 "), next.indexOf("## 5.9 ") + mid.length) === mid;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · mid §5.9 ${mid.length} chars ${midOK ? "OK" : "LỆCH!"} · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !midOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm E band worklist +1.700–2.100; ước §5.8 +${w58 - 429} · §5.10 +${w510 - 484})`);
if (delta < 1700 - 60 || delta > 2100 + 60) throw new Error(`Cụm E +${delta} lệch band ước +1.700–2.100 (dung sai ±60)`);
if (nextW < 17900 || nextW > 18550) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 9 17.900–18.550`);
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
const idxN = [...next.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const secOf = (i) => { let s = "intro"; for (const x of idxN) if (x.i <= i) s = x.s; return s; };
const n58i = next.indexOf("## 5.8 "), n59i = next.indexOf("## 5.9 "), n510i = next.indexOf("## 5.10 "), n511i = next.indexOf("## 5.11 ");
const f105 = first.get(105), f106 = first.get(106), f107 = first.get(107), f108 = first.get(108);
if (!(next.indexOf("## 5.7 ") <= f105 && f105 < n58i) || !(next.indexOf("## 5.7 ") <= f106 && f106 < n58i)) throw new Error("[105]/[106] first phải nằm trong §5.7");
if (f105 >= f106) throw new Error("[105] phải first trước [106] trong §5.7");
if (!(n510i <= f107 && f107 < n511i)) throw new Error("[107] first phải nằm trong §5.10");
if (!(n511i <= f108)) throw new Error("[108] first phải nằm trong §5.11");
console.log(`first-appearance: [105]/[106] @§5.7 · [107] @§5.${secOf(f107)} · [108] @§5.${secOf(f108)} — thứ tự đợt 3 nguyên vẹn`);
// hồi quy + chống lặp sau ghép
if (!next.includes(OPEN58)) throw new Error("Sau ghép thiếu câu mở §5.8");
if (!next.includes("memory hierarchies of the next section")) throw new Error("Sau ghép thiếu bridge §5.9→§5.10 (§5.9 nguyên vẹn?)");
const n34 = (next.match(/34%/g) || []).length;
if (n34 !== 2) throw new Error(`34% toàn chương phải đúng 2 lượt (§5.3 + §5.7), thực ${n34}`);
const n42 = (next.match(/42%/g) || []).length;
if (n42 !== 1) throw new Error(`42% phải đúng 1 lượt, thực ${n42}`);
const n35 = (next.match(/35%/g) || []).length;
if (n35 !== 1) throw new Error(`35% phải đúng 1 lượt, thực ${n35}`);
const hv = (next.match(/HiVe-Mem/g) || []).length;
if (hv !== 1) throw new Error(`HiVe-Mem name phải đúng 1 lượt (@§5.3), thực ${hv}`);
const rf = (next.match(/RAG-Fus/g) || []).length;
if (rf !== 1) throw new Error(`RAG-Fus phải đúng 1 name (@§5.7), thực ${rf}`);

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ GHI ĐỢT 9 (chỉ section body:ch5 — References/Appendix/head+mid+tail không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệp với nội dung ghép — cần rollback!");
console.log("OK — chạy c5-r9-verify.mjs để verify đầy đủ");
await db.$disconnect();
