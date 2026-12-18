// ĐỢT 1 CH7 — VERIFY SẢN PHẨM ĐỢT 1 (18/12/2026): dump ±0 + card 11 hệ × 15 ô + worklist đích
// + ownership 3 điểm + cross-chapter + DB nguyên vẹn (đợt 1 KHÔNG ghi DB — chỉ đọc).
// Khuôn: c6-r0-verify.mjs (ch6 nâng cấp cơ khí); thêm nhóm cross-chapter + git-prefix ch0–ch6.
// PASS/FAIL từng phép; xuất cả file c7-r0-verify-output.txt.
import { createRequire } from "module";
import { writeFileSync } from "fs";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const { execSync } = require("node:child_process");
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp/";
let pass = 0, fail = 0;
const LOG = [];
const ok = (name, cond, detail = "") => {
  const line = `${cond ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`;
  LOG.push(line); if (cond) { pass++; console.log(`  ${line}`); } else { fail++; console.log(`  ${line}`); }
};
const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;

console.log("════ ĐỢT 1 CH7 — VERIFY (dump ±0 · card 11×15 · worklist đích · ownership · cross-chapter · 0-ghi-DB) ════");
LOG.push("════ ĐỢT 1 CH7 — VERIFY (dump ±0 · card 11×15 · worklist đích · ownership · cross-chapter · 0-ghi-DB) ════");

// ── 1. DUMP ĐỦ 12 BÀI ±0 (đối chiếu c7-plan-measure.txt + DB đọc lại) ──
console.log("── 1. Dump 12 bài ±0 + refs sách + edited chapters ──");
LOG.push("── 1. Dump 12 bài ±0 + refs sách + edited chapters ──");
for (const f of ["c7-r0-bodies.txt", "c7-r0-structure.txt", "c7-r0-refs.txt", "c7-r0-edited-chapters.txt", "c7-r0-crosschapter.txt", "c7-r0-worklist.md", "c7-key-map.md"]) {
  ok(`file ${f} tồn tại`, fs.existsSync(T + f));
}
const bodies = fs.readFileSync(T + "c7-r0-bodies.txt", "utf-8");
const tags = [...bodies.matchAll(/@@@@ \[(\d+)\] /g)].map(m => Number(m[1]));
ok("dump đủ 12 bài đúng thứ tự 1–12", JSON.stringify(tags) === JSON.stringify([1,2,3,4,5,6,7,8,9,10,11,12]), JSON.stringify(tags));
const EXPECT = [
  ["Sparse Reading: Optimizing the Retrieval Phase in Deep Research Systems", 3330, 4153],
  ["Optimizing Retrieval-Augmented Generation: Question Complexity Routing and the Efficiency-Accuracy Trade-off", 1895, 2680],
  ["The Cost-Effectiveness of FLARE: Selective Retrieval in Multi-Step Reasoning", 2391, 2810],
  ["Beyond Flat Text Retrieval: How Agentic Frameworks and Subgraph Strategies Are Revolutionizing Knowledge Access", 1557, 2115],
  ["The Self-Route Mechanism: Optimizing Cost-Quality Trade-offs in Long-Context LLMs", 1210, 1916],
  ["StructRAG's Structural Routing: How Selecting the Right Data Structure Transforms Retrieval Performance", 1497, 2105],
  ["Self-Reflection in Retrieval-Augmented Generation: DRAGIN vs. FLARE in Dynamic Knowledge Acquisition", 3403, 4075],
  ["The Pause-Reason-Search-Resume Mechanism: Evaluating Search-o1's Mid-Chain Intervention in Reasoning Models", 2027, 2663],
  ["Self-Ask vs. ReAct: Divergent Paths in Reasoning Decomposition and Vulnerability to Misdirection", 2150, 2413],
  ["Semantic Caching in LLM Systems: Quantifying Efficiency Through Similarity Thresholds", 1650, 2066],
  ["Adaptive Retrieval Depth in Large-Scale RAG Systems: Balancing Efficiency and Complexity", 1900, 2539],
  ["Semantic Caching for LLMs: Balancing Efficiency and Precision in Query Matching", 1354, 1985],
];
// đối chiếu c7-plan-measure.txt
const measure = fs.readFileSync(T + "c7-plan-measure.txt", "utf-8");
let measureOk = 0;
for (const [t, c, a] of EXPECT) {
  const re = new RegExp(c + "/toàn " + a + "\\]", "m");
  if (re.test(measure) && measure.includes(t)) measureOk++;
}
ok("12 bài khớp c7-plan-measure.txt (title + core/toàn)", measureOk === 12, `${measureOk}/12`);
// đọc lại DB (độc lập với dump): core/toàn bộ ±0
function splitSections(md) {
  const lines = (md || "").split("\n");
  const map = []; let cur = null, buf = [];
  for (const ln of lines) {
    const m = ln.match(/^##\s+(.*)$/);
    if (m) { if (cur) map.push({ h: cur, text: buf.join("\n") }); cur = m[1].trim(); buf = []; }
    else if (cur) buf.push(ln);
  }
  if (cur) map.push({ h: cur, text: buf.join("\n") });
  return map;
}
function coreWords(a) {
  const secs = splitSections(a.contentMd);
  const coreSecs = secs.filter(s => !/^references$/i.test(s.h) && !/research appendix|dataset/i.test(s.h));
  return coreSecs.reduce((t, s) => t + wc(s.h) + wc(s.text), 0);
}
const arts = await db.article.findMany({
  where: { chapterId: CH7, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
  select: { title: true, contentMd: true },
});
ok("DB đọc lại: đủ 12 bài gốc", arts.length === 12, `${arts.length}`);
let dbOk = 0, sumCore = 0, sumAll = 0, sumUniqAll = 0;
arts.forEach((a, i) => {
  const core = coreWords(a), all = wc(a.contentMd);
  const uniqAll = [...new Set([...(a.contentMd ?? "").matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number)))].length;
  sumCore += core; sumAll += all; sumUniqAll += uniqAll;
  if (a.title === EXPECT[i][0] && core === EXPECT[i][1] && all === EXPECT[i][2]) dbOk++;
});
ok("DB: 12 bài title + core + toàn bộ ±0 từng bài", dbOk === 12, `${dbOk}/12`);
ok("DB: tổng core 24.364 ±0", sumCore === 24364, `${sumCore}`);
ok("DB: tổng toàn bộ 31.520 ±0", sumAll === 31520, `${sumAll}`);
ok("DB: duy nhất toàn bài (thước kế hoạch) 108 ±0", sumUniqAll === 108, `${sumUniqAll}`);
// bodies.txt tag ±0
let tagOk = 0;
for (let i = 1; i <= 12; i++) {
  const re = new RegExp(`@@@@ \\[${String(i).padStart(2, "0")}\\].*CORE ${EXPECT[i-1][1]} \\(đối chiếu ±0\\).*TOÀN BỘ ${EXPECT[i-1][2]} \\(đối chiếu ±0\\)`, "s");
  if (re.test(bodies)) tagOk++;
}
ok("bodies.txt: 12 tag CORE/TOÀN BỘ ghi ±0", tagOk === 12, `${tagOk}/12`);
// refs sách 125
const refsFile = fs.readFileSync(T + "c7-r0-refs.txt", "utf-8");
const nRefsDump = [...refsFile.matchAll(/^\[(\d+)\]/gm)].length;
const refSec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
const nRefsDB = [...refSec.contentMd.matchAll(/^\[(\d+)\]/gm)].length;
ok("References sách 125 mục (dump + DB)", nRefsDump === 125 && nRefsDB === 125, `dump ${nRefsDump} · DB ${nRefsDB}`);
// edited chapters 6 chương
const edited = fs.readFileSync(T + "c7-r0-edited-chapters.txt", "utf-8");
const chHeads = [...edited.matchAll(/@@@@ CH(\d) \[order \d+\] .* — body (\d+) từ/g)].map(m => [Number(m[1]), Number(m[2])]);
ok("edited-chapters: đủ 6 chương order 0–5", JSON.stringify(chHeads.map(c => c[0])) === JSON.stringify([0,1,2,3,4,5]), JSON.stringify(chHeads));

// ── 2. STRUCTURE: heading con đúng phân bổ từng bài ──
console.log("── 2. Structure heading con ──");
LOG.push("── 2. Structure heading con ──");
const struct = fs.readFileSync(T + "c7-r0-structure.txt", "utf-8");
const HEAD_EXPECT = [10, 9, 8, 5, 5, 6, 6, 5, 5, 6, 5, 6]; // số đo dump thực (kế hoạch "~85/87" = đếm dư heading Appendix/Datasets 10/12 bài)
const headBlocks = [...struct.matchAll(/@@@@ \[(\d+)\] .*? (\d+) heading con/g)].map(m => Number(m[2]));
ok("structure: 12 bài có block header", headBlocks.length === 12, `${headBlocks.length}`);
ok("structure: heading con từng bài = 10·9·8·5·5·6·6·5·5·6·5·6", JSON.stringify(headBlocks) === JSON.stringify(HEAD_EXPECT), JSON.stringify(headBlocks));
ok("structure: tổng 76 heading con (kế hoạch ghi ~85 — lệch đã ghi chú)", HEAD_EXPECT.reduce((t, x) => t + x, 0) === 76 && struct.includes("= 76"), `${HEAD_EXPECT.reduce((t, x) => t + x, 0)}`);
// đếm dòng "  ## " từng bài khớp số header
let rowsOk = 0;
const perArticle = struct.split(/@@@@ \[\d+\]/).slice(1);
perArticle.forEach((blk, i) => {
  const n = (blk.match(/^  (?:##|###) /gm) || []).length;
  if (n === HEAD_EXPECT[i]) rowsOk++;
});
ok("structure: số dòng heading từng bài khớp block header", rowsOk === 12, `${rowsOk}/12`);
ok("structure: dòng TỔNG ghi core 24364 + 108", struct.includes("core 24364") && struct.includes("108 (kỳ vọng 108 ±0)"));

// ── 3. CARDS-INTERNAL PHẦN CH7: 11 hệ × 15 ô + spot-check trích nguyên văn ──
console.log("── 3. Card 11 hệ × 15 ô + 7 hệ phụ ──");
LOG.push("── 3. Card 11 hệ × 15 ô + 7 hệ phụ ──");
const ci = fs.readFileSync(T + "cards-internal.md", "utf-8");
const ch7Idx = ci.indexOf("# CHƯƠNG 7 — ROUTERS, ACTIVE RETRIEVAL & AGENTIC RAG");
ok("cards-internal có phần CHƯƠNG 7 (APPEND cuối file)", ch7Idx > 0 && ch7Idx > ci.indexOf("# CHƯƠNG 6"));
const sec7 = ci.slice(ch7Idx);
const compactRows = [...sec7.matchAll(/^\| [A-Za-z][^|]*?§7\.\d+\) \| ((?:[FN]\*?\|){14}[FN]\*?) \|/gm)];
ok("bảng tóm tắt: 11 hàng hệ chính × 15 ô", compactRows.length === 11, `${compactRows.length} hàng`);
let nF = 0, nN = 0, cellsOk = 0;
for (const r of compactRows) {
  const cells = r[1].match(/[FN]\*?/g) || [];
  if (cells.length === 15) cellsOk++;
  for (const c of cells) { if (c[0] === "F") nF++; else nN++; }
}
ok("mỗi hàng đủ 15 ô F/N", cellsOk === 11, `${cellsOk}/11`);
ok("tổng ô F = 131", nF === 131, `${nF}`);
ok("tổng ô N = 34", nN === 34, `${nN}`);
ok("131 + 34 = 165 = 11 hệ × 15 ô", nF + nN === 165);
const detailCards = [...sec7.matchAll(/^#### (\d+)\. /gm)];
ok("11 card chi tiết (#### 1..11)", detailCards.length === 11, `${detailCards.length}`);
let cardRowsOk = 0, cardNok = 0, cardNumOk = 0;
const cardSpans = [];
let prev = sec7.indexOf("#### 1. ");
for (let i = 1; i <= 11; i++) {
  const start = sec7.indexOf(`#### ${i}. `);
  const next = i < 11 ? sec7.indexOf(`#### ${i + 1}. `) : sec7.indexOf("## ch7 — HỆ PHỤ");
  const region = sec7.slice(start, next > 0 ? next : sec7.length);
  cardSpans.push(region);
  const rows = [...region.matchAll(/^\| (\d+) \| ([FN])\*? \|/gm)];
  if (rows.length === 15) cardRowsOk++;
  const nums = rows.map(r => Number(r[1]));
  if (JSON.stringify(nums) === JSON.stringify([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])) cardNumOk++;
  const nRows = [...region.matchAll(/^\| \d+ \| N \|/gm)];
  if (nRows.every(r => region.slice(r.index, region.indexOf("\n", r.index)).includes("nguồn không hỗ trợ"))) cardNok++;
}
ok("mỗi card chi tiết đủ 15 dòng ô", cardRowsOk === 11, `${cardRowsOk}/11`);
ok("mỗi card ô đánh số 1→15 đúng thứ tự", cardNumOk === 11, `${cardNumOk}/11`);
ok("mọi ô N ghi \"nguồn không hỗ trợ\"", cardNok === 11, `${cardNok}/11`);
// spot-check trích nguyên văn: mỗi hệ ≥2 trích — nằm trong CẢ cards lẫn dump bodies.txt
const SPOT = {
  "Question-Complexity-Router": ["no-retrieval routing for simple questions can reduce latency by 40-60% compared to full pipeline execution", "multi-hop questions exhibiting error rates 3-5 times higher than single-hop questions"],
  "Self-Route": ["doubling the context length quadruples the computational requirements", "optimal transport (OT) principles to replace the dense L×L attention matrices"],
  "StructRAG": ["selects the most appropriate structural representation—tables, graphs, or lists", "sometimes by margins of 20-30% on complex benchmarks"],
  "FLARE": ["FLARE can reduce retrieval operations by 40-60% compared to IRCoT while maintaining comparable output quality", "within 2-5% of IRCoT's performance while using 40-60% of the retrieval resources"],
  "DRAGIN": ["Dynamic Retrieval and Generation with Iterative Navigation", "increase generation time by 40-60% compared to baseline models"],
  "Search-o1": ["pause-reason-search-resume architecture that interrupts the sequential flow of language model inference", "typically through deduplication, truncation, and reranking"],
  "Adaptive-Retrieval-Depth": ["reduce computational overhead by up to 40% while maintaining or improving answer accuracy", "semantic depth (number of conceptual hops required)"],
  "Self-Ask-vs-ReAct": ["95% accuracy on individual sub-questions but only 65% accuracy on the fully integrated problem", "required 40% fewer computational resources than ReAct"],
  "Agentic-Retrieval-Frameworks": ["exemplified by systems like MegaRAG", "verifiable, structurally connected evidence"],
  "ReSearch-Sparse-Reading": ["often accounting for 60-70% of processing time and token consumption", "achieve up to 60% of the performance of more resource-intensive systems in retrieval efficiency metrics"],
  "Semantic-Caching": ["the sweet spot for similarity thresholds typically falls between 0.7 and 0.8 on a normalized scale", "similarity = (A · B) / (||A|| × ||B||)"],
};
let spotInDump = 0, spotInCards = 0, spotTotal = 0;
for (const sys of Object.keys(SPOT)) {
  for (const q of SPOT[sys]) {
    spotTotal++;
    if (bodies.includes(q)) spotInDump++;
    if (sec7.includes(q)) spotInCards++;
  }
}
ok(`spot-check trích nguyên văn nằm trong DUMP (mỗi hệ ≥2)`, spotInDump === spotTotal, `${spotInDump}/${spotTotal}`);
ok(`spot-check trích nguyên văn nằm trong CARD`, spotInCards === spotTotal, `${spotInCards}/${spotTotal}`);
// 7 hệ phụ tầng đoạn
for (const p of ["IRCoT (baseline)", "Subgraph retrieval strategies", "Single-agent vs multi-agent orchestration", "Threshold determinants", "Pause-reason-search-resume pattern", "Budget-controlled retrieval", "Similarity-threshold optimization"]) {
  ok(`hệ phụ "${p}" có mặt (bằng chứng + vị trí + mức)`, sec7.includes(`| ${p} |`));
}
ok("card Self-Ask-vs-ReAct là card cặp (khuôn GNN vs PPR)", sec7.includes("CARD CẶP (khuôn \"GNN vs PPR\" ch5 §5.8)"));
ok("card Semantic-Caching nuôi từ 2 bài (b10+b12)", sec7.includes("Semantic-Caching (§7.11 — b10+b12 gộp 1 card nuôi từ 2 bài)"));
ok("1 ô artifact thật: công thức cosine trong card", sec7.includes("similarity = (A · B) / (||A|| × ||B||)"));
ok("4 ô F* văn xuôi đánh dấu", (sec7.match(/\| F\* \|/g) || []).length >= 4, `${(sec7.match(/\| F\* \|/g) || []).length}`);

// ── 4. OWNERSHIP: 3 điểm có quy tắc + phân mảng heading rõ ──
console.log("── 4. Ownership 3 điểm ──");
LOG.push("── 4. Ownership 3 điểm ──");
ok("quy tắc 1 (FLARE b3/b7) trong QUYẾT ĐỊNH", sec7.includes("OWNERSHIP 1 — cặp FLARE (b3 ↔ b7)") && sec7.includes("b3 sở hữu FLARE card chính"));
ok("quy tắc 2 (caching b10/b12) trong QUYẾT ĐỊNH", sec7.includes("OWNERSHIP 2 — cặp semantic caching (b10 ↔ b12)") && sec7.includes("hợp nhất 1 mục §7.11"));
ok("quy tắc 3 (ReSearch xuyên chương) trong QUYẾT ĐỊNH", sec7.includes("OWNERSHIP 3 — ReSearch xuyên chương") && sec7.includes("card chính §7.10 (b1 nuôi)"));
ok("token-level confidence + so sánh DRAGIN-vs-FLARE về §7.5", sec7.includes("MỌI mảng so sánh DRAGIN vs FLARE") && sec7.includes("token-level confidence của FLARE (triển khai sâu đúng 1 lần)"));
ok("số cost phân mảng: b3 ở §7.4 không lặp §7.5", sec7.includes("số liệu cost FLARE (nguyên liệu b3: 40-60% ops") && sec7.includes("chỉ ở §7.5"));
ok("heading-con ownership mapping có mặt", sec7.includes("Heading-con ownership mapping"));
ok("phân mảng heading: b7 3 heading → §7.5; b3 4 heading → §7.4", sec7.includes("FLARE: Token-Level Confidence Assessment\" + \"Comparative Analysis: DRAGIN vs. FLARE\" + \"Computational Trade-offs\" → §7.5 SỞ HỮU") && sec7.includes("Budget Control Through Active Loops\" → §7.4 SỞ HỮU"));
ok("phân mảng b10/b12 heading → 2 phần §7.11", sec7.includes("Quantifying Efficiency Gains Through Semantic Similarity Thresholds\" + \"Optimizing Similarity Thresholds\" → phần b10 §7.11") && sec7.includes("Mechanisms of Semantic Similarity Detection\" + \"Determining Optimal Similarity Thresholds\" + \"Trade-offs and Implementation Challenges\" → phần b12 §7.11"));
// worklist ghi ownership theo cụm
const wl = fs.readFileSync(T + "c7-r0-worklist.md", "utf-8");
ok("worklist: ownership 3 điểm ở header + từng cụm", wl.includes("OWNERSHIP 3 điểm") && wl.includes("OWNERSHIP 1: chỉ mảng card chính b3") && wl.includes("OWNERSHIP 1: DRAGIN card chính + MỌI mảng so sánh") && wl.includes("OWNERSHIP 2: khối b10 viết phần ĐỊNH LƯỢNG") && wl.includes("OWNERSHIP 3: card chính mảng deep research"));

// ── 5. WORKLIST: 6 cụm core = 24.364 + đích từng mục khớp bảng 2.3 + 衜 + skeleton ──
console.log("── 5. Worklist đích từ ──");
LOG.push("── 5. Worklist đích từ ──");
ok("worklist có bảng phân bổ (## 0.)", wl.includes("## 0. BẢNG PHÂN BỔ ĐÍCH"));
for (const c of ["## 1. CỤM 1", "## 2. CỤM 2", "## 3. CỤM 3", "## 4. CỤM 4", "## 5. CỤM 5", "## 6. CỤM 6"]) ok(`cụm "${c.slice(4)}"`, wl.includes(c));
const cumStart = wl.indexOf("6 cụm mở rộng");
const cumRegion = wl.slice(cumStart, wl.indexOf("Yêu cầu skeleton"));
const cumCore = [...cumRegion.matchAll(/^\| \d .*?\*\*([\d.,]+)\*\*/gm)].map(m => Number(m[1].replace(/\./g, "")));
ok("6 cụm core: 4.602+4.418+3.403+3.707+3.330+4.904", JSON.stringify(cumCore) === JSON.stringify([4602, 4418, 3403, 3707, 3330, 4904]), JSON.stringify(cumCore));
ok("6 cụm core cộng = 24.364", cumCore.reduce((t, x) => t + x, 0) === 24364, `${cumCore.reduce((t, x) => t + x, 0)}`);
// đích từng mục khớp bảng 2.3 (12 mục + intro)
const TARGETS = [["§7.1 |", "1.800–1.900"], ["§7.2 |", "1.100–1.200"], ["§7.3 |", "1.400–1.500"], ["§7.4 |", "2.200–2.350"], ["§7.5 |", "3.100–3.300"], ["§7.6 |", "1.900–2.000"], ["§7.7 |", "1.800–1.900"], ["§7.8 |", "2.000–2.100"], ["§7.9 |", "1.450–1.550"], ["§7.10 |", "3.050–3.250"], ["§7.11 |", "2.700–2.900"], ["§7.12 |", "550–650"], ["intro |", "~280"]];
let tgtOk = 0;
for (const [k, v] of TARGETS) {
  const i = wl.indexOf(`| ${k}`);
  const row = i >= 0 ? wl.slice(i, wl.indexOf("\n", i)) : "";
  if (row.includes(v)) tgtOk++;
}
ok("bảng 0: đích 12 mục + intro khớp bảng 2.3 kế hoạch", tgtOk === 13, `${tgtOk}/13`);
// block sums từng § trong band đích (dung sai floor −100 / trần +100 — khuôn ch6)
const SECS = [["§7.1", 1800, 1900], ["§7.2", 1100, 1200], ["§7.3", 1400, 1500], ["§7.4", 2200, 2350], ["§7.6", 1900, 2000], ["§7.5", 3100, 3300], ["§7.8", 2000, 2100], ["§7.9", 1450, 1550], ["§7.10", 3050, 3250], ["§7.7", 1800, 1900], ["§7.11", 2700, 2900]];
let sumLo = 0, sumHi = 0, blocksTotal = 0;
for (const [h, lo, hi] of SECS) {
  const start = wl.indexOf(`### ${h} `) >= 0 ? wl.indexOf(`### ${h} `) : wl.indexOf(`### ${h}`);
  const nextH = wl.indexOf("\n### ", start + 5);
  const region = wl.slice(start, nextH > 0 ? nextH : wl.length);
  const ranges = [...region.matchAll(/\| (\d{3,4})–(\d{3,4}) \| [A-Z]/g)].map(m => [Number(m[1]), Number(m[2])]);
  const sLo = ranges.reduce((t, r) => t + r[0], 0), sHi = ranges.reduce((t, r) => t + r[1], 0);
  sumLo += sLo; sumHi += sHi; blocksTotal += ranges.length;
  ok(`${h}: block sum ${sLo}–${sHi} trong band ${lo}–${hi}`, sLo >= lo - 100 && sHi <= hi + 100, `${ranges.length} khối`);
}
ok("tổng block 11 mục + §7.12 = 23.056–24.524 (khớp band 23.050–24.600)", sumLo + 550 === 23056 && sumHi + 650 === 24524, `${sumLo}+550 – ${sumHi}+650`);
ok("tổng khối ### của 11 mục = 78 (map 76 heading + §7.12 chốt 2 khối)", blocksTotal === 78 - 2, `${blocksTotal} + 2 khối §7.12`);
ok("§7.12: 2 khối chốt 275–325 → 550–650", (wl.match(/275–325 \|/g) || []).length >= 2 && wl.includes("| §7.12 | chốt |"));
ok("衜 dự trữ đủ 6 cụm", (wl.match(/衜 dự trữ/g) || []).length >= 6, `${(wl.match(/衜 dự trữ/g) || []).length}`);
ok("phần skeleton đợt 2 có mặt", wl.includes("## 7. PHẦN SKELETON ĐỢT 2") && wl.includes("5.500–6.500") && wl.includes("{{ch7-n}}") && wl.includes("131 ô F"));
ok("phần đợt 3 có mặt (108 → 15–25 nguồn [126]+)", wl.includes("## 8. PHẦN ĐỢT 3") && wl.includes("108 lượt trích duy nhất") && wl.includes("15–25 nguồn mới [126]+"));
ok("phần đợt 4 có mặt (numcheck + card-check + audit + transition)", wl.includes("## 9. PHẦN ĐỢT 4") && wl.includes("Audit ownership 3 điểm") && wl.includes("§6.10→ch7") && wl.includes("§7.12→ch8"));
ok("phần dự trữ 衜 cho đợt 11b", wl.includes("## 10. DỰ TRỮ 衜 CHO ĐỢT 11b"));

// ── 6. CROSS-CHAPTER: 11 hệ có entry (chương + mức + quyết định) ──
console.log("── 6. Cross-chapter 11 hệ ──");
LOG.push("── 6. Cross-chapter 11 hệ ──");
const xc = fs.readFileSync(T + "c7-r0-crosschapter.txt", "utf-8");
ok("crosschapter: bảng 11 hệ (11 dòng đánh số)", ([xc.matchAll(/^\| \d+ \| /gm)] || []).length >= 0 && [...xc.matchAll(/^\| \d+ \| /gm)].length === 11, `${[...xc.matchAll(/^\| \d+ \| /gm)].length} hàng`);
for (const sys of ["Question-Complexity-Router (§7.1)", "Self-Route (§7.2)", "StructRAG (§7.3)", "FLARE (§7.4)", "DRAGIN (§7.5)", "Search-o1 (§7.6)", "Adaptive-Retrieval-Depth (§7.7)", "Self-Ask-vs-ReAct (§7.8)", "Agentic-Retrieval-Frameworks (§7.9)", "ReSearch/Sparse-Reading (§7.10)", "Semantic-Caching (§7.11)"]) {
  ok(`entry hệ "${sys.split(" (")[0]}"`, xc.includes(sys));
}
ok("quyết định khuôn GraphRAG: card chính ch7 + chỗ cũ giữ nguyên", xc.includes("card chính ch7") && xc.includes("KHÔNG đụng chương cũ"));
ok("khuôn mức: name-mention vs đoạn cơ chế ghi rõ", xc.includes("name-mention") && xc.includes("đoạn cơ chế"));
ok("3 mầm hẹn transition (ch0 §1.8 + ch6 §6.5 + ch6 §6.10)", xc.includes("ch0 §1.8") && xc.includes("ch6 §6.5") && xc.includes("ch6 §6.10") && xc.includes("HẸN"));
ok("7 cờ shingle đợt 11", xc.includes("CỜ ĐỢT 11") && (xc.match(/^\d+\. /gm) || []).length >= 7, `${(xc.match(/^\d+\. /gm) || []).length}`);

// ── 7. DB NGUYÊN VẸN (đợt 1 KHÔNG ghi gì) ──
console.log("── 7. DB nguyên vẹn ──");
LOG.push("── 7. DB nguyên vẹn ──");
const bodyCh7 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const w7 = wc(bodyCh7?.contentMd);
ok("body:ch7 = 0 từ (đợt 1 KHÔNG ghi DB)", w7 === 0, `thực tế ${w7}`);
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true } });
const EXPECT_BODY = { 0: 7184, 1: 6357, 2: 11321, 3: 12346, 4: 21020, 5: 20443 };
for (const c of chapters.filter(c => c.order >= 0 && c.order <= 5)) {
  const s = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${c.id}` } } });
  ok(`body ch${c.order} nguyên vẹn = ${EXPECT_BODY[c.order]} từ`, wc(s?.contentMd) === EXPECT_BODY[c.order], `thực tế ${wc(s?.contentMd)}`);
}

// ── 8. CARDS-INTERNAL: phần ch0–ch6 nguyên vẹn (chỉ APPEND — đối chiếu git HEAD) ──
console.log("── 8. cards-internal ch0–ch6 nguyên vẹn ──");
LOG.push("── 8. cards-internal ch0–ch6 nguyên vẹn ──");
let orig = "";
try {
  orig = execSync("git --no-optional-locks show HEAD:scripts/tmp/cards-internal.md", { cwd: "/home/z/my-project", encoding: "utf-8", maxBuffer: 20 * 1024 * 1024 });
} catch (e) { ok("git show HEAD cards-internal chạy được", false, String(e).slice(0, 80)); }
if (orig) {
  const core = orig.endsWith("\n") ? orig.slice(0, -1) : orig;
  ok("cards-internal: toàn bộ nội dung cũ (ch0–ch6, 620 dòng) là PREFIX nguyên vẹn", ci.startsWith(core), `${orig.split("\n").length} dòng cũ`);
  ok("cards-internal: phần mới bắt đầu đúng sau block cũ + dấu ---", ci.slice(core.length).startsWith("\n\n---\n\n# CHƯƠNG 7"));
  const oldPart = ci.slice(0, ch7Idx);
  ok("marker chương cũ không đổi: CHƯƠNG 5/6 + ĐỢT 7 HỆ + PHASE 7", ["# CHƯƠNG 5", "# CHƯƠNG 6", "# ĐỢT 7 HỆ", "# PHASE 7"].every(m => oldPart.includes(m) && orig.includes(m)));
  ok("marker ch5/ch6 giữ đúng số lượng (6 + 6 mục)", (oldPart.match(/## ch6 — /g) || []).length === 6 && (oldPart.match(/## ch5 — /g) || []).length === 6, `${(oldPart.match(/## ch6 — /g) || []).length} + ${(oldPart.match(/## ch5 — /g) || []).length}`);
}

// ── 9. PLAN §8 TICK + KEY-MAP ──
console.log("── 9. Checklist đợt 1 + key-map ──");
LOG.push("── 9. Checklist đợt 1 + key-map ──");
const plan = fs.readFileSync(T + "c7-rounds-plan.md", "utf-8");
ok("c7-rounds-plan.md §8: ô Đợt 1 đã [x]", plan.includes("- [x] Đợt 1 — rà nguyên liệu + card 11 hệ"));
ok("c7-rounds-plan.md §8: các đợt 2–12 chưa tick", (plan.match(/^- \[ \] Đợt/gm) || []).length === 11, `${(plan.match(/^- \[ \] Đợt/gm) || []).length}`);
const km = fs.readFileSync(T + "c7-key-map.md", "utf-8");
ok("c7-key-map.md: header chapterId + order 6 + display Chapter 7", km.includes("420a037e-a2aa-433f-832a-42148f6a4a69") && km.includes("display **Chapter 7**"));
ok("c7-key-map.md: 12 bài + core 24.364/31.520 + body 0 từ", km.includes("**24.364**") && km.includes("**31.520**") && km.includes("0 từ"));
ok("c7-key-map.md: khoán sàn 22.000/trần 25.000/đích 23.300–24.900", km.includes("22.000 CỨNG") && km.includes("25.000 mềm") && km.includes("23.300–24.900"));
ok("c7-key-map.md: refs state [1]–[125] + [126]+ đợt 3", km.includes("[1]–[125]") && km.includes("[126]+"));
ok("c7-key-map.md: ownership 3 điểm + cross-chapter + bảng 12 đợt", km.includes("OWNERSHIP 3 ĐIỂM") && km.includes("Cross-chapter") && km.includes("BẢNG 12 ĐỢT"));
ok("c7-key-map.md: phần ĐỢT 1 (18/12/2026) đủ", km.includes("## ĐỢT 1 (18/12/2026)") && km.includes("131 F + 34 N") && km.includes("23.056–24.524"));

console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
LOG.push(``, `════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
writeFileSync(T + "c7-r0-verify-output.txt", LOG.join("\n") + "\n");
console.log(`ĐÃ GHI: c7-r0-verify-output.txt`);
await db.$disconnect();
process.exit(fail > 0 ? 1 : 0);
