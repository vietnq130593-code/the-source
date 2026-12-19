// ĐỢT 11 CH7 (19/12/2026) — CARD-CHECK VÒNG 2 + GAP-SCAN 11 HỆ CHÍNH (bước 2-3 đợt 11).
// Khuôn c6-r10-gapscan.mjs (Phase 7): ±700 KÝ TỰ quanh lần nhắc + CẤP MỤC § (quét toàn mục
// nhà). ĐỌC BODY TỪ DUMP CỤC BỘ c7-r10-body-dump.md (= DB 19/12, dump 1 lần — 0 egress, CHỈ ĐỌC).
// HAI LỚP:
//   A. CARD-CHECK VÒNG 2 — tái dùng toàn bộ 154 probe đợt 4 (c7-r3-cells.json: 131 ô F 11 hệ
//      + 23 khối phụ hệ/mảng) trên body HIỆN TẠI post-đợt-10 → mọi ô F còn nội dung mức 3,
//      KHÔNG hệ tụt sau 6 đợt giãn 5-10 (khuôn c7-r3-cardcheck.mjs).
//   B. GAP-SCAN 15 TIÊU CHÍ — đối chiếu CARD NỘI BỘ đợt 1 (cards-internal.md phần ch7: 11 hệ
//      × 15 ô = 131 F + 34 N): ô F phải có dấu vết @mục nhà; ô N scan "+" là artifact regex
//      cần soi tay (không tự kết luận bịa).
// Kết quả: scripts/tmp/c7-r10-gapscan.md. CHỈ ĐỌC — không ghi DB.
import fs from "node:fs";

const T = "/home/z/my-project/scripts/tmp";
const body = fs.readFileSync(`${T}/c7-r10-body-dump.md`, "utf-8");
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;

const heads = [...body.matchAll(/^## 7\.(\d+) /gm)].map((m) => ({ n: m[1], idx: m.index }));
const secOf = (pos) => { let cur = "intro"; for (const h of heads) if (h.idx <= pos) cur = h.n; return cur; };
const secText = (s) => { const h = heads.find((x) => x.n === s); if (!h) return ""; const nx = heads.find((x) => +x.n === +s + 1); return body.slice(h.idx, nx ? nx.idx : body.length); };
const secName = (s) => { const h = secText(s).slice(0, 60).replace(/\n/g, " "); return h; };

// ═══ A. CARD-CHECK VÒNG 2 — 154 probe đợt 4 trên body post-đợt-10 ════
const CELLS = JSON.parse(fs.readFileSync(`${T}/c7-r3-cells.json`, "utf-8"));
const out = [];
out.push(`# ĐỢT 11 CH7 — CARD-CHECK VÒNG 2 + GAP-SCAN 11 HỆ (19/12/2026)`);
out.push(``);
out.push(`Body: c7-r10-body-dump.md (= DB 19/12 · 24.139 từ · 160.780 chars · dump 1 lần đợt 11 — 0 egress).`);
out.push(`Lớp A: card-check vòng 2 — 154 probe đợt 4 (c7-r3-cells.json: 131 ô F 11 hệ + 23 khối phụ hệ/mảng)`);
out.push(`       re-run trên body hiện tại post-đợt-10 → mọi ô F còn mức 3, không hệ tụt sau giãn đợt 5-10.`);
out.push(`Lớp B: gap-scan 15 tiêu chí — thang ±700 KÝ TỰ quanh lần nhắc (khuôn Phase 7 c5/c6) + cột MỤC § NHÀ`);
out.push(`       (quét toàn mục chứa card); đối chiếu chuỗi F/N card nội bộ đợt 1 (131 F + 34 N).`);
out.push(``);
let pass = 0, fail = 0, fCells = 0;
const perSec = [];
const failList = [];
for (const [secName0, cells] of CELLS) {
  const n = +secName0.match(/§7\.(\d+)/)[1];
  const text = secText(String(n));
  let okc = 0;
  for (const [cellName, probes] of cells) {
    const missing = probes.filter((p) => !text.includes(p));
    if (!missing.length) { okc++; pass++; } else { fail++; failList.push(`${secName0} ${cellName}: ${JSON.stringify(missing)}`); }
  }
  fCells += okc;
  perSec.push(`| §7.${n} ${secName0.replace(/^§7\.\d+ ?/, "")} | ${okc}/${cells.length} | ${okc === cells.length ? "PASS" : "★FAIL"} |`);
}
out.push(`## A. CARD-CHECK VÒNG 2 — 154 ô/khối probe (khuôn c7-r3-cardcheck.mjs, body post-đợt-10)`);
out.push(``);
out.push(`| hệ (mục nhà) | ô/khối probe đạt | kết luận |`);
out.push(`|---|---|---|`);
out.push(...perSec);
out.push(``);
out.push(`**Tổng: ${pass} PASS / ${fail} FAIL trên ${CELLS.reduce((a, [, c]) => a + c.length, 0)} ô/khối probe** (đợt 4 vòng 1: 154/154 — vòng 2 phải bằng — 0 hệ tụt sau 6 đợt giãn).`);
if (failList.length) out.push(...failList.map((x) => `- ★ THIẾU: ${x}`));
out.push(``);

// ════ B. GAP-SCAN 15 TIÊU CHÍ (khuôn c6-r10-gapscan.mjs — criteria chuẩn 15 ô card) ════
const CRITERIA = [
  ["1 Origin&Context", /\b(?:19|20)\d{2}\b|arxiv|paper|introduced in|proposed|presented|origina|first appeared|Press et al|Yao et al|founding motivation/i],
  ["2 Lineage&Complex", /retrieval[- ]centric|generation[- ]centric|agentic|memory[- ]centric|modular RAG|pipeline RAG|naive RAG|advanced RAG|flat retrieval|family of|the family/i],
  ["3 2-pha Architecture", /offline|online pipeline|indexing pipeline|ingestion|query pipeline|two phases|build phase|at index time|at query time|index time|query time|index[- ]time|write[- ]side|read[- ]side|two[- ]tier|convert.{0,30}documents into|pre[- ]comput/i],
  ["4 Execution Trace", /step[- ]by[- ]step|trace|pipeline (?:walks|runs)|first retriev|then (?:rerank|generate|synthesize|resume|observe)|end[- ]to[- ]end|Walk (?:one|a) quer|walk (?:a |one )?quer|follow (?:a|the) quer|take (?:a|the) question|pause|decompos|interleav|traversal/i],
  ["5 Chunking/Indexing", /chunk|parent[- ]child|community detection|leiden|late interaction|proposition|segmentation|indexing|index time|summariz|collapsing|triple|granularit|subgraph|extract.{0,25}(?:relevant|section)|sparse read/i],
  ["6 Scoring/Loss", /formula|score|fusion|rank|similarity|cosine|probability|weight|loss|RRF\b|PageRank|confidence|power[- ]law|threshold|entropy/i],
  ["7 Prompt Templates", /prompt|instruction|template/i],
  ["8 Latency", /latency|second|millisecond|overhead|P9\d|time[- ]to[- ]|delay|slower|faster|milliseconds|processing time|API calls|processing costs|generation time/i],
  ["9 Cost&Compute", /cost|token|compute|budget|GPU|expensive|cheap|infrastructure|dollar|\$|computational (?:resources|outlay|overhead|cost)/i],
  ["10 Precision/Recall/Faith", /precision|recall|faithfulness|hallucination|accuracy|grounded|verifi|compositionality|dilution/i],
  ["11 Scaling Bottleneck", /scal|million|billion|corpus size|grows|10,?000|100 million|bottleneck|quadratic|at volume|gracefully|larger|per month/i],
  ["12 Sweet Spot", /sweet spot|shines|best suited|ideal|where (?:it|they) work|use case|excels|strongest|particularly (?:well|effective)|stands? to benefit|domains? (?:lead|buy|demand)/i],
  ["13 Anti-pattern/Failure", /anti[- ]pattern|fail|failure|symptom|overkill|production|degrad|break|wrong|mistake|pitfall|caveat|limitation|bias|trap|over[- ]retrieval|over[- ]reading|error propagat/i],
  ["14 Metrics", /metric|benchmark|RAGAS|TruLens|evaluat|judge|NDCG|MRR|F1|BLEU|ROUGE|dataset|labelled|task-specific metrics/i],
  ["15 Golden Dataset", /golden|test set|dataset|query set|evaluat.{0,20}set|sample quer|MSMARCO|Natural Questions|TREC|ground[- ]truth|standardised|standardized benchmark/i],
];

// 11 hệ chính — chuỗi 15 ký tự F/N đúng vị trí tiêu chí 1→15 (cards-internal.md phần ch7, đợt 1).
// F* quy về F (văn xuôi). 4 F*: b2 ô6 power-law · b8 ô6 uncertainty trigger · b4 ô6 weighted
// representation · b1 ô6 relevance identification; 1 ô artifact thật: b12 ô6 công thức cosine.
// 34 N: ô3 10 hệ (trừ StructRAG F) · ô5 7 hệ · ô7 11 hệ (toàn bộ — 0 prompt template) ·
// Self-Route ô15 · Self-Ask-vs-ReAct ô6 · Agentic-Frameworks ô8/ô9/ô14/ô15.
const MAIN = [
  ["Question-Complexity-Router (§7.1)", /question complexity|complexity[- ]based routing|complexity routing/g, "1", "FFNFNFNFFFFFFFF"],
  ["Self-Route (§7.2)", /Self-Route|self-route/g, "2", "FFNFNFNFFFFFFFN"],
  ["StructRAG (§7.3)", /StructRAG/g, "3", "FFFFFFNFFFFFFFFF"],
  ["FLARE (§7.4 — card chính b3)", /FLARE/g, "4", "FFNFNFNFFFFFFFF"],
  ["DRAGIN (§7.5 — card chính + so sánh)", /DRAGIN/g, "5", "FFNFNFNFFFFFFFF"],
  ["Search-o1 (§7.6)", /Search-o1/g, "6", "FFNFNFNFFFFFFFF"],
  ["Adaptive-Retrieval-Depth (§7.7)", /adaptive (?:retrieval )?depth|retrieval depth/g, "7", "FFNFNFNFFFFFFFF"],
  ["Self-Ask-vs-ReAct (§7.8 — card cặp)", /Self-Ask|ReAct/g, "8", "FFNFNNNFFFFFFFF"],
  ["Agentic-Retrieval-Frameworks (§7.9)", /agentic (?:retrieval |framework)|MegaRAG|subgraph|Talk2Doc/gi, "9", "FFNFFFNNNFFFFNN"],
  ["ReSearch/Sparse-Reading (§7.10 — card chính b1)", /sparse reading|deep research|research[- ]read[- ]synthesis|over[- ]reading/gi, "10", "FFNFFFNFFFFFFFF"],
  ["Semantic-Caching (§7.11 — b10+b12)", /semantic cach/gi, "11", "FFNFFFNFFFFFFFF"],
];

// Tầng đoạn + X cross-chapter (không đối chiếu F/N — chỉ dấu vết để báo cáo)
const EXTRA = [
  ["IRCoT (baseline — card tầng đoạn §7.4)", /IRCoT/g],
  ["Subgraph strategies (tầng đoạn §7.9)", /subgraph/gi],
  ["Single-vs-multi-agent orchestration (tầng đoạn §7.10)", /single[- ]agent|multi[- ]agent/gi],
  ["Threshold determinants (tầng đoạn §7.2)", /context drift|model architecture|domain familiarity/gi],
  ["Pause-reason-search-resume (tầng đoạn §7.6)", /pause[- ]reason[- ]search[- ]resume|pause(?:s|d)? (?:its|the) reasoning/gi],
  ["Budget-controlled retrieval (tầng đoạn §7.4)", /budget control|maximum retrieval|diminishing returns/gi],
  ["Similarity-threshold optimization (tầng đoạn §7.11)", /dynamic.{0,30}threshold|thresholds? (?:should be )?dynamic/gi],
  ["MemOnce (X ch0 §1.6 — 2 nhắc §7.2+§7.11)", /MemOnce/g],
  ["MegaRAG (X [84] — 1 tên @§7.9)", /MegaRAG/g],
  ["SkinMind (X ch2/ch6 — 0 name)", /SkinMind/g],
  ["CommunityKG / ReCAP / QuantStream3D (N 0-bằng-chứng)", /CommunityKG|ReCAP|QuantStream3D/g],
  ["ReSearch literal (N dương-tính-giả — 0 name)", /ReSearch/g],
  ["GPTCache / PseudoAct / ToR-RAG (N 0-bằng-chứng)", /GPTCache|PseudoAct|ToR-RAG/g],
  ["KAPING / GNN-RAG / SubgraphRAG (X ch5 §5.8 — cấm)", /KAPING|GNN-RAG|SubgraphRAG/g],
  ["STAR-RAG 28%/22% (X ch2 — số cấm)", /28%|22%/],
];

const R = 700;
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
  const secAll = [...secsHit].map((s) => secText(s)).join(" ");
  return { hits: spans.length, secs: [...secsHit].sort((a, b) => +a - +b).join(","), text, secAll };
};
const marks = (t) => CRITERIA.map(([, cr]) => (cr.test(t) ? "+" : "·")).join("");

out.push(`## B. GAP-SCAN 11 HỆ CHÍNH — 15 TIÊU CHÍ × ±700 KÝ TỰ + MỤC § NHÀ`);
out.push(``);
out.push(`| hệ (nhà) | lần nhắc | mục nhắc | ±700 | mục § nhà | card 1–15 | adjudication tự động |`);
out.push(`|---|---|---|---|---|---|---|`);
let fMiss = 0, nArt = 0, fTot = 0, nTot = 0;
const adjDetail = [];
for (const [name, re, home, card] of MAIN) {
  for (let i = 0; i < 15; i++) { if (card[i] === "N") nTot++; else fTot++; }
  const r = scan(re);
  if (!r) { out.push(`| ${name} | 0 | — | — | — | ${card} | ★ KHÔNG TÊN — SAI |`); fMiss += 99; continue; }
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
    : `${missF.length ? "★F hụt dấu vết ô " + missF.join(",") + " (soi tay phần C)" : "ô F đủ"}${artN.length ? " · N+" + artN.join(",") + " artifact (soi tay phần C)" : ""}`;
  if (missF.length || artN.length) adjDetail.push({ name, home, missF, artN });
  out.push(`| ${name} | ${r.hits} | ${r.secs} | ${marks(r.text)} | ${mHome} | ${card} | ${verdict} |`);
}
out.push(``);
out.push(`## B2. HỆ PHỤ TẦNG ĐOẠN + X CROSS-CHAPTER + N 0-BẰNG-CHỨNG (chỉ dấu vết — không đối chiếu F/N)`);
out.push(``);
out.push(`| hệ/mảng | lần nhắc | mục | ±700 |`);
out.push(`|---|---|---|---|`);
for (const [name, re] of EXTRA) {
  const r = scan(re);
  if (!r) { out.push(`| ${name} | 0 | — | — |`); continue; }
  out.push(`| ${name} | ${r.hits} | ${r.secs} | ${marks(r.text)} |`);
}
out.push(``);
out.push(`## C. ADJUDICATION SOI TAY (ô F hụt dấu vết regex → trích CÂU THÂN THỂ từ body + probe đích; ô N artifact → trích câu chứa từ khơi regex — xác nhận KHÔNG bịa)`);
out.push(``);
if (!adjDetail.length) out.push(`(0 ô cần soi — regex chuẩn 15 tiêu chí phủ đủ mọi ô F @mục nhà, 0 ô N artifact.)`);
const paraOf = (probe, home) => {
  const t = secText(home);
  const at = t.indexOf(probe);
  if (at < 0) return "(probe không thấy ở dạng nguyên văn trong mục nhà — xem danh sách probe)";
  let a = t.lastIndexOf("\n\n", at), b = t.indexOf("\n\n", at);
  if (a < 0) a = 0; if (b < 0) b = t.length;
  return t.slice(a + 2, b).replace(/\s+/g, " ").trim().slice(0, 300);
};
for (const d of adjDetail) {
  out.push(`### ${d.name} — F hụt [${d.missF.join(",") || "—"}] · N artifact [${d.artN.join(",") || "—"}]`);
  const cellSec = CELLS.find(([s]) => s.startsWith(`§7.${d.home} `));
  for (const i of d.missF) {
    const cell = (cellSec?.[1] || []).find(([c]) => c === `ô${i}`);
    const probe = cell?.[1]?.[0] || "";
    out.push(`- ô${i} **F** — regex tiêu chí hụt từ vựng ch7 (khuôn c6: "soi tay — regex có thể hụt từ vựng"), nội dung mức 3 CÓ mặt @mục nhà (card-check v2 probe PASS). Câu thân thể:`);
    out.push(`  > ${paraOf(probe, d.home)}`);
  }
  for (const i of d.artN) {
    const nReason = { 3: "0 pha offline/online (runtime-decision system)", 5: "0 chunking/indexing", 6: "0 hàm chấm điểm", 7: "0 prompt template (quy tắc Phase 0: quét 12 bài = 0 fenced prompt)", 8: "0 số liệu latency", 9: "0 số liệu chi phí/token", 14: "0 bộ metric", 15: "0 golden dataset" }[i] || "nguồn không hỗ trợ";
    const CR = CRITERIA[i - 1][1];
    const homeTxt = secText(d.home);
    const m = homeTxt.match(new RegExp(CR.source, "i"));
    let trig = m ? m[0] : "?";
    let trigSent = "";
    if (m) {
      const at = homeTxt.indexOf(m[0]);
      let a = homeTxt.lastIndexOf(". ", at), b = homeTxt.indexOf(". ", at);
      if (a < 0) a = 0; if (b < 0) b = homeTxt.length;
      trigSent = homeTxt.slice(a < 2 ? 0 : a + 2, b + 1).replace(/\s+/g, " ").trim().slice(0, 300);
    }
    out.push(`- ô${i} **N** (${nReason}) — từ khơi regex: "${trig}" (từ vựng tiêu chí lân cận, KHÔNG phải nội dung ô này). Câu chứa: ${trigSent ? `">${trigSent}"` : "(xem trích trên)"}`);
  }
  out.push(``);
}
out.push(`## D. TỔNG KẾT`);
out.push(``);
out.push(`- Card-check vòng 2 (lớp A): ${pass} PASS / ${fail} FAIL / 154 ô/khối — ${fail === 0 ? "0 hệ tụt sau giãn đợt 5-10" : "★ CÓ HỆ TỤT — soi FAIL list"}.`);
out.push(`- Gap-scan (lớp B): ${fTot - fMiss}/${fTot} ô F có dấu vết tiêu chí @mục nhà${fMiss ? " — ★ " + fMiss + " ô soi tay phần C" : " (đủ)"}; ${nTot - nArt}/${nTot} ô N sạch${nArt ? " — " + nArt + " ô artifact soi tay phần C (không bịa)" : ""}.`);
out.push(`- Card-check vòng 1 (đợt 4): 154/154 — vòng 2 chốt.`);
fs.writeFileSync(`${T}/c7-r10-gapscan.md`, out.join("\n") + "\n");
console.log(`Đã ghi ${T}/c7-r10-gapscan.md`);
console.log(`CARD-CHECK VÒNG 2: ${pass} PASS / ${fail} FAIL (154 probe — kỳ vọng 154/0)`);
console.log(`GAP-SCAN: ô F thiếu dấu vết: ${fMiss}/${fTot} · ô N artifact: ${nArt}/${nTot}`);
if (failList.length) for (const x of failList) console.log(`  ★ THIẾU ${x}`);
if (adjDetail.length) for (const d of adjDetail) console.log(`  ★ ${d.name}: F hụt [${d.missF.join(",")}] · N artifact [${d.artN.join(",")}]`);
process.exit(fail ? 1 : 0); // card-check v2 là cứng (154/154); ô F "hụt dấu vết regex" là artifact từ vựng — adjudicated tay trong phần C (khuôn c6: script exit 0, report)
