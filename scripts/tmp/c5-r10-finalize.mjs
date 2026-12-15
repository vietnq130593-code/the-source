// ĐỢT 10 CH5 (15/12/2026) — MỞ RỘNG CỤM F: §5.11 SILENT CASCADE (b3) + §5.12 CHỐT + TRANSITION CH6.
// Khuôn c5-r9-finalize.mjs (guard idempotent + backup + verify sau ghi).
// Nội dung: giãn §5.11 706→3.514 + §5.12 416→540 theo worklist c5-r0-worklist.md cụm F
// (6 khối F1.1–F1.6 + chốt ledger + transition ch6); KHÔNG ĐỤNG ĐÁNH SỐ (refs nguyên vẹn 108,
// 0 nguồn mới — trích thẳng pool b3 đã map key-map bảng B:
//     b3[1]→[13] TruthfulRAG · b3[2]→[13] (bản arXiv cùng paper) · b3[3]→[2] Graph RAG JAIMLD
//     · b3[4]→[108] ICCAMS · b3[5]→[12] ToG 2.0 · b3[6]→[28] Temporal-Causal · b3[7]→[92]
//     Intelligent decision support · b3[8]→[43] HybridRAG · b3[10]→[15] mKG-RAG.
//     b3[9]→[33] Document KG KHÔNG vào body (bài gốc không trích [9] trong body — refs-only).
// Ràng buộc đặc thù: [108] ICCAMS first-appear @§5.11 — PHẢI giữ (14 lượt trong vùng mới);
// §5.12 KHÔNG trích gì ngoài [2] (mầm self-correcting b3[3]). HỒI QUY trong vùng thay thế:
// câu mở §5.11 'Every system in this chapter assumes the graph is worth reading' (khớp §5.10
// kết 'bill attached' — probe đợt 9) + toàn bộ câu nền đợt 2 lồng đúng khối F1.1–F1.6 +
// §5.12 mở 'ledger closes' / hứa ch6 / câu kết 'reflection is what teaches it what it does not'.
// Splice 1 VÙNG ĐUÔI: head (intro + §5.1–§5.10) byte-identical + draft §5.11 + draft §5.12.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r10-draft.md", "utf-8").trimEnd() + "\n";

// ── 1. Kiểm tra draft trước khi ghi ──
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
if (headsD.join(",") !== "5.11,5.12") throw new Error("Draft phải có đúng 2 heading 5.11 + 5.12: " + headsD.join(","));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
if (/\b28%/.test(draft)) throw new Error("Draft chứa 28% — số cấm ch2 §3.2");
if (/\b42%/.test(draft)) throw new Error("Draft chứa 42% — 42% chỉ 1 lượt @§5.3");
if (/\b35%/.test(draft)) throw new Error("Draft chứa 35% — 35% chỉ 1 lượt @§5.3");
if (/34%/.test(draft)) throw new Error("Draft chứa 34% — 34% chỉ 2 lượt @§5.3+§5.7");
if (/3 pipeline/.test(draft)) throw new Error("Không dùng '3 pipeline'");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const di11 = draft.indexOf("## 5.11 "), di12 = draft.indexOf("## 5.12 ");
const d11 = draft.slice(di11, di12).trimEnd();
const d12 = draft.slice(di12).trimEnd();
const w11 = wc(d11), w12 = wc(d12);
console.log(`draft: §5.11 ${w11} từ (đích bảng 2.3 3.400–3.600) · §5.12 ${w12} từ (đích 500–700)`);
if (w11 < 3400 || w11 > 3600) throw new Error(`§5.11 ${w11} ngoài band 3.400–3.600`);
if (w12 < 500 || w12 > 700) throw new Error(`§5.12 ${w12} ngoài band 500–700`);
const cites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
const over = uniq.filter((n) => n > 108);
if (over.length) throw new Error("Số vượt [108] — cấm thêm nguồn mới: " + over.join(","));
// pool cụm F đã map (key-map bảng B + bảng map cuối đợt 3)
const pool11 = new Set([2, 12, 13, 15, 28, 43, 92, 108]); // b3
const pool12 = new Set([2]); // tổng hợp + b3[3] mầm self-correcting
const c11 = [...new Set([...d11.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)))];
const c12 = [...new Set([...d12.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)))];
const off11 = c11.filter((n) => !pool11.has(n));
if (off11.length) throw new Error("§5.11 trích ngoài pool b3 đã map: " + off11.join(","));
const off12 = c12.filter((n) => !pool12.has(n));
if (off12.length) throw new Error("§5.12 trích ngoài pool cho phép: " + off12.join(","));
if (!c11.includes(108)) throw new Error("§5.11 PHẢI giữ [108] (ICCAMS first-appear @§5.11)");
if (c12.includes(108)) throw new Error("§5.12 KHÔNG được trích [108]");
if (c12.includes(97)) throw new Error("§5.12 KHÔNG được trích [97]+ (không trích mới)");
// N-cấm không name-drop trong 2 vùng
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG", "HiVe-Mem", "RAG-Fus", "TagRAG", "SimGRAG", "MemFolder"]) {
  if (new RegExp(`\\b${banned}\\b`).test(draft)) throw new Error(`N-cấm "${banned}" xuất hiện trong draft`);
}
// Hồi quy câu nền bắt buộc (đợt 2 + transition probe đợt 9)
const PROBES = [
  "Every system in this chapter assumes the graph is worth reading",
  "The numbers are ordinary and damning: entity recognition holds 85–90% on well-structured documents, drops to 60–75% on complex domain texts [2]; relation extraction holds 70–80% on standard benchmarks and falls further on implicit or commonsense relationships [108]; integration without reconciliation lets contradictory facts settle in permanently [2]",
  "Retrieval then launders the errors: embedding-based retrieval cannot distinguish correct from incorrect content",
  "Temporal-causal consistency is the structural mitigation: temporal knowledge graphs anchor entities and events in timeframes and intervals",
  "The machinery is concrete: entity recognition extended to temporal expressions, relation extraction marking temporal and causal relations explicitly, retrieval constrained by time as well as similarity, conflict resolution arbitrated by temporal proximity, causal structure and source credibility [28]",
  "Hybrid verification scales the oversight back in: multi-tiered layers cross-reference extractions against trusted and human-verified sources before anything joins the graph [13]",
  "a description contradicting its own experiment's visuals gets flagged [15]",
  "The mitigation bills are the honest part: verification increases construction time by 300–500% over purely automated pipelines [13]",
  "Where the field goes from here is the loop the chapter ends on: self-correcting systems where the LLM notices inconsistencies during generation and triggers verification and graph updates [2]",
  "healthcare decision support, scientific literature analysis and financial monitoring [92]",
  "The chapter's ledger closes on structure itself",
  "self-reflection, the intervention Chapter 1 promised as the book's next stop",
  "The graph taught the system what it knows; reflection is what teaches it what it does not",
];
for (const p of PROBES) if (!draft.includes(p)) throw new Error("Draft thiếu hồi quy: " + p.slice(0, 70));
console.log(`trích: ${cites.length} lượt — §5.11 pool ${c11.sort((a,b)=>a-b).join(",")} · §5.12 pool ${c12.sort((a,b)=>a-b).join(",")} — [108] first giữ @§5.11 OK`);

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
console.log(`body:ch5 hiện tại: ${curW} từ (kỳ vọng sau đợt 9 = 18.088)`);

// ── 3. Guard idempotent ──
if (cur.includes("Embracing the complexity of knowledge representation instead of denying it")) {
  console.log("ĐÃ GHI đợt 10 rồi (body chứa câu F1.6 'Embracing the complexity of knowledge representation instead of denying it') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curW < 18028 || curW > 18148) throw new Error(`Body kỳ vọng 18.028–18.148 từ (post-đợt-9), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c5-r10-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r10-backups/body-before-expand.md", cur);
console.log("backup body cũ → c5-r10-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice 1 vùng đuôi (§5.11+§5.12 = 2 mục cuối — thay toàn bộ đuôi) ──
const i11 = cur.indexOf("## 5.11 ");
if (i11 < 0) throw new Error("Không tìm thấy ranh giới §5.11 trong body");
const head = cur.slice(0, i11); // intro + §5.1–§5.10
const next = head + d11 + "\n\n" + d12 + "\n";
const headOK = next.slice(0, i11) === head;
console.log(`splice: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · đuôi mới ${d11.length + d12.length} chars thay §5.11+§5.12 cũ (${cur.length - i11} chars)`);
if (!headOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm F band worklist +2.500–2.900, dung sai ±100; ước §5.11 +${w11 - 706} · §5.12 +${w12 - 416})`);
if (delta < 2400 || delta > 3050) throw new Error(`Cụm F +${delta} lệch band (2.400–3.050)`);
if (nextW < 20400 || nextW > 21300) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 10 20.400–21.300`);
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
const f107 = first.get(107), f108 = first.get(108);
const n510i = next.indexOf("## 5.10 "), n511i = next.indexOf("## 5.11 ");
if (!(n510i <= f107 && f107 < n511i)) throw new Error("[107] first phải nằm trong §5.10");
if (!(n511i <= f108)) throw new Error("[108] first phải nằm trong §5.11");
console.log(`first-appearance: [107] @§5.${secOf(f107)} · [108] @§5.${secOf(f108)} — thứ tự đợt 3 nguyên vẹn`);
// hồi quy + chống lặp sau ghép
if (!next.includes("Every system in this chapter assumes the graph is worth reading")) throw new Error("Sau ghép thiếu câu mở §5.11");
if (!next.includes("every capability arrives with a bill attached")) throw new Error("Sau ghép thiếu §5.10 kết 'bill attached' (§5.10 nguyên vẹn?)");
if (!next.includes("the portfolio beats the bet")) throw new Error("Sau ghép thiếu §5.8 kết (đợt 9)");
if (!next.includes("self-reflection, the intervention Chapter 1 promised as the book's next stop")) throw new Error("Sau ghép thiếu §5.12 hứa ch6");
const n34 = (next.match(/34%/g) || []).length;
if (n34 !== 2) throw new Error(`34% toàn chương phải đúng 2 lượt (§5.3 + §5.7), thực ${n34}`);
const n42 = (next.match(/42%/g) || []).length;
if (n42 !== 1) throw new Error(`42% phải đúng 1 lượt, thực ${n42}`);
const n35 = (next.match(/35%/g) || []).length;
if (n35 !== 1) throw new Error(`35% phải đúng 1 lượt, thực ${n35}`);

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ GHI ĐỢT 10 (chỉ section body:ch5 — References/Appendix/head không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệp với nội dung ghép — cần rollback!");
console.log("OK — chạy c5-r10-verify.mjs để verify đầy đủ");
await db.$disconnect();
