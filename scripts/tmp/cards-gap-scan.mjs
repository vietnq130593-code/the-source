// Quét gap SƠ BỘ theo 15 tiêu chí card (system-cards-checklist.md) quanh mỗi lần nhắc hệ
// trong body 4 chương đã biên tập. Kết quả = căn cứ lập kế hoạch cards-program-plan.md.
// Thang: mỗi tiêu chí của hệ = có marker trong bán kính đoạn lân cận (±700 ký tự) quanh
// lần nhắc hay không → "trace". Thô nhưng đủ định hướng Phase 0 sẽ đo kỹ bằng tay.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const fs = require("node:fs");
const TMP = "/home/z/my-project/the-source/scripts/tmp";

const CH = [
  { n: 0, f: "sys-scan-ch0.md", title: "The RAG Evolution Map" },
  { n: 1, f: "sys-scan-ch1.md", title: "Query Transformation" },
  { n: 2, f: "sys-scan-ch2.md", title: "Fusion & Rerank" },
  { n: 3, f: "sys-scan-ch3.md", title: "Retrieval Units & Contextual Embeddings" },
];

// 15 tiêu chí + marker (đo trên văn xuôi Anh của body)
const CRITERIA = [
  ["1 Origin&Context", /\b(?:19|20)\d{2}\b|arxiv|paper|introduced in|proposed|presented|origina|first appeared/i],
  ["2 Lineage&Complex", /retrieval[- ]centric|generation[- ]centric|agentic|memory[- ]centric|modular RAG|pipeline RAG|naive RAG|advanced RAG/i],
  ["3 2-pha Architecture", /offline|online pipeline|indexing pipeline|ingestion|query pipeline|two phases|build phase|at index time|at query time/i],
  ["4 Execution Trace", /step[- ]by[- ]step|trace|pipeline (?:walks|runs)|first retriev|then rerank|end[- ]to[- ]end walkthrough/i],
  ["5 Chunking/Indexing", /chunk|parent[- ]child|community detection|leiden|late interaction|proposition|segmentation|indexing/i],
  ["6 Scoring/Loss", /formula|score|fusion|rank|similarity|cosine|probability|weight|loss|RRF\b/i],
  ["7 Prompt Templates", /prompt|instruction|template/i],
  ["8 Latency", /latency|second|millisecond|overhead|P9\d|time[- ]to[- ]|delay|slower|faster/i],
  ["9 Cost&Compute", /cost|token|compute|budget|GPU|expensive|cheap|infrastructure|pound|dollar|\$/i],
  ["10 Precision/Recall/Faith", /precision|recall|faithfulness|hallucination|accuracy|grounded|verifi/i],
  ["11 Scaling Bottleneck", /scal|million|billion|corpus size|grows|10,?000|100 million|bottleneck|index blow/i],
  ["12 Sweet Spot", /sweet spot|shines|best suited|ideal|where (?:it|they) work|use case|excels|strongest/i],
  ["13 Anti-pattern/Failure", /anti[- ]pattern|fail|failure|symptom|overkill|production|degrad|break|wrong|mistake|pitfall|caveat|limitation/i],
  ["14 Metrics", /metric|benchmark|RAGAS|TruLens|evaluat|judge|NDCG|MRR|F1|BLEU|ROUGE/i],
  ["15 Golden Dataset", /golden|test set|dataset|query set|evaluat.{0,20}set|sample quer/i],
];

// Hệ cần card, mỗi hệ gắn regex nhận diện tên trong body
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
];

const R = 700; // bán kính ngữ cảnh quanh lần nhắc
const out = [];
out.push(`# GAP SƠ BỘ 15 TIÊU CHÍ × HỆ — body 4 chương biên tập (quét marker ±${R} ký tự)`);
out.push(`Đo THÔ để lập kế hoạch — Phase 0 sẽ rà kỹ từng vị trí bằng tay (đọc bài gốc).`);
out.push(`Ô: \`+\` có dấu vết tiêu chí quanh lần nhắc · \`·\` không thấy → ứng viên gap.`);
out.push(`Lưu ý: marker đo TRÊN TOÀN đoạn quanh hệ — có thể dương tính giả (đoạn nói thứ khác);
đo âm tính giả hiếm hơn. Chỉ dùng định hướng.`);
out.push("");

for (const { n, f, title } of CH) {
  const body = fs.readFileSync(`${TMP}/${f}`, "utf-8");
  // mỗi hệ: gom vùng quanh mọi lần nhắc
  const rows = [];
  for (const [name, re] of SYSTEMS) {
    const rx = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let m;
    const spans = [];
    while ((m = rx.exec(body)) !== null) {
      spans.push([Math.max(0, m.index - R), m.index + R]);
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
    const marks = CRITERIA.map(([cn, cr]) => (cr.test(text) ? "+" : "·")).join("");
    const hits = spans.length;
    // mục § của lần nhắc đầu
    const first = body.indexOf(body.slice(spans[0][0] + R - 2 > 0 ? spans[0][0] : 0).slice(0, 0));
    const idx0 = body.search(new RegExp(re.source, re.flags.replace("g", "")));
    const headBefore = body.slice(0, idx0).lastIndexOf("## ");
    const sec = headBefore >= 0 ? body.slice(headBefore, headBefore + 12).replace(/^##\s*/, "").trim() : "(intro)";
    rows.push({ name, hits, marks, sec });
  }
  out.push(`## Chương #${n} — ${title} (${(body.match(/\S+/g) || []).length} từ)`);
  out.push(`| hệ | lần nhắc | mục đầu | ${CRITERIA.map(([c]) => c.split(" ")[0]).join("|")} |`);
  out.push(`|---|---|---|${CRITERIA.map(() => "---").join("|")}|`);
  for (const r of rows) out.push(`| ${r.name} | ${r.hits} | ${r.sec} | ${r.marks.split("").join("|")} |`);
  out.push("");
}

// Bảng tóm: tiêu chí thiếu nhiều nhất toàn 4 chương
const allBody = CH.map((c) => fs.readFileSync(`${TMP}/${c.f}`, "utf-8")).join("\n");
out.push(`## ĐỌC BẢNG (định hướng Phase 0)`);
out.push(`- Tiêu chí dễ có sẵn: 5 (chunking), 6 (scoring), 10 (precision/recall), 14 (metrics) — sách đã nhiều con số/đo lường.`);
out.push(`- Tiêu chí thiếu có hệ thống (trọng tâm bổ sung): 3 (2-pha offline/online — chỉ ~vài hệ nói rõ), 4 (execution trace theo query mẫu), 7 (prompt nguyên văn — gần như chưa có; ô 7 dương nhiều là dương tính giả do từ "prompting"), 8 (latency định lượng ngoài vài chỗ), 9 (cost token ngoài ch3 §4.3), 13 (failure modes dạng triệu chứng→gốc→vá).`);
out.push(`- 1/2 (origin/lineage): có rải nhưng thường 1 mảnh — Phase 0 kiểm đủ cặp "paper + năm + bottleneck".`);
out.push(`- 11/12/15: tùy hệ — sweet spot thường chỉ nói ngầm, golden dataset chỉ ở chương có bài eval.`);
fs.writeFileSync(`${TMP}/cards-gap-preliminary.md`, out.join("\n"));
console.log(`Đã ghi cards-gap-preliminary.md (${out.length} dòng). Đoạn "đọc bảng" in tay — kiểm tra lại bằng cách xem file.`);
