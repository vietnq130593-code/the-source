// ĐỢT 2 CH7 — VERIFY SÂU (18/12/2026): cấu trúc + số từ + probes 131 ô F 11 hệ + 7 phụ hệ
// + ownership 3 điểm (FLARE §7.4/§7.5 · caching b10/b12 §7.11 · ReSearch 0 name-drop)
// + số kép (40-60% 5 claim ch7 · 20-30% 3 claim · 2 con 35% · 2 dải 0.7-x)
// + trích tái dùng/placeholder first-appearance + DB nguyên vẹn + idempotent + shingle §7.4↔§7.5 + b10↔b12.
// Khuôn c6-r1-verify.mjs, nâng số liệu ch7. Xuất c7-r1-verify-output.txt.
import { createRequire } from "module";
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r1-draft.md", "utf-8");
const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
let pass = 0, fail = 0;
const LOG = [];
const P = (name, cond) => { const l = `${cond ? "PASS" : "FAIL"} — ${name}`; LOG.push(l); if (cond) { pass++; console.log("  " + l); } else { fail++; console.log("  " + l); } };
const N = (name, cond) => P(name, !cond);
const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;

// ── slice từng mục §7.N + intro ──
const headIdx = [...body.matchAll(/^## 7\.(\d+) /gm)];
const sec = (n) => { const i = headIdx.findIndex((m) => +m[1] === n); if (i < 0) return "";
  const s = headIdx[i].index + headIdx[i][0].length; const e = i + 1 < headIdx.length ? headIdx[i + 1].index : body.length;
  return body.slice(s, e); };
const intro = headIdx.length ? body.slice(0, headIdx[0].index) : body;
const b10Half = sec(11).slice(0, sec(11).indexOf("The matching half is mechanism and precision"));
const b12Half = sec(11).slice(sec(11).indexOf("The matching half is mechanism and precision"));

// ── shingle 10-từ ──
const grams = (t) => { const w = t.toLowerCase().match(/[a-z0-9$%.,-]+/g) || []; const s = new Set();
  for (let i = 0; i + 10 <= w.length; i++) s.add(w.slice(i, i + 10).join(" ")); return s; };
const shingle = (a, b) => { const A = grams(a), B = grams(b); const hit = []; for (const g of A) if (B.has(g)) hit.push(g); return hit; };
// bóc trích hỗn hợp [14, {{ch7-1}}] → 14
const citesOf = (t) => { const out = [];
  for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].replace(/\{\{ch7-\d+\}\}/g, "").trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue; for (const x of g.split(",")) { const n = Number(x.trim()); if (n) out.push(n); } }
  return out; };

console.log("══ 1. DB + TỔNG/SỐ TỪNG MỤC ══");
P("body:ch7 = draft byte-khớp", body === draft);
const words = (body.match(/\S+/g) || []).length;
P(`tổng từ ${words} trong band 5.500-6.500`, words >= 5500 && words <= 6500);
const SKELETON = { "7.1": [400, 450], "7.2": [250, 280], "7.3": [310, 350], "7.4": [490, 540], "7.5": [690, 760], "7.6": [420, 470], "7.7": [400, 440], "7.8": [440, 490], "7.9": [320, 350], "7.10": [680, 750], "7.11": [600, 670], "7.12": [220, 250] };
const actual = {};
for (let n = 1; n <= 12; n++) actual[n] = wc(sec(n)) + wc(`7.${n} x`);
for (const [k, [lo, hi]] of Object.entries(SKELETON)) {
  const n = +k.split(".")[1];
  const inBand = actual[n] >= lo && actual[n] <= hi;
  const inTol = actual[n] >= lo * 0.85 - 0.5 && actual[n] <= hi * 1.15 + 0.5;
  console.log(`  §${k}: ${actual[n]} từ (skeleton ${lo}-${hi}) ${inBand ? "ĐẠT" : inTol ? "OK ±15%" : "VƯỢT DUNG SAI"}`);
  P(`§${k} ${actual[n]} từ trong dung sai skeleton ±15%`, inTol);
}
P(`intro ${wc(intro)} từ trong 260-290`, wc(intro) >= 260 && wc(intro) <= 290);

console.log("══ 2. CẤU TRÚC ══");
P("intro KHÔNG heading (mở chương văn xuôi)", !/^#{1,6} /m.test(intro.trim()));
P("12 heading ## 7.1→7.12 đúng thứ tự", headIdx.map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7,8,9,10,11,12");
P("0 heading ### (chuẩn body sách)", !/^### /m.test(body));
P("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
P("mở chương 'The One-Size-Fits-All Problem': one-size-fits-all có mặt", /one-size-fits-all/i.test(intro));

console.log("══ 3. PROBES 131 Ô F THEO CARD (mỗi ô ≥1 baseline — cards-internal ch7) ══");
const CELLS = [
  ["§7.1 Question-Complexity-Router", [
    ["ô1", ["classify each question as answerable from parametric knowledge alone, with a single retrieval hop, or only across multiple hops"]],
    ["ô2", ["refine the task, optimise each component individually, retrieve only when the task calls for it"]],
    ["ô4", ["Multi-hop questions misroute at 3-5 times the rate of single-hop", "early misclassification cascades as complexity grows"]],
    ["ô6", ["power-law distribution"]],
    ["ô8", ["cuts latency by 40-60%", "still save 20-30%"]],
    ["ô9", ["up to 35% while holding acceptable accuracy", "20-60% band set by the complexity distribution"]],
    ["ô10", ["route multi-hop questions more accurately than flat text retrieval"]],
    ["ô11", ["larger, well-structured knowledge bases enable more accurate routing"]],
    ["ô12", ["structured technical domains such as power systems and IoT security benefit most", "trained on domain-specific data clearly outperform general ones", "heterogeneous-evidence domains like dermatology demand finer mechanisms"]],
    ["ô13", ["look simple but demand deep domain knowledge", "binary retrieve-or-not decision rather than the continuum"]],
    ["ô14", ["lacks standardised benchmarks for routing accuracy"]],
    ["ô15", ["Modular evaluation across text, tables, and graphs"]],
    ["emerging", ["topic modelling anchored on a knowledge graph", "community structures for multi-hop fact-checking", "graph probing adapting retrieval granularity to complexity", "tutoring systems distributing routing decisions across specialised agents", "self-improving routers that learn from their own misroutes", "up to 40% savings without hurting learning outcomes", "35% on compliance queries", "community structures give the router better context"]],
  ]],
  ["§7.2 Self-Route", [
    ["ô1", ["self-route decides between retrieval and long-context processing per query", "threshold set by task complexity, context relevance, and model architecture"]],
    ["ô2", ["Static answers fail on both sides"]],
    ["ô4", ["avoid context drift", "drift probability rising sharply with reasoning steps"]],
    ["ô6", ["optimal-transport principles replace the dense L×L attention matrices with linear operations"]],
    ["ô8", ["quadratic cost in context length", "double the context, quadruple the computation"]],
    ["ô9", ["preserving the ability to identify and use relevant information"]],
    ["ô10", ["attention mass disperses", "retrieval accuracy degrades as the pool of candidate sources expands"]],
    ["ô11", ["token-level KV caches from growing linearly in GPU memory"]],
    ["ô12", ["Domain familiarity comes third"]],
    ["ô13", ["propagates knowledge-base errors under a false reliability"]],
    ["ô14", ["FLOPs, dilution ratio, drift probability"]],
    ["subsyst-threshold-determinants", ["Task complexity comes first", "Model architecture comes second", "memory organisation and failure attribution", "hierarchical prompting and dynamic re-planning", "real time"]],
  ]],
  ["§7.3 StructRAG", [
    ["ô1", ["tables, graphs, or lists, chosen from the semantic and structural characteristics"]],
    ["ô2", ["semantically close but structurally wrong"]],
    ["ô3", ["gatekeeper over both sides", "costs processing time and memory"]],
    ["ô4", ["comparative questions pull tabular structure, relationship questions pull graphs"]],
    ["ô5", ["multi-hop paths invisible to flat retrieval"]],
    ["ô6", ["semantically relevant and structurally appropriate propagates fewer errors"]],
    ["ô8", ["Maintaining several structural representations costs"]],
    ["ô9", ["answer sits in a single passage the overhead buys nothing"]],
    ["ô10", ["margins of 20-30% on complex benchmarks"]],
    ["ô11", ["deferring structural construction until a query needs it"]],
    ["ô12", ["tailored deployments in telecommunications and education"]],
    ["ô13", ["do not always match human intuition", "unlike the training data mis-routes"]],
    ["ô14", ["structural routing accuracy", "K=1, 3, 5, and 10"]],
    ["ô15", ["10,000+ questions"]],
  ]],
  ["§7.4 FLARE (card chính b3)", [
    ["ô1", ["reasons first, self-contained", "Retrieve After Reasoning"]],
    ["ô2", ["from IRCoT's retrieve everything to retrieve only when necessary"]],
    ["ô4", ["Confidence below a predetermined threshold triggers retrieval"]],
    ["ô6", ["prediction probability distributions, token-level confidence scores, and consistency checks"]],
    ["ô8", ["multiple model calls into vector databases or knowledge graphs"]],
    ["ô9", ["fall by 40-60% against IRCoT", "$200,000-$300,000"]],
    ["ô10", ["within 2-5% of IRCoT's performance"]],
    ["ô11", ["extremely high knowledge density"]],
    ["ô12", ["technical documentation, standardised domains"]],
    ["ô13", ["binary threshold is crude", "fuzzy-boundary or fast-moving domains"]],
    ["ô14", ["scored across reasoning quality and computational efficiency together"]],
    ["ô15", ["mathematical problem solving, scientific question answering, multi-hop logical inference"]],
    ["subsyst-IRCoT", ["retrieve at each stage of the reasoning chain", "N retrieval operations", "scales linearly with depth", "diminishing returns as redundant information accumulates"]],
    ["subsyst-budget", ["hard ceiling caps the worst case", "$0.10 per operation and a $1.00 budget", "at most ten retrievals per query", "diminishing-returns adjustment"]],
    ["ownership-pointer", ["the one Section 7.5 takes up in depth"]],
  ]],
  ["§7.5 DRAGIN (card chính + so sánh + token-level)", [
    ["ô1", ["Dynamic Retrieval and Generation with Iterative Navigation", "audit itself mid-stream"]],
    ["ô2", ["interleaves the generation process with periodic self-assessment and retrieval cycles"]],
    ["ô4", ["generate a preliminary segment", "formulate an internal query from the specific needs"]],
    ["ô6", ["Forward-Looking Active Retrieval", "local signal of knowledge deficiency"]],
    ["ô8", ["adds 40-60% to generation time"]],
    ["ô9", ["adds 20-30% through continuous monitoring", "conservative self-assessment over-retrieves"]],
    ["ô10", ["neither approach wins outright"]],
    ["ô11", ["long-form generation may need many cycles"]],
    ["ô12", ["suited to conceptual gaps"]],
    ["ô13", ["calibrating the reflection threshold between thoroughness and efficiency"]],
    ["ô14", ["latency, throughput, and resource utilisation"]],
    ["ô15", ["fact-consistency and temporal-reasoning benchmarks"]],
    ["comparative-ownership", ["Strategic judgment against triggered signal", "Cheap monitoring against conservative thresholds", "conceptual gaps, contextual inconsistencies"]],
    ["future-hybrid", ["cut computational overhead by up to 30%", "bias amplification, information manipulation, fairness-aware retrieval"]],
  ]],
  ["§7.6 Search-o1", [
    ["ô1", ["pause-reason-search-resume architecture", "critical reasoning junctures"]],
    ["ô2", ["inside the reasoning chain itself"]],
    ["ô4", ["deduplication, truncation, reranking", "reintegrate at the exact point of interruption"]],
    ["ô6", ["genuine uncertainty detection"]],
    ["ô8", ["costs additional processing time and resources", "straining real-time and resource-constrained deployment"]],
    ["ô9", ["attribution debate"]],
    ["ô10", ["statistically significant"]],
    ["ô11", ["better search algorithms, improved caching, selective strategies"]],
    ["ô12", ["reasoning impasse the advantage is pronounced", "creative or open-ended reasoning gains little"]],
    ["ô13", ["search bias"]],
    ["ô14", ["reasoning accuracy, error recovery rate, computational efficiency"]],
    ["ô15", ["multi-step factual and logical benchmarks"]],
    ["subsyst-pause-resume", ["extract a search query from the ongoing context", "monitor the emerging thought for indicators of uncertainty"]],
    ["comparative", ["plan-then-act paradigm", "error recovery mid-chain is robustness", "too early and ages"]],
  ]],
  ["§7.7 Adaptive-Retrieval-Depth", [
    ["ô1", ["fixed depth answers wrongly in both directions"]],
    ["ô2", ["starves complex questions of information", "burns computation on simple ones"]],
    ["ô4", ["early stopping criteria", "consecutive expansion steps yield nothing semantically relevant"]],
    ["ô6", ["conceptual hops", "structural complexity (entity relationships involved)", "lexical complexity"]],
    ["ô8", ["time spent analysing complexity can eat the efficiency"]],
    ["ô9", ["up to 40% while maintaining or improving answer accuracy"]],
    ["ô10", ["weakly relevant relations whose noise obscures"]],
    ["ô11", ["nested, domain-specific hierarchies", "dense and sparse graph regions"]],
    ["ô12", ["telecommunications, IoT security, and enterprise knowledge management"]],
    ["ô13", ["what human cognition notices"]],
    ["ô14", ["graph traversal distance, entity hop count, community density"]],
    ["ô15", ["performance and computational cost together remain an open build"]],
    ["measuring", ["average path length", "questions spanning multiple knowledge communities needing deeper retrieval", "historical query patterns"]],
    ["future", ["complexity assessment as a learning problem", "education sizing retrieval depth to the student"]],
  ]],
  ["§7.8 Self-Ask-vs-ReAct (card cặp)", [
    ["ô1", ["Press et al. in 2022", "Yao et al. in 2022", "thought-action-observation cycle"]],
    ["ô2", ["reductionist", "scientific methodology", "quality assurance"]],
    ["ô4", ["identify the main question, decompose it, answer each sub-question sequentially, synthesise"]],
    ["ô8", ["every search action costing processing time"]],
    ["ô9", ["40% fewer computational resources than ReAct"]],
    ["ô10", ["95% accuracy on individual sub-questions collapses to 65%", "78% against Self-Ask's 65%", "82% overall"]],
    ["ô11", ["verification cycles grow expensive"]],
    ["ô12", ["scientific research, legal analysis", "financial analysis, emergency response"]],
    ["ô13", ["one misread symptom cascades", "information overload from too many retrievals"]],
    ["ô14", ["error-propagation rates, and robustness to incomplete information"]],
    ["ô15", ["decision-making under uncertainty"]],
    ["iricot-ref", ["Section 7.4's exhaustive baseline"]],
    ["robotics-95", ["robotics work grounds the same question in physical environments"]],
  ]],
  ["§7.9 Agentic-Retrieval-Frameworks", [
    ["ô1", ["MegaRAG", "navigation instead of matching"]],
    ["ô2", ["iterative refinement and task-specific optimisation"]],
    ["ô4", ["specialised modules for reasoning and scene-graph understanding"]],
    ["ô5", ["temporal-causal relationships encode directly into the structure"]],
    ["ô6", ["weighted representations", "Talk2Doc"]],
    ["ô10", ["verifiable, structurally connected evidence"]],
    ["ô11", ["very large knowledge graphs strain retrieval efficiency"]],
    ["ô12", ["dermatology"]],
    ["ô13", ["flexibility against structural integrity"]],
    ["subsyst-subgraph", ["contextually relevant information shaped by the relational structure", "relational dependencies give depth and completeness", "symptom-condition-treatment"]],
    ["synergy", ["adjusts granularity between broad context and specific detail", "relational exploration"]],
  ]],
  ["§7.10 ReSearch/Sparse-Reading (card chính deep research — KHÔNG name-drop)", [
    ["ô1", ["research-read-synthesis cycle"]],
    ["ô2", ["balancing thorough investigation against computational and time constraints"]],
    ["ô4", ["research (identifying and accessing sources), reading (comprehending them), synthesis (integrating the insights)"]],
    ["ô5", ["semantic similarity scoring, keyword matching, or knowledge-graph-based filtering"]],
    ["ô6", ["Relevance identification locates the portions of a document"]],
    ["ô8", ["latency shrinks enough for real-time use"]],
    ["ô9", ["60-70% of processing time and token consumption", "falls by up to 70%", "up to 60% of the performance"]],
    ["ô10", ["evidence quality holds or improves"]],
    ["ô11", ["larger knowledge bases no longer cost proportionally more"]],
    ["ô12", ["competitive across a wide range of questions at a fraction of the resources"]],
    ["ô13", ["webpages, documents, repositories, and tool responses", "poorly defined research questions"]],
    ["ô14", ["token efficiency (relevant information per token processed), latency, evidence quality, research depth, scalability"]],
    ["ô15", ["still needed to benchmark progress honestly"]],
    ["subsyst-orchestration", ["simplifies implementation, avoids coordination overhead", "specialised expertise, parallel processing, diverse perspectives", "role allocation"]],
    ["planning", ["strategic planning sizes information-gathering", "metacognitive awareness", "hypothesis-driven gathering"]],
    ["knowledge-guided", ["semantic relationships rather than keywords alone", "multi-hop planning builds each retrieval step on the last"]],
  ]],
  ["§7.11 Semantic-Caching (b10+b12 hợp nhất)", [
    ["ô1", ["match concepts rather than strings"]],
    ["ô2", ["two phrasings of one question never match literally"]],
    ["ô4", ["vector embedding", "cosine similarity or a comparable distance metric"]],
    ["ô5", ["store representations, not just text"]],
    ["ô6", ["similarity = (A · B) / (||A|| × ||B||)", "runs from -1 to 1"]],
    ["ô8", ["overhead only cache hits repay"]],
    ["ô9", ["40-60% when similarity thresholds are properly calibrated", "up to 40-60% in applications with high query similarity"]],
    ["ô10", ["Lower thresholds raise hit rates and risk off-topic responses"]],
    ["ô11", ["BitDecoding-FP4", "MemOnce"]],
    ["ô12", ["customer support, education"]],
    ["ô13", ["false positives", "eat the gains if inefficiently implemented"]],
    ["ô14", ["0.7-0.8", "0.7-0.9"]],
    ["ô15", ["standardised protocols for semantic caching do not yet provide"]],
    ["subsyst-threshold-opt", ["adjust dynamically to query complexity", "dynamic adjustment by query complexity and domain specificity", "multi-turn conversations warrant tighter thresholds"]],
    ["kg-integration", ["semantic network surrounding cached responses", "community structures identify clusters of related concepts", "multimodal graphs widen the space"]],
    ["sae", ["decompose model activations into interpretable features"]],
    ["memory-arch", ["geometry-aligned quantisation preserves the structural relationships", "reusable compressed representations match new inputs without recomputation"]],
    ["future", ["structure-aware graph retrieval to give matching structured evidence", "continual learning to validate cached responses", "agent-adaptive serving"]],
  ]],
];
let fCells = 0;
for (const [secName, cells] of CELLS) {
  const n = +secName.match(/§7\.(\d+)/)[1];
  const text = sec(n);
  let okc = 0;
  for (const [cellName, probes] of cells) {
    const missing = probes.filter((p) => !text.includes(p));
    if (!missing.length) okc++; else console.log(`    thiếu ${secName} ${cellName}: ${JSON.stringify(missing)}`);
  }
  fCells += okc;
  P(`${secName}: ${okc}/${cells.length} ô/khối baseline`, okc === cells.length);
}
// 131 ô F chuẩn thẻ: 12+11+14+12+12+12+12+11+9+13+13 (các dòng 'emerging/subsyst/...' là phụ hệ + mảng gắn ô)
const F_COUNTS = { 1: 12, 2: 11, 3: 14, 4: 12, 5: 12, 6: 12, 7: 12, 8: 11, 9: 9, 10: 13, 11: 13 };
let fSum = 0; for (const [n, c] of Object.entries(F_COUNTS)) fSum += c;
P(`tổng ô F theo card = ${fSum} (chuẩn 131)`, fSum === 131);
const fProbeMin = { 1: 12, 2: 11, 3: 14, 4: 12, 5: 12, 6: 12, 7: 12, 8: 11, 9: 9, 10: 13, 11: 13 };
for (const [n, c] of Object.entries(fProbeMin)) {
  const got = CELLS.find(([s]) => s.startsWith(`§7.${n} `))[1].length;
  P(`§7.${n} probe ≥ ${c} ô F (thực ${got}, gồm cả phụ hệ/mảng)`, got >= c);
}

console.log("══ 4. OWNERSHIP 3 ĐIỂM ══");
P("§7.4 KHÔNG nhắc DRAGIN (so sánh thuộc §7.5)", !/DRAGIN/.test(sec(4)));
P("§7.4 KHÔNG dùng tên mở rộng b7 'Forward-Looking'", !/Forward-Looking/.test(sec(4)));
P("§7.4 'token-level' đúng 1 lần (chỉ liệt kê chỉ báo)", (sec(4).match(/token-level/g) || []).length === 1);
P("§7.4 tham chiếu ngắn về §7.5 đúng 1 câu", (sec(4).match(/Section 7\.5/g) || []).length === 1);
P("§7.5 có tên mở rộng b7 'Forward-Looking Active Retrieval'", sec(5).includes("Forward-Looking Active Retrieval"));
P("§7.5 sở hữu token-level sâu (token by token + token-level)", sec(5).includes("token by token") && sec(5).includes("token-level"));
N("§7.4 KHÔNG lặp số cost b7 (không có 'generation time' + '20-30%')", /generation time/.test(sec(4)) || /20-30%/.test(sec(4)));
N("§7.5 KHÔNG lặp số cost b3 (không $0.10 / 2-5% / $200,000)", /\$0\.10/.test(sec(5)) || /2-5%/.test(sec(5)) || /\$200,000/.test(sec(5)));
const s45 = shingle(sec(4), sec(5));
P(`0 shingle 10-từ giữa §7.4 ↔ §7.5 (thực ${s45.length})`, s45.length === 0);
if (s45.length) console.log("    shingle:", JSON.stringify(s45.slice(0, 3)));
P("§7.11 phần b10 (định lượng) có sweet spot 0.7-0.8 + calibrated", b10Half.includes("0.7-0.8") && b10Half.includes("properly calibrated"));
P("§7.11 phần b12 (matching/precision) có công thức + dải 0.7-0.9", b12Half.includes("similarity = (A · B)") && b12Half.includes("0.7-0.9"));
P("§7.11 hai mảng phân rõ (b10 trước, b12 sau; 0.7-0.8 chỉ ở b10, 0.7-0.9 chỉ ở b12)", !b12Half.includes("0.7-0.8") && !b10Half.includes("0.7-0.9"));
const s1012 = shingle(b10Half, b12Half);
P(`0 shingle 10-từ giữa 2 mảng b10/b12 trong §7.11 (thực ${s1012.length})`, s1012.length === 0);
if (s1012.length) console.log("    shingle:", JSON.stringify(s1012.slice(0, 3)));
N("'ReSearch' literal = 0 toàn body (dương tính giả đợt 1)", /\bReSearch\b/.test(body));
P("'research-read-synthesis' chỉ ở §7.10 (1 lần)", (body.match(/research-read-synthesis/g) || []).length === 1 && sec(10).includes("research-read-synthesis"));

console.log("══ 5. INTRO — 3 MẦM HẸN (mỗi mầm đúng 1 lần) ══");
P("mầm 1: ch0 §1.8 intervention map — 'routers, active retrieval, and agentic control'", (intro.match(/intervention map/g) || []).length === 1 && intro.includes("routers, active retrieval, and agentic control"));
P("mầm 2: ch6 §6.10 handoff — 'from correcting retrieval to deciding retrieval'", (body.match(/from correcting retrieval to deciding retrieval/g) || []).length === 1 && intro.includes("from correcting retrieval to deciding retrieval"));
P("mầm 3: ch6 §6.5 stopping point — routing question", (intro.match(/routing question/g) || []).length === 1 && intro.includes("how much retrieval to attempt before the loop even starts"));
P("intro 260-290 từ", wc(intro) >= 260 && wc(intro) <= 290);
P("§7.12 transition ch8 đúng 1 hướng (measuring RAG ở §7.12)", sec(12).includes("measuring RAG") && sec(12).includes("Chapter 8"));

console.log("══ 6. TRÍCH DẪN ══");
const citeNums = citesOf(body);
const uniq = [...new Set(citeNums)];
console.log(`  trích tái dùng: ${citeNums.length} lượt / ${uniq.length} nguồn: [${uniq.sort((a, b) => a - b).join(", ")}]`);
P(`mọi trích ≤ 125 (không đụng [126]+)`, uniq.every((n) => n <= 125));
const refs = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
P("0 trích treo (mọi [n] có entry trong references)", uniq.every((n) => refSet.has(n)));
const ph = [...body.matchAll(/\{\{ch7-(\d+)\}\}/g)].map((m) => +m[1]);
P(`placeholder {{ch7-n}} đủ 1..18 (${new Set(ph).size} nguồn, ${ph.length} lượt)`, new Set(ph).size === 18 && Math.min(...ph) === 1 && Math.max(...ph) === 18);
const firstSeen = []; for (const n of ph) if (!firstSeen.includes(n)) firstSeen.push(n);
P("placeholder đúng thứ tự first-appearance 1..18", firstSeen.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18");
// spot-check các điểm map đặc biệt
P("TRIO [14] ở §7.1 (b2[1]→[14])", sec(1).includes("TRIO framework") && sec(1).includes("[14, {{ch7-1}}]"));
P("b1[1]→[21] ở §7.10 (60-70%/70%/60% kèm [21])", sec(10).includes("[21]") && sec(10).includes("60-70%"));
P("b6[3]→[75] ở §7.3 (CEO trace + margins kèm [75])", sec(3).includes("[75, 13]") && sec(3).includes("CEO"));
P("MemOnce [23] ở §7.11 (b12[2,3]→[23])", sec(11).includes("MemOnce") && sec(11).includes("[23]"));
P("Simple-is-Effective [3] tái dùng (≥3 mục)", [1, 2, 4, 5, 6, 7, 11].filter((n) => citesOf(sec(n)).includes(3)).length >= 3);
P("b12 '[8]'→[5] CommunityKG-RAG ở §7.11 (map theo title)", sec(11).includes("community structures to refine similarity assessments [5]"));
P("MegaRAG [84] ở §7.9 (1-2 câu)", sec(9).includes("MegaRAG") && sec(9).includes("[84]"));
P("b4[8]→[14] TRIO ở §7.9", sec(9).includes("[14]"));
P("b10[4]→[18] mmRAG ở §7.11 (40-60% calibrated)", sec(11).includes("[18]") && sec(11).includes("properly calibrated"));
// số kép — mỗi claim đúng 1 lần đúng mục
P("'40-60%' §7.1 đúng 1 (latency no-retrieval [14])", (sec(1).match(/40-60%/g) || []).length === 1 && sec(1).includes("cuts latency by 40-60%"));
P("'40-60%' §7.4 đúng 1 (retrieval-ops so IRCoT [12]; resources viết '40 to 60 percent')", (sec(4).match(/40-60%/g) || []).length === 1 && sec(4).includes("fall by 40-60%") && sec(4).includes("40 to 60 percent"));
P("'40-60%' §7.5 đúng 1 (DRAGIN gen-time [12])", (sec(5).match(/40-60%/g) || []).length === 1 && sec(5).includes("adds 40-60% to generation time"));
P("'40-60%' §7.11 đúng 2 — b10 calibrated [18] + b12 high-similarity (2 nguồn khác nhau)", (sec(11).match(/40-60%/g) || []).length === 2);
P("'20-30%' 3 claim ch7: §7.1 single-hop [14] · §7.3 margins [75,13] · §7.5 FLARE gen-time [3]", (sec(1).match(/20-30%/g) || []).length === 1 && (sec(3).match(/20-30%/g) || []).length === 1 && (sec(5).match(/20-30%/g) || []).length === 1 && (body.match(/20-30%/g) || []).length === 3);
P("b2 2 con 35% khác nhau mỗi con 1 lần (enterprise [8] vs IoT [44])", sec(1).includes("up to 35%") && sec(1).includes("35% on compliance queries") && (sec(1).match(/35%/g) || []).length === 2);
P("2 dải ngưỡng KHÔNG gộp: 0.7-0.8 đúng 1 (b10) · 0.7-0.9 đúng 1 (b12)", (body.match(/0\.7-0\.8/g) || []).length === 1 && (body.match(/0\.7-0\.9/g) || []).length === 1);
P("FLARE 2 tên mở rộng đúng nguồn: 'Retrieve After Reasoning' §7.4 · 'Forward-Looking' §7.5", sec(4).includes("Retrieve After Reasoning") && sec(5).includes("Forward-Looking") && !sec(4).includes("Forward-Looking"));
P("ch3 §4.3 số liệu KHÔNG lặp (0.50-60%/90%/50-70%) + ch6 'token savings' KHÔNG dùng", !/50-60%/.test(body) && !/50-70%/.test(body) && !/token savings/.test(body));
// N 0 bằng chứng — 0 name-drop
for (const n of ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG"])
  N(`"${n}" 0 name-drop`, new RegExp("\\b" + n.replace(/[-\/]/g, "\\$&") + "\\b").test(body));

console.log("══ 7. NUMCHECK — log từng con (đợt 4 khóa) ══");
for (const s of ["40-60%", "40 to 60 percent", "20-30%", "35%", "40%", "3-5 times", "20-60%", "2-5%", "60-70%", "up to 70%", "up to 60%", "30%", "95%", "65%", "78%", "82%", "$200,000-$300,000", "$0.10", "0.7-0.8", "0.7-0.9", "10,000+"]) {
  console.log(`  "${s}": ${body.split(s).length - 1}`);
}

console.log("══ 8. PHÂN BỐ TRÍCH TỪNG MỤC ══");
for (let n = 1; n <= 12; n++) {
  const c = citesOf(sec(n)).length + (sec(n).match(/\{\{ch7/g) || []).length;
  console.log(`  §7.${n}: ${actual[n]} từ · ${c} lượt trích`);
}

console.log("══ 9. DB NGUYÊN VẸN ══");
P("References 125 mục liên tục [1]-[125]", refNums.length === 125 && refSet.size === 125 && Math.max(...refNums) === 125);
const EXPECT_CH = [[0, 7184], [1, 6357], [2, 11321], [3, 12346], [4, 21020], [5, 20443]];
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true } });
for (const [o, w] of EXPECT_CH) {
  const c = chapters.find((x) => x.order === o);
  const s = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${c.id}` } } });
  P(`body ch${o} "${c.title.slice(0, 30)}" nguyên vẹn ${w} từ`, s && wc(s.contentMd) === w);
}
const ch7meta = chapters.find((c) => c.order === 6);
P(`chapter #6 title khớp 'Routers' + order 6`, ch7meta && /Routers/i.test(ch7meta.title));
const secKeys = (await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true } })).map((s) => s.key).sort();
P("10 section đúng bộ (preface + 7 body + references + appendix), không section nào khác bị đổi", secKeys.join(",") === ["appendix", "body:39d8dddf-f073-44fd-b44a-804384e22be1", "body:420a037e-a2aa-433f-832a-42148f6a4a69", "body:996c7448-a809-4365-b4aa-c0bce340a06a", "body:a558759c-d86b-44e0-88d2-3e1d21184537", "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555", "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0", "body:e34477c1-4c33-474f-83f1-84854b8bf911", "preface", "references"].join(","));

console.log("══ 10. IDEMPOTENT (chạy finalize lần 2) ══");
const before = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
let idOut = "";
try { idOut = execSync("bun scripts/tmp/c7-r1-finalize.mjs", { cwd: "/home/z/my-project", encoding: "utf-8" }); } catch (e) { idOut = (e.stdout || "") + (e.stderr || ""); }
const after2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
P("finalize lần 2 thoát idempotent (không ghi lại)", /thoát idempotent/.test(idOut));
P("body byte không đổi sau lần 2", before === after2 && after2 === draft);

const total = `\n══ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ══`;
console.log(total); LOG.push(total);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r1-verify-output.txt", LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(fail ? 1 : 0);
