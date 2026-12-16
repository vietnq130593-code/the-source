// ĐỢT 2 CH6 — VERIFY SÂU (17/12/2026): cấu trúc + số từ + probes 9 hệ + numcheck chốt
// + chống lặp chéo (28% bare / 22% STAR-RAG / name-drop 0-name / RRF công thức giữ ch2)
// + ownership b2/b9 (40-60% kép mỗi mục 1 lần) + phân bố trích từng mục.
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

const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } })).contentMd;
let pass = 0, fail = 0;
const P = (name, cond) => { if (cond) { pass++; console.log(`  PASS — ${name}`); } else { fail++; console.log(`  FAIL — ${name}`); } };
const N = (name, cond) => { if (cond) { fail++; console.log(`  FAIL — ${name}`); } else { pass++; console.log(`  PASS — ${name}`); } };

console.log("══ 1. CẤU TRÚC ══");
const words = (body.match(/\S+/g) || []).length;
P(`tổng từ ${words} trong band 5.500-6.500`, words >= 5500 && words <= 6500);
const hs = [...body.matchAll(/^## (6\.\d+) /gm)].map((m) => m[1]);
P("10 heading 6.1→6.10 đúng thứ tự", hs.join(",") === "6.1,6.2,6.3,6.4,6.5,6.6,6.7,6.8,6.9,6.10");
P("0 heading ### (chuẩn body sách)", !/^### /m.test(body));
P("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
P("mở chương nối lời hứa §5.12 ch5 (mirror + Chapter 1 promised)", body.includes("handing this chapter a mirror") && body.includes("Chapter 1 promised self-reflection"));
P("§6.10 hứa ch7 (Routers, active retrieval, agentic)", body.includes("Routers, active retrieval, and agentic control"));

console.log("══ 2. TRÍCH DẪN ══");
const citeNums = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(citeNums)];
console.log(`  trích tái dùng: ${citeNums.length} lượt / ${uniq.length} nguồn: [${uniq.join(", ")}]`);
P("mọi trích ≤ 108 (không đụng [109]+)", uniq.every((n) => n <= 108));
const ph = [...body.matchAll(/\{\{ch6-(\d+)\}\}/g)].map((m) => +m[1]);
P(`placeholder {{ch6-n}} đủ 1..17 (${new Set(ph).size} nguồn, ${ph.length} lượt)`, new Set(ph).size === 17 && Math.min(...ph) === 1 && Math.max(...ph) === 17);
const firstSeen = [];
for (const n of ph) if (!firstSeen.includes(n)) firstSeen.push(n);
P("placeholder đúng thứ tự first-appearance 1..17", firstSeen.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17");
P("trích/placeholder ≥ 150 lượt (mức nguyên liệu 436 lượt dump)", citeNums.length + ph.length >= 150);
// tái dùng then chốt có mặt
for (const [n, tag] of [[1, "[1] ICEI Survey"], [21, "[21] Read Less"], [49, "[49] PseudoAct (trích thuần)"], [42, "[42] Historical Text KG"], [13, "[13] TruthfulRAG"], [11, "[11] Stepwise"], [6, "[6] STAR-RAG (trích thuần)"], [15, "[15] mKG-RAG"], [18, "[18] mmRAG (trích thuần)"], [40, "[40] KA-RAG (trích thuần)"], [38, "[38] ICECET"], [4, "[4] StructuGraphRAG (trích thuần)"], [12, "[12] ToG 2.0"], [37, "[37] FRAG"], [28, "[28] Temporal-Causal"], [8, "[8] enterprise KG"], [85, "[85] TCM self-reflective"], [82, "[82] Hybrid Gov EN/MR"], [41, "[41] KG-Anchored (trích thuần)"], [75, "[75] ToR-RAG (trích thuần)"], [14, "[14] TRIO tái dùng"], [3, "[3] Simple/KAPING (trích thuần)"], [65, "[65] SkinMind"], [17, "[17] Domain-Specific ICMLA"], [5, "[5] CommunityKG-RAG"]])
  P(`${tag} tái dùng trong body`, uniq.includes(n));

console.log("══ 3. PROBES 9 HỆ CHÍNH (ô F baseline — mức câu) ══");
const probes = [
  ["§6.1 Reflection Tokens", ["zero-or-T thinking paradigm", "experience-handoff reinforcement learning", "hybrid decision model", "internal consistency checks catch logical inconsistencies", "up-to-date information or specialised knowledge", "multi-objective problem", "curriculum learning", "continuous updating as domains evolve", "latent space and leaves no record", "abandonment of a correct answer", "two-pass audits", "prestige bias", "token-level entropy and semantic confidence", "task-specific metrics", "token savings of up to 60%", "sparse reading", "increase consumption rather than reduce it", "governed continual self-training", "middle ground"]],
  ["§6.2 CRAG", ["T5-large", "Final Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency", "weights summing to one", "0.85 for medical", "named entity recognition", "temporal anchoring", "3GPP standards for 5G network slicing in 2026", "improved survival rates by 40%", "currency is the point", "web search as fallback rather than primary source", "regulatory over commercial information", "34% factual accuracy", "cuts hallucination rates by 28%", "41% faster", "56% on time-sensitive", "2.3 times the processing", "1.8 times the memory", "3.2 times the API calls", "92% on treatment protocols but 76%", "65% on novel interpretations", "78% unnecessary rewrites", "0.7–0.8 balances", "radiology images"]],
  ["§6.3 Error Map (b2 · SỞ HỮU chi phí-theo-LỚP)", ["genuinely absent or merely poorly indexed", "gatekeeper stopping unanswerable questions", "rewriting cannot create information that was never ingested", "3–5 times", "5–10% processing time, rewriting 20–30%, web search 200–500%", "15–25% for misaligned", "misclassifies up to 30%", "the 2008 recession", "up to 40% of retrieval attempts", "70–85% of absence cases", "resolves 10–15%", "20–30% over fixed rules", "grader-first for source deficiency trims 40–60%", "25–35% against sequences", "saves 50–70%", "10,000 queries daily", "2–4 GPU-hours", "1–2% grader, 10–15% rewriting, 30–50% web search", "80–90% accuracy where vector search reaches 60–70%", "Moderately granular graphs", "30–50% better cost-effectiveness", "cutting response times 20–40%"]],
  ["§6.4 Optimal Sequence (b9 · SỞ HỮU chi phí-theo-THỨ-TỰ)", ["error map of §6.3", "cuts downstream processing costs 40 to 60% in complex reasoning", "too strict rejects useful information", "preserves conversational context", "35–50% in cross-lingual", "2–3 times internal retrieval", "multi-stage filtering and source verification", "30–50% below alternatives", "25–40% against multi-round", "20–30% of queries", "healthcare leads with grader blocking", "power systems and traditional medicine", "real-time data keeps fallback web search prominent", "modular RAG frameworks", "15–20% over static sequences", "temporal reasoning folded into selection"]],
  ["§6.5 Speculative RAG", ["the two-tier design spending sophistication only where it pays", "retrieve-then-generate sequentially", "narrows the search space", "order-of-magnitude computational reduction", "structured evidence reduces the hallucinations", "task-appropriate capacity", "multi-hop reasoning emerge across successive iterations", "diminishing-returns threshold", "similarity of retrieved documents across iterations", "weakly relevant relations", "police equipment design", "structure-aware retrieval", "enterprise integration"]],
  ["§6.6 Calibration + Abstention (b7)", ["How confident are you in this answer? (0-100%)", "Tian et al.", "systematic overconfidence", "few-shot calibration examples", "Kadavath et al.", "entropy of the first token predicted after a retrieved passage", "Farquhar et al.", "semantic entropy", "epistemic uncertainty about knowledge and aleatoric", "Normalised scoring frameworks", "representation invariance", "abstain below 90%", "Fisher-geometry", "multi-hop relation probing", "TRIO", "vision-language tasks", "decomposition into factual accuracy", "graph probing in dermatology AI", "frequency-aware remasking", "scaling laws for behavioural foundation models", "clinical decision support"]],
  ["§6.7 Rerank quality gate (b8 · góc riêng)", ["hypothetical-document strategy of Chapter 2", "correct in format and wrong in fact", "the grounding mechanism becomes the hallucination mechanism", "recency, source authority, factual consistency, and query relevance", "Paris is the capital of Germany", "Credibility scoring", "Reciprocal Rank Fusion", "the balance Chapter 3 details with its formula", "LLM-based reranking", "Cross-verification", "quadratically or worse", "pre- versus post-generation placement", "novel-but-valid information", "learning-to-rank", "generation metadata"]],
  ["§6.8 RAFT (b4)", ["as much as 40% when key documents are missing", "single paper describing a novel treatment", "oracle documents plus distractor documents", "UC Berkeley", "overlap in vocabulary and superficial similarity", "reasoning pathways flexible enough", "redundancy in knowledge representation", "implicit relationships to reconstruct missing context", "30%-distractor-to-70%-relevant", "surface-irrelevant documents", "self-supervised distractor generation"]],
  ["§6.9 TruthfulRAG (b3)", ["majority voting across modalities", "SkinMind", "sequential and symbolic, spatial, relational, temporal", "Entity A has Property X", "source credibility weighs provenance and reliability", "temporal consistency favours information matching", "contextual relevance scores fit", "feedback loop", "asymmetrical while the image appears symmetrical", "nowledge discovery is the unanticipated dividend", "modal alignment", "ground-truthed conflict benchmarks are missing", "entrenches the diagnostic biases", "medicine may lead with visual evidence", "expert override interfaces"]],
  ["§6.10 chốt + transition", ["nine purchases, nine bills", "the errors did not disappear, they moved", "routing signals", "Routers, active retrieval, and agentic control", "intervention Chapter 1 promised next"]],
];
for (const [sec, arr] of probes) {
  const missing = arr.filter((p) => p === false || !body.includes(p));
  P(`${sec}: ${arr.length - missing.length}/${arr.length} probe`, missing.length === 0);
  if (missing.length) console.log("    thiếu:", JSON.stringify(missing));
}

console.log("══ 4. PHỤ HỆ TẦNG ĐOẠN + X CROSS-CHAPTER ══");
P("RRF chỉ 2 câu vai trò, KHÔNG công thức (giữ ch2)", body.includes("Reciprocal Rank Fusion") && !/1\s*\/\s*\(?\s*k/.test(body) && !/rank \(/.test(body));
P("HyDE nối Ch2 KHÔNG diễn lại cơ chế (1 nhắc)", (body.match(/hypothetical-document/g) || []).length === 1);
P("SkinMind đúng 1 điểm (§6.9) tối đa 2", (body.match(/SkinMind/g) || []).length <= 2);
P("TRIO 1 điểm §6.6 kèm [14]", (body.match(/TRIO/g) || []).length === 1 && body.includes("hallucination [14]"));
P("zero-or-T paradigm có mặt (tầng đoạn §6.1)", body.includes("zero-or-T thinking paradigm"));
P("experience-handoff 2+ điểm kèm nguồn", (body.match(/experience-handoff/g) || []).length >= 2);
P("Tian/Kadavath/Farquhar đúng mức tầng đoạn", body.includes("Tian et al.") && body.includes("Kadavath et al.") && body.includes("Farquhar et al."));
P("T5-large trong trace CRAG", body.includes("T5-large"));
P("majority voting anti-pattern §6.9", body.includes("majority voting across modalities"));
P("multimodal KG VQA debate §6.6 (không name mKG-RAG)", body.includes("vision-language tasks") && !/mKG-RAG/.test(body));
P("modular adaptive frameworks §6.4", body.includes("modular RAG frameworks"));
P("cross-verification §6.7", body.includes("Cross-verification"));
P("ch2 sở hữu rerank card — §6.7 không chép bảng/công thức", !/RankZephyr|RankGPT|bge|cross-encoder/i.test(body));

console.log("══ 5. CHỐNG LẶP CHÉO + N 0 BẰNG CHỨNG + SỐ ĐẶC THỤ ══");
N("28% chỉ xuất hiện 1 lần kèm 'hallucination rates' (cấm bare 28%)", (body.match(/28%/g) || []).length !== 1 || !/hallucination rates by 28%/.test(body));
N("22% của STAR-RAG ch2 KHÔNG xuất hiện ở ch6", /22%/.test(body));
P("40–60% (b2[9] §6.3) đúng 1 lần", (body.match(/40–60%/g) || []).length === 1);
P("40 to 60% (b9[7] §6.4) đúng 1 lần", (body.match(/40 to 60%/g) || []).length === 1);
N("chuỗi 'reduce...by 40-60%' không lặp nguyên văn giữa §6.3/§6.4", (body.match(/by 40-60%|by 40–60%/g) || []).length > 0);
for (const n of ["Self-RAG", "SelfRAG", "CoVe", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MemFolder", "CobbleAI", "Document GraphRAG", "MIRIX", "KAPING", "SubgraphRAG", "GNN-RAG", "RankGPT", "HyDE", "HiVe-Mem", "Inner Monologue", "HybridRAG", "MemOnce", "RAG-Fus", "SiReRAG", "TagRAG", "MemGPT", "Mem0", "Zep", "Letta"])
  N(`"${n}" 0 name-drop`, new RegExp("\\b" + n.replace(/[-\/]/g, "\\$&") + "\\b").test(body));
N("MemFolder/MIRIX/CobbleAI/DocGraphRAG/Parsed cấm trích treo ([77][94][22][74][99] không xuất hiện)", /\[(77|94|22|74|99)[,\]]/.test(body));

console.log("══ 6. NUMCHECK — con số mức log (đợt 4 numcheck mới khóa từng con) ══");
for (const s of ["40%", "60%", "28%", "34%", "41%", "56%", "78%", "30%", "40–60%", "40 to 60%", "15–25%", "70–85%", "10–15%", "80–90%", "60–70%", "35–50%", "30–50%", "25–40%", "20–30%", "15–20%", "90%", "0.85", "0.7–0.8"]) {
  const c = (body.split(s).length - 1);
  console.log(`  "${s}": ${c} lần`);
}

console.log("══ 7. PHÂN BỐ TỪ/TRÍCH TỪNG MỤC (band = actual đợt 2 ±; worklist skeleton là ước — đối chiếu cuối chương theo bảng 2.3) ══");
const heads = [...body.matchAll(/^## (6\.\d+ .*)$/gm)];
const band = { "6.1": [860, 940], "6.2": [640, 720], "6.3": [740, 820], "6.4": [480, 550], "6.5": [410, 465], "6.6": [750, 820], "6.7": [600, 660], "6.8": [350, 395], "6.9": [620, 690], "6.10": [420, 470] };
for (let i = 0; i < heads.length; i++) {
  const start = heads[i].index + heads[i][0].length;
  const end = i + 1 < heads.length ? heads[i + 1].index : body.length;
  const text = body.slice(start, end);
  const num = heads[i][1].split(" ")[0];
  const w = (heads[i][1].match(/\S+/g) || []).length + (text.match(/\S+/g) || []).length;
  const cites = ((text.match(/\[\d/g) || []).length) + ((text.match(/\{\{ch6/g) || []).length);
  const b = band[num] || [0, 9999];
  console.log(`  §${num}: ${w} từ (band ${b[0]}-${b[1]}) ${w >= b[0] && w <= b[1] ? "OK" : "+-"} · ${cites} lượt trích`);
}

console.log(`\n══ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ══`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
