// ĐỢT 12 CH6 (18/12/2026) — CHỐT CHƯƠNG: VERIFY TỔNG THỂ KHUÔN CHỐT 8 BƯỚC
// + ĐO TỶ LỆ CUỐI + BẢNG ĐÍCH/ĐẠT 10 MỤC (kế hoạch c6-rounds-plan.md đợt 12,
// khuôn c5-r12-final-verify.mjs viết lại cho ch6 + khóa hồi quy đợt 11 c6-r10-verify.mjs):
//   1. refs toàn sách liên tục [1]-[125] không trùng/thiếu
//   2. 0 trích treo MỌI CHƯƠNG đã biên tập (6 body) + appendix + 2 artifact ch6
//   3. mọi chú giải appendix khớp mục references (125 khớp · 17 chú giải mới
//      [109]-[125] nguyên vẹn + 7 đoạn datasets + P20)
//   4. render marked sạch mọi phần đã biên tập (6 body + refs + appendix + preface)
//   5. 0 ký tự Việt/CJK (preface chỉ cho phép chữ ký tác giả)
//   6. 10 mục §6.1-§6.10 liền mạch + heading ## không trùng + 0 ### + outline toàn sách
//   7. số từ cuối: body ch6 20.443 + 10 mục đo lại (intro 283) + ch0-ch5 nguyên vẹn
//      7.184/6.357/11.321/12.346/21.020 (từ + byte)
//   8. preface/thương hiệu không đụng: 929 từ nguyên vẹn · sạch "The Source" mọi phần
//   9. placeholder/định dạng sót + format nhóm trích [n, n]
//  10. chuyển tiếp ch5→ch6→ch7 (Routers, Active Retrieval & Agentic RAG)
//  11. KHÓA HỒI QUY ĐỢT 11: ADJ 29 probe đích + N-artifact 12 + P1-P19 + P20 +
//      [11]=5 [121]=5 [116]≥6 + 42 probe hệ + baseline r1 + mảnh worklist A-F
//      + skeleton 6 cặp file đợt 5-10 + guard 6 câu + vá shingle 4 + numcheck +
//      N-cấm 0/29 + ownership b2/b9 + non-lấn artifact + shingle chéo/nội chương +
//      FA_SEC + pools 7 mục + floors trục card + 728 lượt/42 nguồn
//  12. ĐO TỶ LỆ CUỐI: % core (22.256) / % toàn bộ (29.133) · sàn 18.000 cứng ·
//      trần 21.000 mềm · băng đích 19.450-21.350 · bảng đích/đạt 10 mục đạt/hụt/vượt
//      + phân bổ trích từng mục + tổng từ đã biên tập toàn sách.
// CHỈ ĐỌC — không ghi DB. KHÔNG xuất bản thử PDF/EPUB.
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";
const T = "/home/z/my-project/scripts/tmp";
let pass = 0, fail = 0;
const ok = (name, cond, detail = "") => {
  if (cond) { pass++; console.log(`  PASS ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; console.log(`  ★FAIL ${name}${detail ? " — " + detail : ""}`); }
};

// ── đọc DB ──
const get = async (key) => (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } }))?.contentMd || "";
const body = await get(`body:${CH6}`);
const refs = await get("references");
const apx = await get("appendix");
const pre = await get("preface");
const otherBodies = await db.bookSection.findMany({ where: { bookId: BOOK, key: { startsWith: "body:" } } });
const bodies = {}; // chapterId → contentMd
for (const r of otherBodies) bodies[r.key.slice(5)] = r.contentMd;
if (!bodies[CH6]) bodies[CH6] = body;
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true } });
const chId = Object.fromEntries(chapters.map((c) => [c.order, c.id]));
const chTitle = Object.fromEntries(chapters.map((c) => [c.order, c.title]));
const getBody = (order) => bodies[chId[order]] ?? "";
const editedOrders = [0, 1, 2, 3, 4, 5]; // ch0-ch3 cũ + ch5 (order 4, §5.x) + ch6 (order 5, §6.x)

const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const headsB = [...body.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], idx: m.index }));
const secB = (i) => { let s = "intro"; for (const h of headsB) if (h.idx <= i) s = h.s; return s; };
const secText = (s) => { const h = headsB.find((x) => x.s === s); if (!h) return ""; const nx = headsB.find((x) => +x.s === +s + 1); return body.slice(h.idx, nx ? nx.idx : body.length); };
const secW = (s) => wc(secText(s));
const i61 = body.indexOf("## 6.1 "), i62 = body.indexOf("## 6.2 "), i63 = body.indexOf("## 6.3 "), i64 = body.indexOf("## 6.4 "), i65 = body.indexOf("## 6.5 "), i66 = body.indexOf("## 6.6 "), i67 = body.indexOf("## 6.7 "), i68 = body.indexOf("## 6.8 "), i69 = body.indexOf("## 6.9 "), i610 = body.indexOf("## 6.10 ");
const s61 = body.slice(i61, i62), s62 = body.slice(i62, i63), s63 = body.slice(i63, i64), s64 = body.slice(i64, i65), s65 = body.slice(i65, i66), s66 = body.slice(i66, i67), s67 = body.slice(i67, i68), s68 = body.slice(i68, i69), s69 = body.slice(i69, i610), s610 = body.slice(i610);
const intro = body.slice(0, i61);
const introW = wc(intro);
const body5 = getBody(4), body0 = getBody(0);
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const citeSec = (sec) => [...sec.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const per = (arr) => { const o = {}; for (const n of arr) o[n] = (o[n] || 0) + 1; return o; };

console.log("════ 1. REFS TOÀN SÁCH LIÊN TỤC (khuôn chốt bước 1) ════");
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ok("References 125 mục liên tục [1]-[125], không trùng/thiếu", rNums.length === 125 && new Set(rNums).size === 125 && Math.min(...rNums) === 1 && Math.max(...rNums) === 125, `${rNums.length} mục`);
ok("refs byte-khớp khối đợt 3 (không đụng đánh số sau 9 đợt)", refs.includes("[109] The Value of Thinking") && refs.includes("[125] Auditable Financial"));
const rSet = new Set(rNums);

console.log("════ 2. 0 TRÍCH TREO MỌI CHƯƠNG + APPENDIX (bước 2) + 2 ARTIFACT CH6 ════");
let treoAll = 0; const perCh = [];
for (const o of editedOrders) {
  const b = getBody(o);
  const cs = [...b.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  const bad = [...new Set(cs)].filter((n) => !rSet.has(n) || n > 125);
  treoAll += bad.length;
  perCh.push(cs.length);
  if (bad.length) console.log(`    ✗ ch order ${o} TREO: ${bad.join(",")}`);
}
const aCites = [...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
const aBad = [...new Set(aCites)].filter((n) => !rSet.has(n));
treoAll += aBad.length;
ok(`0 trích treo toàn sách (6 body ${perCh.join(" · ")} lượt + appendix)`, treoAll === 0, treoAll ? "CÓ TREO" : "sạch");
ok("công thức CRAG fenced còn nguyên (artifact đợt 2)", body.includes("```\nFinal Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency\n```"));
ok("prompt verbatim đúng 1 lượt @§6.6 (artifact đợt 2)", (body.match(/How confident are you in this answer\? \(0-100%\)/g) || []).length === 1 && s66.includes("How confident are you in this answer? (0-100%)"));

console.log("════ 3. CHÚ GIẢI APPENDIX KHỚP REFERENCES (bước 3) ════");
const annos = [...apx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mm = 0; const mmList = [];
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref) { mm++; mmList.push(`thiếu ref [${n}]`); continue; }
  if (!ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) { mm++; mmList.push(`léch [${n}]`); }
}
ok(`appendix ${annos.length} chú giải khớp References (${mm} lệch)`, annos.length === 125 && mm === 0, mmList.slice(0, 4).join(" · "));
const ch6Block = apx.slice(apx.indexOf("## Chapter 6 — Self-Reflection"));
ok("appendix khối ch6 còn nguyên", ch6Block.length > 2000);
const annNums = [...ch6Block.matchAll(/\*\*\[(\d+)\]/g)].map((m) => +m[1]);
ok("17 chú giải mới [109]-[125] của ch6 nguyên vẹn đúng thứ tự", annNums.join(",") === "109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125" && annNums.length === 17, annNums.join(","));
ok("appendix 7 đoạn datasets nguyên vẹn", ["Reflection accounting", "Error-map datasets", "Corrective-loop measurements", "Calibration and abstention instruments", "Reranking evaluation", "Training-robustness instruments", "Multimodal conflict instruments"].every((s) => ch6Block.includes(s)));
ok("P20 appendix [112] dạng mới", apx.includes("The agentic-survey citation: the traceability high-stakes domains — medical diagnosis, legal analysis, financial planning — demand from otherwise capable systems, and the standardised evaluation protocols the field still lacks."));
ok("P20 appendix [112] dạng cũ đã bỏ", !apx.includes("where small errors carry outsized consequences and rigorous validation does not move inside the model"));

console.log("════ 4. RENDER MARKED SẠCH MỌI PHẦN (bước 4) ════");
const { marked } = require("marked");
let phc = 0;
for (const [k, txt] of [["ch0", getBody(0)], ["ch1", getBody(1)], ["ch2", getBody(2)], ["ch3", getBody(3)], ["ch5", body5], ["ch6", body], ["refs", refs], ["appx", apx], ["preface", pre]]) {
  const html = marked.parse(txt, { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { phc++; console.log(`    ✗ render ${k} CÓ PLACEHOLDER`); }
}
ok("render marked sạch 9 section (6 body + refs + appendix + preface)", phc === 0);

console.log("════ 5. 0 KÝ TỰ VIỆT/CJK (bước 5) ════");
const BADCHAR = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g;
let nBad = 0;
for (const o of editedOrders) {
  const b = getBody(o);
  const n = (b.match(BADCHAR) || []).length;
  if (n) { nBad += n; console.log(`    ✗ ch order ${o}: ${n} ký tự lạ`); }
}
if ((refs.match(BADCHAR) || []).length) { nBad++; console.log("    ✗ refs"); }
if ((apx.match(BADCHAR) || []).length) { nBad++; console.log("    ✗ appendix"); }
const preBad = [...pre.matchAll(BADCHAR)];
const sigOk = preBad.length === 0 || (preBad.length > 0 && preBad.every((m) => m.index > pre.indexOf("has done its job")));
ok("0 ký tự Việt/CJK 6 body + refs + appendix; preface chỉ chữ ký tác giả", nBad === 0 && sigOk, `${nBad} lạ · preface ${preBad.length} (chữ ký)`);

console.log("════ 6. 10 MỤC §6.1–§6.10 NGUYÊN VẸN + OUTLINE TOÀN SÁCH (bước 6) ════");
const hs = [...body.matchAll(/^## (6\.\d+) /gm)].map((m) => m[1]);
ok("10 heading §6.1–§6.10 đúng thứ tự liền mạch", hs.join(",") === "6.1,6.2,6.3,6.4,6.5,6.6,6.7,6.8,6.9,6.10", hs.join(","));
const hsAll = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[0]);
ok("0 heading ## trùng + 0 heading ###", hsAll.length === new Set(hsAll).size && !/^###\s/m.test(body), `${hsAll.length} heading ##`);
const outlineOk = [
  [0, /^## 1\.(\d) /gm, "12345678"],
  [1, /^## 2\.(\d) /gm, "123456789"],
  [2, /^## 3\.(\d) /gm, "123456789"],
  [3, /^## 4\.(\d) /gm, "123456789"],
  [4, /^## 5\.(\d+) /gm, "1,2,3,4,5,6,7,8,9,10,11,12"],
].every(([o, re, want]) => {
  const b = getBody(o);
  const s = [...b.matchAll(re)].map((m) => m[1]).join(o === 4 ? "," : "");
  if (s !== want) console.log(`    ✗ ch order ${o} heading lệch: ${s}`);
  return s === want;
});
ok("outline chương cũ nguyên vẹn: ch0 §1.1-1.8 · ch1-ch3 §x.1-§x.9 · ch5 §5.1-§5.12", outlineOk);

console.log("════ 7. SỐ TỪ CUỐI (bước 7) ════");
ok(`body ch6 = 20.443 từ (khớp đợt 11 sau vá intro — 0 ghi DB từ đợt 11 đến chốt)`, words === 20443, `thực ${words}`);
const secWants = { 1: 3457, 2: 1584, 3: 2799, 4: 1545, 5: 1193, 6: 3117, 7: 2322, 8: 1290, 9: 2301, 10: 552 };
const secGot = {};
let secMatch = true; const secDiff = [];
for (const [s, w] of Object.entries(secWants)) {
  const got = secW(s);
  secGot[s] = got;
  if (got !== w) { secMatch = false; secDiff.push(`§6.${s} ${got}≠${w}`); }
}
ok("10 mục đo lại khớp đợt 11 từng con (3.457·1.584·2.799·1.545·1.193·3.117·2.322·1.290·2.301·552)", secMatch, secDiff.join(" · ") || `intro ${introW} + 10 mục = ${words}`);
ok("intro 283 từ (278 đợt 10 + 5 từ vá đợt 11)", introW === 283, `thực ${introW}`);
const WANT0 = { 0: 7184, 1: 6357, 2: 11321, 3: 12346, 4: 21020 };
let oldOK = true; const oldDiff = [];
for (const [o, w] of Object.entries(WANT0)) {
  const got = wc(getBody(o));
  if (got !== w) { oldOK = false; oldDiff.push(`ch${o} ${got}≠${w}`); }
}
ok("ch0–ch5 nguyên vẹn 7.184 · 6.357 · 11.321 (Fusion) · 12.346 (Retrieval Units) · 21.020 (0 đợt ch6 đụng chương cũ)", oldOK, oldDiff.join(" · ") || "5/5");
const SIZES = { ch0: ["e34477c1-4c33-474f-83f1-84854b8bf911", 50036], ch1: ["a558759c-d86b-44e0-88d2-3e1d21184537", 42782], ch2Fusion: ["da3926a2-b18c-4be0-938e-ad0a3c7010e0", 73682], ch3Retrieval: ["cfbc638f-4c75-4655-ac7c-aaf5c4bce555", 82425], ch5: [CH5, 143222] };
let sizesOK = true;
for (const [k, [id, v]] of Object.entries(SIZES)) {
  const c = (bodies[id] || "").length;
  if (c !== v) { sizesOK = false; console.log(`    ★ ${k} ${c} ≠ ${v}`); }
}
ok("ch0–ch5 byte-size nguyên vẹn (5 body)", sizesOK, "50.036 · 42.782 · 73.682 (Fusion da3926a2) · 82.425 (Retrieval cfbc638f) · 143.222 chars");

console.log("════ 8. PREFACE/THƯƠNG HIỆU KHÔNG ĐỤNG (bước 8) ════");
ok("preface nguyên vẹn 929 từ (0 đụng qua 12 đợt)", wc(pre) === 929, `thực ${wc(pre)}`);
ok("preface sạch thương hiệu The Source", !/The Source/.test(pre));
ok("body ch6 sạch thương hiệu The Source", !/The Source/.test(body));
let brandAll = true;
for (const o of editedOrders) { if (/The Source/.test(getBody(o))) { brandAll = false; console.log(`    ✗ ch order ${o} dính thương hiệu`); } }
ok("6 chương đã biên tập sạch The Source", brandAll);

console.log("════ 9. PLACEHOLDER/ĐỊNH DẠNG SÓT (bước khuôn bổ sung) ════");
const ph = (body.match(/\{\{[^}]+\}\}/g) || []).length;
const phx = (body.match(/\b(TODO|XXX)\b/g) || []).length;
const groups = [...body.matchAll(/\[\d+(?:, \d+)+\]/g)].length;
const badGroup = [...body.matchAll(/\[\d+,\d+\]/g)].length;
ok(`0 placeholder/TODO + nhóm gộp [n, n] đúng format`, ph === 0 && phx === 0 && badGroup === 0, `{{}}:${ph} · TODO/XXX:${phx} · nhóm gộp ${groups} (sai format ${badGroup})`);

console.log("════ 10. CHUYỂN TIẾP CH5→CH6→CH7 (Routers, Active Retrieval & Agentic RAG) ════");
ok("ch6 intro nối §5.12 ch5 (mirror + promised)", body.includes("handing this chapter a mirror") && body.includes("Chapter 1 promised self-reflection"));
ok("ch5 §5.12 đúng lời hứa (DB nguyên vẹn)", body5.includes("self-reflection, the intervention Chapter 1 promised"));
ok("§6.10 transition ch7 (routers/active/agentic)", s610.includes("Routers, active retrieval, and agentic control govern how much retrieval happens at all"));
ok("§6.10 transition nối mầm (stopping point + calibration = routing)", s610.includes("The stopping point of Speculative RAG was already a routing decision in miniature"));
ok("ch0 §1.8 hứa ch6 + ch7 (DB)", body0.includes("Chapter 6 lets the system reflect on and correct its own retrieval") && body0.includes("Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control"));
ok("§6.10 'promised next' khớp trình tự ch0", s610.includes("the intervention Chapter 1 promised next"));
ok("§6.5 forward-ref ch7 router (không lấn adaptive depth)", s65.includes("how much retrieval to attempt before any loop starts is a routing question — Chapter 7's question"));
ok("§6.8 khép cụm E bridge §6.9", s68.includes("Both of this chapter's prevention layers") && i69 > body.indexOf("Both of this chapter's prevention layers"));

console.log("════ 11. KHÓA HỒI QUY ĐỢT 11 — CARD-CHECK VÒNG 2 + PROBES CÒN NGUYÊN TRƯỚC CHỐT ════");
const ADJ = [
  ["RT ô2 hybrid decision", "In its place a hybrid decision model: the model learns when to reason internally and when to answer directly, balancing computation against accuracy"],
  ["RT ô3 pha build (training)", "The bill arrives at training time: reflection-capable models need datasets standard language modelling does not provide"],
  ["RT ô3 pha run (generation)", "verification performed inside the generation pass skips the round-trips of external API calls and database queries"],
  ["CRAG ô3 kiến trúc 4 bộ phận", "Four components form the pipeline — initial retrieval from the knowledge base, a confidence evaluator fine-tuned on T5-large, a query rewriter activating when confidence falls below threshold, and a verification stage cross-referencing web sources"],
  ["EMF ô2 vị trí phả hệ", "the first act of an error-correcting pipeline is telling them apart"],
  ["EMF ô3 cổng-then-vá", "grader-first works because the gatekeeper identifies unanswerable queries before anything expensive engages"],
  ["EMF ô4 trace AI-2024", 'a query about "artificial intelligence advancements in 2024" failing against an index keyed on "AI developments 2024"'],
  ["OS ô3 thiết kế vs triển khai", "make the sequence a design decision rather than a tuning detail"],
  ["OS ô4 trace grader-first", "Grader blocking is the first defense — the cheapest place to say no"],
  ["OS ô12 sweet spot", "tailored approaches are what hold performance up while computational costs stay controlled"],
  ["SR ô1 bottleneck gốc", "Speculative RAG prices the verification question explicitly"],
  ["SR ô2 two-tier", "the two-tier design spending sophistication only where it pays"],
  ["SR ô4 trace vòng lặp", "each iteration feeds an intermediate response into a more precise query for the next retrieval round"],
  ["SR ô12 sweet spot", "only the most uncertain or critical parts of a response go up for expensive verification, while straightforward material stays with the small model"],
  ["CC ô3 dựng-dùng", "Every correction mechanism in this chapter needs one instrument: a number saying how sure the system is. Calibration builds it"],
  ["CC ô12 sweet spot", "thresholds that buy fewer hallucinations with more omissions measurably improve reliability in high-stakes applications"],
  ["RH ô2 phả hệ", "RAG's whole evolution is a sequence of answers to the generation step's oldest tendency"],
  ["RH ô3 pre/post-generation", "pre- versus post-generation placement trades accuracy against coverage"],
  ["RH ô12 equaliser", "In this role it is the equaliser: vector search finds documents that are semantically close but struggles with exact terms"],
  ["RAFT ô2 gốc + lineage", "RAFT — Retrieval Augmented Fine-Tuning, from UC Berkeley — trains the fragility out"],
  ["RAFT ô3 pha huấn luyện", "instead of fine-tuning on ideal retrieval, fine-tune on imperfect retrieval"],
  ["RAFT ô4 trace medical", "the medical RAG that fails to surface the single paper describing a novel treatment returns an incomplete answer"],
  ["TR ô1 gốc/câu trả lời", "TruthfulRAG's answer is structural: a knowledge graph represents the relationships between facts, entities, and concepts explicitly"],
  ["TR ô2 thế hệ trước", "Current systems resolve them crudely: majority voting across modalities, or arbitrary prioritisation of one modality without explicit justification"],
  ["TR ô3 pha run", "Conflict detection runs graph traversal and constraint checking"],
  ["TR ô3 pha build", "Construction itself is demanding: linking an image region to its textual description requires multimodal understanding"],
  ["TR ô5 dựng multimodal", "multimodal graph construction connecting pixel-level features with symbolic tokens"],
  ["TR ô11 scaling", "the latency of graph construction plus conflict resolution can disqualify"],
  ["TR ô12 sweet spot", "The domains where this bites worst are where it matters most"],
];
let adjOK = 0; const adjMiss = [];
for (const [name, s] of ADJ) {
  const n = body.split(s).length - 1;
  if (n === 1) adjOK++; else adjMiss.push(`${name} (${n} lần)`);
}
ok(`card-check vòng 2 (gap-scan đợt 11): probe đích ${adjOK}/${ADJ.length} ô F flag — MỌI ô F có nội dung @mục nhà`, adjOK === ADJ.length, adjMiss.slice(0, 4).join(" ; "));
const NART = [
  ["RT ô5 N: 'Granularity' = chi tiết tín hiệu bất định, không chunking", "Granularity is what makes the reading useful"],
  ["CRAG ô15 N: 'labelled datasets' = kỷ luật chỉnh ngưỡng evaluator, không golden set", "rigorous evaluation on manually labelled datasets is what keeps the dial honest"],
  ["EMF ô5 N: 'mis-indexing' = danh từ LOẠI LỖI taxonomy, không chiến lược chunking", "absence and mis-indexing answer to different tools at different prices"],
  ["EMF ô7 N: 'prompt work' bị PHỦ ĐỊNH tường minh — nguồn không có template", "the fix is modelling work rather than prompt work"],
  ["OS ô8 N: 'processing costs' = chi phí theo THỨ TỰ (ô9), không số latency", "cuts downstream processing costs 40 to 60% in complex reasoning tasks"],
  ["SR ô8 N: 'overhead' = chi phí vòng lặp định tính, không đo latency", "the overhead of managing cycles and coordinating models can negate the benefits entirely"],
  ["SR ô14 N: 'Convergence metrics' = tín hiệu DỪNG vòng lặp (ô6), không bộ metric đánh giá", "Convergence metrics make it operational: similarity of retrieved documents across iterations"],
  ["CC ô5 N: 'granularity' = chi tiết probing từng bước, không chunking", "The probing earns its granularity honestly"],
  ["CC ô8 N: 'second' số thứ tự + 'overhead' tranh luận chi phí — không số latency", "overhead draws the counterargument"],
  ["CC ô9 N: 'cost' 2 mode LỖI + 'token' entropy — không chi phí compute", "The two modes cost asymmetrically"],
  ["RH ô15 N: 'evaluates the retrieved set' = cơ chế rerank (ô4), không golden set", "systematically evaluates the retrieved set across multiple quality dimensions"],
  ["RAFT ô6 N: 'weighting' hành vi attention + 'loss' tổn thất định tính — không hàm điểm", "attention patterns weighting information consistent across documents"],
];
let nOK = 0;
for (const [note, s] of NART) { if (body.includes(s)) nOK++; else console.log(`    ★ N-artifact thiếu ngữ cảnh: ${note}`); }
ok(`N-artifact adjudication ${nOK}/${NART.length} ngữ cảnh định tính có mặt (0 bịa — numcheck khóa)`, nOK === NART.length);
const patchProbes = [
  ["P1", "burning computation without proportional accuracy [110, 49]."],
  ["P2", "and the rigorous validation those domains demand does not move inside the model [1]."],
  ["P3", "domain-specific reflection [1], and the standardised evaluation protocols"],
  ["P4", "cannot rescue the retrieval. The evaluator scores four dimensions"],
  ["P5", "every failure trigger adds processing steps [18]; threshold tuning"],
  ["P6", "evolving telecom standards [40, 116, 115]"],
  ["P7", "edge deployments verifying locally before going outside [15, 40]."],
  ["P8", "explainable paths showing why a strategy was chosen [38, 37]."],
  ["P9", "which intervention is worth its price [21, 28, 18, 41, 117]."],
  ["P10", "retrieved or not, ignoring quality, completeness, relevance [14]."],
  ["P11", "or a distribution [3, 120, 119]."],
  ["P12", "clinical decision support, scientific synthesis, legal research [65]."],
  ["P13", "tie, each scoring high on a different metric [8]."],
  ["P14", "while correcting after preserves everything but prevents less [37, 8]."],
  ["P15", "domain-specific evaluation methods it may not have [38, 12]."],
  ["P16", "A biased layer penalising novel-but-valid information is its own hallucination source [8]."],
  ["P17", "returns an incomplete answer [37, 17]."],
  ["P18", "approximate reasoning for latency-bound deployments [124, 18]; and expert override interfaces"],
  ["P19", "moved basic error detection inside the model, at savings of up to 60% of the tokens;"],
];
let pOK = 0; const pMiss = [];
for (const [id, s] of patchProbes) {
  const n = body.split(s).length - 1;
  if (n === 1) pOK++; else pMiss.push(`${id}(${n})`);
}
ok(`P1–P19 (vá đợt 4) đúng 1 lần: ${pOK}/19`, pOK === 19, pMiss.join(","));
ok("[11] 5 lượt hợp lệ (đợt 2–6)", (body.match(/\[11\]/g) || []).length === 5, `${(body.match(/\[11\]/g) || []).length} lượt`);
ok("[121] 5 lượt exact-string §6.6 (đợt 8)", (body.match(/\[121\]/g) || []).length === 5, `${(body.match(/\[121\]/g) || []).length} lượt`);
ok("[116] ≥6 lượt toàn body (đợt 6–9)", (body.match(/\[116/g) || []).length >= 6, `${(body.match(/\[116/g) || []).length} lượt`);
const sysProbes = [
  ["b1 zero-or-T single point", "answer immediately or think deeper"],
  ["b1 correction-vs-abandonment", "nothing distinguishes the correction of a genuine error from the abandonment of a correct answer"],
  ["b1 prestige bias", "prestige bias: models overvalue reasoning pathways that sound authoritative"],
  ["b1 60% savings", "token savings of up to 60% in complex tasks at comparable accuracy"],
  ["b5 melanoma trace", "stage III melanoma retrieves a 2019 guideline"],
  ["b5 T5-large", "confidence evaluator fine-tuned on T5-large"],
  ["b5 4 strategies", "expansion adds contextual modifiers, restructuring changes syntax"],
  ["b5 conflict hierarchy", "regulatory over commercial information, peer-reviewed over general web content"],
  ["b2 3 lỗi", "Source deficiency means the knowledge base lacks the relevant information"],
  ["b2 AI-2024 ví dụ", "artificial intelligence advancements in 2024"],
  ["b2 KG 80-90", "with 80–90% accuracy where vector search reaches 60–70%"],
  ["b9 cross-lingual", "cuts retrieval errors by 35–50% in cross-lingual and specialised contexts"],
  ["b9 finance open-world", "Finance is the open-world case"],
  ["b9 ML +15-20", "improve cost-effectiveness 15–20% over static sequences"],
  ["b6 order-of-magnitude", "an order-of-magnitude computational reduction at comparable output quality"],
  ["b6 stopping point", "diminishing-returns threshold"],
  ["b6 KG topology", "flagging when further traversal would mostly walk weakly relevant relations"],
  ["b7 2-mode map", "hallucinations, where the system generates content the retrieved information does not support"],
  ["b7 3 chiều confidence", "the retrieval process, the alignment between retrieved information and query, and the generation given that retrieved information"],
  ["b7 abstention capability", "the calibrated refusal"],
  ["b7 Fisher perturbation", "a perturbation defence against the confidence-structure deformation"],
  ["b7 verbalized overconfidence", "suffers systematic overconfidence and needs few-shot calibration examples"],
  ["b7 Kadavath first-token", "the entropy of the first token predicted after a retrieved passage correlates with whether the final answer will be correct"],
  ["b7 Farquhar semantic", "measuring uncertainty across multiple plausible continuations rather than the next token"],
  ["b7 epistemic/aleatoric", "epistemic uncertainty about knowledge and aleatoric uncertainty about phrasing"],
  ["b7 medical 90% abstain", "abstain below 90% confidence avoids harmful wrong diagnoses"],
  ["b7 multi-hop probing", "multi-hop relation probing tests relationships between retrieved pieces"],
  ["b8 poisoned pool", "carry the generating model's own hallucinations"],
  ["b8 Paris ví dụ", "Paris is the capital of Germany"],
  ["b8 RRF 2 câu không công thức", "the balance Chapter 3 details with its formula"],
  ["b8 cross-verification", "information appearing in multiple independent sources earns credibility"],
  ["b8 LLM-rerank bias riêng", "a second opinion with first-opinion problems"],
  ["b8 hybrid-trust phức tạp", "likelihood and trustworthiness are different quantities"],
  ["b4 format triples", "query, oracle documents plus distractor documents, reasoning chain"],
  ["b4 ratio 30/70", "30%-distractor-to-70%-relevant ratio"],
  ["b4 self-supervised", "self-supervised distractor generation"],
  ["b4 over-cautious", "quietly taxes good retrieval"],
  ["b4 pathways cặp tightly-coupled", "traditional pipelines couple the model's reasoning tightly to the retrieved set"],
  ["b3 Entity-A-X", "says Entity A has Property X"],
  ["b3 3 tiêu chí", "source credibility weighs provenance and reliability, temporal consistency"],
  ["b3 feedback loop", "resolved conflicts and their outcomes update the graph's evaluation criteria"],
  ["b3 asymmetrical lesion", "textual notes describe a lesion as asymmetrical while the image appears symmetrical"],
];
let syOK = 0; const syMiss = [];
for (const [name, s] of sysProbes) { if (body.includes(s)) syOK++; else syMiss.push(name); }
ok(`probe 9 hệ đợt 2–4 (42 mảnh): ${syOK}/42`, syOK === 42, syMiss.slice(0, 3).join(" ; "));
// baseline probes đợt 2 (r1-verify — 160 mảnh, adjudication đợt 11: còn nguyên văn)
const BASE = [
  ["§6.1", ["zero-or-T thinking paradigm", "experience-handoff reinforcement learning", "hybrid decision model", "internal consistency checks catch logical inconsistencies", "up-to-date information or specialised knowledge", "multi-objective problem", "curriculum learning", "continuous updating as domains evolve", "latent space and leaves no record", "abandonment of a correct answer", "two-pass audits", "prestige bias", "token-level entropy and semantic confidence", "task-specific metrics", "token savings of up to 60%", "sparse reading", "increase consumption rather than reduce it", "governed continual self-training", "middle ground"]],
  ["§6.2", ["T5-large", "weights summing to one", "0.85 for medical", "named entity recognition", "temporal anchoring", "3GPP standards for 5G network slicing in 2026", "improved survival rates by 40%", "currency is the point", "web search as fallback rather than primary source", "regulatory over commercial information", "34% factual accuracy", "cuts hallucination rates by 28%", "41% faster", "56% on time-sensitive", "2.3 times the processing", "1.8 times the memory", "3.2 times the API calls", "92% on treatment protocols but 76%", "65% on novel interpretations", "78% unnecessary rewrites", "0.7–0.8 balances", "radiology images"]],
  ["§6.3", ["genuinely absent or merely poorly indexed", "gatekeeper stopping unanswerable questions", "rewriting cannot create information that was never ingested", "3–5 times", "5–10% processing time, rewriting 20–30%, web search 200–500%", "15–25% for misaligned", "misclassifies up to 30%", "the 2008 recession", "up to 40% of retrieval attempts", "70–85% of absence cases", "resolves 10–15%", "20–30% over fixed rules", "grader-first for source deficiency trims 40–60%", "25–35% against sequences", "saves 50–70%", "10,000 queries daily", "2–4 GPU-hours", "1–2% grader, 10–15% rewriting, 30–50% web search", "80–90% accuracy where vector search reaches 60–70%", "Moderately granular graphs", "30–50% better cost-effectiveness", "cutting response times 20–40%"]],
  ["§6.4", ["error map of §6.3", "cuts downstream processing costs 40 to 60% in complex reasoning", "too strict rejects useful information", "preserves conversational context", "35–50% in cross-lingual", "2–3 times internal retrieval", "multi-stage filtering and source verification", "30–50% below alternatives", "25–40% against multi-round", "20–30% of queries", "healthcare leads with grader blocking", "power systems and traditional medicine", "real-time data keeps fallback web search prominent", "modular RAG frameworks", "15–20% over static sequences", "temporal reasoning folded into selection"]],
  ["§6.5", ["the two-tier design spending sophistication only where it pays", "retrieve-then-generate sequentially", "narrows the search space", "order-of-magnitude computational reduction", "structured evidence reduces the hallucinations", "task-appropriate capacity", "multi-hop reasoning emerge across successive iterations", "diminishing-returns threshold", "similarity of retrieved documents across iterations", "weakly relevant relations", "police equipment design", "structure-aware retrieval", "enterprise integration"]],
  ["§6.6", ["How confident are you in this answer? (0-100%)", "Tian et al.", "systematic overconfidence", "few-shot calibration examples", "Kadavath et al.", "entropy of the first token predicted after a retrieved passage", "Farquhar et al.", "semantic entropy", "epistemic uncertainty about knowledge and aleatoric", "Normalised scoring frameworks", "representation invariance", "abstain below 90%", "Fisher-geometry", "multi-hop relation probing", "TRIO", "vision-language tasks", "decomposition into factual accuracy", "graph probing in dermatology AI", "frequency-aware remasking", "scaling laws for behavioural foundation models", "clinical decision support"]],
  ["§6.7", ["hypothetical-document strategy of Chapter 2", "correct in format and wrong in fact", "the grounding mechanism becomes the hallucination mechanism", "recency, source authority, factual consistency, and query relevance", "Paris is the capital of Germany", "Credibility scoring", "Reciprocal Rank Fusion", "the balance Chapter 3 details with its formula", "LLM-based reranking", "Cross-verification", "quadratically or worse", "pre- versus post-generation placement", "novel-but-valid information", "learning-to-rank", "generation metadata"]],
  ["§6.8", ["as much as 40% when key documents are missing", "single paper describing a novel treatment", "oracle documents plus distractor documents", "UC Berkeley", "overlap in vocabulary and superficial similarity", "reasoning pathways flexible enough", "redundancy in knowledge representation", "implicit relationships to reconstruct missing context", "30%-distractor-to-70%-relevant", "surface-irrelevant documents", "self-supervised distractor generation"]],
  ["§6.9", ["majority voting across modalities", "SkinMind", "sequential and symbolic, spatial, relational, temporal", "Entity A has Property X", "source credibility weighs provenance and reliability", "temporal consistency favours information matching", "contextual relevance scores fit", "feedback loop", "asymmetrical while the image appears symmetrical", "nowledge discovery is the unanticipated dividend", "modal alignment", "ground-truthed conflict benchmarks are missing", "entrenches the diagnostic biases", "medicine may lead with visual evidence", "expert override interfaces"]],
  ["§6.10", ["nine purchases, nine bills", "the errors did not disappear, they moved", "routing signals", "Routers, active retrieval, and agentic control", "intervention Chapter 1 promised next"]],
];
let bOK = 0, bTot = 0; const bMiss = [];
for (const [sec, arr] of BASE) for (const p of arr) { bTot++; if (body.includes(p)) bOK++; else bMiss.push(`${sec}: ${p.slice(0, 40)}`); }
ok(`baseline probes 9 hệ đợt 2 (r1 — mảnh nguyên văn): ${bOK}/${bTot}`, bOK === bTot, bMiss.slice(0, 4).join(" ; "));
// mảnh worklist cụm A–F (đợt 5–10) — mỗi mảnh presence; mảnh ≥30 ký tự ĐÚNG 1 LẦN
const frag = [];
const A = [
  ["A1.1 mechanics", "holding a working memory of the thought process"], ["A1.1 hybrid dilemma", "err on the side of thoroughness"],
  ["A1.1 saving at source", "declines to generate the steps at all"],
  ["A1.1 standing question", "to what extent can internal critique stand in for external verification"],
  ["A1.2 boundary static", "no route to real-time information"],
  ["A1.2 zero-or-T edge", "token savings hold while queries stay inside the training distribution"],
  ["A1.2 latency", "external API calls and database queries"],
  ["A1.2 division of labour", "division of labour"],
  ["A1.3 datasets constructed", "they have to be constructed"],
  ["A1.3 expanded objective", "makes training substantially more challenging than standard language modelling"],
  ["A1.3 curriculum staging", "basic reflection first, more sophisticated self-evaluation"],
  ["A1.3 distillation", "smaller ones inherit the capability without the same computational outlay"],
  ["A1.3 subscription", "least like a bill and most like a subscription"],
  ["A1.4 walk steps", "validation steps a reviewer can walk"],
  ["A1.4 input-output lens", "input-output pairs"],
  ["A1.4 think-out-loud tension", "preserve the efficiency while supplying enough visibility"],
  ["A1.4 two-pass isolate", "isolates what reflection itself changed"],
  ["A1.5 decision model", "routes each input between thinking and answering"],
  ["A1.5 allocation", "high-uncertainty cases where reflection pays"],
  ["A1.5 probabilistic UQ", "the full distribution of possible outputs"],
  ["A1.5 misjudge gate", "gates everything downstream"],
  ["A1.6 cognitive failure", "cognitive failure rather than an engineering nuisance"],
  ["A1.6 experiment design", "looks less sophisticated than the incorrect one"],
  ["A1.6 explanation", "an association of longer, more complex reasoning with higher accuracy"],
  ["A1.6 remedy", "simple-correct answers over complex-incorrect ones"],
  ["A1.6 multi-agent gap", "no such external check"],
  ["A1.7 founding motivation", "it is a founding motivation"],
  ["A1.7 sparse waste", "process entire documents when only small portions contain relevant information"],
  ["A1.7 operating cost", "an operating cost rather than a benchmark flourish"],
  ["A1.7 gating", "gate the mechanism on whether internal reasoning justifies its cost"],
  ["A1.7 simple-task overhead", "reflection's extra machinery is pure overhead"],
  ["A1.8 router", "the router in the middle"],
  ["A1.8 G-CAST stale", "accurate-then-stale"],
  ["A1.8 KG foundation", "reliable foundation for internal reasoning"],
  ["A1.8 multi-agent benefit", "the multi-agent benefit without the multi-agent system"],
  ["A1.8 balance close", "efficiency, reliability, and autonomy are large, and the bills are at least knowable"],
];
const B = [
  ["B1.1 knowledge currency", "the knowledge currency problem, a static store falling behind"],
  ["B1.1 false sense", "creates a false sense of reliability"],
  ["B1.1 bottleneck", "a standing bottleneck of retrieval"],
  ["B1.2 division of labour", "division of labour rather than a single smarter retriever"],
  ["B1.2 handoff", "each handoff is a decision the next stage can refuse"],
  ["B1.2 score gauges", "each score on a 0-to-1 scale, the weighted sum a single verdict"],
  ["B1.2 targeted intent", "aimed at the shelf the knowledge base actually indexes"],
  ["B1.2 labelled datasets", "rigorous evaluation on manually labelled datasets"],
  ["B1.3 hybrid design", "The hybrid is the design, not a patch"],
  ["B1.3 step unpack", "content freshness, and expertise indicators"],
  ["B1.3 real-time update", "effectively updating its knowledge base in real time"],
  ["B1.3 FDA case", "contradicts recent FDA guidance resolves in favour of the guidance"],
  ["B1.4 ledger lead", "puts its trade on the table"],
  ["B1.4 asymmetry", "the largest gains land on the queries static pipelines fail hardest"],
  ["B1.4 frontier effect", "The stratification reads as a frontier effect"],
  ["B1.4 maintenance dial", "threshold tuning is maintenance work rather than installation"],
  ["B1.5 KB dependence", "poorly structured or incomplete knowledge base the system struggles to identify appropriate rewrite strategies"],
  ["B1.5 overload", "numerous conflicting results force robust mechanisms for evaluating source credibility"],
  ["B1.5 meter", "a service with a meter running"],
  ["B1.6 two things", "Each domain buys the same two things"],
  ["B1.6 self-improving", "refine their own knowledge bases and retrieval strategies on performance feedback"],
  ["B1.6 standard component", "a standard component of advanced RAG implementations"],
  ["B2.1 parallel paths", "explores multiple retrieval paths simultaneously"],
  ["B2.1 disposable/dear", "Drafting is cheap enough to be disposable, verification dear enough to be rationed"],
  ["B2.1 heaviest", "most of the retrieval effort runs on minimal resources, domain-specific knowledge integration included"],
  ["B2.2 filter honest", "only the most uncertain or critical parts of a response go up for expensive verification"],
  ["B2.2 KG mechanism", "grounding retrieval in structured knowledge representations minimises the factual inaccuracies"],
  ["B2.2 stage-by-stage", "model size is set against task complexity stage by stage"],
  ["B2.3 progressive", "zeros in on relevant information over time"],
  ["B2.3 one connection per cycle", "one connection per cycle"],
  ["B2.3 compound", "The loop buys relevance the way compound interest buys capital"],
  ["B2.4 art and science", "Identifying the threshold is art and science at once"],
  ["B2.4 topology basis", "analysing the strength of connections between concepts predicts"],
  ["B2.4 budget", "Stopping is also a budget decision"],
  ["B2.5 tailoring", "The net-savings criticism is a tailoring argument at root"],
  ["B2.5 costume", "an architecture question wearing an economics costume"],
  ["B2.5 no one-size", "the difference between savings and their negation"],
  ["B2.6 adaptive scale", "scale gracefully with requirements and constraints"],
  ["B2.6 enterprise infra", "on existing infrastructure rather than rebuilding around it"],
  ["B2.6 know when to quit", "the systems that know when to quit are the ones that can afford to start"],
];
const C = [
  ["C1.1 price points", "absence and mis-indexing answer to different tools at different prices"],
  ["C1.1 aging", "knowledge bases age faster than the questions stop coming"],
  ["C1.1 gate score", "grader systems assess whether the knowledge base contains sufficient information"],
  ["C1.1 double pay", "once for the search itself and once for integrating what comes back"],
  ["C1.2 quiet type", "nothing is missing, and retrieval still returns nothing useful"],
  ["C1.2 synonym edge", "letting reformulation follow the synonym edge rather than guess at paraphrase"],
  ["C1.2 discrimination", "stamps answerable questions unanswerable"],
  ["C1.2 temporal success", "fails in a standard system and succeeds against a graph that holds temporal relationships"],
  ["C1.2 modelling destiny", "misalignment-prone or misalignment-resistant"],
  ["C1.3 repository gap", "the gap is in the repository rather than the retrieval"],
  ["C1.3 currency", "absence concentrates exactly where currency matters most"],
  ["C1.3 seductive failure", "looks like success while answering a different question"],
  ["C1.3 hybrid discipline", "cutting the risk of importing inconsistency alongside novelty"],
  ["C1.3 acquisition problem", "keeping it closed is a standing acquisition problem"],
  ["C1.4 design decision", "make the sequence a design decision rather than a tuning detail"],
  ["C1.4 invoices", "the abstract percentages become invoices"],
  ["C1.4 capacity plan", "reads on a capacity plan"],
  ["C1.4 every currency", "the cheap tool is cheap in every currency the pipeline pays"],
  ["C1.5 capability upgrade", "a better ability to distinguish error types and match mitigations to them"],
  ["C1.5 connectivity", "a query whose concepts touch nothing has an absence"],
  ["C1.5 traversal", "as traversal destinations, not guesses"],
  ["C1.5 structure not pile", "lands as structure rather than as pile"],
  ["C1.5 granularity ratio", "wins on the ratio rather than on either term alone"],
  ["C1.6 philosophical", "the disagreement is really about what knowledge representation should be"],
  ["C1.6 universal applicability", "the universal-applicability question follows"],
  ["C1.6 context-aware", "an argument for context-aware mechanisms rather than a winner"],
  ["C1.6 simplicity case", "may beat a coordination that is occasionally brilliant"],
  ["C1.6 provisional", "definitive guidelines stay provisional"],
  ["C1.7 race", "sequence as a race rather than a queue"],
  ["C1.7 ontology routing", "route case-law queries and statutory queries differently"],
  ["C1.7 inherits mistake", "mitigation selection inherits the mistake"],
  ["C1.7 collaboration", "make human-AI collaboration workable"],
  ["C1.7 one program", "measure the failure, price the options, choose adaptively"],
  ["C1.8 discipline", "What the framework adds up to is a discipline rather than a toolkit"],
  ["C1.8 honest at volume", "cheapest tool first where it suffices"],
  ["C1.8 scale vs answer", "separates the systems that scale from the systems that merely answer"],
  ["C2.1 tailored", "tailored approaches are what hold performance up while computational costs stay controlled"],
  ["C2.1 hidden variable", "Domain tolerance is the hidden variable"],
  ["C2.1 both directions", "insufficient resolution where only the expensive one could"],
  ["C2.2 prevention at source", "so the computational waste of processing flawed data through every subsequent step never happens"],
  ["C2.2 compound", "Filtering at the retrieval stage is what makes the saving compound"],
  ["C2.2 asymmetric", "because the error costs are asymmetric"],
  ["C2.2 largest relative", "the cheapest intervention posts the largest relative saving"],
  ["C2.3 in-place", "The economy is in-place modification"],
  ["C2.3 resources at hand", "with resources the system already has"],
  ["C2.3 whom reformulation serves", "users who employ different terminology than the knowledge base holds are exactly whom reformulation serves"],
  ["C2.3 thread", "keeps the conversational thread while improving the match"],
  ["C2.4 trade", "the trade that defines its price"],
  ["C2.4 asymmetry priced", "the ratio prices that asymmetry"],
  ["C2.4 existential", "The filtering demand is existential rather than preferential"],
  ["C2.4 unfiltered danger", "where the unfiltered alternative is most dangerous"],
  ["C2.5 prevention dividend", "The grader advantage is a prevention dividend"],
  ["C2.5 competitors", "measured against its nearest competitors"],
  ["C2.5 invert", "the economics invert rather than soften"],
  ["C2.6 priorities", "The reordering tracks each domain's priorities and constraints"],
  ["C2.6 fears", "the sequence a domain runs is a readable summary of what it fears"],
  ["C2.6 physical world", "extends beyond computational resources into the physical world"],
  ["C2.6 standing component", "a standing component rather than an emergency measure"],
  ["C2.7 monitoring", "monitoring turned into decision"],
  ["C2.7 substrate", "gives prediction a substrate"],
  ["C2.7 compound learning", "improving as the data does"],
  ["C2.7 behaviour", "stops merely having a strategy and starts choosing one"],
  ["C2.8 pricing nuance", "decisions get nuanced exactly as far as the pricing does"],
  ["C2.8 unpriced", "the diversity of real failures goes unpriced"],
  ["C2.8 timeliness", "as systems get better at assessing information timeliness"],
  ["C2.9 configurational", "The dependence is fundamental rather than configurational"],
  ["C2.9 balance", "What holds the three together is balance"],
  ["C2.9 sharpen", "promises to sharpen the cost-effectiveness of failure resolution further"],
];
const D = [
  ["D1.1a", "the price of a wrong answer and the price of a missing one rarely coincide"],
  ["D1.1b", "adapt their behaviour to the reliability of what is available"],
  ["D1.1c", "the grader gates of Section 6.3 measure some of them externally"],
  ["D1.1-guard", "calibration a pipeline problem rather than a scoring problem"],
  ["D1.1d", "largely unsolved rather than merely unimplemented"],
  ["D1.1e", "treated as a switch rather than a dial"],
  ["D1.2a", "the most intuitive instrument of the family"],
  ["D1.2b", "reads the model's metacognition directly"],
  ["D1.2c", "the pioneering result is precise about placement"],
  ["D1.2d", "an answer is a distribution of ways to say it"],
  ["D1.2e", "cannot budget differently for what it does not know"],
  ["D1.2f", "respect the distributional shape of each signal"],
  ["D1.2g", "the disagreement is itself signal"],
  ["D1.2h", "a self-assessment with an alibi"],
  ["D1.3a", "a capability most pipelines treat as an afterthought"],
  ["D1.3b", "nothing reliable left to correct toward"],
  ["D1.3c", "its own tuning problem"],
  ["D1.3d", "price the two failure modes in opposite orders"],
  ["D1.3e", "the anatomy of a number"],
  ["D1.3f", "the uncertainty located rather than merely announced"],
  ["D1.3g", "turns a limitation into a collaboration protocol"],
  ["D1.3h", "abstention in multimodal deployments still waits for"],
  ["D1.4a", "The two failure modes are different currencies"],
  ["D1.4b", "makes the trade designable"],
  ["D1.4c", "a constraint rather than a second opinion"],
  ["D1.4d", "exactly as good as the graph behind it"],
  ["D1.4e", "not just whether it is unsure but where"],
  ["D1.4f", "a dial with a domain label on it"],
  ["D1.4g", "an acceptable mix, not a clean sheet"],
  ["D1.5a", "the advances arrive with their dissent attached"],
  ["D1.5b", "an economics disagreement wearing an accuracy costume"],
  ["D1.5c", "The trade is between responsiveness and structure"],
  ["D1.5d", "the uncertainty about the uncertainty itself"],
  ["D1.5e", "both camps keep publishing"],
  ["D1.5f", "a deployment decision rather than a settled answer"],
  ["D1.5g", "its promotion to prerequisite"],
  ["D1.6a", "moved the approach from analogy to instrument"],
  ["D1.6b", "checking the chain, not just the conclusion"],
  ["D1.6c", "local and global uncertainty in the same pass"],
  ["D1.6d", "ground instrument design in principle rather than heuristic"],
  ["D1.6e", "a number without anatomy cannot be planned around"],
  ["D1.6f", "turns abstention from a dead end into a routing instruction"],
  ["D1.6g", "not a luxury feature in these deployments but the entry condition"],
  ["D1.6h", "honesty still has one station left upstream"],
  ["D1.6i", "the instrument copies a discipline that already existed"],
];
const E = [
  ["E1.1-guard", "The gate exists because the pool will not clean itself"],
  ["E1.1 poisoned-pool frame", "RAG's whole evolution is a sequence of answers to the generation step's oldest tendency"],
  ["E1.2 pedigree", "the pedigree is older than the hypothetical-document strategy that spread it"],
  ["E1.2 correction presumes", "The correction presumes the external knowledge is external"],
  ["E1.3 ledger", "an explicit ledger, not a gestalt"],
  ["E1.3 credibility pass", "the credibility pass is where the pipeline learns otherwise"],
  ["E1.4 equaliser", "In this role it is the equaliser"],
  ["E1.4 corroboration", "The logic is corroboration"],
  ["E1.5 dimensions", "the dimensions do not share"],
  ["E1.5 placement debate", "The placement debate is genuine rather than rhetorical"],
  ["E1.6 adaptive thread", "The adaptive thread spends the budget where it pays"],
  ["E1.6 metadata", "Metadata is the pool volunteering its provenance"],
  ["E2.1 ordinary failure", "The failure is ordinary rather than exceptional"],
  ["E2.2 small diff", "a paradigm shift with a small diff"],
  ["E2.3 trained tell", "The attention patterns are the trained tell"],
  ["E2.4 mirror image", "the mirror image of the robustness"],
  ["E2.5 honest advertisement", "The healthcare case is the honest advertisement"],
  ["E2.5 bridge §6.9", "into multimodal pools where the sources themselves disagree"],
];
const F = [
  ["F1.1 straightforward verification", "straightforward verification"],
  ["F1.1 medical instance", "The medical instance is the failure in miniature"],
  ["F1.2 authoritative sources", "authoritative or frequently verified sources"],
  ["F1.2 keeps records", "maintains records of conflict resolutions"],
  ["F1.3 quarterly metrics", "quarterly metrics"],
  ["F1.3 professional trust", "professionals who must ultimately take responsibility"],
  ["F1.4 demographic bias", "favouring certain demographic groups"],
  ["F1.5 latency domains", "emergency medicine or algorithmic trading"],
  ["F1.5 environmental", "satellite imagery"],
  ["§6.10 guard routing", "routing decision in miniature"],
  ["§6.10 refuse-not-repair", "refuse rather than repair"],
];
for (const [nm, arr] of [["A", A], ["B", B], ["C", C], ["D", D], ["E", E], ["F", F]]) for (const [n, s] of arr) frag.push([`${nm} ${n}`, s]);
let fOK = 0; const fMiss = [], fDup = [];
let longOK = 0, longTot = 0;
for (const [name, s] of frag) {
  const n = body.split(s).length - 1;
  if (n < 1) { fMiss.push(`${name} — "${s.slice(0, 50)}"`); continue; }
  if (s.length >= 30) { longTot++; if (n === 1) longOK++; else fDup.push(`${name} (${n} lần)`); }
  fOK++;
}
ok(`mảnh worklist cụm A–F (đợt 5–10): đủ ${fOK}/${frag.length}`, fOK === frag.length, fMiss.slice(0, 4).join(" ; "));
ok(`mảnh dài (≥30 ký tự) đúng 1 LẦN: ${longOK}/${longTot}`, longOK === longTot, fDup.slice(0, 4).join(" ; "));
console.log(`    (tổng mảnh đợt 5–10: ${frag.length} = A${A.length} + B${B.length} + C${C.length} + D${D.length} + E${E.length} + F${F.length})`);
// skeleton 10 mục — câu đợt 2–4 nguyên văn trong 6 cặp file dump đợt 5–10
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const SKELETON = [
  ["§6.1 (đợt 5)", [["c6-r4-cur-s61.md", s61]]],
  ["§6.2+§6.5 (đợt 6)", [["c6-r5-cur-s62.md", s62], ["c6-r5-cur-s65.md", s65]]],
  ["§6.3+§6.4 (đợt 7)", [["c6-r6-cur-s63.md", s63], ["c6-r6-cur-s64.md", s64]]],
  ["§6.6 (đợt 8)", [["c6-r7-cur-s66.md", s66]]],
  ["§6.7+§6.8 (đợt 9)", [["c6-r8-cur-s67.md", s67], ["c6-r8-cur-s68.md", s68]]],
  ["§6.9+§6.10 (đợt 10)", [["c6-r9-cur-s69.md", s69], ["c6-r9-cur-s610.md", s610]]],
];
for (const [label, pairs] of SKELETON) {
  let total = 0, miss = 0; const missList = [];
  for (const [file, cur] of pairs) {
    const flat = strip(cur);
    for (const s of sentsOf(fs.readFileSync(`${T}/${file}`, "utf-8"))) {
      total++;
      if (!flat.includes(s)) { miss++; missList.push(s.slice(0, 60)); }
    }
  }
  ok(`skeleton ${label}: ${total - miss}/${total} câu nguyên văn`, miss === 0, missList.slice(0, 2).join(" ; "));
}
// guard 6 câu mở khối đợt 5–10
const GUARDS = [
  ["A1.1 (đợt 5)", "holding a working memory of the thought process", "1"],
  ["B1.6 (đợt 6)", "the recognition that retrieval can fail is becoming part of what a serious pipeline assumes", "2"],
  ["C1.8 (đợt 7)", "What the framework adds up to is a discipline rather than a toolkit", "3"],
  ["D1.1 (đợt 8)", "calibration a pipeline problem rather than a scoring problem", "6"],
  ["E1.1 (đợt 9)", "The gate exists because the pool will not clean itself", "7"],
  ["F-guard (đợt 10)", "routing decision in miniature", "10"],
];
let gOK = 0;
for (const [n, s, sec] of GUARDS) { const pos = body.indexOf(s); if (body.split(s).length - 1 === 1 && secB(pos) === sec) gOK++; else console.log(`    ★ guard ${n} lệch`); }
ok(`guard 6 câu đợt 5–10 đúng 1 lần đúng mục: ${gOK}/6`, gOK === 6);
// vá lặp shingle đợt 11 — hồi quy
ok("vá đợt 11: câu tham chiếu ngắn mới đúng 1 lần @intro", body.split("the model turns the examination inward, auditing the answer it just produced and catching its own mistakes before the user ever sees them").length - 1 === 1 && secB(body.indexOf("the model turns the examination inward")) === "intro");
ok("vá đợt 11: câu lặp 18-từ ĐÃ ĐI KHỎI ch6", !body.includes("examining its own reasoning"));
ok("ch5 giữ bản gốc câu mirror (byte-identical)", body5.split("It is the system examining its own reasoning").length - 1 === 1);
ok("intro 0 trích (vá không đụng đánh số)", !/\[\d/.test(intro));

console.log("════ 11b. NUMCHECK + CHỐNG LẶP + N-CẤM + OWNERSHIP + NON-LẤN ════");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(fs.readFileSync(`${T}/c6-r0-bodies.txt`, "utf-8"));
const stripped = body.replace(/(Section\s|§\s?)6\.\d+/g, "§REF").replace(/\[\d+(?:,\s*\d+)*\]/g, "§");
const seen = new Set();
for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|K\b)?/g)) {
  const raw = (m[1].replace(/,$/, "")).replace(/%/g, "") + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^6\.\d+$/.test(raw)) continue;
  seen.add(norm(raw.replace(/%|K/, "")));
}
const unseen = [...seen].filter((n) => n && !SRCn.includes(n));
ok("0 con số ngoài nguyên liệu (toàn body)", unseen.length === 0, unseen.join(" | "));
let n28 = 0, n28ok = 0;
for (const m of body.matchAll(/28%/g)) { n28++; if (/hallucination rates/.test(body.slice(Math.max(0, m.index - 70), m.index + 70))) n28ok++; }
ok("28% đúng 1 lượt kèm 'hallucination rates' (cấm bare — quy tắc STAR-RAG ch2)", n28 === 1 && n28ok === 1);
ok("22% (STAR-RAG ch2) KHÔNG có trong ch6", !/\b22%/.test(body));
ok("34% 1 lượt @§6.2", (body.match(/34%/g) || []).length === 1 && secB(body.indexOf("34%")) === "2");
ok("40–60% 1 lượt @§6.3 (en-dash)", (body.match(/40–60%/g) || []).length === 1 && secB(body.indexOf("40–60%")) === "3");
ok("'40 to 60%' 1 lượt @§6.4 (dạng chữ)", (body.match(/40 to 60%/g) || []).length === 1 && secB(body.indexOf("40 to 60%")) === "4");
const raw60 = [...body.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => body[m.index - 1] !== "–" && body.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
ok("60% đứng riêng đúng 2 lượt (§6.1 probe + §6.10 savings)", standalone60.length === 2, `thô ${raw60.length}`);
ok("60% thô toàn chương đúng 4 lượt", raw60.length === 4);
ok("90% toàn body 2 lượt hợp lệ (80–90% §6.3 + medical §6.6)", (body.match(/90%/g) || []).length === 2);
ok("90% vùng §6.6 đúng 1 lượt (medical abstention b7)", (s66.match(/90%/g) || []).length === 1 && s66.includes("abstain below 90% confidence"));
ok("40% toàn body 5 lượt (§6.2:1 §6.3:2 §6.4:1 §6.8:1)", (body.match(/40%/g) || []).length === 5);
ok("40% vùng §6.8 đúng 1 lượt là claim RAFT drop (§6.7: 0)", (s68.match(/40%/g) || []).length === 1 && s68.includes("performance drops by as much as 40%") && (s67.match(/40%/g) || []).length === 0);
ok("0 lượt '40%'/'90%' mới trong vùng §6.9+§6.10", (s69.match(/40%/g) || []).length === 0 && (s69.match(/90%/g) || []).length === 0 && (s610.match(/40%/g) || []).length === 0 && (s610.match(/90%/g) || []).length === 0);
ok("2.3/3.2 times đúng 2 mỗi cái (§6.2 + ledger §6.10)", (body.match(/2\.3 times/g) || []).length === 2 && (body.match(/3\.2 times/g) || []).length === 2);
ok("2.3/3.2 trong §6.10 đúng 1 mỗi cái (ledger skeleton)", (s610.match(/2\.3 times/g) || []).length === 1 && (s610.match(/3\.2 times/g) || []).length === 1);
ok("10,000 queries daily @§6.3", body.includes("10,000 queries daily") && secB(body.indexOf("10,000 queries daily")) === "3");
ok("'30%-distractor-to-70%-relevant' đúng 1 lượt §6.8", (body.match(/30%-distractor-to-70%-relevant/g) || []).length === 1 && secB(body.indexOf("30%-distractor-to-70%-relevant")) === "8");
const banned = ["Self-RAG", "SelfRAG", "CoVe", "Chain-of-Verification", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MIRIX", "MemFolder", "CobbleAI", "Document GraphRAG", "HiVe-Mem", "HybridRAG", "GNN-RAG", "KAPING", "SubgraphRAG", "Inner Monologue", "RankGPT", "RankZephyr", "RankLLaMA", "HyDE"];
let nb = 0; const nbList = [];
for (const w of banned) { const n = (body.match(new RegExp(w.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "g")) || []).length; if (n > 0) { nb++; nbList.push(`${w}:${n}`); } }
ok(`0/29 name-drop cấm (N 0-bằng-chứng + X trích thuần)`, nb === 0, nbList.join(","));
ok("tên được phép: CRAG · RAFT · TruthfulRAG · Speculative RAG có mặt", ["CRAG", "RAFT", "TruthfulRAG", "Speculative RAG"].every((w) => body.includes(w)));
ok("SkinMind đúng 1 lượt @§6.9", (body.match(/SkinMind/g) || []).length === 1 && secB(body.indexOf("SkinMind")) === "9");
const secHas = (n, s) => [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].some((m) => m[1].split(/, ?/).map(Number).includes(n) && secB(m.index) === s);
ok("[65] trích đủ 2 mảng (§6.6 probing + §6.9 dermatology)", secHas(65, "6") && secHas(65, "9"));
ok("TRIO 2 lượt đều @§6.6", (body.match(/TRIO/g) || []).length === 2 && [...body.matchAll(/TRIO/g)].every((m) => secB(m.index) === "6"));
ok("UC Berkeley đúng 1 lượt @§6.8", (body.match(/UC Berkeley/g) || []).length === 1 && secB(body.indexOf("UC Berkeley")) === "8");
ok("RRF 1 lượt role @§6.7 — công thức giữ ch2 (0 '1/(' toàn body)", (s67.match(/Reciprocal Rank Fusion/g) || []).length === 1 && !s67.includes("1/(") && !s67.includes("k + rank") && !body.includes("1/("));
ok("'hypothetical-document' 2 lượt đều @§6.7 (r1 mở + E1.2 pedigree đợt 9)", (body.match(/hypothetical-document/g) || []).length === 2 && [...body.matchAll(/hypothetical-document/g)].every((m) => secB(m.index) === "7"));
ok("'fact-checking' giữ 3 lượt (1 @§6.7 E1.2 + 2 @§6.8 — 0 vùng §6.9/§6.10)", (body.match(/fact-checking/g) || []).length === 3 && !(s69 + s610).includes("fact-checking"), `${(body.match(/fact-checking/g) || []).length} lượt`);
ok("'police equipment' 1 lượt (skeleton)", (body.match(/police equipment/g) || []).length === 1);
ok("'fraud detection' 0 lượt @§6.6 (b7[8] dự trữ)", !s66.includes("fraud detection"));
ok("N-cấm trích treo [77][94][22][74][99] 0 lượt", !/\[(77|94|22|74|99)[,\]]/.test(body));
ok("衜 'From RAG to Memory' 0 lượt (dự trữ giữ — không cần 11b)", !body.includes("From RAG to Memory"));
ok("衜 'non-parametric' 0 lượt", !body.includes("non-parametric"));
ok("衜 'schema-driven' 0 lượt", !body.includes("schema-driven"));
ok("衜 'community structures' 0 lượt", !body.includes("community structures"));
ok("衜 'educational' 0 lượt (dự trữ cụm B)", !/educational/i.test(body));
ok("§6.3 sở hữu chi phí LỚP (5–10% / 200–500% / 1–2% grader)", s63.includes("5–10% processing time") && s63.includes("200–500%") && s63.includes("1–2% grader"));
ok("§6.3 sở hữu grader-first 40–60%", s63.includes("trims 40–60%"));
ok("§6.4 sở hữu trình tự (40 to 60% / 35–50% / 30–50% / 25–40% / 20–30% / 15–20%)", ["40 to 60%", "35–50%", "30–50% below", "25–40%", "20–30% of queries", "15–20% over static sequences"].every((s) => s64.includes(s)));
ok("§6.4 KHÔNG có chi phí lớp §6.3", !s64.includes("5–10%") && !s64.includes("200–500%") && !s64.includes("1–2% grader"));
ok("§6.3 KHÔNG có '40 to 60%' · §6.4 KHÔNG có '40–60%'", !s63.includes("40 to 60%") && !s64.includes("40–60%"));
ok("§6.4 trỏ chéo §6.3 tường minh", s64.includes("starting from the error map of §6.3"));
ok("0 mảng adaptive-future lặp nguyên văn", (body.match(/improve cost-effectiveness by/g) || []).length === 0 && (body.match(/cost-effectiveness 20–30%/g) || []).length <= 1 && (body.match(/30–50% better cost-effectiveness/g) || []).length <= 1);
ok("§6.6 KHÔNG lấn artifact §6.2 CRAG", !s66.includes("retrieval evaluator") && !s66.includes("T5-large") && !s66.includes("Final Confidence"));
ok("§6.6 KHÔNG lấn §6.5 stopping point", !s66.includes("diminishing-returns threshold"));
ok("§6.7/§6.8 KHÔNG lấn artifact §6.2/§6.5/§6.6", !(s67 + s68).includes("retrieval evaluator") && !(s67 + s68).includes("T5-large") && !(s67 + s68).includes("Final Confidence") && !(s67 + s68).includes("diminishing-returns threshold") && !(s67 + s68).includes("How confident are you in this answer"));
ok("§6.9/§6.10 KHÔNG lấn artifact §6.2/§6.5/§6.6 (cụm F)", !(s69 + s610).includes("retrieval evaluator") && !(s69 + s610).includes("T5-large") && !(s69 + s610).includes("Final Confidence") && !(s69 + s610).includes("diminishing-returns threshold") && !(s69 + s610).includes("How confident are you in this answer"));
ok("§6.7 KHÔNG bảng so sánh reranker ch2 (0 RankGPT/ColBERT/PLAID/bge/cross-encoder)", !(s67 + s68).includes("ColBERT") && !(s67 + s68).includes("PLAID") && !/bge|cross-encoder/i.test(s67));

console.log("════ 11c. RÀ LẶP CHÉO CH0–CH5 + NỘI CHƯƠNG (shingle 10-từ) ════");
const nrm = (s) => s.toLowerCase().replace(/^##.*$/gm, " ").replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 10) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S6 = shingle(body);
let hits = 0; const hitList = [];
for (const ob of otherBodies) {
  if (ob.key === `body:${CH6}`) continue;
  const sh = shingle(ob.contentMd);
  for (const s of S6) if (sh.has(s)) { hits++; hitList.push(s + " @ " + ob.key.replace("body:", "ch")); }
}
ok(`0 shingle 10-từ lặp chéo ch6 × ch0–ch5 (sau vá đợt 11)`, hits === 0, hitList.slice(0, 3).join(" ; "));
let intra = 0; const intraList = [];
for (let a = 0; a < headsB.length; a++) {
  for (let b = a + 1; b < headsB.length; b++) {
    const ea = a + 1 < headsB.length ? headsB[a + 1].idx : body.length;
    const eb = b + 1 < headsB.length ? headsB[b + 1].idx : body.length;
    const A = shingle(body.slice(headsB[a].idx, ea));
    const B = shingle(body.slice(headsB[b].idx, eb));
    for (const s of A) if (B.has(s)) { intra++; intraList.push(`§6.${headsB[a].s}×§6.${headsB[b].s}: ${s}`); }
  }
}
ok(`0 shingle 10-từ NỘI CHƯƠNG 10 mục (quy tắc 2.5 — cặp taxonomy b2/b9 không echo)`, intra === 0, intraList.slice(0, 3).join(" ; "));
ok("ch0 giữ brief confidence (card chính ch6 — ch0 KHÔNG có confidence/calibrat)", !/confidence|calibrat/i.test(body0));
const allBodies = [...otherBodies.map((b) => b.contentMd), body].join("\n");
const starPair = "28% gain in answer accuracy while cutting computational overhead by 22%";
ok("STAR-RAG 28%/22% (cụm nguyên) đúng 1 lần toàn sách — card chính ch2 §3.2", allBodies.split(starPair).length - 1 === 1);
ok("rerank card ch2 (Fusion & Rerank) nguyên vẹn — da3926a2 = 73.682 chars", (bodies["da3926a2-b18c-4be0-938e-ad0a3c7010e0"] || "").length === 73682);

console.log("════ 11d. TRÍCH/POOL RÀNG BUỘC (hồi quy đợt 3–11) ════");
const firstIdx = {};
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (!(t in firstIdx)) firstIdx[t] = m.index;
const FA_SEC = { 109: 1, 110: 1, 111: 1, 112: 1, 113: 1, 114: 1, 115: 2, 116: 2, 117: 4, 118: 5, 119: 6, 120: 6, 121: 6, 122: 6, 123: 6, 124: 9, 125: 9 };
let faOK = true;
for (const [n, sec] of Object.entries(FA_SEC)) { if (secB(firstIdx[+n]) !== String(sec)) { faOK = false; console.log(`    ★ [${n}] first @§6.${secB(firstIdx[+n])} kỳ §6.${sec}`); } }
ok("first-appearance [109]–[125] đúng mục (FA_SEC bất biến — map MỘT lần đợt 3)", faOK);
ok("[112] sau [113] trong §6.1 (bất biến P2/P3)", firstIdx[112] > firstIdx[113] && secB(firstIdx[112]) === "1" && secB(firstIdx[113]) === "1");
ok("[124]/[125] chỉ sống trong §6.9 (first @§6.9)", [...body.matchAll(/\[12[45]/g)].every((m) => secB(m.index) === "9"));
ok("§6.10 0 trích (chốt tổng hợp)", citeSec(s610).length === 0);
const pool = (sec, wantSet, wantCount, label) => {
  const c = citeSec(sec);
  const got = [...new Set(c)].sort((a, b) => a - b);
  ok(`${label} pool đúng ${wantSet.length} nguồn (${c.length} lượt)`, got.join(",") === wantSet.slice().sort((a, b) => a - b).join(",") && c.length === wantCount, `${got.join(",")} · ${c.length} lượt`);
};
pool(s61, [1, 21, 42, 49, 109, 110, 111, 112, 113, 114], 126, "§6.1 (b1 — 10 nguồn)");
pool(s62, [6, 11, 13, 15, 18, 40, 115, 116], 49, "§6.2 (b5 — 8 nguồn)");
pool(s65, [1, 6, 8, 37, 75, 118], 40, "§6.5 (b6 — 6 nguồn)");
pool(s66, [3, 12, 14, 15, 65, 119, 120, 121, 122, 123], 108, "§6.6 (b7 — 10 nguồn)");
pool(s67, [8, 12, 37, 38, 116], 80, "§6.7 (b8 — 5 nguồn)");
pool(s68, [17, 37], 41, "§6.8 (b4 — 2 nguồn)");
pool(s69, [5, 13, 15, 18, 28, 65, 124, 125], 98, "§6.9 (b3 — 8 nguồn)");
const p61 = per(citeSec(s61)), p69 = per(citeSec(s69));
ok("trục card §6.1: [109]≥12 · [114]≥20", (p61[109] || 0) >= 12 && (p61[114] || 0) >= 20, `[109]:${p61[109] || 0} · [114]:${p61[114] || 0}`);
ok("trục card §6.9 floors: [13]≥12 · [15]≥7 · [18]≥9 · [65]≥3 · [28]≥3 · [5]≥3 · [124]≥6 · [125]≥4 (tổng ≥60)", p69[13] >= 12 && p69[15] >= 7 && p69[18] >= 9 && p69[65] >= 3 && p69[28] >= 3 && p69[5] >= 3 && p69[124] >= 6 && p69[125] >= 4 && citeSec(s69).length >= 60, `[13]:${p69[13]} · [18]:${p69[18]} · [124]:${p69[124]} · [125]:${p69[125]}`);
ok("§6.3 trích 107 lượt · §6.4 trích 79 lượt (khớp đợt 7)", citeSec(s63).length === 107 && citeSec(s64).length === 79, `${citeSec(s63).length}/${citeSec(s64).length}`);
ok("toàn body 728 lượt / 42 nguồn (khớp đợt 10–11)", cites.length === 728 && new Set(cites).size === 42, `${cites.length} lượt / ${new Set(cites).size} nguồn`);

console.log("════ 12. ĐO TỶ LỆ CUỐI + BẢNG ĐÍCH/ĐẠT 10 MỤC (khoán TB 18.000–21.000) ════");
const CORE = 22256, FULL = 29133, FLOOR = 18000, CEIL = 21000;
const pCore = (100 * words / CORE).toFixed(1), pFull = (100 * words / FULL).toFixed(1);
console.log(`    body ch6: ${words} từ = ${pCore}% thước core (22.256) · ${pFull}% thước toàn bộ (29.133)`);
ok(`sàn khoán 18.000 CỨNG đạt (vượt +${words - FLOOR})`, words >= FLOOR, `+${words - FLOOR}`);
ok(`băng đích thiết kế 19.450–21.350 đạt`, words >= 19450 && words <= 21350, `tâm 20.400 — lệch ${words - 20400 >= 0 ? "+" : ""}${words - 20400}`);
ok(`trần khoán mềm 21.000 trong trần`, words <= CEIL, words > CEIL ? `vượt +${words - CEIL} (được phép)` : "trong trần");
const DEST = { 1: [3400, 3600, 3999], 2: [1550, 1750, 1832], 3: [2700, 2900, 3157], 4: [1450, 1650, 1683], 5: [1150, 1350, 1352], 6: [3000, 3200, 3538], 7: [2200, 2400, 2631], 8: [1250, 1400, 1429], 9: [2250, 2450, 2635], 10: [500, 650, 0] };
let inBand = 0; const bandRows = [];
console.log("    mục | thực | đích 2.3 | core | kết luận");
for (const s of Object.keys(DEST)) {
  const w = secGot[s]; const [lo, hi, core] = DEST[s];
  const verdict = w >= lo && w <= hi ? "ĐẠT" : (w < lo ? `HỤT ${lo - w}` : `VƯỢT +${w - hi}`);
  if (verdict === "ĐẠT") inBand++;
  const pct = core ? Math.round(100 * w / core) : 0;
  bandRows.push(`§6.${s} ${w}`);
  console.log(`    §6.${s} | ${w} | ${lo}–${hi} | ${core || "—"} | ${verdict} (${pct ? "~" + pct + "% core" : "chốt/transition"})`);
}
ok(`bảng đích/đạt 10 mục: ${inBand}/10 ĐẠT (0 hụt · 0 vượt)`, inBand === 10, bandRows.join(" · "));
const perSecCites = [];
for (const h of headsB) {
  const nx = headsB.find((x) => +x.s === +h.s + 1);
  const chunk = body.slice(h.idx, nx ? nx.idx : body.length);
  perSecCites.push([...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length);
}
ok(`phân bổ trích 10 mục khớp đợt 11 (126·49·107·79·40·108·80·41·98·0 — tổng ${cites.length} lượt/${new Set(cites).size} nguồn)`, perSecCites.join("·") === "126·49·107·79·40·108·80·41·98·0" && cites.length === 728, perSecCites.join("·"));

console.log("════ CARD 9 HỆ TRƯỚC/SAU (bằng chứng bảng TB — informational) ════");
const beforeTxt = [getBody(0), getBody(1), getBody(2), getBody(3), body5].join("\n");
const namedSys = [["Reflection Tokens", /reflection tokens?/gi], ["CRAG", /\bCRAG\b/g], ["RAFT", /\bRAFT\b/g], ["TruthfulRAG", /TruthfulRAG/g], ["Speculative RAG", /Speculative RAG/g]];
for (const [nm, re] of namedSys) {
  const n = (beforeTxt.match(re) || []).length;
  console.log(`    ${nm}: trước ch6 nhắc ${n} lượt trong ch0–ch5 (body ch6 0 từ trước đợt 1 — chưa có card/mục) → sau ch6: mức 3 (gap-scan đợt 11)`);
}
console.log(`    Error-Mitigation Framework · Optimal Sequence · Confidence Calibration + Abstention · Rerank-for-Hallucination: nhãn hệ ch6 (không tên riêng) — trước: 0 (chưa có trong sách) → sau: mức 3`);

console.log("════ OUTLINE TOÀN SÁCH + TỔNG TỪ ĐÃ BIÊN TẬP ════");
let total = 0;
for (const c of chapters) {
  const w = wc(bodies[c.id] ?? "");
  if (w) total += w;
  console.log(`    ${c.order === 5 ? "★" : "  "} "${(c.title || "").slice(0, 48)}" → ${w ? w + " từ" : "chờ biên tập"}`);
}
console.log(`    TỔNG body 6 chương đã biên tập: ${total} từ · + preface ${wc(pre)} · refs ${wc(refs)} · appendix ${wc(apx)} = ${total + wc(pre) + wc(refs) + wc(apx)} từ toàn bản thảo`);

console.log(`\n════ ĐỢT 12 VERIFY CHỐT CHƯƠNG: ${pass} PASS / ${fail} FAIL ════`);
console.log(fail === 0 ? "=== CHƯƠNG 6 SẴN SÀNG CHỐT — ĐỦ ĐIỀU KIỆN COMMIT + PUSH + BÁO CÁO TB ===" : `=== ${fail} LỖI — KHÔNG ĐƯỢC CHỐT ===`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
