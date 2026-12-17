// ĐỢT 7 CH6 (18/12/2026) — MỞ RỘNG CỤM C: §6.3 Error Map (b2) + §6.4 Optimal Sequence (b9).
// Khuôn c6-r5-finalize.mjs — 2 vùng LIỀN KỀ nên splice 1 mối: head (intro+§6.1+§6.2) +
// [§6.3+§6.4 mới] + tail (§6.5–§6.10). Nội dung: giãn §6.3 780→~2.799 + §6.4 515→~1.545
// theo worklist c6-r0-worklist.md cụm C (8 khối C1.1–C1.8 + 9 khối C2.1–C2.9).
// KHÔNG đụng đánh số (refs nguyên vẹn 125, 0 nguồn mới) — trích thẳng pool đã map:
// §6.3 = [4][12][18][21][28][37][38][116] (b2) · §6.4 = [8][12][18][21][28][37][41][82][85][116][117] (b9).
// Ràng buộc đặc thù cụm C: §6.3 KHÔNG trích [109]–[115]/[117]–[125] ([116] Bridging b2[6] hợp lệ,
// [117] FINCOSMOS first @§6.4 nên cấm §6.3) · §6.4 KHÔNG trích [109]–[115]/[118]–[125] — FA_SEC
// đợt 3 bất biến. OWNERSHIP 2.5: bản đồ 3 lỗi + chi phí LỚP + KG layer → §6.3; trình tự + chi phí
// THỨ TỰ + domain + emerging → §6.4; trỏ chéo tường minh "starting from the error map of §6.3".
// 40–60% kép mỗi mục đúng 1 lần: "40–60%" (§6.3 en-dash) vs "40 to 60%" (§6.4 dạng chữ) — cấm lẫn.
// 60% thô toàn vùng = 2 (cả 2 lọt trong 2 chuỗi trên) · 0 standalone mới · 22%/28%/34% = 0.
// 39 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN (25 §6.3 + 14 §6.4, substring phẳng sau strip trích).
// 衜 dự trữ cụm C KHÔNG dùng (temporal-causal narrative detail · b9[13] expansion · b2[6]
// legal/medical depth) — giữ cho cổng sàn đợt 11b.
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r6-draft.md", "utf-8");
const curS63File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r6-cur-s63.md", "utf-8").trimEnd();
const curS64File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r6-cur-s64.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();

// ── 1. Tách 2 vùng draft (liền kề: §6.3 + §6.4 = 1 mối splice) + kiểm cấu trúc ──
const i63d = draft.indexOf("## 6.3 ");
const i64d = draft.indexOf("## 6.4 ");
if (i63d < 0 || i64d < 0 || i63d >= i64d) throw new Error("Draft phải có 2 heading 6.3 trước 6.4");
const s63D = draft.slice(i63d, i64d).trimEnd();
const s64D = draft.slice(i64d).trimEnd();
const headsD = [...draft.matchAll(/^## (6\.\d+ .+)$/gm)].map((m) => m[1]);
if (headsD.join("|") !== "6.3 The Error Map: Three Failure Types and What Each Layer Costs|6.4 The Optimal Sequence: Ordering the Interventions")
  throw new Error("Draft phải có đúng 2 heading đúng tên: " + headsD.join("|"));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
// số cấm/kiểm soát trong vùng mở rộng
if (/\b22%/.test(draft)) throw new Error("Draft chứa 22% — STAR-RAG ch2 sở hữu");
if ((draft.match(/28%/g) || []).length !== 0) throw new Error("28% phải 0 lượt trong vùng mở rộng (claim CRAG §6.2)");
if ((draft.match(/34%/g) || []).length !== 0) throw new Error("34% phải 0 lượt trong vùng mở rộng (claim CRAG §6.2)");
const raw60d = [...draft.matchAll(/60%/g)];
const std60d = raw60d.filter((m) => draft[m.index - 1] !== "–" && draft.slice(Math.max(0, m.index - 6), m.index) !== "40 to ").length;
if (raw60d.length !== 2) throw new Error("60% thô vùng mở rộng phải đúng 2 lượt (lọt trong 2 chuỗi), thực " + raw60d.length);
if (std60d !== 0) throw new Error("60% standalone phải 0 lượt trong vùng mở rộng, thực " + std60d);
if ((draft.match(/40–60%/g) || []).length !== 1) throw new Error("'40–60%' (en-dash) đúng 1 lượt §6.3");
if ((draft.match(/40 to 60%/g) || []).length !== 1) throw new Error("'40 to 60%' đúng 1 lượt §6.4");
if (s63D.includes("40 to 60%")) throw new Error("§6.3 cấm chuỗi '40 to 60%' (ownership — b9[7] là §6.4)");
if (s64D.includes("40–60%")) throw new Error("§6.4 cấm chuỗi '40–60%' (ownership — b2[9] là §6.3)");
if (s64D.includes("5–10%") || s64D.includes("200–500%") || s64D.includes("1–2% grader")) throw new Error("§6.4 cấm chi phí LỚP §6.3 (5–10%/200–500%/1–2% grader)");
if (/improve cost-effectiveness by/.test(draft)) throw new Error("Chuỗi cấm 'improve cost-effectiveness by' (chống lặp adaptive-future)");
if (!s64D.includes("starting from the error map of §6.3")) throw new Error("§6.4 phải trỏ chéo §6.3 tường minh (ownership 2.5)");

// ── 2. Pool trích cứng theo key-map đợt 3 ──
const citesOf = (s) => [...s.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c63 = citesOf(s63D), c64 = citesOf(s64D);
const pool63 = new Set([4, 12, 18, 21, 28, 37, 38, 116]);
const pool64 = new Set([8, 12, 18, 21, 28, 37, 41, 82, 85, 116, 117]);
const off63 = [...new Set(c63)].filter((n) => !pool63.has(n));
const off64 = [...new Set(c64)].filter((n) => !pool64.has(n));
if (off63.length) throw new Error("§6.3 trích ngoài pool b2: " + off63.join(","));
if (off64.length) throw new Error("§6.4 trích ngoài pool b9: " + off64.join(","));
const miss63 = [...pool63].filter((n) => !c63.includes(n));
const miss64 = [...pool64].filter((n) => !c64.includes(n));
if (miss63.length) throw new Error("Pool §6.3 thiếu nguồn: " + miss63.join(","));
if (miss64.length) throw new Error("Pool §6.4 thiếu nguồn: " + miss64.join(","));
// FA_SEC: §6.3 cấm [109]–[115]/[117]–[125] · §6.4 cấm [109]–[115]/[118]–[125]
if (c63.some((n) => (n >= 109 && n <= 115) || (n >= 117 && n <= 125))) throw new Error("§6.3 cấm trích [109]-[115]/[117]+ (FA_SEC — [116] Bridging b2[6] hợp lệ)");
if (c64.some((n) => (n >= 109 && n <= 115) || (n >= 118 && n <= 125))) throw new Error("§6.4 cấm trích [109]-[115]/[118]+ (FA_SEC — [116] Bridging + [117] FINCOSMOS hợp lệ)");
console.log(`pool: §6.3 ${c63.length} lượt/8 nguồn · §6.4 ${c64.length} lượt/11 nguồn — khớp key-map, 0 nguồn ngoài`);

// ── 3. Băng số từ + cấu trúc khối ──
const w63 = wc(s63D), w64 = wc(s64D);
console.log(`draft: §6.3 ${w63} từ (đích 2.700–2.900) · §6.4 ${w64} từ (đích 1.450–1.650)`);
if (w63 < 2700 || w63 > 2900) throw new Error(`§6.3 ${w63} ngoài băng đích 2.700–2.900`);
if (w64 < 1450 || w64 > 1650) throw new Error(`§6.4 ${w64} ngoài băng đích 1.450–1.650`);
const paras63 = s63D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras64 = s64D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
if (paras63.length !== 8) throw new Error("§6.3 phải 8 đoạn (C1.1–C1.8), thực " + paras63.length);
if (paras64.length !== 9) throw new Error("§6.4 phải 9 đoạn (C2.1–C2.9), thực " + paras64.length);
const b3w = paras63.map(wc), b4w = paras64.map(wc);
console.log(`khối §6.3: ${b3w.join("/")} từ · khối §6.4: ${b4w.join("/")} từ`);
const band63 = [[295, 480], [295, 480], [295, 480], [285, 480], [285, 480], [240, 400], [240, 400], [145, 265]];
const band64 = [[135, 240], [135, 240], [135, 240], [125, 235], [125, 235], [135, 240], [135, 240], [125, 235], [100, 195]];
b3w.forEach((w, i) => { if (w < band63[i][0] || w > band63[i][1]) throw new Error(`C1.${i + 1} khối ${w} từ ngoài biên ${band63[i].join("–")}`); });
b4w.forEach((w, i) => { if (w < band64[i][0] || w > band64[i][1]) throw new Error(`C2.${i + 1} khối ${w} từ ngoài biên ${band64[i].join("–")}`); });

// ── 4. Probe chốt đúng 1 lần trong draft ──
const probes = [
  ["P8", "explainable paths showing why a strategy was chosen [38, 37]."],
  ["P9", "which intervention is worth its price [21, 28, 18, 41, 117]."],
  ["guard C1.8", "What the framework adds up to is a discipline rather than a toolkit"],
  ["C1.1 gate", "grader systems assess whether the knowledge base contains sufficient information"],
  ["C1.2 discrimination", "stamps answerable questions unanswerable"],
  ["C1.3 repository", "the gap is in the repository rather than the retrieval"],
  ["C1.3 seductive", "looks like success while answering a different question"],
  ["C1.4 design decision", "make the sequence a design decision rather than a tuning detail"],
  ["C1.5 traversal", "as traversal destinations, not guesses"],
  ["C1.6 context-aware", "an argument for context-aware mechanisms rather than a winner"],
  ["C1.7 race", "sequence as a race rather than a queue"],
  ["C1.7 collaboration", "make human-AI collaboration workable"],
  ["C2.2 mechanism", "so the computational waste of processing flawed data through every subsequent step never happens"],
  ["C2.5 dividend", "The grader advantage is a prevention dividend"],
  ["C2.6 fears", "the sequence a domain runs is a readable summary of what it fears"],
  ["C2.7 behaviour", "stops merely having a strategy and starts choosing one"],
  ["C2.8 pricing", "decisions get nuanced exactly as far as the pricing does"],
  ["C2.9 configurational", "The dependence is fundamental rather than configurational"],
  ["skeleton trims", "trims 40–60%"],
  ["skeleton 10k", "10,000 queries daily"],
  ["skeleton memory", "1–2% grader"],
];
for (const [n, s] of probes) if (draft.split(s).length - 1 !== 1) throw new Error(`Probe "${n}" phải đúng 1 lần trong draft`);
console.log(`probe: ${probes.length}/${probes.length} đúng 1 lần (P8/P9 + guard + 12 block probe + 3 skeleton)`);
// 衜 dự trữ cụm C KHÔNG dùng
if (/historical analysis/i.test(s63D)) throw new Error("衜 b2[5] temporal-causal narrative detail KHÔNG dùng ('historical analysis' = 0)");
if (s63D.split("new legislation, court rulings, and regulatory changes").length - 1 !== 1) throw new Error("b2[6] legal/medical gaps đúng 1 lượt (baseline, không 衜 depth)");
if (s64D.split("assessing information timeliness").length - 1 !== 1) throw new Error("b9[13] temporal reasoning đúng 1 lượt (baseline, không 衜 expansion)");
console.log("衜 dự trữ cụm C: 0 dùng — 3 probe giữ đúng mức baseline");

// ── 5. 39 câu skeleton đợt 2–4 còn nguyên văn ──
const flat63 = strip(s63D), flat64 = strip(s64D);
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const sents63 = sentsOf(curS63File), sents64 = sentsOf(curS64File);
let missS = 0;
for (const s of sents63) if (!flat63.includes(s)) { missS++; console.log("  ★ THIẾU CÂU §6.3: " + s.slice(0, 80) + "..."); }
for (const s of sents64) if (!flat64.includes(s)) { missS++; console.log("  ★ THIẾU CÂU §6.4: " + s.slice(0, 80) + "..."); }
if (missS) throw new Error(`${missS} câu skeleton thiếu — cấm mất nội dung đợt 2–4`);
console.log(`skeleton: ${sents63.length}/${sents63.length} câu §6.3 + ${sents64.length}/${sents64.length} câu §6.4 còn nguyên văn`);

// ── 6. Đọc DB + refs ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 125)`);
if (rNums.length !== 125) throw new Error("Refs phải nguyên vẹn 125 — thực " + rNums.length);
const refSet = new Set(rNums);
for (const n of [...new Set([...c63, ...c64])]) if (!refSet.has(n)) throw new Error("Trích treo: [" + n + "]");

const cur = byKey[`body:${CH6}`];
if (!cur) throw new Error("body:ch6 không tồn tại");
const curW = wc(cur);
console.log(`body:ch6 hiện tại: ${curW} từ (kỳ vọng sau đợt 6 = 10.706)`);
if (curW < 10680 || curW > 10730) throw new Error(`Body kỳ vọng 10.680–10.730 từ (post-đợt-6), thực ${curW} — dừng điều tra`);

// ── 7. Guard idempotent ──
if (cur.includes("What the framework adds up to is a discipline rather than a toolkit")) {
  console.log("ĐÃ GHI đợt 7 rồi (body chứa guard câu C1.8) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 8. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c6-r6-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r6-backups/body-before-expand.md", cur);
console.log("backup body cũ → c6-r6-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 9. Splice 1 mối (2 vùng liền kề) ──
const i63 = cur.indexOf("## 6.3 ");
const i65 = cur.indexOf("## 6.5 ");
if (i63 < 0 || i65 < 0 || i63 >= i65) throw new Error("Không tìm thấy ranh giới §6.3/§6.5 trong body");
const curS63 = cur.slice(i63, cur.indexOf("## 6.4 ")).trimEnd();
const curS64 = cur.slice(cur.indexOf("## 6.4 "), i65).trimEnd();
if (curS63 !== curS63File) throw new Error("§6.3 trong DB khác dump c6-r6-cur-s63.md — DB đã đổi từ lúc dump, dừng");
if (curS64 !== curS64File) throw new Error("§6.4 trong DB khác dump c6-r6-cur-s64.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i63);   // intro + §6.1 + §6.2
const tail = cur.slice(i65);     // §6.5–§6.10
const newMid = s63D + "\n\n" + s64D;
const next = head + newMid + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm C band kế hoạch +2.950–3.400 theo actual)`);
if (nextW < 13550 || nextW > 14100) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 7 13.550–14.100`);
const headsN = [...next.matchAll(/^## 6\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10") throw new Error("10 mục không còn nguyên: " + headsN.join(","));
const nCites = [...next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// FA_SEC bất biến đợt 3
const FA_SEC = { 109: 1, 110: 1, 111: 1, 112: 1, 113: 1, 114: 1, 115: 2, 116: 2, 117: 4, 118: 5, 119: 6, 120: 6, 121: 6, 122: 6, 123: 6, 124: 9, 125: 9 };
const hs = [...next.matchAll(/^## 6\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secOf = (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
const firstIdx = {};
for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 109 && !(t in firstIdx)) firstIdx[t] = m.index;
for (const [n, sec] of Object.entries(FA_SEC)) {
  const got = firstIdx[+n] !== undefined ? secOf(firstIdx[+n]) : -1;
  if (got !== sec) throw new Error(`FA_SEC bị phá: [${n}] first-appear §6.${got}, kỳ vọng §6.${sec}`);
}
if (!(firstIdx[112] > firstIdx[113])) throw new Error("Bất biến P2/P3 bị phá: first [112] phải sau first [113]");
// probe + skeleton sau ghép
for (const [n, s] of probes) if (next.split(s).length - 1 !== 1) throw new Error(`Sau ghép probe "${n}" lệch 1 lần`);
const flatNext = strip(next);
let missN = 0;
for (const s of [...sents63, ...sents64]) if (!flatNext.includes(s)) missN++;
if (missN) throw new Error(`Sau ghép thiếu ${missN} câu skeleton`);
// 60% toàn body: 4 lượt thô (2 standalone §6.1/§6.10 + 2 lọt chuỗi §6.3/§6.4) — vùng mở rộng 0 standalone
const raw60 = [...next.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => next[m.index - 1] !== "–" && next.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
if (raw60.length !== 4) throw new Error(`60% thô toàn chương phải đúng 4 lượt, thực ${raw60.length}`);
if (standalone60.length !== 2) throw new Error(`60% đứng riêng phải đúng 2 lượt, thực ${standalone60.length}`);
if (!next.includes("40–60%") || !next.includes("40 to 60%")) throw new Error("2 chuỗi 40–60%/40 to 60% phải nguyên vẹn §6.3/§6.4");
// [11] 5 lượt giữ nguyên (không đụng §6.2)
const n11 = (next.match(/\[11\]/g) || []).length;
if (n11 !== 5) throw new Error(`[11] phải 5 lượt hợp lệ (đợt 2–6, cụm C không đụng), thực ${n11}`);

// ── 10. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } },
  data: { contentMd: next },
});
console.log("body:ch6 → ĐÃ GHI ĐỢT 7 (chỉ section body:ch6 — References/Appendix/intro/§6.1/§6.2/§6.5-§6.10 không đổi)");

// ── 11. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
console.log("OK — chạy c6-r6-verify.mjs để verify đầy đủ");
await db.$disconnect();
