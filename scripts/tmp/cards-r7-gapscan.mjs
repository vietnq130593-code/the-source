// PHASE 7 BƯỚC 2 — GAP-SCAN CHỐT trên body 4 chương MỚI dump từ DB (13/12/2026).
// So với cards-gap-scan.mjs (bản sơ bộ Phase 0):
// - Đọc cards-r7-body-ch{0..3}.md (body SAU toàn bộ đợt 7H-1/2/3 + Phase 1-6) thay sys-scan-*.
// - Bổ sung 7 hệ đợt 7H (Talk2Doc/TriRAG/SkinMind/MemFolder/PseudoAct/KG-Anchored/InfraRSI).
// - Giữ nguyên thang ±700 ký tự quanh lần nhắc để so KHỚP trước/sau cards-gap-preliminary.md.
// - Bổ sung quét CẤP MỤC § cho hệ có card chính 1 mục (tránh âm tính giả ±700 như ca ColBERT 85ms).
// Kết quả: cards-gap-final.md — căn cứ đối chiếu card nội bộ ở bước verify.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const fs = require("node:fs");
const TMP = "/home/z/my-project/scripts/tmp";

const CH = [
  { n: 0, f: "cards-r7-body-ch0.md", title: "The RAG Evolution Map", secRe: /^## 1\.(\d) / },
  { n: 1, f: "cards-r7-body-ch1.md", title: "Query Transformation", secRe: /^## 2\.(\d) / },
  { n: 2, f: "cards-r7-body-ch2.md", title: "Fusion & Rerank", secRe: /^## 3\.(\d) / },
  { n: 3, f: "cards-r7-body-ch3.md", title: "Retrieval Units & Contextual Embeddings", secRe: /^## 4\.(\d) / },
];

const CRITERIA = [
  ["1 Origin&Context", /\b(?:19|20)\d{2}\b|arxiv|paper|introduced in|proposed|presented|origina|first appeared/i],
  ["2 Lineage&Complex", /retrieval[- ]centric|generation[- ]centric|agentic|memory[- ]centric|modular RAG|pipeline RAG|naive RAG|advanced RAG/i],
  ["3 2-pha Architecture", /offline|online pipeline|indexing pipeline|ingestion|query pipeline|two phases|build phase|at index time|at query time/i],
  ["4 Execution Trace", /step[- ]by[- ]step|trace|pipeline (?:walks|runs)|first retriev|then rerank|end[- ]to[- ]end walkthrough|Walk one query|Walk a /i],
  ["5 Chunking/Indexing", /chunk|parent[- ]child|community detection|leiden|late interaction|proposition|segmentation|indexing|index time/i],
  ["6 Scoring/Loss", /formula|score|fusion|rank|similarity|cosine|probability|weight|loss|RRF\b/i],
  ["7 Prompt Templates", /prompt|instruction|template/i],
  ["8 Latency", /latency|second|millisecond|overhead|P9\d|time[- ]to[- ]|delay|slower|faster|~85ms|~450ms/i],
  ["9 Cost&Compute", /cost|token|compute|budget|GPU|expensive|cheap|infrastructure|pound|dollar|\$/i],
  ["10 Precision/Recall/Faith", /precision|recall|faithfulness|hallucination|accuracy|grounded|verifi/i],
  ["11 Scaling Bottleneck", /scal|million|billion|corpus size|grows|10,?000|100 million|bottleneck|index blow|token count of the corpus/i],
  ["12 Sweet Spot", /sweet spot|shines|best suited|ideal|where (?:it|they) work|use case|excels|strongest/i],
  ["13 Anti-pattern/Failure", /anti[- ]pattern|fail|failure|symptom|overkill|production|degrad|break|wrong|mistake|pitfall|caveat|limitation/i],
  ["14 Metrics", /metric|benchmark|RAGAS|TruLens|evaluat|judge|NDCG|MRR|F1|BLEU|ROUGE/i],
  ["15 Golden Dataset", /golden|test set|dataset|query set|evaluat.{0,20}set|sample quer|MSMARCO|Natural Questions|TREC/i],
];

const SYSTEMS = [
  ["GraphRAG", /GraphRAG/g],
  ["HippoRAG", /HippoRAG/g],
  ["RAPTOR", /\bRAPTOR\b/g],
  ["HyDE", /\bHyDE\b/g],
  ["REALM", /\bREALM\b/g],
  ["RETRO", /\bRETRO\b/g],
  ["FiD", /\bFiD\b/g],
  ["StructuGraphRAG", /StructuGraphRAG/g],
  ["LazyGraphRAG", /LazyGraphRAG/g],
  ["TruthfulRAG", /TruthfulRAG/g],
  ["MemOnce", /\bMemOnce\b/g],
  ["Step-back prompting", /[Ss]tep[- ]back/g],
  ["Query decomposition", /decompos/g],
  ["KG-based rewriting", /rewrit/g],
  ["mmRAG", /\bmmRAG\b/g],
  ["CommunityKG-RAG", /CommunityKG-RAG/g],
  ["HybridRAG", /HybridRAG/g],
  ["CobbleAI", /CobbleAI/g],
  ["RRF", /\bRRF\b/g],
  ["Weighted RRF", /weighted RRF|weight(?:s|ed|ing)? (?:RRF|fusion)/gi],
  ["Cross-modal RRF", /cross[- ]modal/gi],
  ["BM25/hybrid", /\bBM25\b/g],
  ["ColBERT", /ColBERT/g],
  ["PLAID", /\bPLAID\b/g],
  ["bi-encoder", /bi-encoder/g],
  ["cross-encoder", /cross-encoder/g],
  ["RankGPT", /RankGPT/g],
  ["RankZephyr", /RankZephyr/g],
  ["RankLLaMA", /RankLLaMA/g],
  ["STAR-RAG", /STAR-RAG/g],
  ["TagRAG", /TagRAG/g],
  ["ToR-RAG", /ToR-RAG/g],
  ["mKG-RAG", /mKG-RAG/g],
  ["Think-on-Graph 2.0", /Think-on-Graph/g],
  ["De-TarDis", /De-TarDis/g],
  ["Bandit-RAG", /bandit/gi],
  ["MiniMax-01", /MiniMax/g],
  ["schema-matching", /schema[- ]matching/g],
  ["Late chunking", /[Ll]ate chunking/g],
  ["Contextual retrieval", /[Cc]ontextual (?:retrieval|embedding)/g],
  ["LongRAG", /\bLongRAG\b/g],
  ["MemoRAG", /MemoRAG/g],
  ["ColPali", /ColPali/g],
  ["ColQwen", /ColQwen/g],
  ["Dense X/PROPS", /\bPROPS\b|Dense X/g],
  ["Document GraphRAG", /Document GraphRAG/g],
  ["HiVe-Mem", /HiVe-Mem/g],
  // 7 hệ đợt 7H
  ["KG-Anchored", /KG-Anchored/g],
  ["Talk2Doc", /Talk2Doc/g],
  ["TriRAG", /TriRAG/g],
  ["SkinMind", /SkinMind/g],
  ["MemFolder", /MemFolder/g],
  ["PseudoAct", /PseudoAct/g],
  ["InfraRSI", /InfraRSI/g],
];

const R = 700;
const out = [];
out.push(`# GAP CHỐT 15 TIÊU CHÍ × HỆ — body 4 chương SAU chương trình (Phase 7, 13/12/2026)`);
out.push(`Đo trên body dump từ DB: ch0 7.184 · ch1 6.357 · ch2 11.331 · ch3 12.346 từ.`);
out.push(`Thang ±${R} ký tự quanh lần nhắc (khớp bản sơ bộ Phase 0 để so trước/sau) + cột MỤC §`);
out.push(`(quét toàn mục § chứa lần nhắc — vá âm tính giả ±700, tiền lệ ColBERT ~85ms ở §3.6).`);
out.push(`Ô: \`+\` có dấu vết tiêu chí · \`·\` không thấy trong phạm vi quét — ô \`·\` đối chiếu card nội bộ`);
out.push(`(F=chưa đạt/K=đủ/N=nguồn không hỗ trợ) trước khi kết luận gap.`);
out.push("");

const summary = [];
for (const { n, f, title, secRe } of CH) {
  const body = fs.readFileSync(`${TMP}/${f}`, "utf-8");
  const heads = [...body.matchAll(new RegExp(secRe.source, "gm"))].map((m) => ({ n: +m[1], idx: m.index }));
  const secOf = (pos) => { let cur = 0; for (const h of heads) if (h.idx <= pos) cur = h.n; return cur; };
  const secText = (s) => { const h = heads.find((x) => x.n === s); if (!h) return ""; const nx = heads.find((x) => x.n === s + 1); return body.slice(h.idx, nx ? nx.idx : body.length); };

  const rows = [];
  for (const [name, re] of SYSTEMS) {
    const rx = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let m; const spans = []; const secsHit = new Set();
    while ((m = rx.exec(body)) !== null) {
      spans.push([Math.max(0, m.index - R), m.index + R]);
      secsHit.add(secOf(m.index));
      if (m[0].length === 0) rx.lastIndex++;
    }
    if (!spans.length) continue;
    const merged = [];
    for (const s of spans.sort((a, b) => a[0] - b[0])) {
      const last = merged[merged.length - 1];
      if (last && s[0] <= last[1]) last[1] = Math.max(last[1], s[1]);
      else merged.push([...s]);
    }
    const text = merged.map(([a, b]) => body.slice(a, b)).join(" ");
    // văn bản toàn các mục § có lần nhắc (quét cấp mục)
    const secAll = [...secsHit].map(secText).join(" ");
    const marks = CRITERIA.map(([cn, cr]) => (cr.test(text) ? "+" : "·")).join("");
    const marksSec = CRITERIA.map(([cn, cr]) => (cr.test(secAll) ? "+" : "·")).join("");
    rows.push({ name, hits: spans.length, marks, marksSec, secs: [...secsHit].sort().join(",") });
  }
  out.push(`## Chương #${n} — ${title} (${(body.match(/\S+/g) || []).length} từ)`);
  out.push(`| hệ | lần nhắc | mục | ±${R} | toàn mục § |`);
  out.push(`|---|---|---|---|---|`);
  for (const r of rows) out.push(`| ${r.name} | ${r.hits} | ${r.secs} | ${r.marks} | ${r.marksSec} |`);
  out.push("");
  summary.push({ n, rows });
}

fs.writeFileSync(`${TMP}/cards-gap-final.md`, out.join("\n"));
console.log(`Đã ghi cards-gap-final.md. Hệ nêu tên: ch0 ${summary[0].rows.length} · ch1 ${summary[1].rows.length} · ch2 ${summary[2].rows.length} · ch3 ${summary[3].rows.length}.`);
