// PHASE 0 — quét NGUỒN HỖ TRỢ 15 tiêu chí card cho từng hệ trên 26 bài gốc 4 chương.
// Xuất cards-source-support.md: mỗi hệ — bài nào nhắc (đếm + title-hit), 15 ô hỗ trợ
// (scan phạm vi: bài toàn văn nếu title-hit/≥3 lần nhắc, ngược lại ±800 ký tự quanh
// lần nhắc), kèm evidence snippet để worklist dẫn đúng nơi.
// Chỉ ĐỌC DB dump — không đụng body sách.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const fs = require("node:fs");
const TMP = "/home/z/my-project/the-source/scripts/tmp";

// 4 file nguyên liệu — thứ tự chương
const FILES = [
  { ch: 0, f: "cards-ch0-articles.txt" },
  { ch: 1, f: "cards-ch1-articles.txt" },
  { ch: 2, f: "c3-bodies.txt" },
  { ch: 3, f: "c4-bodies.txt" },
];

// 15 tiêu chí — bộ marker cho VĂN BÀI GỐC (rộng hơn bản body-gap)
const CRITERIA = [
  ["1 Origin", /\b(?:19|20)\d{2}\b|arxiv|paper|introduced|proposed|presented|originat|first appeared| seminal|published in|proceedings|ICLR|ACL|EMNLP|SIGIR|NeurIPS|AAAI|workshop/i],
  ["2 Lineage", /retrieval[- ]centric|generation[- ]centric|agentic|memory[- ]centric|modular RAG|pipeline RAG|naive RAG|advanced RAG|evolution|generation of RAG|pre[- ]modern|superseded/i],
  ["3 TwoPhase", /offline|online|index time|query time|ingestion|indexing pipeline|two phases|build phase|preprocess|at ingestion|corpus preparation/i],
  ["4 Trace", /step[- ]by[- ]step|walkthrough|trace|first, |then |pipeline (?:runs|walks)|consider a (?:query|question)|example query|suppose|imagine/i],
  ["5 Chunk/Index", /chunk|parent[- ]child|community detection|leiden|late interaction|proposition|segmentation|indexing|retrieval unit|passage|split/i],
  ["6 Scoring", /formula|score|fusion|rank|similarity|cosine|probability|weight|loss|RRF\b|F1\b|reciprocal/i],
  ["7 Prompt", /```|System[: ] [Pp]rompt|prompt template|instruction to|You are |as an? AI|respond to|few[- ]shot prompt/i],
  ["8 Latency", /latency|second|millisecond|overhead|P9\d|time[- ]to[- ]|delay|slower|faster|response time|inference time|runtime/i],
  ["9 Cost", /cost|token|compute|budget|GPU|expensive|cheap|infrastructure|\$|dollar|resource|hardware|efficien/i],
  ["10 P/R/Faith", /precision|recall|faithfulness|hallucination|accuracy|grounded|verifi|trustworthy|F1\b/i],
  ["11 Scaling", /scal|million|billion|corpus (?:size|grow)|10,?000|100 million|bottleneck|blow|grow(?:s|th)|large[- ]scale/i],
  ["12 SweetSpot", /sweet spot|shines|best suited|ideal|where (?:it|they) (?:work|shine)|use case|excel|strongest|most effective|perform(?:s)? best|outperform/i],
  ["13 Failure", /anti[- ]pattern|fail|failure|symptom|overkill|degrad|break|wrong|mistake|pitfall|caveat|limitation|risk|drawback|downside|when.*not (?:to )?(?:work|use)/i],
  ["14 Metrics", /metric|benchmark|RAGAS|TruLens|evaluat|judge|NDCG|MRR|nDCG|BLEU|ROUGE|precision at|recall at|HitRate|hit rate/i],
  ["15 Golden", /golden|test set|dataset|query set|evaluat.{0,25}set|sample quer|MS MARCO|MSMARCO|Natural Questions|test collection|TREC|BEIR|evaluation set/i],
];

// Hệ + alias mở rộng cho bài gốc (bài gốc thường không dùng tên viết tắt)
const SYSTEMS = [
  ["GraphRAG", /GraphRAG/gi],
  ["HippoRAG", /HippoRAG/gi],
  ["RAPTOR", /\bRAPTOR\b/gi],
  ["HyDE", /HyDE|hypothetical document/gi],
  ["REALM", /\bREALM\b/gi],
  ["RETRO", /\bRETRO\b/gi],
  ["FiD", /\bFiD\b|fusion[- ]in[- ]decoder/gi],
  ["StructuGraphRAG", /StructuGraphRAG/gi],
  ["LazyGraphRAG", /LazyGraphRAG/gi],
  ["TruthfulRAG", /TruthfulRAG/gi],
  ["MemOnce", /\bMemOnce\b/gi],
  ["Step-back", /step[- ]back/gi],
  ["Decomposition", /decompos/gi],
  ["KG-rewriting", /rewrit/gi],
  ["mmRAG", /\bmmRAG\b/gi],
  ["CommunityKG-RAG", /CommunityKG-RAG/gi],
  ["HybridRAG", /HybridRAG/gi],
  ["CobbleAI", /CobbleAI/gi],
  ["RRF", /\bRRF\b|reciprocal rank/gi],
  ["WeightedRRF", /weighted RRF|weight(?:ed|s|ing)? (?:RRF|fusion|rank)/gi],
  ["CrossModalRRF", /cross[- ]modal|multimodal (?:fusion|retrieval)|harmonious fusion/gi],
  ["HybridSearch", /hybrid (?:search|retrieval)|BM25|lexical/gi],
  ["ColBERT", /ColBERT|late interaction/gi],
  ["PLAID", /\bPLAID\b/gi],
  ["bi-encoder", /bi-encoder|dual encoder|two[- ]tower|dense retriever/gi],
  ["cross-encoder", /cross[- ]encoder/gi],
  ["RankGPT", /RankGPT/gi],
  ["RankZephyr", /RankZephyr/gi],
  ["RankLLaMA", /RankLLaMA/gi],
  ["STAR-RAG", /STAR-RAG/gi],
  ["TagRAG", /TagRAG/gi],
  ["ToR-RAG", /ToR-RAG|tree[- ]of[- ]retrieval/gi],
  ["mKG-RAG", /mKG-RAG/gi],
  ["Think-on-Graph", /Think-on-Graph/gi],
  ["De-TarDis", /De-TarDis/gi],
  ["BanditRAG", /bandit/gi],
  ["MiniMax", /MiniMax/gi],
  ["schema-matching", /schema[- ]match/gi],
  ["LateChunking", /late chunking|chunk[ -]late/gi],
  ["ContextualRetr", /contextual retrieval|contextual embedding|context[- ]augmented/gi],
  ["LongRAG", /\bLongRAG\b|long[- ]context (?:retrieval|processing)|extended context/gi],
  ["MemoRAG", /MemoRAG/gi],
  ["ColPali", /ColPali/gi],
  ["ColQwen", /ColQwen/gi],
  ["DenseX-PROPS", /\bPROPS\b|Dense X|proposition[- ]level/gi],
  ["DocumentGraphRAG", /Document GraphRAG/gi],
  ["HiVe-Mem", /HiVe-Mem/gi],
];

// ── load + split articles ──
const articles = []; // {ch, label, title, text}
for (const { ch, f } of FILES) {
  const raw = fs.readFileSync(`${TMP}/${f}`, "utf-8");
  // tách theo 1 trong 2 khuôn dấu
  const chunks = raw.split(/^(?=(?:===== ARTICLE|@@@@ ARTICLE:))/m).filter((s) => s.trim());
  let idx = 0;
  for (const c of chunks) {
    idx++;
    const mTitle = c.match(/^(?:===== ARTICLE \d+\/\d+ ::|@@@@ ARTICLE:) (.+)$/m);
    const title = mTitle ? mTitle[1].trim() : `(không tiêu đề #${idx})`;
    articles.push({ ch, label: `ch${ch}#A${idx}`, title, text: c });
  }
  console.log(`ch${ch}: ${chunks.length} bài tách từ ${f}`);
}

const R = 800;
const out = [];
out.push(`# NGUỒN HỖ TRỢ 15 TIÊU CHÍ × HỆ — quét 26 bài gốc 4 chương (cards-source-scan.mjs)`);
out.push(`Phạm vi scan: bài TOÀN VĂN nếu tên hệ trong tiêu đề hoặc ≥3 lần nhắc; ngược lại ±${R} ký tự quanh lần nhắc.`);
out.push(`Ô: \`+\` marker tiêu chí có trong nguyên liệu quanh hệ · evidence = trích dẫn 60 ký tự đầu khớp.`);
out.push(`Chỉ ĐỊNH HƯỚNG cho worklist — câu cụ thể phải re-đọc kỹ bài gốc khi triển khai Phase.`);
out.push(`Bài gốc: ch0 5 bài (cards-ch0-articles.txt) · ch1 5 (cards-ch1-articles.txt) · ch2 7 (c3-bodies.txt) · ch3 9 (c4-bodies.txt).`);
out.push("");

for (const [name, re] of SYSTEMS) {
  const hits = [];
  for (const a of articles) {
    const rx = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let n = 0;
    while (rx.exec(a.text) !== null) { n++; if (rx.lastIndex >= a.text.length) break; }
    if (n) hits.push({ a, n, titleHit: re.test(a.title) });
  }
  if (!hits.length) { out.push(`### ${name}: KHÔNG nhắc trong 26 bài gốc (đối chiếu lại refs/appendix khi cần)`); out.push(""); continue; }
  // phạm vi: bài toàn văn nếu titleHit hoặc n>=3; ngược lại ±R quanh từng lần
  const scopes = [];
  const scopeSrc = [];
  for (const h of hits) {
    if (h.titleHit || h.n >= 3) { scopes.push(h.a.text); scopeSrc.push(`${h.a.label}(full:${h.n}${h.titleHit ? ",title" : ""})`); }
    else {
      const rx = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
      const parts = [];
      let m;
      while ((m = rx.exec(h.a.text)) !== null) parts.push(h.a.text.slice(Math.max(0, m.index - R), m.index + R));
      if (parts.length) { scopes.push(parts.join(" ")); scopeSrc.push(`${h.a.label}(win:${h.n})`); }
    }
  }
  const text = scopes.join("\n");
  const cells = [];
  const evid = [];
  CRITERIA.forEach(([cn, cr], ci) => {
    const m = text.match(new RegExp(cr.source, cr.flags));
    if (m) { cells.push("+"); evid.push(`${cn}: "${m[0].slice(0, 60).replace(/\s+/g, " ")}"`); }
    else cells.push("·");
  });
  out.push(`### ${name}`);
  out.push(`- bài nhắc: ${hits.map((h) => `${h.a.label}(${h.n}${h.titleHit ? ",TITLE" : ""})`).join(" · ")}`);
  out.push(`- scope: ${scopeSrc.join(" · ")}`);
  out.push(`- hỗ trợ: ${cells.join("")}  (1 Origin · 2 Lineage · 3 TwoPhase · 4 Trace · 5 Chunk · 6 Scoring · 7 Prompt · 8 Latency · 9 Cost · 10 PRF · 11 Scal · 12 Sweet · 13 Fail · 14 Metric · 15 Golden)`);
  out.push(`- evidence: ${evid.join(" | ")}`);
  out.push("");
}

fs.writeFileSync(`${TMP}/cards-source-support.md`, out.join("\n"));
console.log(`Đã ghi cards-source-support.md (${out.length} dòng).`);
