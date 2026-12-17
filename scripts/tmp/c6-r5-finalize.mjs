// ĐỢT 6 CH6 (18/12/2026) — MỞ RỘNG CỤM B: §6.2 CRAG (b5) + §6.5 Speculative RAG (b6).
// Khuôn c6-r4-finalize.mjs (guard idempotent + backup + verify sau ghi) — nâng 2 VÙNG splice.
// Nội dung: giãn §6.2 681→~1.577 + §6.5 438→~1.193 theo worklist c6-r0-worklist.md cụm B
// (6 khối B1.1–B1.6 + 6 khối B2.1–B2.6); KHÔNG đụng đánh số (refs nguyên vẹn 125, 0 nguồn
// mới — trích thẳng pool đã map: §6.2 = [6][11][13][15][18][40][115][116] (b5) ·
// §6.5 = [1][6][8][37][75][118] (b6)).
// Ràng buộc đặc thù cụm B: KHÔNG trích [109]–[114] (b1 pool §6.1) · [117] (first @§6.4)
// · [119]+ (first @§6.6+) — FA_SEC đợt 3 bất biến. Công thức CRAG fenced là artifact đợt 2
// — giữ nguyên, KHÔNG diễn lại. Stopping point §6.5 KHÔNG lấn ch7 adaptive depth (chỉ
// forward-ref router). 34 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN (22 §6.2 + 12 §6.5).
// 28% đúng 1 lượt kèm "hallucination rates" · 34% đúng 1 lượt §6.2 · 60% = 0 trong vùng
// mở rộng (2 standalone giữ ở §6.1/§6.10 không đụng). Splice 2 VÙNG: head (intro+§6.1) +
// mid (§6.3–§6.4) + tail (§6.6–§6.10) byte-identical.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r5-draft.md", "utf-8");
const curS62File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r5-cur-s62.md", "utf-8").trimEnd();
const curS65File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r5-cur-s65.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();

// ── 1. Tách 2 vùng draft + kiểm tra cấu trúc ──
const i62d = draft.indexOf("## 6.2 ");
const i65d = draft.indexOf("## 6.5 ");
if (i62d < 0 || i65d < 0 || i62d >= i65d) throw new Error("Draft phải có 2 heading 6.2 trước 6.5");
const s62D = draft.slice(i62d, i65d).trimEnd();
const s65D = draft.slice(i65d).trimEnd();
const headsD = [...draft.matchAll(/^## (6\.\d+ .+)$/gm)].map((m) => m[1]);
if (headsD.join("|") !== "6.2 Corrective RAG: Detect, Rewrite, Verify|6.5 Speculative RAG: Draft Cheap, Verify Dear")
  throw new Error("Draft phải có đúng 2 heading đúng tên: " + headsD.join("|"));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
// số cấm/kiểm soát trong vùng mở rộng
if (/\b22%/.test(draft)) throw new Error("Draft chứa 22% — STAR-RAG ch2 sở hữu");
if (/40–60%/.test(draft)) throw new Error("Draft chứa 40–60% — chỉ §6.3");
if (/40 to 60%/.test(draft)) throw new Error("Draft chứa '40 to 60%' — chỉ §6.4");
if ((draft.match(/60%/g) || []).length !== 0) throw new Error("60% phải 0 lượt trong vùng mở rộng (2 standalone giữ §6.1/§6.10)");
const m28 = [...draft.matchAll(/28%/g)];
if (m28.length !== 1) throw new Error("28% đúng 1 lượt (claim CRAG §6.2), thực " + m28.length);
if (!/hallucination rates/.test(draft.slice(Math.max(0, m28[0].index - 70), m28[0].index + 70))) throw new Error("28% phải kèm 'hallucination rates'");
if ((draft.match(/34%/g) || []).length !== 1) throw new Error("34% đúng 1 lượt §6.2");
for (const t of ["2.3 times", "1.8 times", "3.2 times"]) {
  if ((draft.match(new RegExp(t.replace(/\./g, "\\.") + "", "g")) || []).length !== 1) throw new Error(t + " đúng 1 lượt trong vùng mở rộng");
}

// ── 2. Pool trích cứng theo key-map đợt 3 ──
const citesOf = (s) => [...s.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c62 = citesOf(s62D), c65 = citesOf(s65D);
const pool62 = new Set([6, 11, 13, 15, 18, 40, 115, 116]);
const pool65 = new Set([1, 6, 8, 37, 75, 118]);
const off62 = [...new Set(c62)].filter((n) => !pool62.has(n));
const off65 = [...new Set(c65)].filter((n) => !pool65.has(n));
if (off62.length) throw new Error("§6.2 trích ngoài pool b5: " + off62.join(","));
if (off65.length) throw new Error("§6.5 trích ngoài pool b6: " + off65.join(","));
const miss62 = [...pool62].filter((n) => !c62.includes(n));
const miss65 = [...pool65].filter((n) => !c65.includes(n));
if (miss62.length) throw new Error("Pool §6.2 thiếu nguồn: " + miss62.join(","));
if (miss65.length) throw new Error("Pool §6.5 thiếu nguồn: " + miss65.join(","));
if (c62.some((n) => (n >= 109 && n <= 114) || n === 117 || (n >= 119 && n <= 125))) throw new Error("§6.2 cấm trích [109]-[114]/[117]/[119]+ (FA_SEC)");
if (c65.some((n) => (n >= 109 && n <= 117) || (n >= 119 && n <= 125))) throw new Error("§6.5 cấm trích [109]-[117]/[119]+ (FA_SEC)");
console.log(`pool: §6.2 ${c62.length} lượt/8 nguồn · §6.5 ${c65.length} lượt/6 nguồn — khớp key-map, 0 nguồn ngoài`);

// ── 3. Băng số từ + cấu trúc khối ──
const w62 = wc(s62D), w65 = wc(s65D);
console.log(`draft: §6.2 ${w62} từ (đích 1.550–1.750) · §6.5 ${w65} từ (đích 1.150–1.350)`);
if (w62 < 1550 || w62 > 1750) throw new Error(`§6.2 ${w62} ngoài băng đích 1.550–1.750`);
if (w65 < 1150 || w65 > 1350) throw new Error(`§6.5 ${w65} ngoài băng đích 1.150–1.350`);
const paras62 = s62D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras65 = s65D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
if (paras62.length !== 8) throw new Error("§6.2 phải 8 đoạn (6 khối, B1.2 xẻ bởi fenced), thực " + paras62.length);
if (paras65.length !== 6) throw new Error("§6.5 phải 6 đoạn (6 khối), thực " + paras65.length);
const isFenced = paras62.map((p) => /^```/.test(p));
if (isFenced.filter(Boolean).length !== 1 || !isFenced[2]) throw new Error("§6.2: fenced formula phải là đoạn thứ 3");
if (!s62D.includes("```\nFinal Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency\n```"))
  throw new Error("Công thức CRAG fenced phải byte-identical (artifact đợt 2)");
const bw = paras62.map(wc), b5w = paras65.map(wc);
const blocks62 = [bw[0], bw[1] + bw[3], bw[4], bw[5], bw[6], bw[7]]; // B1.1, B1.2(a+b), B1.3..B1.6
const band62 = [[195, 300], [255, 380], [212, 322], [238, 356], [195, 300], [195, 300]];
const band65 = [[160, 253], [160, 253], [160, 253], [170, 264], [153, 241], [153, 241]];
console.log(`khối §6.2: ${blocks62.join("/")} từ · khối §6.5: ${b5w.join("/")} từ`);
blocks62.forEach((w, i) => { if (w < band62[i][0] || w > band62[i][1]) throw new Error(`B1.${i + 1} khối ${w} từ ngoài biên ${band62[i].join("–")}`); });
b5w.forEach((w, i) => { if (w < band65[i][0] || w > band65[i][1]) throw new Error(`B2.${i + 1} khối ${w} từ ngoài biên ${band65[i].join("–")}`); });

// ── 4. Probe chốt đúng 1 lần trong draft ──
const probes = [
  ["P4", "cannot rescue the retrieval. The evaluator scores four dimensions"],
  ["P5", "every failure trigger adds processing steps [18]; threshold tuning"],
  ["P6", "evolving telecom standards [40, 116, 115]"],
  ["P7", "edge deployments verifying locally before going outside [15, 40]."],
  ["b5 melanoma", "stage III melanoma retrieves a 2019 guideline"],
  ["b5 T5-large", "confidence evaluator fine-tuned on T5-large"],
  ["b5 4 strategies", "expansion adds contextual modifiers, restructuring changes syntax"],
  ["b5 conflict hierarchy", "regulatory over commercial information, peer-reviewed over general web content"],
  ["b6 order-of-magnitude", "an order-of-magnitude computational reduction at comparable output quality"],
  ["b6 stopping point", "diminishing-returns threshold"],
  ["b6 KG topology", "flagging when further traversal would mostly walk weakly relevant relations"],
  ["guard đợt 6", "the recognition that retrieval can fail is becoming part of what a serious pipeline assumes"],
];
for (const [n, s] of probes) if (draft.split(s).length - 1 !== 1) throw new Error(`Probe "${n}" phải đúng 1 lần trong draft`);
console.log(`probe: ${probes.length}/${probes.length} đúng 1 lần (P4–P7 + 4 probe b5 + 3 probe b6 + guard)`);

// ── 5. 34 câu skeleton đợt 2–4 còn nguyên văn ──
const flat62 = strip(s62D), flat65 = strip(s65D);
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const sents62 = sentsOf(curS62File), sents65 = sentsOf(curS65File);
let missS = 0;
for (const s of sents62) if (!flat62.includes(s)) { missS++; console.log("  ★ THIẾU CÂU §6.2: " + s.slice(0, 80) + "..."); }
for (const s of sents65) if (!flat65.includes(s)) { missS++; console.log("  ★ THIẾU CÂU §6.5: " + s.slice(0, 80) + "..."); }
if (missS) throw new Error(`${missS} câu skeleton thiếu — cấm mất nội dung đợt 2–4`);
console.log(`skeleton: ${sents62.length}/${sents62.length} câu §6.2 + ${sents65.length}/${sents65.length} câu §6.5 còn nguyên văn`);

// ── 6. Đọc DB + refs ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 125)`);
if (rNums.length !== 125) throw new Error("Refs phải nguyên vẹn 125 — thực " + rNums.length);
const refSet = new Set(rNums);
for (const n of [...new Set([...c62, ...c65])]) if (!refSet.has(n)) throw new Error("Trích treo: [" + n + "]");

const cur = byKey[`body:${CH6}`];
if (!cur) throw new Error("body:ch6 không tồn tại");
const curW = wc(cur);
console.log(`body:ch6 hiện tại: ${curW} từ (kỳ vọng sau đợt 5 = 9.048)`);
if (curW < 9030 || curW > 9070) throw new Error(`Body kỳ vọng 9.030–9.070 từ (post-đợt-5), thực ${curW} — dừng điều tra`);

// ── 7. Guard idempotent ──
if (cur.includes("the recognition that retrieval can fail is becoming part of what a serious pipeline assumes")) {
  console.log("ĐÃ GHI đợt 6 rồi (body chứa guard câu B1.6) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 8. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c6-r5-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r5-backups/body-before-expand.md", cur);
console.log("backup body cũ → c6-r5-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 9. Splice 2 vùng ──
const i62 = cur.indexOf("## 6.2 ");
const i63 = cur.indexOf("## 6.3 ");
const i65 = cur.indexOf("## 6.5 ");
const i66 = cur.indexOf("## 6.6 ");
if (i62 < 0 || i63 < 0 || i65 < 0 || i66 < 0 || !(i62 < i63 && i63 < i65 && i65 < i66)) throw new Error("Không tìm thấy ranh giới §6.2/§6.3/§6.5/§6.6 trong body");
const curS62 = cur.slice(i62, i63).trimEnd();
const curS65 = cur.slice(i65, i66).trimEnd();
if (curS62 !== curS62File) throw new Error("§6.2 trong DB khác dump c6-r5-cur-s62.md — DB đã đổi từ lúc dump, dừng");
if (curS65 !== curS65File) throw new Error("§6.5 trong DB khác dump c6-r5-cur-s65.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i62);      // intro + §6.1
const mid = cur.slice(i63, i65);    // §6.3 + §6.4
const tail = cur.slice(i66);        // §6.6–§6.10
const next = head + s62D + "\n\n" + mid + s65D + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const midOK = next.slice(head.length + s62D.length + 2, head.length + s62D.length + 2 + mid.length) === mid;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · mid ${mid.length} chars ${midOK ? "OK" : "LỆCH!"} · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !midOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm B band worklist +1.650–2.050 theo actual)`);
if (nextW < 10550 || nextW > 11150) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 6 10.550–11.150`);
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
for (const s of [...sents62, ...sents65]) if (!flatNext.includes(s)) missN++;
if (missN) throw new Error(`Sau ghép thiếu ${missN} câu skeleton`);
// 60% toàn body: 4 lượt thô (2 standalone §6.1/§6.10 + 2 lọt chuỗi §6.3/§6.4) — vùng mở rộng 0 lượt
const raw60 = [...next.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => next[m.index - 1] !== "–" && next.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
if (raw60.length !== 4) throw new Error(`60% thô toàn chương phải đúng 4 lượt, thực ${raw60.length}`);
if (standalone60.length !== 2) throw new Error(`60% đứng riêng phải đúng 2 lượt, thực ${standalone60.length}`);
if (!next.includes("40–60%") || !next.includes("40 to 60%")) throw new Error("2 chuỗi 40–60%/40 to 60% phải nguyên vẹn §6.3/§6.4");
// [11] 5 lượt hợp lệ sau đợt 6 (3 đợt 2–4 + 2 mở rộng B1.2: score gauges + manually labelled datasets)
const n11 = (next.match(/\[11\]/g) || []).length;
if (n11 !== 5) throw new Error(`[11] phải 5 lượt hợp lệ (3 cũ + 2 mới B1.2), thực ${n11}`);

// ── 10. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } },
  data: { contentMd: next },
});
console.log("body:ch6 → ĐÃ GHI ĐỢT 6 (chỉ section body:ch6 — References/Appendix/intro/§6.1/§6.3–§6.4/§6.6–§6.10 không đổi)");

// ── 11. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
console.log("OK — chạy c6-r5-verify.mjs để verify đầy đủ");
await db.$disconnect();
