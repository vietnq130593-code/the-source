// ĐỢT 10 CH6 (18/12/2026) — VERIFY SAU MỞ RỘNG CỤM F §6.9 TRUTHFULRAG (b3) + §6.10 CHỐT CHƯƠNG.
// Khuôn c6-r8-verify.mjs 11 bước (điều chỉnh band/mục cho đợt 10) + BƯỚC 12 CARD-CHECK CỤM F:
// pool 8 nguồn b3 + §6.10 0 trích + 7 khối băng worklist + block probes + guard + 衜 4 probe
// 0 lượt ('fact-checking' đã 3 lượt @§6.8 đợt 9 → probe thay 'community structures') +
// skeleton 21 câu §6.9 + 12 câu §6.10 + trục card floors + shingle ch5 §5.6 TruthfulRAG.
// CHỈ ĐỌC — 0 ghi DB.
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
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const get = async (key) => (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } }))?.contentMd || "";
const body = await get(`body:${CH6}`);
const apx = await get("appendix");
const refs = await get("references");
const body0 = await get(`body:${CH0}`);
const body5 = await get(`body:${CH5}`);

let PASS = 0, FAIL = 0;
const ck = (name, cond, extra = "") => {
  if (cond) { PASS++; console.log(`  PASS  ${name}${extra ? " — " + extra : ""}`); }
  else { FAIL++; console.log(`  ★FAIL ${name}${extra ? " — " + extra : ""}`); }
};
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const secOf = (() => {
  const hs = [...body.matchAll(/^## 6\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
  return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
})();
const i63n = body.indexOf("## 6.3 "), i64n = body.indexOf("## 6.4 "), i66n = body.indexOf("## 6.6 "), i67n = body.indexOf("## 6.7 "), i68n = body.indexOf("## 6.8 "), i69n = body.indexOf("## 6.9 "), i610n = body.indexOf("## 6.10 ");
const s63 = body.slice(i63n, i64n), s64 = body.slice(i64n, i66n), s66 = body.slice(i66n, i67n), s67 = body.slice(i67n, i68n), s68 = body.slice(i68n, i69n);
const s69 = body.slice(i69n, i610n), s610 = body.slice(i610n);
const dumpBackupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-body-backup.md", "utf-8");

console.log("══ 1. CẤU TRÚC BODY ══");
const words = wc(body);
ck("body trong băng đợt 10 (20.300-20.700)", words >= 20300 && words <= 20700, `${words} từ (18.693 + ${words - 18693})`);
ck("body vượt mốc ≥19.200 sau đợt 10 (chốt kế hoạch đợt 9)", words >= 19200, `${words} từ`);
ck("body vượt sàn khoán 18.000", words >= 18000, `${words} từ`);
const heads = [...body.matchAll(/^## 6\.(\d+)/gm)].map((m) => +m[1]);
ck("10 heading §6.1-§6.10 đúng thứ tự", heads.join(",") === "1,2,3,4,5,6,7,8,9,10", heads.join(","));
ck("intro trước §6.1 nguyên vẹn (>100 từ)", wc(body.slice(0, body.search(/^## 6\.1/m))) > 100, `${wc(body.slice(0, body.search(/^## 6\.1/m)))} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch6-", !/\{\{ch6-/.test(body));
ck("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ck("công thức CRAG fenced còn nguyên", body.includes("```\nFinal Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency\n```"));
ck("prompt verbatim còn nguyên (đúng 1, §6.6)", body.includes("How confident are you in this answer? (0-100%)") && s66.includes("How confident are you in this answer? (0-100%)"));

console.log("══ 2. TRÍCH DẪN ══");
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
ck("mọi trích trong [1]-[125]", uniq.every((n) => n >= 1 && n <= 125), `${uniq.length} nguồn khác nhau · ${cites.length} lượt`);
ck("17 nguồn mới [109]-[125] đều dùng", [109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125].every((n) => uniq.includes(n)));
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("references 125 mục liên tục 1-125 (nguyên vẹn)", rNums.length === 125 && rNums.every((n, i) => n === i + 1));
ck("refs không đụng (byte-khớp khối đợt 3)", refs.includes("[109] The Value of Thinking") && refs.includes("[125] Auditable Financial"));
const refSet = new Set(rNums);
ck("0 trích treo body (mọi số có mục refs)", uniq.every((n) => refSet.has(n)));
const apxCites = [...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
ck("appendix chỉ nhắc số có trong refs", apxCites.every((n) => refSet.has(n)), `${new Set(apxCites).size} số`);
const firstIdx = {};
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) {
  for (const t of m[1].split(/, ?/).map(Number)) if (!(t in firstIdx)) firstIdx[t] = m.index;
}
const FA_SEC = {109:1,110:1,111:1,112:1,113:1,114:1,115:2,116:2,117:4,118:5,119:6,120:6,121:6,122:6,123:6,124:9,125:9};
let faOK = true;
for (const [n, sec] of Object.entries(FA_SEC)) {
  const got = firstIdx[+n] !== undefined ? secOf(firstIdx[+n]) : -1;
  if (got !== sec) { faOK = false; console.log(`     ★ [${n}] first-appear §6.${got}, kỳ vọng §6.${sec}`); }
}
ck("first-appearance [109]-[125] đúng mục (FA_SEC bất biến — [124]/[125] first @§6.9)", faOK);
ck("[112] sau [113] trong §6.1 (bất biến P2/P3)", firstIdx[112] > firstIdx[113] && secOf(firstIdx[112]) === 1 && secOf(firstIdx[113]) === 1);

console.log("══ 3. PATCH-PROBES P1-P19 (mỗi vá đúng 1 lần trong body) ══");
const patchProbes = [
  ["P1", "burning computation without proportional accuracy [110, 49]."],
  ["P2", "and the rigorous validation those domains demand does not move inside the model [1]."],
  ["P3", "domain-specific reflection [1], and the standardised evaluation protocols"],
  ["P4", "cannot rescue the retrieval. The evaluator scores four dimensions"],
  ["P5", "every failure trigger adds processing steps [18]; threshold tuning"],
  ["P6", "evolving telecom standards [40, 116, 115]"],
  ["P7", "edge deployments verifying locally before going outside [15, 40]."],
  ["P8", "explainable paths showing why a strategy was chosen [38, 37]."],
  ["P9", "which intervention is worth its price [21, 28, 18, 41, 117]."],
  ["P10", "retrieved or not, ignoring quality, completeness, relevance [14]."],
  ["P11", "or a distribution [3, 120, 119]."],
  ["P12", "clinical decision support, scientific synthesis, legal research [65]."],
  ["P13", "tie, each scoring high on a different metric [8]."],
  ["P14", "while correcting after preserves everything but prevents less [37, 8]."],
  ["P15", "domain-specific evaluation methods it may not have [38, 12]."],
  ["P16", "A biased layer penalising novel-but-valid information is its own hallucination source [8]."],
  ["P17", "returns an incomplete answer [37, 17]."],
  ["P18", "approximate reasoning for latency-bound deployments [124, 18]; and expert override interfaces"],
  ["P19", "moved basic error detection inside the model, at savings of up to 60% of the tokens;"],
];
for (const [id, s] of patchProbes) ck(`${id} áp đúng`, body.includes(s) && body.split(s).length - 1 === 1);
ck("P20 appendix [112] dạng mới", apx.includes("The agentic-survey citation: the traceability high-stakes domains — medical diagnosis, legal analysis, financial planning — demand from otherwise capable systems, and the standardised evaluation protocols the field still lacks."));
ck("P20 appendix [112] dạng cũ đã bỏ", !apx.includes("where small errors carry outsized consequences and rigorous validation does not move inside the model"));
ck("[11] 5 lượt hợp lệ (đợt 2-6, cụm F không đụng)", (body.match(/\[11\]/g) || []).length === 5, `${(body.match(/\[11\]/g) || []).length} lượt`);
ck("P12 mở rộng đợt 8 giữ: [121] 5 lượt §6.6 (exact-string)", (body.match(/\[121\]/g) || []).length === 5, `${(body.match(/\[121\]/g) || []).length} lượt`);
ck("[116] ≥6 lượt toàn body sau mở rộng (đợt 8-9 thêm §6.7)", (body.match(/\[116/g) || []).length >= 6, `${(body.match(/\[116/g) || []).length} lượt toàn body`);

console.log("══ 4. CARD-CHECK VÒNG 1 — 40 probe chốt 9 hệ (chống tụt) ══");
const sysProbes = [
  ["b1 zero-or-T single point", "answer immediately or think deeper"],
  ["b1 correction-vs-abandonment", "nothing distinguishes the correction of a genuine error from the abandonment of a correct answer"],
  ["b1 prestige bias", "prestige bias: models overvalue reasoning pathways that sound authoritative"],
  ["b1 60% savings", "token savings of up to 60% in complex tasks at comparable accuracy"],
  ["b5 melanoma trace", "stage III melanoma retrieves a 2019 guideline"],
  ["b5 T5-large", "confidence evaluator fine-tuned on T5-large"],
  ["b5 4 strategies", "expansion adds contextual modifiers, restructuring changes syntax"],
  ["b5 conflict hierarchy", "regulatory over commercial information, peer-reviewed over general web content"],
  ["b2 3 lỗi", "Source deficiency means the knowledge base lacks the relevant information"],
  ["b2 AI-2024 ví dụ", "artificial intelligence advancements in 2024"],
  ["b2 KG 80-90", "with 80–90% accuracy where vector search reaches 60–70%"],
  ["b9 cross-lingual", "cuts retrieval errors by 35–50% in cross-lingual and specialised contexts"],
  ["b9 finance open-world", "Finance is the open-world case"],
  ["b9 ML +15-20", "improve cost-effectiveness 15–20% over static sequences"],
  ["b6 order-of-magnitude", "an order-of-magnitude computational reduction at comparable output quality"],
  ["b6 stopping point", "diminishing-returns threshold"],
  ["b6 KG topology", "flagging when further traversal would mostly walk weakly relevant relations"],
  ["b7 2-mode map", "hallucinations, where the system generates content the retrieved information does not support"],
  ["b7 3 chiều confidence", "the retrieval process, the alignment between retrieved information and query, and the generation given that retrieved information"],
  ["b7 abstention capability", "the calibrated refusal"],
  ["b7 Fisher perturbation", "a perturbation defence against the confidence-structure deformation"],
  ["b7 verbalized overconfidence", "suffers systematic overconfidence and needs few-shot calibration examples"],
  ["b7 Kadavath first-token", "the entropy of the first token predicted after a retrieved passage correlates with whether the final answer will be correct"],
  ["b7 Farquhar semantic", "measuring uncertainty across multiple plausible continuations rather than the next token"],
  ["b7 epistemic/aleatoric", "epistemic uncertainty about knowledge and aleatoric uncertainty about phrasing"],
  ["b7 medical 90% abstain", "abstain below 90% confidence avoids harmful wrong diagnoses"],
  ["b7 multi-hop probing", "multi-hop relation probing tests relationships between retrieved pieces"],
  ["b8 poisoned pool", "carry the generating model's own hallucinations"],
  ["b8 Paris ví dụ", "Paris is the capital of Germany"],
  ["b8 RRF 2 câu không công thức", "the balance Chapter 3 details with its formula"],
  ["b8 cross-verification", "information appearing in multiple independent sources earns credibility"],
  ["b8 LLM-rerank bias riêng", "a second opinion with first-opinion problems"],
  ["b8 hybrid-trust phức tạp", "likelihood and trustworthiness are different quantities"],
  ["b4 format triples", "query, oracle documents plus distractor documents, reasoning chain"],
  ["b4 ratio 30/70", "30%-distractor-to-70%-relevant ratio"],
  ["b4 self-supervised", "self-supervised distractor generation"],
  ["b4 over-cautious", "quietly taxes good retrieval"],
  ["b4 pathways cặp tightly-coupled", "traditional pipelines couple the model's reasoning tightly to the retrieved set"],
  ["b3 Entity-A-X", "says Entity A has Property X"],
  ["b3 3 tiêu chí", "source credibility weighs provenance and reliability, temporal consistency"],
  ["b3 feedback loop", "resolved conflicts and their outcomes update the graph's evaluation criteria"],
  ["b3 asymmetrical lesion", "textual notes describe a lesion as asymmetrical while the image appears symmetrical"],
];
for (const [name, s] of sysProbes) ck(name, body.includes(s));

console.log("══ 5. NUMCHECK QUY TẮC ĐẶC BIỆT (sau mở rộng cụm F — b3 định tính, 0 con số mới) ══");
let n28 = 0, n28ok = 0;
for (const m of body.matchAll(/28%/g)) {
  n28++;
  if (/hallucination rates/.test(body.slice(Math.max(0, m.index - 70), m.index + 70))) n28ok++;
}
ck("28% đúng 1 lượt kèm 'hallucination rates'", n28 === 1 && n28ok === 1);
ck("22% (STAR-RAG ch2) KHÔNG có", !/\b22%/.test(body));
ck("34% 1 lượt §6.2", (body.match(/34%/g) || []).length === 1 && secOf(body.indexOf("34%")) === 2);
ck("40–60% 1 lượt §6.3 (en-dash)", (body.match(/40–60%/g) || []).length === 1 && secOf(body.indexOf("40–60%")) === 3);
ck("'40 to 60%' 1 lượt §6.4 (dạng chữ)", (body.match(/40 to 60%/g) || []).length === 1 && secOf(body.indexOf("40 to 60%")) === 4);
ck("P19: §6.10 không còn 'priced at up to 60%'", !body.includes("priced at up to 60%"));
ck("§6.10 60% dạng savings", body.includes("at savings of up to 60% of the tokens"));
ck("2.3/3.2 §6.2 + ledger §6.10 (đúng 2 mỗi cái)", (body.match(/2\.3 times/g) || []).length === 2 && (body.match(/3\.2 times/g) || []).length === 2);
ck("2.3/3.2 trong s610 đúng 1 mỗi cái (ledger skeleton)", (s610.match(/2\.3 times/g) || []).length === 1 && (s610.match(/3\.2 times/g) || []).length === 1);
ck("10,000 queries daily (§6.3)", body.includes("10,000 queries daily") && secOf(body.indexOf("10,000 queries daily")) === 3);
ck("prompt verbatim đúng 1 lượt", (body.match(/How confident are you in this answer\? \(0-100%\)/g) || []).length === 1);
const raw60 = [...body.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => body[m.index - 1] !== "–" && body.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
ck("60% đứng riêng đúng 2 lượt (§6.1 probe + §6.10 savings)", standalone60.length === 2, `thô ${raw60.length} (2 lọt trong 40–60%/40 to 60%)`);
ck("60% thô toàn chương đúng 4 lượt", raw60.length === 4);
ck("60% trong vùng mới §6.9+§6.10 đúng 1 lượt (ledger skeleton)", (s69.match(/60%/g) || []).length === 0 && (s610.match(/60%/g) || []).length === 1);
ck("90% vùng §6.6 đúng 1 lượt (medical abstention b7)", (s66.match(/90%/g) || []).length === 1 && s66.includes("abstain below 90% confidence"));
ck("40% vùng §6.8 đúng 1 lượt là claim RAFT drop", (s68.match(/40%/g) || []).length === 1 && s68.includes("performance drops by as much as 40%") && (s67.match(/40%/g) || []).length === 0);
ck("40% toàn body khớp count backup (5 lượt hợp lệ)", (body.match(/40%/g) || []).length === (dumpBackupBody.match(/40%/g) || []).length, `${(body.match(/40%/g) || []).length} lượt (backup ${(dumpBackupBody.match(/40%/g) || []).length})`);
ck("90% toàn body khớp count backup", (body.match(/90%/g) || []).length === (dumpBackupBody.match(/90%/g) || []).length, `${(body.match(/90%/g) || []).length} lượt`);
ck("'30%-distractor-to-70%-relevant' đúng 1 lượt §6.8", (body.match(/30%-distractor-to-70%-relevant/g) || []).length === 1 && secOf(body.indexOf("30%-distractor-to-70%-relevant")) === 8);
ck("0 lượt '40%'/'90%' mới trong vùng mở rộng §6.9+§6.10", (s69.match(/40%/g) || []).length === 0 && (s69.match(/90%/g) || []).length === 0 && (s610.match(/40%/g) || []).length === 0 && (s610.match(/90%/g) || []).length === 0);

console.log("══ 6. NAME-DROP CẶM (0 bằng chứng đợt 1 + reranker họ b8 + HyDE) ══");
const banned = ["Self-RAG", "SelfRAG", "CoVe", "Chain-of-Verification", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MIRIX", "MemFolder", "CobbleAI", "Document GraphRAG", "HiVe-Mem", "HybridRAG", "GNN-RAG", "KAPING", "SubgraphRAG", "Inner Monologue", "RankGPT", "RankZephyr", "RankLLaMA", "HyDE"];
let nb = 0;
for (const w of banned) { const n = (body.match(new RegExp(w.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "g")) || []).length; if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); } }
ck("0/29 name-drop cấm", nb === 0);
ck("tên được phép: CRAG · RAFT · TruthfulRAG · Speculative RAG có mặt", ["CRAG", "RAFT", "TruthfulRAG", "Speculative RAG"].every((w) => body.includes(w)));
ck("SkinMind tên đúng 1 lượt §6.9 (câu mới không nhắc tên lần 2)", (body.match(/SkinMind/g) || []).length === 1 && secOf(body.indexOf("SkinMind")) === 9);
ck("[65] trích đủ 2 mảng (§6.6 probing + §6.9 dermatology)", [6, 9].every((s) => {
  const hs = [...body.matchAll(new RegExp("\\[65\\]", "g"))];
  return hs.some((m) => secOf(m.index) === s);
}));
ck("TRIO 2 lượt đều §6.6 (cụm F không thêm)", (body.match(/TRIO/g) || []).length === 2 && [...body.matchAll(/TRIO/g)].every((m) => secOf(m.index) === 6));
ck("UC Berkeley đúng 1 lượt §6.8 (b4 framework)", (body.match(/UC Berkeley/g) || []).length === 1 && secOf(body.indexOf("UC Berkeley")) === 8);

console.log("══ 7. APPENDIX + CHÚ GIẢI (nguyên vẹn) ══");
const ch6Block = apx.slice(apx.indexOf("## Chapter 6 — Self-Reflection"));
ck("appendix có khối ch6", ch6Block.length > 2000);
ck("17 chú giải [109]-[125] đủ", [109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125].every((n) => ch6Block.includes(`**[${n}] `)));
const annCount = [...ch6Block.matchAll(/\*\*\[(\d+)\]/g)].map((m) => +m[1]);
ck("đúng 17 chú giải đánh số trong khối", annCount.length === 17);
ck("7 đoạn datasets", ["Reflection accounting", "Error-map datasets", "Corrective-loop measurements", "Calibration and abstention instruments", "Reranking evaluation", "Training-robustness instruments", "Multimodal conflict instruments"].every((s) => ch6Block.includes(s)));

console.log("══ 8. OWNERSHIP b2/b9 + ARTIFACT KHÔNG LÂN (vùng cụm F không đụng) ══");
ck("§6.3 sở hữu chi phí LỚP (5–10 / 200–500)", s63.includes("5–10% processing time") && s63.includes("200–500%"));
ck("§6.3 sở hữu grader-first 40–60%", s63.includes("trims 40–60%"));
ck("§6.4 sở hữu trình tự", ["40 to 60%", "35–50%", "30–50% below", "25–40%", "20–30% of queries", "15–20% over static sequences"].every((s) => s64.includes(s)));
ck("§6.4 KHÔNG có chi phí lớp §6.3", !s64.includes("5–10%") && !s64.includes("200–500%") && !s64.includes("1–2% grader"));
ck("§6.3 KHÔNG có chuỗi '40 to 60%'", !s63.includes("40 to 60%"));
ck("§6.4 KHÔNG có chuỗi '40–60%'", !s64.includes("40–60%"));
ck("§6.4 trỏ chéo §6.3 tường minh", s64.includes("starting from the error map of §6.3"));
ck("0 mảng adaptive-future lặp nguyên văn", (body.match(/improve cost-effectiveness by/g) || []).length === 0 && (body.match(/cost-effectiveness 20–30%/g) || []).length <= 1 && (body.match(/30–50% better cost-effectiveness/g) || []).length <= 1);
ck("§6.6 KHÔNG lấn artifact §6.2 CRAG", !s66.includes("retrieval evaluator") && !s66.includes("T5-large") && !s66.includes("Final Confidence"));
ck("§6.6 KHÔNG lấn §6.5 stopping point", !s66.includes("diminishing-returns threshold"));
ck("§6.7/§6.8 KHÔNG lấn artifact §6.2/§6.5/§6.6", !(s67 + s68).includes("retrieval evaluator") && !(s67 + s68).includes("T5-large") && !(s67 + s68).includes("Final Confidence") && !(s67 + s68).includes("diminishing-returns threshold") && !(s67 + s68).includes("How confident are you in this answer"));
ck("§6.9/§6.10 KHÔNG lấn artifact §6.2/§6.5/§6.6 (cụm F)", !(s69 + s610).includes("retrieval evaluator") && !(s69 + s610).includes("T5-large") && !(s69 + s610).includes("Final Confidence") && !(s69 + s610).includes("diminishing-returns threshold") && !(s69 + s610).includes("How confident are you in this answer"));
ck("§6.7 KHÔNG công thức RRF (chỉ 1 lượt role — công thức giữ ch2)", (s67.match(/Reciprocal Rank Fusion/g) || []).length === 1 && !s67.includes("1/(") && !s67.includes("k + rank"));
ck("§6.7 KHÔNG bảng so sánh reranker ch2 (0 RankGPT/ColBERT/PLAID)", !(s67 + s68).includes("ColBERT") && !(s67 + s68).includes("PLAID"));

console.log("══ 9. TRANSITION 2 ĐẦU CHƯƠNG + HANDOFF CH7 ══");
ck("ch6 intro nối §5.12 ch5 (mirror + promised)", body.includes("handing this chapter a mirror") && body.includes("Chapter 1 promised self-reflection"));
ck("ch5 §5.12 đúng lời hứa (DB)", body5.includes("self-reflection, the intervention Chapter 1 promised"));
ck("§6.10 transition ch7 (routers/active/agentic)", body.includes("Routers, active retrieval, and agentic control govern how much retrieval happens at all"));
ck("§6.10 transition mới nối mầm (stopping point + calibration = routing)", body.includes("The stopping point of Speculative RAG was already a routing decision in miniature"));
ck("ch0 §1.8 hứa ch6 + ch7 (DB)", body0.includes("Chapter 6 lets the system reflect on and correct its own retrieval") && body0.includes("Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control"));
ck("§6.10 'promised next' khớp trình tự ch0", body.includes("the intervention Chapter 1 promised next"));
ck("§6.5 forward-ref ch7 router (không lấn adaptive depth)", body.includes("how much retrieval to attempt before any loop starts is a routing question — Chapter 7's question"));
ck("ch0 KHÔNG chứa mảng confidence/calibration (card chính trọn ch6)", !/confidence|calibrat/i.test(body0));
ck("§6.8 khép cụm E bridge sang §6.9 còn trước '## 6.9 '", s68.includes("Both of this chapter's prevention layers") && body.indexOf("Both of this chapter's prevention layers") < i69n);

console.log("══ 10. BYTE-IDENTICAL PHẦN KHÔNG ĐỤNG ══");
const sizes = { ch0: 50036, ch1: 42782, ch2: 82425, ch3: 73682, ch5: 143222 };
for (const [k, v] of Object.entries(sizes)) {
  const id = { ch0: "e34477c1-4c33-474f-83f1-84854b8bf911", ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch3: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch5: CH5 }[k];
  const c = (await get(`body:${id}`)).length;
  ck(`${k} nguyên vẹn (${v} chars)`, c === v, `${c}`);
}
const backupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-backups/body-before-expand.md", "utf-8");
ck("backup body-before-expand khớp body trước mở rộng (18.693 từ)", wc(backupBody) === 18693);
ck("dump đợt 10 khớp backup (2 bản chốt 18.693)", backupBody === dumpBackupBody);
const i69b = backupBody.indexOf("## 6.9 ");
ck("head (intro + §6.1–§6.8) byte-identical", body.slice(0, i69n) === backupBody.slice(0, i69b), `${i69n} chars`);
ck("refs nguyên vẹn size (đợt 3 khối [109]-[125] không đụng)", refs.includes("[109] The Value of Thinking") && refs.includes("[125] Auditable Financial"));

console.log("══ 11. PHÂN BỔ TRÍCH TỪNG MỤC (đo sau mở rộng cụm F) ══");
const heads2 = [...body.matchAll(/^## (6\.\d+.*?)$/gm)];
const perSec = {};
for (let i = 0; i < heads2.length; i++) {
  const from = heads2[i].index, to = i + 1 < heads2.length ? heads2[i + 1].index : body.length;
  const chunk = body.slice(from, to);
  const cs = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  perSec[i + 1] = { w: wc(chunk), c: cs.length };
  console.log(`     §6.${i + 1}: ${perSec[i + 1].w} từ · ${perSec[i + 1].c} trích`);
}
ck("§6.1 giữ nguyên (3.457)", perSec[1].w === 3457, `${perSec[1].w} từ`);
ck("§6.2 giữ nguyên (1.584)", perSec[2].w === 1584, `${perSec[2].w} từ`);
ck("§6.3 giữ nguyên (2.799)", perSec[3].w === 2799, `${perSec[3].w} từ`);
ck("§6.4 giữ nguyên (1.545)", perSec[4].w === 1545, `${perSec[4].w} từ`);
ck("§6.5 giữ nguyên (1.193)", perSec[5].w === 1193, `${perSec[5].w} từ`);
ck("§6.6 giữ nguyên (3.117)", perSec[6].w === 3117, `${perSec[6].w} từ`);
ck("§6.7 giữ nguyên (2.322)", perSec[7].w === 2322, `${perSec[7].w} từ`);
ck("§6.8 giữ nguyên (1.290)", perSec[8].w === 1290, `${perSec[8].w} từ`);
ck("§6.9 đạt đích cụm F (2.250-2.450)", perSec[9].w >= 2250 && perSec[9].w <= 2450, `${perSec[9].w} từ (đợt 9: 657)`);
ck("§6.9 trích tăng sau mở rộng (≥60 lượt, pool 8 nguồn b3)", perSec[9].c >= 60, `${perSec[9].c} lượt (đợt 9: 41)`);
ck("§6.10 đạt đích (500-650) · 0 trích", perSec[10].w >= 500 && perSec[10].w <= 650 && perSec[10].c === 0, `${perSec[10].w} từ (đợt 9: 451)`);
ck("mỗi mục §6.1-§6.9 có trích, §6.10 tổng hợp 0 trích", [1,2,3,4,5,6,7,8,9].every((s) => perSec[s].c > 0));

console.log("══ 12. CARD-CHECK CỤM F — §6.9 5 KHỐI F1.1–F1.5 + §6.10 2 KHỐI THEO WORKLIST ══");
const c69 = [...s69.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c610 = [...s610.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const per69 = {};
for (const n of c69) per69[n] = (per69[n] || 0) + 1;
ck("pool §6.9 đúng 8 nguồn b3 đã map {5,13,15,18,28,65,124,125}", new Set(c69).size === 8 && [...new Set(c69)].every((n) => [5, 13, 15, 18, 28, 65, 124, 125].includes(n)), [...new Set(c69)].sort((a, b) => a - b).join(","));
ck("§6.10 0 trích (chốt tổng hợp)", c610.length === 0);
ck("[124] WebArena-Pro + [125] Auditable Financial chỉ sống trong §6.9 (FA first @§6.9)", [...body.matchAll(/\[12[45]/g)].every((m) => secOf(m.index) === 9));
const paras69 = s69.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras610 = s610.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
ck("§6.9 = 5 đoạn (F1.1–F1.5) · §6.10 = 2 đoạn (ledger + transition)", paras69.length === 5 && paras610.length === 2, `${paras69.length}+${paras610.length} đoạn`);
const bw69 = paras69.map(wc), bw610 = paras610.map(wc);
console.log(`     khối F1.1–F1.5: ${bw69.join(" / ")} từ · khối §6.10: ${bw610.join(" / ")} từ`);
const band69 = [[430, 470], [450, 500], [440, 490], [450, 500], [420, 470]];
const band610 = [[250, 330], [250, 320]];
let blkOK = true;
bw69.forEach((w, i) => { if (w < band69[i][0] || w > band69[i][1]) { blkOK = false; console.log(`     ★ F1.${i + 1}: ${w} ngoài ${band69[i].join("–")}`); } });
bw610.forEach((w, i) => { if (w < band610[i][0] || w > band610[i][1]) { blkOK = false; console.log(`     ★ §6.10 khối ${i + 1}: ${w} ngoài ${band610[i].join("–")}`); } });
ck("mọi khối trong băng worklist cụm F", blkOK);
const blockProbes = [
  ["F1.1 straightforward verification", "straightforward verification"],
  ["F1.1 medical instance", "The medical instance is the failure in miniature"],
  ["F1.2 authoritative sources", "authoritative or frequently verified sources"],
  ["F1.2 keeps records", "maintains records of conflict resolutions"],
  ["F1.3 quarterly metrics", "quarterly metrics"],
  ["F1.3 professional trust", "professionals who must ultimately take responsibility"],
  ["F1.4 demographic bias", "favouring certain demographic groups"],
  ["F1.5 latency domains", "emergency medicine or algorithmic trading"],
  ["F1.5 environmental", "satellite imagery"],
  ["§6.10 guard routing", "routing decision in miniature"],
  ["§6.10 refuse-not-repair", "refuse rather than repair"],
];
for (const [name, s] of blockProbes) ck(name, (s69 + s610).includes(s));
ck("guard câu transition §6.10 đúng 1 lần toàn body", body.split("routing decision in miniature").length - 1 === 1);
ck("§6.10 transition dùng quy ước 'Section 6.6' (khuôn 'Section 6.7' đợt 9)", s610.includes("The calibration thresholds of Section 6.6") && (body.match(/Section 6\.6/g) || []).length === 1 && secOf(body.indexOf("Section 6.6")) === 10);
ck("衜 'From RAG to Memory' 0 lượt (giữ đợt 11b)", !body.includes("From RAG to Memory"));
ck("衜 'non-parametric' 0 lượt", !body.includes("non-parametric"));
ck("衜 'schema-driven' 0 lượt", !body.includes("schema-driven"));
ck("衜 'community structures' 0 lượt (probe thay 'fact-checking' — sau 3 lượt §6.8 đợt 9)", !body.includes("community structures"));
ck("衜 'fact-checking' giữ nguyên 3 lượt @§6.8 (không tiêu thêm trong §6.9/§6.10)", (body.match(/fact-checking/g) || []).length === 3 && !(s69 + s610).includes("fact-checking"), `${(body.match(/fact-checking/g) || []).length} lượt`);
// skeleton nguyên văn sau ghi
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const flat69 = strip(s69), flat610 = strip(s610);
const sents69 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s69.md", "utf-8"));
const sents610 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s610.md", "utf-8"));
let missS69 = 0, missS610 = 0;
for (const s of sents69) if (!flat69.includes(s)) { missS69++; console.log(`     ★ thiếu §6.9: ${s.slice(0, 70)}...`); }
for (const s of sents610) if (!flat610.includes(s)) { missS610++; console.log(`     ★ thiếu §6.10: ${s.slice(0, 70)}...`); }
ck(`${sents69.length} câu skeleton §6.9 còn nguyên văn trong body DB`, missS69 === 0, `${sents69.length - missS69}/${sents69.length}`);
ck(`${sents610.length} câu skeleton §6.10 còn nguyên văn trong body DB`, missS610 === 0, `${sents610.length - missS610}/${sents610.length}`);
console.log("     §6.9: " + Object.entries(per69).map(([k, v]) => `[${k}]:${v}`).join(" "));
ck("trục card b3 §6.9: [13]≥12 · [15]≥7 · [18]≥9 · [65]≥3 · [28]≥3 · [5]≥3 · [124]≥6 · [125]≥4",
  per69[13] >= 12 && per69[15] >= 7 && per69[18] >= 9 && per69[65] >= 3 && per69[28] >= 3 && per69[5] >= 3 && per69[124] >= 6 && per69[125] >= 4,
  `[13]:${per69[13]} · [15]:${per69[15]} · [18]:${per69[18]} · [65]:${per69[65]} · [28]:${per69[28]} · [5]:${per69[5]} · [124]:${per69[124]} · [125]:${per69[125]}`);
// shingle ch5 §5.6 — câu TruthfulRAG trong ch5 không trùng 10-từ với §6.9 mới
{
  const norm = (s) => s.toLowerCase().replace(/\[(\d+(?:, ?\d+)*)\]/g, " ").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  const i5 = body5.indexOf("TruthfulRAG");
  const from = body5.lastIndexOf(".", i5) + 1;
  const to = body5.indexOf(".", i5) + 1;
  const sent5 = body5.slice(from, to);
  const w5 = norm(sent5).split(" ").filter(Boolean);
  const n69 = norm(s69);
  let hits = 0;
  for (let i = 0; i + 10 <= w5.length; i++) {
    const sh = w5.slice(i, i + 10).join(" ");
    if (n69.includes(sh)) { hits++; console.log(`     ★ shingle trùng ch5: "${sh}"`); }
  }
  ck("0 shingle 10-từ trùng giữa câu TruthfulRAG ch5 §5.6 và §6.9 mới (không lặp ch5)", hits === 0, `${w5.length} từ câu ch5 · ${hits} trùng`);
  console.log("     câu ch5: " + sent5.slice(0, 110) + "...");
}

console.log(`\n════ KẾT QUẢ ĐỢT 10 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
if (FAIL > 0) process.exit(1);
