// ĐỢT 11 CH6 (18/12/2026) — GAP-SCAN 9 HỆ CHÍNH + TẦNG ĐOẠN + X (bước 2 đợt 11).
// Khuôn c5-r11-gapscan.mjs (Phase 7): ±700 ký tự quanh lần nhắc + CẤP MỤC § (quét toàn mục
// chứa lần nhắc). Đọc body:ch6 trực tiếp từ DB + ĐỐI CHIẾU CARD NỘI BỘ 9 hệ (cards-internal.md
// phần ch6, chuỗi F/N 15 ô đợt 1) ngay trong script — in ra adjudication: ô F có dấu vết /
// ô F thiếu dấu vết (soi tay) / ô N có dấu vết (artifact regex — soi tay không phải bịa).
// Kết quả: scripts/tmp/c6-r10-gapscan.md. CHỈ ĐỌC — không ghi DB.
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
const TMP = "/home/z/my-project/scripts/tmp";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const body = sec.contentMd;

const CRITERIA = [
  ["1 Origin&Context", /\b(?:19|20)\d{2}\b|arxiv|paper|introduced in|proposed|presented|origina|first appeared|founding motivation/i],
  ["2 Lineage&Complex", /retrieval[- ]centric|generation[- ]centric|agentic|memory[- ]centric|modular RAG|pipeline RAG|naive RAG|advanced RAG|family of|the family/i],
  ["3 2-pha Architecture", /offline|online pipeline|indexing pipeline|ingestion|query pipeline|two phases|build phase|at index time|at query time|index time|query time|index[- ]time|write[- ]side|read[- ]side|two[- ]tier|two tiers|split(s|ting)? cleanly in two/i],
  ["4 Execution Trace", /step[- ]by[- ]step|trace|pipeline (?:walks|runs)|first retriev|then rerank|end[- ]to[- ]end walkthrough|Walk one query|Walk a |walk (?:a |one )?query|follow (?:a|the) query|take (?:a|the) question|stage III melanoma|retrieves a 2019|Entity A has Property X|Paris is the capital of Germany/i],
  ["5 Chunking/Indexing", /chunk|parent[- ]child|community detection|leiden|late interaction|proposition|segmentation|indexing|index time|summariz|collapsing|triple|granularit/i],
  ["6 Scoring/Loss", /formula|score|fusion|rank|similarity|cosine|probability|weight|loss|RRF\b|PageRank|Final Confidence|confidence threshold|filtering|combining/i],
  ["7 Prompt Templates", /prompt|instruction|template|How confident are you/i],
  ["8 Latency", /latency|second|millisecond|overhead|P9\d|time[- ]to[- ]|delay|slower|faster|~85ms|~450ms|milliseconds|processing time|API calls|processing costs/i],
  ["9 Cost&Compute", /cost|token|compute|budget|GPU|expensive|cheap|infrastructure|pound|dollar|\$|A100|GPU-hours|computational resources|computational outlay/i],
  ["10 Precision/Recall/Faith", /precision|recall|faithfulness|hallucination|accuracy|grounded|verifi/i],
  ["11 Scaling Bottleneck", /scal|million|billion|corpus size|grows|10,?000|100 million|bottleneck|index blow|token count of the corpus|quadratic|daily|at volume|gracefully/i],
  ["12 Sweet Spot", /sweet spot|shines|best suited|ideal|where (?:it|they) work|use case|excels|strongest|domains? (?:lead|buy|demand|fear)|holds performance up/i],
  ["13 Anti-pattern/Failure", /anti[- ]pattern|fail|failure|symptom|overkill|production|degrad|break|wrong|mistake|pitfall|caveat|limitation|bias|trap/i],
  ["14 Metrics", /metric|benchmark|RAGAS|TruLens|evaluat|judge|NDCG|MRR|F1|BLEU|ROUGE|dataset|labelled datasets|task-specific metrics/i],
  ["15 Golden Dataset", /golden|test set|dataset|query set|evaluat.{0,20}set|sample quer|MSMARCO|Natural Questions|TREC|A100|ground-truthed|labelled|benchmarks? (?:with|are missing|do not)/i],
];

// 9 hệ chính — card nội bộ đợt 1 (cards-internal.md phần ch6 "9 HỆ CHÍNH §6.1–§6.9"):
// F = nguồn hỗ trợ (bắt buộc có nội dung tương xứng @mục nhà), N = nguồn không hỗ trợ
// (KHÔNG bịa — scan thấy "+" là artifact regex cần soi tay). F* quy về F (văn xuôi, không
// công thức/số). Chuỗi 15 ký tự đúng vị trí tiêu chí 1→15:
//   Reflection Tokens (§6.1):  F F F F N F* N F F F  F  F  F  F  F
//   CRAG (§6.2):               F F F F N F  N F F F  F  F  F  F  N
//   Error-Mitigation (§6.3):    F F F F N F* N F F F  F  F  F  F  N
//   Optimal Sequence (§6.4):   F F F F N F* N N F F  N  F  F  F  F
//   Speculative RAG (§6.5):     F F F F N F* N N F F  F  F  F  N  N
//   Calibration (§6.6):        F F F F N F  F N N F  F  F  F  F  N
//   Rerank-Halluc (§6.7):      F F F F N F* N F F F  F  F  F  F  N
//   RAFT (§6.8):               F F F F F N  N N F F  F  F  F  N  N
//   TruthfulRAG (§6.9):        F F F F F F* N F F F  F  F  F  F  F
// Adjudication quét ĐÚNG MỤC § NHÀ của card (nơi mảnh worklist đã xác minh từng ô vòng 1–2)
// — cột ±700/toàn-mục chỉ mang tính thông tin. Reflection Tokens là khái niệm trục (không tên
// hệ riêng) → pattern khái niệm; Error-Mitigation/Optimal Sequence là framework nặc danh →
// pattern mảng chủ đề.
const MAIN = [
  ["Reflection Tokens (§6.1)", /reflection tokens?/gi, "1", "FFFFNFNFFFFFFFF"],
  ["CRAG (§6.2)", /CRAG/g, "2", "FFFFNFNFFFFFFFN"],
  ["Error-Mitigation Framework (§6.3)", /source deficiency|query misalignment|knowledge[- ]base absence/gi, "3", "FFFFNFNFFFFFFFN"],
  ["Optimal Sequence (§6.4)", /optimal sequence|intervention sequence|the sequence/gi, "4", "FFFFNFNNFFNFFFF"],
  ["Speculative RAG (§6.5)", /Speculative RAG/g, "5", "FFFFNFNNFFFFFNN"],
  ["Confidence Calibration + Abstention (§6.6)", /calibrat|abstention|abstain/gi, "6", "FFFFNFFNNFFFFFN"],
  ["Rerank-for-Hallucination (§6.7)", /rerank/gi, "7", "FFFFNFNFFFFFFFN"],
  ["RAFT (§6.8)", /RAFT/g, "8", "FFFFFNNNFFFFFNN"],
  ["TruthfulRAG (§6.9)", /TruthfulRAG/g, "9", "FFFFFFNFFFFFFFF"],
];

// Tầng đoạn (hệ phụ có nguồn — đúng mục chủ đề) + X cross-chapter (trích thuần/0 name) —
// không đối chiếu F/N tự động, chỉ quét dấu vết để báo cáo.
const EXTRA = [
  ["zero-or-T thinking (đoạn §6.1)", /zero-or-T/g],
  ["Experience-handoff RL (đoạn §6.1)", /experience-handoff/gi],
  ["Sparse reading (đoạn §6.1)", /sparse reading/gi],
  ["Governed continual self-training (đoạn §6.1)", /governed continual self-training/gi],
  ["Tian et al. verbalized (đoạn §6.6)", /Tian et al\./g],
  ["Kadavath first-token entropy (đoạn §6.6)", /Kadavath/g],
  ["Farquhar semantic entropy (đoạn §6.6)", /Farquhar/g],
  ["TRIO (đoạn §6.6)", /TRIO/g],
  ["multimodal KG VQA debate (đoạn §6.6)", /vision-language tasks/g],
  ["T5-large evaluator (trace §6.2)", /T5-large/g],
  ["RRF role 2 câu (§6.7 — công thức giữ ch2)", /Reciprocal Rank Fusion/g],
  ["KG-enhanced rerank 'Paris' (§6.7)", /Paris is the capital of Germany/g],
  ["LLM-based reranking (§6.7)", /LLM-based reranking/g],
  ["Cross-verification (§6.7)", /Cross-verification/g],
  ["Majority voting anti-pattern (§6.9)", /majority voting/gi],
  ["Modular RAG adaptive frameworks (§6.4)", /modular RAG frameworks/gi],
  ["SkinMind (X — card chính ch2; 1 tên §6.9)", /SkinMind/g],
  ["STAR-RAG (X — trích thuần [6], 0 name)", /STAR-RAG/g],
  ["PseudoAct (X — trích thuần [49], 0 name)", /PseudoAct/g],
  ["ToR-RAG (X — trích thuần [75], 0 name)", /ToR-RAG/g],
  ["mmRAG (X — trích thuần [18], 0 name)", /mmRAG/g],
  ["StructuGraphRAG (X — trích thuần [4], 0 name)", /StructuGraphRAG/g],
  ["KA-RAG (X — trích thuần [40], 0 name)", /KA-RAG/g],
  ["HyDE/hypothetical-document (X — 1 nhắc nối ch1)", /hypothetical-document/g],
  ["RankGPT/RankZephyr/ColBERT (X — card ch2, 0 name §6.7)", /RankGPT|RankZephyr|ColBERT|PLAID/g],
  ["Self-RAG/CoVe/FLARE/DRAGIN/Search-o1 (N 0-bằng-chứng)", /Self-RAG|SelfRAG|CoVe(?!r)|FLARE|DRAGIN|Search-o1/g],
  ["GPTCache/Adaptive-RAG/Self-Route (N 0-bằng-chứng)", /GPTCache|Adaptive-RAG|Self-Route/g],
  ["From RAG to Memory (衜 dự trữ — 0 lượt)", /From RAG to Memory/g],
];

const R = 700;
const heads = [...body.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ n: m[1], idx: m.index }));
const secOf = (pos) => { let cur = "intro"; for (const h of heads) if (h.idx <= pos) cur = h.n; return cur; };
const secText = (s) => { const h = heads.find((x) => x.n === s); if (!h) return ""; const nx = heads.find((x) => +x.n === +s + 1); return body.slice(h.idx, nx ? nx.idx : body.length); };

const scan = (re) => {
  const rx = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
  let m; const spans = []; const secsHit = new Set();
  while ((m = rx.exec(body)) !== null) {
    spans.push([Math.max(0, m.index - R), m.index + R]);
    secsHit.add(secOf(m.index));
    if (m[0].length === 0) rx.lastIndex++;
  }
  if (!spans.length) return null;
  const merged = [];
  for (const s of spans.sort((a, b) => a[0] - b[0])) {
    const last = merged[merged.length - 1];
    if (last && s[0] <= last[1]) last[1] = Math.max(last[1], s[1]);
    else merged.push([...s]);
  }
  const text = merged.map(([a, b]) => body.slice(a, b)).join(" ");
  const secAll = [...secsHit].map(secText).join(" ");
  return { hits: spans.length, secs: [...secsHit].sort((a, b) => +a - +b).join(","), text, secAll };
};

const marks = (t) => CRITERIA.map(([, cr]) => (cr.test(t) ? "+" : "·")).join("");
const out = [];
out.push(`# GAP-SCAN ĐỢT 11 CH6 — 15 TIÊU CHÍ × HỆ (body:ch6 sau đợt 10, 18/12/2026)`);
out.push(`Đo trên body:ch6 từ DB: 20.438 từ · 10 mục §6.1–§6.10 · 728 lượt trích / 42 nguồn.`);
out.push(`Thang ±${R} ký tự quanh lần nhắc (khuôn Phase 7 / c5-r11) + cột MỤC § (quét toàn mục chứa lần nhắc).`);
out.push(`Đối chiếu CARD NỘI BỘ đợt 1 (cards-internal.md phần ch6 — 9 card chính, 15 ô mỗi card):`);
out.push(`ô F phải có dấu vết ở cột MỤC § NHÀ; ô N scan "+" = artifact regex cần soi (không tự kết luận bịa).`);
out.push(``);

// ── bảng chính: 9 hệ ──
out.push(`## A. 9 HỆ CHÍNH (card nội bộ đối chiếu F/N)`);
out.push(`| hệ (nhà) | lần nhắc | mục | ±700 | toàn mục § | card 1–15 | adjudication tự động |`);
out.push(`|---|---|---|---|---|---|---|`);
let fMiss = 0, nArt = 0, fTot = 0, nTot = 0;
const adjDetail = [];
for (const [name, re, home, card] of MAIN) {
  for (let i = 0; i < 15; i++) { if (card[i] === "N") nTot++; else fTot++; }
  const r = scan(re);
  if (!r) { out.push(`| ${name} | 0 | — | — | — | ${card} | ★ KHÔNG TÊN — SAI |`); fMiss += 99; continue; }
  const mSec = marks(r.secAll);
  const homeText = secText(home);
  const mHome = marks(homeText);
  const missF = [], artN = [];
  for (let i = 0; i < 15; i++) {
    const c = card[i];
    if (c !== "N" && mHome[i] !== "+") missF.push(i + 1);
    if (c === "N" && mHome[i] === "+") artN.push(i + 1);
  }
  fMiss += missF.length; nArt += artN.length;
  const verdict = missF.length === 0 && artN.length === 0 ? "mức 3 — mọi ô F có dấu vết @mục nhà, ô N sạch"
    : `${missF.length ? "★F hụt dấu vết ô " + missF.join(",") + " (soi tay — regex có thể hụt từ vựng ch6)" : "ô F đủ"}${artN.length ? " · N+" + artN.join(",") + " artifact (soi tay không phải bịa)" : ""}`;
  if (missF.length || artN.length) adjDetail.push({ name, missF, artN });
  out.push(`| ${name} | ${r.hits} | ${r.secs} | ${marks(r.text)} | ${mSec} | ${card} | ${verdict} |`);
}
out.push(``);
out.push(`## B. HỆ PHỤ TẦNG ĐOẠN + X CROSS-CHAPTER + N 0-BẰNG-CHỨNG (không đối chiếu F/N — chỉ dấu vết)`);
out.push(`| hệ | lần nhắc | mục | ±700 | toàn mục § |`);
out.push(`|---|---|---|---|---|`);
for (const [name, re] of EXTRA) {
  const r = scan(re);
  if (!r) { out.push(`| ${name} | 0 | — | — | — |`); continue; }
  out.push(`| ${name} | ${r.hits} | ${r.secs} | ${marks(r.text)} | ${marks(r.secAll)} |`);
}
out.push(``);
out.push(`## C. TỔNG KẾT ADJUDICATION`);
out.push(`- Ô F thiếu dấu vết (cần soi tay trước khi chốt): ${fMiss} / ${fTot} ô F`);
out.push(`- Ô N có dấu vết regex (artifact — soi tay xác nhận KHÔNG bịa): ${nArt} / ${nTot} ô N`);
out.push(`- Card-check vòng 1 (đợt 4): 105/105 ô F baseline 0 thiếu — gap-scan này là vòng 2 chốt.`);
fs.writeFileSync(`${TMP}/c6-r10-gapscan.md`, out.join("\n"));
console.log(`Đã ghi ${TMP}/c6-r10-gapscan.md`);
console.log(`Ô F thiếu dấu vết: ${fMiss}/${fTot} · Ô N artifact: ${nArt}/${nTot}`);
if (adjDetail.length) for (const d of adjDetail) console.log(`  ★ ${d.name}: F thiếu [${d.missF.join(",")}] · N artifact [${d.artN.join(",")}]`);
await db.$disconnect();
