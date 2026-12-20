// ĐỢT 2 CH8 — VERIFY SÂU (21/12/2026): DB (probe md5 — 0 đọc lớn) + cấu trúc + số từ
// + probes 69 ô F 6 hệ theo card (cards-internal ch8) + phụ hệ tầng đoạn + ownership 3 điểm
// (cặp judges §8.4↔§8.5 shingle · golden set 3 ngã · hybrid 3 chỗ) + 3 số đặc thù đúng mục nhà
// + placeholder first-appearance + banned name-drop. Khuôn c7-r1-verify.mjs (nguồn DB = SQL-mgmt
// shim + md5 thay vì Prisma pull — draft byte-identical DB đã chứng minh md5). Xuất c8-r1-verify-output.txt.
import { makeDb } from "./c8-sql-db.mjs";
import crypto from "node:crypto";
import fs from "node:fs";

const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = makeDb(env);
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH8 = "8ebe17e3-843d-40f1-8103-d0a15a8a2774";

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c8-r1-draft.md", "utf-8");
const md5 = (s) => crypto.createHash("md5").update(s, "utf-8").digest("hex");
const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;
let pass = 0, fail = 0;
const LOG = [];
const P = (name, cond) => { const l = `${cond ? "PASS" : "FAIL"} — ${name}`; LOG.push(l); if (cond) { pass++; console.log("  " + l); } else { fail++; console.log("  " + l); } };

// DB state qua probe md5 (egress ~100B ×1)
const snap = JSON.parse(fs.readFileSync("/home/z/my-project/db/book-snapshot.json", "utf-8"));
const refsSnap = snap.sections.find((r) => r.key === "references").contentMd;
const probes = await db.hashRows(BOOK, ["references", `body:${CH8}`]);
const pBody = probes.find((r) => r.key === `body:${CH8}`);
const pRef = probes.find((r) => r.key === "references");
const body = draft; // byte-identical với DB — chứng minh bằng md5 dưới đây

// ── slice từng mục ──
const headIdx = [...body.matchAll(/^## 8\.(\d+) /gm)];
const sec = (n) => { const i = headIdx.findIndex((m) => +m[1] === n); if (i < 0) return "";
  const s = headIdx[i].index + headIdx[i][0].length; const e = i + 1 < headIdx.length ? headIdx[i + 1].index : body.length;
  return body.slice(s, e); };
const intro = headIdx.length ? body.slice(0, headIdx[0].index) : body;
// shingle 10-từ
const grams = (t) => { const w = t.toLowerCase().match(/[a-z0-9$%.,'-]+/g) || []; const s = new Set();
  for (let i = 0; i + 10 <= w.length; i++) s.add(w.slice(i, i + 10).join(" ")); return s; };
const shingle = (a, b) => { const A = grams(a), B = grams(b); const hit = []; for (const g of A) if (B.has(g)) hit.push(g); return hit; };

console.log("══ 1. DB (probe md5 — egress ~100B) ══");
P("body:ch8 tồn tại sau đợt 2 (md5 có dòng)", !!pBody);
P("body:ch8 md5 byte-khớp draft", pBody && pBody.md5 === md5(draft));
P(`body:ch8 ${pBody ? pBody.len : 0} chars (${wc(body)} từ)`, !!pBody && pBody.len === draft.length);
P("references md5 nguyên vẹn == snapshot (đợt 2 không đụng)", pRef && pRef.md5 === md5(refsSnap));
P(`refs ${[...refsSnap.matchAll(/^\[(\d+)\]/gm)].length} mục (143)`, [...refsSnap.matchAll(/^\[(\d+)\]/gm)].length === 143);

console.log("══ 2. TỔNG/SỐ TỪ + CẤU TRÚC ══");
const words = wc(body);
P(`tổng ${words} từ trong band đợt 2 (2.900-3.500)`, words >= 2900 && words <= 3500);
const DESIGN = { 1: [250, 290], 2: [350, 395], 3: [290, 330], 4: [730, 815], 5: [520, 580], 6: [450, 505], 7: [110, 125] };
for (let n = 1; n <= 7; n++) {
  const w = wc(sec(n)) + wc(`8.${n} x`);
  const [lo, hi] = DESIGN[n];
  const inTol = w >= lo * 0.85 && w <= hi * 1.3 + 40; // skeleton giàu nhẹ được — đích cuối do đợt 5-7 giãn theo bảng 2.3
  console.log(`  §8.${n}: ${w} từ (skeleton thiết kế ${lo}-${hi}) ${w >= lo && w <= hi ? "ĐẠT" : inTol ? "OK ±dung sai (skeleton giàu)" : "VƯỢT DUNG SAI"}`);
  P(`§8.${n} ${w} từ trong dung sai`, inTol);
}
P(`intro ${wc(intro)} từ (thiết kế 260-290)`, wc(intro) >= 260 && wc(intro) <= 290);
P("7 heading ## 8.1→8.7 đúng thứ tự", headIdx.map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");
P("intro KHÔNG heading (mở chương văn xuôi)", !/^#{1,6} /m.test(intro.trim()));
P("0 heading ### (chuẩn body sách)", !/^### /m.test(body));
P("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
P("intro đón 3 nhạc §7.12 đúng THỨ TỰ golden→judges→regression",
  intro.indexOf("golden sets and their costs") >= 0 && intro.indexOf("golden sets and their costs") < intro.indexOf("judges and their biases") && intro.indexOf("judges and their biases") < intro.indexOf("regression run as a habit rather than an event"));

console.log("══ 3. PROBES 69 Ô F 6 HỆ (mỗi ô ≥1 baseline — cards-internal ch8) ══");
const has = (secn, ...phr) => phr.every((p) => sec(secn).includes(p));
const CELLS = [
  ["§8.1 Golden-Set-Construction (b6 · 12F)", 1, [
    ["ô1 challenge 3-way pull", "three-way pull", "significant human effort"],
    ["ô2 trade-off representativeness", "query-distribution representativeness for alignment with real-world usage"],
    ["ô4 stratified + active learning", "stratified sampling", "information gain per annotation dollar"],
    ["ô6 power analysis (F*)", "minimum sample that can detect", "effect sizes"],
    ["ô9 annotation cost + ATE", "ultra-high-resolution visual agents", "average treatment effects"],
    ["ô10 reranker power + binary miss", "reranker swaps", "binary correctness against nuanced quality metrics"],
    ["ô11 143,209/125 + enterprise", "143,209 trajectories across 125 configurations", "fail to reflect it"],
    ["ô12 domain complexity", "embedding-similarity matching cannot encode", "different retrieval approaches and verification levels", "entities, relationships, and community contexts"],
    ["ô13 automated-pipeline + adversarial", "guard against propagating errors", "adversarial stress tests"],
    ["ô14 OmniEEG + significance", "OmniEEG-Bench", "minimum samples for significance"],
    ["ô15 behavioral annotation allocation", "behavioral trajectory analysis", "human verification from automatable ones"],
  ]],
  ["§8.2 Specialized-RAG-Metrics (b3 · 10F)", 2, [
    ["ô1 holistic miss + framework đề danh", "one undifferentiated quality", "RAGAS and its kin ARES and TruLens"],
    ["ô2 nuance (F*)", "failure points stay hidden"],
    ["ô4 NLI mechanism", "entailed, contradicted, or neutral"],
    ["ô6 3 định nghĩa metric (F*)", "supported by what was retrieved", "addresses the specific question asked", "actually useful for the query"],
    ["ô10 plausible-unsupported + compensation", "misconception grafted onto sound retrieval", "parametric knowledge masking a retrieval failure"],
    ["ô11 metrics adapt KG", "knowledge graphs change what context looks like"],
    ["ô12 medical paramount + clinical exact", "factual accuracy is paramount", "precise retrieval is essential"],
    ["ô13 3 deviations", "over-penalizes answers requiring reasonable inference", "too strict on multi-part queries", "undervalues background context"],
    ["ô14 dataset domains", "medical literature", "IoT security standards"],
    ["ô15 dataset level (không dựng §8.1)", "enterprise knowledge graphs"],
  ]],
  ["§8.3 DSPy-Compilation (b4 · 12F)", 3, [
    ["ô1 single trainable entity + signatures/teleprompter", "single trainable entity", "teleprompter", "signatures"],
    ["ô2 downstream knowledge", "knowing how each change lands downstream"],
    ["ô3 3 bước compile", "trace execution into a program graph", "update prompts and parameters"],
    ["ô4 predictor-corrector", "predict configurations from heuristics"],
    ["ô6 refine đồng thời + end-to-end metrics (F*)", "iterate until the specified metrics are satisfied", "answer accuracy, retrieval precision, response relevance"],
    ["ô9 chi phí tính toán + mitigate", "every iteration runs the complete pipeline", "parallel evaluation and early stopping"],
    ["ô10 điểm số toàn hệ thống", "scored for the pipeline as a whole"],
    ["ô11 impractical + variance", "impractical for very large pipelines", "significantly different pipelines"],
    ["ô12 interacting components", "slightly less precise retrieval plus a more effective prompt"],
    ["ô13 overfitting 80", "memorizing rather than generalizing", "hundreds or thousands of examples"],
    ["ô14 metric list", "answer accuracy, retrieval precision"],
    ["ô15 golden set = chất liệu compile → §8.1", "defines the target behavior", "Section 8.1"],
  ]],
  ["§8.4 LLM-as-Judge (b1 trục · 13F)", 4, [
    ["ô1 dominant paradigm + self-referential", "dominant paradigm", "self-referential core"],
    ["ô2 lớp đánh giá tiêu chí (F*)", "factual accuracy through coherence to helpfulness"],
    ["ô4 qrels + two-tier hybrid", "reference answers and relevance judgments", "route a subset of cases to human reviewers"],
    ["ô6 rubric (F*)", "rubric of relevance, completeness, timeliness, and personalization"],
    ["ô7 prompt ví dụ negative (F*)", "'Is this answer correct?'"],
    ["ô8 scalability thousands", "thousands of model variations"],
    ["ô9 democratized + data scarcity", "democratizing assessment", "Data scarcity keeps many benchmarks narrow"],
    ["ô10 factual/coding align", "correlate strongly with human judgment", "test-case passing rates"],
    ["ô11 static qrels + moving target", "static snapshots that miss dynamic usage patterns", "moving target"],
    ["ô12 coding measures", "adherence to specified requirements"],
    ["ô13 bias taxonomy", "Privilege separation", "Syntactic over-prioritization", "recency and popularity bias", "tone, empathy, and cultural appropriateness", "surface similarity to the familiar"],
    ["ô14 tool-use + CARTBench dims", "execution results", "complex, ambiguous requests"],
    ["ô15 chuyển tiếp golden set", "Beyond the golden set"],
  ]],
  ["§8.5 Evaluation-Chasm (b2 · 10F)", 5, [
    ["ô1 markedly different", "markedly different results from human assessments"],
    ["ô2 gap widens theo complexity (F*)", "widens significantly as integration spans domains and temporal dimensions"],
    ["ô4 cơ chế surface/output-only", "surface-level coherence and pattern matching", "embedding similarity with reference texts", "output-only evaluation"],
    ["ô6 CAS/SRI/MRS (F*)", "Contextual Appropriateness Score, Semantic Relevance Index, Multi-hop Reasoning Score"],
    ["ô10 human catch + inflated", "factually correct yet contextually inappropriate", "inflating scores"],
    ["ô11 minimal simple + multi-source", "minimal on simple tasks", "inconsistent criteria across sources"],
    ["ô12 domain-dependent KG", "biology, chemistry, organizational structures"],
    ["ô13 vicious + benchmark gap + opacity", "dangerous disconnect between perceived and actual performance", "cannot distinguish factually-correct-but-inappropriate", "systematic bias cannot be identified"],
    ["ô14 surface-metric emphasis + training", "fact-correctness-by-embedding-similarity", "heavy in general language quality"],
    ["ô15 mmRAG dataset human scores", "knowledge-intensive tasks across medicine, law, science, history", "human evaluation scores on multiple criteria"],
  ]],
  ["§8.6 Regression-Testing (b5 · 12F)", 6, [
    ["ô1 silent degradation complaints", "silent quality degradation that surfaces only as user complaints"],
    ["ô2 failure surface + continuous", "widens the failure surface", "demands continuous monitoring, not periodic testing"],
    ["ô4 PSI + control charts + cosine", "token-distribution shift", "statistical process control charts", "cosine similarity distributions"],
    ["ô6 PSI 0.1-0.2 (artifact số)", "0.1-0.2"],
    ["ô8 continuous vs periodic (F*)", "dense monitoring after major changes, sparse in stable periods"],
    ["ô9 monitoring fatigue", "monitoring fatigue"],
    ["ô10 component metrics + mapping", "Precision at k, recall, and mean reciprocal rank", "chunking changes hit recall, reranking changes hit precision at k"],
    ["ô11 accumulate threshold + baseline khó", "accumulates to the threshold where users notice", "calibrating baselines and thresholds against seasonal patterns"],
    ["ô12 P@10 vs MRR", "precision at 10 in some systems, mean reciprocal rank in others"],
    ["ô13 3 tranh luận", "averaging over components", "root cause", "selective human evaluation"],
    ["ô14 KG structural metrics", "connectivity, path lengths, clustering"],
    ["ô15 SWE-CoWork test collections", "SWE-CoWork", "standardized test collections"],
  ]],
];
let cellTotal = 0;
for (const [sysName, secn, cells] of CELLS) {
  let sysPass = 0;
  for (const [cellName, ...phr] of cells) { cellTotal++; if (has(secn, ...phr)) sysPass++; else console.log(`    ★ THIẾU: ${sysName} ${cellName}`); }
  P(`${sysName}: ${sysPass}/${cells.length} ô F có baseline`, sysPass === cells.length);
}

console.log("══ 4. PHỤ HỆ TẦNG ĐOẠN (18 hệ đúng mức nguồn) ══");
const SUB = [
  ["RAGAS 1 lượt @§8.2", (body.match(/RAGAS/g) || []).length === 1],
  ["ARES 1 lượt @§8.2", (body.match(/\bARES\b/g) || []).length === 1],
  ["TruLens 1 lượt @§8.2", (body.match(/TruLens/g) || []).length === 1],
  ["MIPRO tầng đoạn @§8.3 (2-3 câu, có trích)", sec(3).includes("MIPRO") && sec(3).includes("optimize instructions and demonstrations across all modules")],
  ["OmniEEG-Bench @§8.1 (2 câu)", sec(1).includes("OmniEEG-Bench")],
  ["ViRA → vai trò visual agents @§8.1", sec(1).includes("ultra-high-resolution visual agents")],
  ["ATE causal inference @§8.1", sec(1).includes("average treatment effects from economic policy")],
  ["Behavioral trajectories @§8.1 (143,209)", sec(1).includes("143,209 trajectories")],
  ["Dual-Tier card đầy đủ @§8.4 + góc monitoring @§8.6", sec(4).includes("Dual-tier designs") && sec(6).includes("user-experience anomalies")],
  ["CARTBench rubric @§8.4 + góc nuance 1 câu @§8.6", sec(4).includes("CARTBench") && sec(6).includes("complex or ambiguous queries")],
  ["Beyond-the-Leaderboard synthesis @§8.4 (trích, KHÔNG name-drop)", sec(4).includes("coincidentally correct answer")],
  ["LuthorSQL 1 câu attribution @§8.4 (KHÔNG name-drop)", sec(4).includes("democratizing assessment")],
  ["SWE-CoWork @§8.6 (2 câu)", sec(6).includes("SWE-CoWork")],
  ["Evidence-Governed adaptive thresholds @§8.6", sec(6).includes("adaptive thresholds learned from interaction histories")],
  ["Decision Columns @§8.6 (tái dùng [86])", sec(6).includes("decision columns")],
  ["Auditable-Financial schema metrics @§8.6 (tái dùng [125])", sec(6).includes("schema-driven intrinsic quality metrics")],
  ["Clinical Pharmacology domain @§8.2", sec(2).includes("Clinical pharmacology")],
  ["WhoGrades = card chính b1 (privilege separation trục @§8.4)", sec(4).includes("Privilege separation")],
];
for (const [n, c] of SUB) P(n, c);

console.log("══ 5. OWNERSHIP 3 ĐIỂM + 3 SỐ ĐẶC THÙ + SHINGLE ══");
P("OWNERSHIP 1a: cặp judges — 0 shingle 10-từ §8.4↔§8.5", shingle(sec(4), sec(5)).length === 0);
P("OWNERSHIP 1b: training-bias 2 góc KHÁC câu từ (§8.4 style-loop ≠ §8.5 insufficient-context)", sec(4).includes("overrepresented styles rated higher") && sec(5).includes("thin on nuanced contextual assessment"));
P("OWNERSHIP 1c: hybrid — §8.4 SỞ HỮU taxonomy; §8.5 chỉ 1-2 câu (screening+validation); §8.2 chỉ 1 câu", sec(4).includes("division of labor") && sec(5).includes("automated screening with human final validation") && sec(2).includes("Section 8.4 owns that taxonomy"));
P("OWNERSHIP 2: golden set 3 ngã — §8.1 xây dựng; §8.3 tham chiếu ngắn 1 câu; §8.4 chuyển tiếp 1-2 câu", sec(3).includes("The golden set built in Section 8.1") && (body.match(/golden set built in Section 8\.1/g) || []).length === 1);
P("OWNERSHIP 3: 3 số đặc thù đúng MỤC NHÀ — 143,209/125 @§8.1 · 0.1-0.2 @§8.6 · 80 @§8.3",
  sec(1).includes("143,209") && !sec(6).includes("143,209") && !sec(3).includes("143,209") &&
  sec(6).includes("0.1-0.2") && !sec(1).includes("0.1-0.2") && !sec(3).includes("0.1-0.2") &&
  sec(3).includes("80 examples") && !sec(1).includes("80 examples"));
P("hundreds or thousands ĐÚNG 1 lần @§8.3 (b4+b6 chung nguồn [8,3])", (body.match(/hundreds or thousands/g) || []).length === 1 && sec(3).includes("hundreds or thousands"));
P("CẤM bịa: position/verbosity/self-preference bias 0 lượt", !/position bias|verbosity|self-preference/i.test(body));
P("CẤM: pairwise/pointwise 0 lượt", !/pairwise|pointwise/i.test(body));
P("CẤM: 0 số liệu agreement (Krippendorff/Cohen/inter-rater/%-agreement)", !/Krippendorff|Cohen|inter-rater|agreement rate|agreement of \d/i.test(body));
const sh84_85 = shingle(sec(4), sec(5));
if (sh84_85.length) console.log("    ★ shingle: " + sh84_85.slice(0, 3).join(" | "));
const shGolden = shingle(sec(1) + sec(3), sec(4));
P("golden set 3 ngã: 0 shingle §8.1+§8.3 ↔ §8.4", shGolden.length === 0);
const shCross56 = shingle(sec(5), sec(6));
P("§8.5↔§8.6 (cặp kề nhau cụm 3): 0 shingle", shCross56.length === 0);

console.log("══ 6. TRÍCH DẪN + PLACEHOLDER + BANNED ══");
const citesOf = (x) => { const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].replace(/\{\{ch8-\d+\}\}/g, "").trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue; for (const t of g.split(",")) { const n = Number(t.trim()); if (n) out.push(n); } }
  return out; };
const all = citesOf(body);
const uniq = [...new Set(all)];
P(`trích tái dùng 16 nguồn đúng danh sách [3,5,8,12,13,15,17,18,28,37,44,61,65,79,86,125]`, uniq.sort((a, b) => a - b).join(",") === "3,5,8,12,13,15,17,18,28,37,44,61,65,79,86,125");
P("0 trích vượt [143]", Math.max(...uniq) <= 143);
const refSet = new Set([...refsSnap.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]));
P("0 trích treo (mọi số có trong refs)", uniq.every((n) => refSet.has(n)));
const ph = [...body.matchAll(/\{\{ch8-(\d+)\}\}/g)].map((m) => +m[1]);
const first = []; for (const n of ph) if (!first.includes(n)) first.push(n);
P("{{ch8-1..12}} đủ 12 nguồn, first-appearance 1→12 liên tục", first.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12");
console.log("    map nguồn mới cho đợt 3 (first-appearance): {{ch8-1}} ViRA · {{ch8-2}} Behavioral-Trajectories · {{ch8-3}} OmniEEG-Bench · {{ch8-4}} ATE-Causal · {{ch8-5}} ClinPharm · {{ch8-6}} WhoGrades · {{ch8-7}} CARTBench · {{ch8-8}} LuthorSQL · {{ch8-9}} Beyond-the-Leaderboard · {{ch8-10}} Dual-Tier · {{ch8-11}} Evidence-Governed · {{ch8-12}} SWE-CoWork");
const banned = ["Self-RAG", "CoVe", "FLARE", "DRAGIN", "GPTCache", "StructRAG", "Reflexion", "ReSearch", "MemFolder", "MemOnce", "Talk2Doc", "SkinMind", "CommunityKG", "mKG-RAG", "KAPING", "Simple-Is-Effective", "ToG-2.0", "TruthfulRAG", "RouteLLM"];
let nb = 0;
for (const w of banned) { const re = new RegExp(w.replace(/[-/]/g, (c) => "\\" + c).replace(/\s/g, "\\s"), "g"); if ((body.match(re) || []).length) { nb++; console.log("    ★ name-drop cấm: " + w); } }
P(`0/19 name-drop cấm (hệ chương cũ + 8 nguồn chỉ-refs-treo)`, nb === 0);
P("mmRAG chỉ 1 lượt TÊN benchmark dataset @§8.5", (body.match(/mmRAG/g) || []).length === 1 && sec(5).includes("mmRAG"));
P("§8.7: 0 trích + hứa ch9 Security đúng mức", citesOf(sec(7)).length === 0 && sec(7).includes("Chapter 9") && /Adversarial prompts, poisoned knowledge, and unauthorized access/.test(sec(7)));
P("intro: 0 trích", citesOf(intro).length === 0);

console.log("══ 7. CHUYỂN TIẾP + KHỚP KẾ HOẠCH ══");
P("intro khớp đích ~280 (260-290)", wc(intro) >= 260 && wc(intro) <= 290);
P("đối chiếu band skeleton kế hoạch: tổng 2.900-3.500 + công suất 7 mục", words >= 2900 && words <= 3500);
P("§7.12 lời hứa được đón NGUYÊN VĂN 1 lần (intro), không lặp §8.x khác", (body.match(/regression run as a habit rather than an event/g) || []).length === 1);

console.log(`\n══ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ══`);
LOG.push(`\n══ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ══`);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c8-r1-verify-output.txt", LOG.join("\n") + "\n");
console.log("→ c8-r1-verify-output.txt");
if (fail > 0) process.exit(1);
await db.$disconnect();
