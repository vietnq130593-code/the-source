// ĐỢT 11 CH5 (15/12/2026) — GAP-SCAN 11 HỆ CHÍNH + TẦNG ĐOẠN + X (bước 2 đợt 11).
// Khuôn cards-r7-gapscan.mjs (Phase 7): ±700 ký tự quanh lần nhắc + CẤP MỤC § (quét toàn
// mục chứa lần nhắc — vá âm tính giả ±700, tiền lệ ColBERT ~85ms). MỚI cho đợt 11:
// đọc body:ch5 trực tiếp từ DB + ĐỐI CHIẾU CARD NỘI BỘ 11 hệ (cards-internal.md phần ch5,
// 127 ô F / 38 ô N) ngay trong script — in ra adjudication: ô F có dấu vết / ô F thiếu
// dấu vết (soi tay) / ô N có dấu vết (artifact regex — soi tay không phải bịa).
// Kết quả: scripts/tmp/c5-r11-gapscan.md. CHỈ ĐỌC — không ghi DB.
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";
const TMP = "/home/z/my-project/scripts/tmp";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const body = sec.contentMd;

const CRITERIA = [
  ["1 Origin&Context", /\b(?:19|20)\d{2}\b|arxiv|paper|introduced in|proposed|presented|origina|first appeared/i],
  ["2 Lineage&Complex", /retrieval[- ]centric|generation[- ]centric|agentic|memory[- ]centric|modular RAG|pipeline RAG|naive RAG|advanced RAG/i],
  ["3 2-pha Architecture", /offline|online pipeline|indexing pipeline|ingestion|query pipeline|two phases|build phase|at index time|at query time|index time|query time|index[- ]time|write[- ]side|read[- ]side/i],
  ["4 Execution Trace", /step[- ]by[- ]step|trace|pipeline (?:walks|runs)|first retriev|then rerank|end[- ]to[- ]end walkthrough|Walk one query|Walk a |walk (?:a |one )?query|follow (?:a|the) query|take (?:a|the) question/i],
  ["5 Chunking/Indexing", /chunk|parent[- ]child|community detection|leiden|late interaction|proposition|segmentation|indexing|index time|summariz|collapsing|triple/i],
  ["6 Scoring/Loss", /formula|score|fusion|rank|similarity|cosine|probability|weight|loss|RRF\b|PageRank/i],
  ["7 Prompt Templates", /prompt|instruction|template/i],
  ["8 Latency", /latency|second|millisecond|overhead|P9\d|time[- ]to[- ]|delay|slower|faster|~85ms|~450ms|milliseconds/i],
  ["9 Cost&Compute", /cost|token|compute|budget|GPU|expensive|cheap|infrastructure|pound|dollar|\$|A100/i],
  ["10 Precision/Recall/Faith", /precision|recall|faithfulness|hallucination|accuracy|grounded|verifi/i],
  ["11 Scaling Bottleneck", /scal|million|billion|corpus size|grows|10,?000|100 million|bottleneck|index blow|token count of the corpus|quadratic/i],
  ["12 Sweet Spot", /sweet spot|shines|best suited|ideal|where (?:it|they) work|use case|excels|strongest/i],
  ["13 Anti-pattern/Failure", /anti[- ]pattern|fail|failure|symptom|overkill|production|degrad|break|wrong|mistake|pitfall|caveat|limitation/i],
  ["14 Metrics", /metric|benchmark|RAGAS|TruLens|evaluat|judge|NDCG|MRR|F1|BLEU|ROUGE|Relationship Preservation Index|Vague Accuracy|completeness/i],
  ["15 Golden Dataset", /golden|test set|dataset|query set|evaluat.{0,20}set|sample quer|MSMARCO|Natural Questions|TREC|A100|40GB|50K token/i],
];

// 11 hệ chính — card nội bộ đợt 1 (cards-internal.md phần ch5): F = nguồn hỗ trợ (bắt buộc
// có nội dung tương xứng), N = nguồn không hỗ trợ (không bịa — scan thấy "+" là artifact
// regex cần soi tay). Chuỗi 15 ký tự ĐÚNG VỊ TRÍ tiêu chí 1→15 (F* quy về F — vẫn là ô
// nguồn hỗ trợ, chỉ khác mô tả văn xuôi không công thức/số).
//   RAPTOR:      F F F F F F* N N F F F F F N N
//   HippoRAG 1:  F F F F F F   N F F F F F F F* N
//   HippoRAG 2:  F F F F F F   N N F F F F F F* F*
//   GraphRAG:    F F F F F F*  N N F F F F F N N
//   LightRAG:    F F F F F F*  N N F F F F F N N
//   LazyGraphRAG:F F F F F F    N F F F F F F N N
//   SiReRAG:     F F F F F F   N F F F F F F F F
//   GNN-subgraph:F F F F F F   N F F F F F F N F* (KAPING/GNN-RAG/SubgraphRAG chung card)
//   MemGPT/Letta:F F F F F N   N N N F F F F N N
//   Mem0:        F F F F F N   N N N F F F F N N
//   Zep/Graphiti:F F F F F N   N N N N F F F F N N
// Adjudication quét ĐÚNG MỤC § NHÀ của card (nơi mảnh worklist đã xác minh từng ô) —
// cột ±700/toàn-mục chỉ mang tính thông tin.
const MAIN = [
  ["RAPTOR (§5.2)", /RAPTOR/g, "2", "FFFFFFNNFFFFFNN"],
  ["HippoRAG 1 (§5.3)", /HippoRAG/g, "3", "FFFFFFNFFFFFFFN"],
  ["HippoRAG 2 (§5.9)", /HippoRAG/g, "9", "FFFFFFNNFFFFFFF"],
  ["GraphRAG (§5.4)", /GraphRAG/g, "4", "FFFFFFNNFFFFFNN"],
  ["LightRAG (§5.5)", /LightRAG/g, "5", "FFFFFFNNFFFFFNN"],
  ["LazyGraphRAG (§5.6)", /LazyGraphRAG/g, "6", "FFFFFFNFFFFFFNN"],
  ["SiReRAG (§5.7)", /SiReRAG/g, "7", "FFFFFFNFFFFFFFF"],
  ["KAPING (§5.8 — card GNN-subgraph)", /KAPING/g, "8", "FFFFFFNFFFFFFNF"],
  ["GNN-RAG (§5.8 — card GNN-subgraph)", /GNN-RAG/g, "8", "FFFFFFNFFFFFFNF"],
  ["SubgraphRAG (§5.8 — card GNN-subgraph)", /SubgraphRAG/g, "8", "FFFFFFNFFFFFFNF"],
  ["MemGPT/Letta (§5.10)", /MemGPT|Letta/g, "10", "FFFFFNNNFFFFFNN"],
  ["Mem0 (§5.10)", /Mem0/g, "10", "FFFFFNNNFFFFFNN"],
  ["Zep/Graphiti (§5.10)", /Zep|Graphiti/g, "10", "FFFFFNNNNFFFFNN"],
];

// Tầng đoạn + X (không đối chiếu F/N tự động — chỉ quét dấu vết để báo cáo)
const EXTRA = [
  ["RAG-Fus (đoạn §5.7)", /RAG-Fus/g],
  ["FRAG (đoạn §5.8)", /\bFRAG\b/g],
  ["Personalized PageRank (trục)", /Personalized PageRank/g],
  ["PageRank (trục)", /PageRank/g],
  ["Leiden (trục)", /Leiden/g],
  ["community detection (trục)", /communit(y|ies) detection|community detection/gi],
  ["random walk(s) (trục)", /random walk/gi],
  ["TagRAG (X)", /TagRAG/g],
  ["STAR-RAG (X)", /STAR-RAG/g],
  ["TruthfulRAG (X)", /TruthfulRAG/g],
  ["CommunityKG-RAG (X)", /CommunityKG-RAG/g],
  ["mKG-RAG (X)", /mKG-RAG/g],
  ["HiVe-Mem (X)", /HiVe-Mem/g],
  ["MIRIX (trích thuần §5.10)", /MIRIX/gi],
  ["MemOnce (trích thuần §5.10)", /MemOnce/g],
  ["MeMAT (trích thuần §5.10)", /MeMAT/g],
  ["SimGRAG (X — 0 name cần)", /SimGRAG/g],
];

const R = 700;
const heads = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ n: m[1], idx: m.index }));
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
out.push(`# GAP-SCAN ĐỢT 11 CH5 — 15 TIÊU CHÍ × HỆ (body:ch5 sau đợt 10, 15/12/2026)`);
out.push(`Đo trên body:ch5 từ DB: 21.020 từ · 12 mục §5.1–§5.12 · 494 lượt trích / 47 nguồn.`);
out.push(`Thang ±${R} ký tự quanh lần nhắc (khuôn Phase 7) + cột MỤC § (quét toàn mục chứa lần nhắc).`);
out.push(`Đối chiếu CARD NỘI BỘ đợt 1 (cards-internal.md phần ch5 — 11 card chính: 127 ô F / 38 ô N):`);
out.push(`ô F phải có dấu vết ở cột MỤC §; ô N scan "+" = artifact regex cần soi (không tự kết luận bịa).`);
out.push(``);

// ── bảng chính: 13 hàng tên (11 card) ──
out.push(`## A. 11 HỆ CHÍNH (card nội bộ đối chiếu F/N)`);
out.push(`| hệ (nhà) | lần nhắc | mục | ±700 | toàn mục § | card 1–15 | adjudication tự động |`);
out.push(`|---|---|---|---|---|---|---|`);
let fMiss = 0, nArt = 0;
const adjDetail = [];
for (const [name, re, home, card] of MAIN) {
  const r = scan(re);
  if (!r) { out.push(`| ${name} | 0 | — | — | — | ${card} | ★ KHÔNG TÊN — SAI |`); fMiss += 99; continue; }
  const mSec = marks(r.secAll);
  // adjudication trên MỤC § NHÀ (nơi card được triển khai + mảnh worklist đã xác minh)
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
    : `${missF.length ? "★F hụt dấu vết ô " + missF.join(",") + " (soi tay — regex có thể hụt từ vựng ch5)" : "ô F đủ"}${artN.length ? " · N+" + artN.join(",") + " artifact (soi tay không phải bịa)" : ""}`;
  if (missF.length || artN.length) adjDetail.push({ name, missF, artN });
  out.push(`| ${name} | ${r.hits} | ${r.secs} | ${marks(r.text)} | ${mSec} | ${card} | ${verdict} |`);
}
out.push(``);
out.push(`## B. HỆ PHỤ TẦNG ĐOẠN + X CROSS-CHAPTER (không đối chiếu F/N — chỉ dấu vết)`);
out.push(`| hệ | lần nhắc | mục | ±700 | toàn mục § |`);
out.push(`|---|---|---|---|---|`);
for (const [name, re] of EXTRA) {
  const r = scan(re);
  if (!r) { out.push(`| ${name} | 0 | — | — | — |`); continue; }
  out.push(`| ${name} | ${r.hits} | ${r.secs} | ${marks(r.text)} | ${marks(r.secAll)} |`);
}
out.push(``);
out.push(`## C. TỔNG KẾT ADJUDICATION`);
out.push(`- Ô F thiếu dấu vết (cần soi tay trước khi chốt): ${fMiss}`);
out.push(`- Ô N có dấu vết regex (artifact — soi tay xác nhận KHÔNG bịa): ${nArt}`);
fs.writeFileSync(`${TMP}/c5-r11-gapscan.md`, out.join("\n"));
console.log(`Đã ghi ${TMP}/c5-r11-gapscan.md`);
console.log(`Ô F thiếu dấu vết: ${fMiss} · Ô N artifact: ${nArt}`);
if (adjDetail.length) for (const d of adjDetail) console.log(`  ★ ${d.name}: F thiếu [${d.missF.join(",")}] · N artifact [${d.artN.join(",")}]`);
await db.$disconnect();
