// ĐỢT 9 CH6 (18/12/2026) — VERIFY SAU MỞ RỘNG CỤM E §6.7 RERANKING AS A QUALITY GATE (b8)
// + §6.8 RAFT (b4), CẶP "PHÒNG NGỪA HAI TẦNG" (khuôn c6-r7-verify.mjs + card-check cụm E).
// Khuôn chốt: cấu trúc · trích · patch-probes P1-P19 · 38 probe hệ (32 cũ + 6 b7, MỞ RỘNG
// probe b8/b4 mở rộng) · numcheck quy tắc đặc biệt + MỚI: 40% 1 lượt §6.8 + ratio 30/70
// 1 lượt + UC Berkeley 1 + Paris [38] 1 + quadratic [37] 1 + RRF role 1 (KHÔNG công thức) ·
// name-drop cấm (25 N-đợt-1 + RankGPT họ + HyDE) · trích treo toàn sách · refs/appendix ·
// ownership b2/b9 (vùng không đụng) + §6.6 KHÔNG lấn artifact + MỚI: §6.7/§6.8 KHÔNG lấn
// artifact §6.2/§6.5/§6.6 · transition 2 đầu · byte-identical phần không đụng (head
// intro+§6.1–§6.6 · tail §6.9–§6.10 + ch0–ch5 + refs) · phân bổ trích từng mục ·
// CARD-CHECK CỤM E (6 khối E1.1–E1.6 + 5 khối E2.1–E2.5 theo worklist + 30 câu skeleton +
// pool 5+2 nguồn + trục card + 衜 dự trữ KHÔNG dùng + góc riêng: KHÔNG công thức RRF /
// KHÔNG bảng reranker ch2 / KHÔNG RankGPT / HyDE không diễn lại). CHỈ ĐỌC.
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
const i67n = body.indexOf("## 6.7 "), i68n = body.indexOf("## 6.8 "), i69n = body.indexOf("## 6.9 "), i63n = body.indexOf("## 6.3 "), i64n = body.indexOf("## 6.4 "), i66n = body.indexOf("## 6.6 ");
const dumpBackupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-body-backup.md", "utf-8");
const s67 = body.slice(i67n, i68n), s68 = body.slice(i68n, i69n), s63 = body.slice(i63n, i64n), s64 = body.slice(i64n, i66n), s66 = body.slice(i66n, i67n);

console.log("══ 1. CẤU TRÚC BODY ══");
const words = wc(body);
ck("body trong băng đợt 9 (18.550-19.350)", words >= 18550 && words <= 19350, `${words} từ (16.085 + ${words - 16085})`);
ck("body vượt mốc ≥18.300 sau đợt 9 (chốt kế hoạch đợt 8)", words >= 18300, `${words} từ`);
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
ck("first-appearance [109]-[125] đúng mục (key-map đợt 3 bất biến)", faOK);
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
ck("[11] 5 lượt hợp lệ (đợt 2-6, cụm E không đụng)", (body.match(/\[11\]/g) || []).length === 5, `${(body.match(/\[11\]/g) || []).length} lượt`);
ck("P12 mở rộng đợt 8 giữ: [121] 5 lượt §6.6 (exact-string)", (body.match(/\[121\]/g) || []).length === 5, `${(body.match(/\[121\]/g) || []).length} lượt`);
ck("[116] 3 lượt §6.7 sau mở rộng ([116]:1 §6.2 + 2 §6.3/§6.4 giữ + 3 mới — đếm lượt)", (body.match(/\[116/g) || []).length >= 6, `${(body.match(/\[116/g) || []).length} lượt toàn body`);

console.log("══ 4. CARD-CHECK VÒNG 1 — 38 probe chốt 9 hệ (chống tụt) ══");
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
  ["b8 LLM-rerank bias riêng (MỚI)", "a second opinion with first-opinion problems"],
  ["b8 hybrid-trust phức tạp (MỚI)", "likelihood and trustworthiness are different quantities"],
  ["b4 format triples", "query, oracle documents plus distractor documents, reasoning chain"],
  ["b4 ratio 30/70", "30%-distractor-to-70%-relevant ratio"],
  ["b4 self-supervised", "self-supervised distractor generation"],
  ["b4 over-cautious (MỚI)", "quietly taxes good retrieval"],
  ["b4 pathways cặp tightly-coupled (MỚI)", "traditional pipelines couple the model's reasoning tightly to the retrieved set"],
  ["b3 Entity-A-X", "says Entity A has Property X"],
  ["b3 3 tiêu chí", "source credibility weighs provenance and reliability, temporal consistency"],
  ["b3 feedback loop", "resolved conflicts and their outcomes update the graph's evaluation criteria"],
  ["b3 asymmetrical lesion", "textual notes describe a lesion as asymmetrical while the image appears symmetrical"],
];
for (const [name, s] of sysProbes) ck(name, body.includes(s));

console.log("══ 5. NUMCHECK QUY TẮC ĐẶC BIỆT (sau mở rộng cụm E) ══");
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
ck("2.3/3.2 §6.2 + ledger §6.10", (body.match(/2\.3 times/g) || []).length === 2 && (body.match(/3\.2 times/g) || []).length === 2);
ck("10,000 queries daily (§6.3)", body.includes("10,000 queries daily") && secOf(body.indexOf("10,000 queries daily")) === 3);
ck("prompt verbatim đúng 1 lượt", (body.match(/How confident are you in this answer\? \(0-100%\)/g) || []).length === 1);
const raw60 = [...body.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => body[m.index - 1] !== "–" && body.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
ck("60% đứng riêng đúng 2 lượt (§6.1 probe + §6.10 savings)", standalone60.length === 2, `thô ${raw60.length} (2 lọt trong 40–60%/40 to 60%)`);
ck("60% thô toàn chương đúng 4 lượt", raw60.length === 4);
ck("90% vùng §6.6 đúng 1 lượt (medical abstention b7)", (s66.match(/90%/g) || []).length === 1 && s66.includes("abstain below 90% confidence"));
ck("40% vùng §6.8 đúng 1 lượt là claim RAFT drop ('drops by as much as 40%') — các '40%' khác §6.2/§6.3/§6.4 không đụng", (s68.match(/40%/g) || []).length === 1 && s68.includes("performance drops by as much as 40%") && (s67.match(/40%/g) || []).length === 0);
ck("40% toàn body giữ nguyên count backup (5 lượt hợp lệ: survival §6.2 · misalignment/20–40% §6.3 · 25–40% §6.4 · RAFT §6.8)", (body.match(/40%/g) || []).length === (dumpBackupBody.match(/40%/g) || []).length, `${(body.match(/40%/g) || []).length} lượt (backup ${(dumpBackupBody.match(/40%/g) || []).length})`);
ck("'30%-distractor-to-70%-relevant' đúng 1 lượt §6.8", (body.match(/30%-distractor-to-70%-relevant/g) || []).length === 1 && secOf(body.indexOf("30%-distractor-to-70%-relevant")) === 8);
ck("0 lượt '40%'/'90%' mới trong vùng mở rộng ngoài skeleton", (s67.match(/40%/g) || []).length === 0 && (s67.match(/90%/g) || []).length === 0 && (s68.match(/90%/g) || []).length === 0);

console.log("══ 6. NAME-DROP CẶM (0 bằng chứng đợt 1 + reranker họ b8 0 + HyDE) ══");
const banned = ["Self-RAG", "SelfRAG", "CoVe", "Chain-of-Verification", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MIRIX", "MemFolder", "CobbleAI", "Document GraphRAG", "HiVe-Mem", "HybridRAG", "GNN-RAG", "KAPING", "SubgraphRAG", "Inner Monologue", "RankGPT", "RankZephyr", "RankLLaMA", "HyDE"];
let nb = 0;
for (const w of banned) { const n = (body.match(new RegExp(w.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "g")) || []).length; if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); } }
ck("0/29 name-drop cấm", nb === 0);
ck("tên được phép: CRAG · RAFT · TruthfulRAG · Speculative RAG có mặt", ["CRAG", "RAFT", "TruthfulRAG", "Speculative RAG"].every((w) => body.includes(w)));
ck("SkinMind tên đúng 1 lượt §6.9 (KHÔNG nêu tên §6.7/§6.8)", (body.match(/SkinMind/g) || []).length === 1 && secOf(body.indexOf("SkinMind")) === 9 && !s67.includes("SkinMind") && !s68.includes("SkinMind"));
ck("[65] trích đủ 2 mảng (§6.6 probing + §6.9 dermatology)", [6, 9].every((s) => {
  const hs = [...body.matchAll(new RegExp("\\[65\\]", "g"))];
  return hs.some((m) => secOf(m.index) === s);
}));
ck("TRIO 2 lượt đều §6.6 (cụm E không thêm)", (body.match(/TRIO/g) || []).length === 2 && [...body.matchAll(/TRIO/g)].every((m) => secOf(m.index) === 6));
ck("UC Berkeley đúng 1 lượt §6.8 (b4 framework)", (body.match(/UC Berkeley/g) || []).length === 1 && secOf(body.indexOf("UC Berkeley")) === 8);

console.log("══ 7. APPENDIX + CHÚ GIẢI (nguyên vẹn) ══");
const ch6Block = apx.slice(apx.indexOf("## Chapter 6 — Self-Reflection"));
ck("appendix có khối ch6", ch6Block.length > 2000);
ck("17 chú giải [109]-[125] đủ", [109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125].every((n) => ch6Block.includes(`**[${n}] `)));
const annCount = [...ch6Block.matchAll(/\*\*\[(\d+)\]/g)].map((m) => +m[1]);
ck("đúng 17 chú giải đánh số trong khối", annCount.length === 17);
ck("7 đoạn datasets", ["Reflection accounting", "Error-map datasets", "Corrective-loop measurements", "Calibration and abstention instruments", "Reranking evaluation", "Training-robustness instruments", "Multimodal conflict instruments"].every((s) => ch6Block.includes(s)));

console.log("══ 8. OWNERSHIP b2/b9 + ARTIFACT KHÔNG LÂN (vùng cụm E không đụng) ══");
ck("§6.3 sở hữu chi phí LỚP (5–10 / 200–500)", s63.includes("5–10% processing time") && s63.includes("200–500%"));
ck("§6.3 sở hữu grader-first 40–60%", s63.includes("trims 40–60%"));
ck("§6.4 sở hữu trình tự", ["40 to 60%", "35–50%", "30–50% below", "25–40%", "20–30% of queries", "15–20% over static sequences"].every((s) => s64.includes(s)));
ck("§6.4 KHÔNG có chi phí lớp §6.3", !s64.includes("5–10%") && !s64.includes("200–500%") && !s64.includes("1–2% grader"));
ck("§6.3 KHÔNG có chuỗi '40 to 60%'", !s63.includes("40 to 60%"));
ck("§6.4 KHÔNG có chuỗi '40–60%'", !s64.includes("40–60%"));
ck("§6.4 trỏ chéo §6.3 tường minh", s64.includes("starting from the error map of §6.3"));
ck("0 mảng adaptive-future lặp nguyên văn", (body.match(/improve cost-effectiveness by/g) || []).length === 0 && (body.match(/cost-effectiveness 20–30%/g) || []).length <= 1 && (body.match(/30–50% better cost-effectiveness/g) || []).length <= 1);
ck("§6.6 KHÔNG lấn artifact §6.2 CRAG (retrieval evaluator/T5-large/Final Confidence)", !s66.includes("retrieval evaluator") && !s66.includes("T5-large") && !s66.includes("Final Confidence"));
ck("§6.6 KHÔNG lấn §6.5 stopping point", !s66.includes("diminishing-returns threshold"));
ck("§6.7/§6.8 KHÔNG lấn artifact §6.2/§6.5/§6.6", !(s67 + s68).includes("retrieval evaluator") && !(s67 + s68).includes("T5-large") && !(s67 + s68).includes("Final Confidence") && !(s67 + s68).includes("diminishing-returns threshold") && !(s67 + s68).includes("How confident are you in this answer"));
ck("§6.7 KHÔNG công thức RRF (chỉ 1 lượt role — công thức giữ ch2)", (s67.match(/Reciprocal Rank Fusion/g) || []).length === 1 && !s67.includes("1/(") && !s67.includes("k + rank"));
ck("§6.7 KHÔNG bảng so sánh reranker ch2 (0 RankGPT/ColBERT/PLAID)", !(s67 + s68).includes("ColBERT") && !(s67 + s68).includes("PLAID"));

console.log("══ 9. TRANSITION 2 ĐẦU CHƯƠNG ══");
ck("ch6 intro nối §5.12 ch5 (mirror + promised)", body.includes("handing this chapter a mirror") && body.includes("Chapter 1 promised self-reflection"));
ck("ch5 §5.12 đúng lời hứa (DB)", body5.includes("self-reflection, the intervention Chapter 1 promised"));
ck("§6.10 transition ch7 (routers/active/agentic)", body.includes("Routers, active retrieval, and agentic control govern how much retrieval happens at all"));
ck("ch0 §1.8 hứa ch6 + ch7 (DB)", body0.includes("Chapter 6 lets the system reflect on and correct its own retrieval") && body0.includes("Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control"));
ck("§6.10 'promised next' khớp trình tự ch0", body.includes("the intervention Chapter 1 promised next"));
ck("§6.5 forward-ref ch7 router (không lấn adaptive depth)", body.includes("how much retrieval to attempt before any loop starts is a routing question — Chapter 7's question"));
ck("ch0 KHÔNG chứa mảng confidence/calibration (card chính trọn ch6)", !/confidence|calibrat/i.test(body0));
ck("§6.8 khép cụm E bridge sang §6.9 (prevention layers → sources disagree)", s68.includes("Both of this chapter's prevention layers") && body.indexOf("Both of this chapter's prevention layers") < i69n);

console.log("══ 10. BYTE-IDENTICAL PHẦN KHÔNG ĐỤNG ══");
const sizes = { ch0: 50036, ch1: 42782, ch2: 82425, ch3: 73682, ch5: 143222 };
for (const [k, v] of Object.entries(sizes)) {
  const id = { ch0: "e34477c1-4c33-474f-83f1-84854b8bf911", ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch3: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch5: CH5 }[k];
  const c = (await get(`body:${id}`)).length;
  ck(`${k} nguyên vẹn (${v} chars)`, c === v, `${c}`);
}
const backupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-backups/body-before-expand.md", "utf-8");
ck("backup body-before-expand khớp body trước mở rộng (16.085 từ)", wc(backupBody) === 16085);
const dumpBackup = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-body-backup.md", "utf-8");
ck("dump đợt 9 khớp backup (2 bản chốt 16.085)", backupBody === dumpBackup);
const i67b = backupBody.indexOf("## 6.7 "), i69b = backupBody.indexOf("## 6.9 ");
ck("head (intro + §6.1–§6.6) byte-identical", body.slice(0, i67n) === backupBody.slice(0, i67b), `${i67n} chars`);
ck("tail (§6.9–§6.10) byte-identical", body.slice(i69n) === backupBody.slice(i69b), `${body.length - i69n} chars`);

console.log("══ 11. PHÂN BỔ TRÍCH TỪNG MỤC (đo sau mở rộng cụm E) ══");
const heads2 = [...body.matchAll(/^## (6\.\d+.*?)$/gm)];
const perSec = {};
for (let i = 0; i < heads2.length; i++) {
  const from = heads2[i].index, to = i + 1 < heads2.length ? heads2[i + 1].index : body.length;
  const chunk = body.slice(from, to);
  const cs = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  perSec[i + 1] = { w: wc(chunk), c: cs.length };
  console.log(`     §6.${i + 1}: ${perSec[i + 1].w} từ · ${perSec[i + 1].c} trích`);
}
ck("§6.1 giữ nguyên đạt đích (3.400-3.600)", perSec[1].w >= 3400 && perSec[1].w <= 3600, `${perSec[1].w} từ`);
ck("§6.2 giữ nguyên đạt đích (1.550-1.750)", perSec[2].w >= 1550 && perSec[2].w <= 1750, `${perSec[2].w} từ`);
ck("§6.3 giữ nguyên đạt đích (2.700-2.900)", perSec[3].w >= 2700 && perSec[3].w <= 2900, `${perSec[3].w} từ`);
ck("§6.4 giữ nguyên đạt đích (1.450-1.650)", perSec[4].w >= 1450 && perSec[4].w <= 1650, `${perSec[4].w} từ`);
ck("§6.5 giữ nguyên đạt đích (1.150-1.350)", perSec[5].w >= 1150 && perSec[5].w <= 1350, `${perSec[5].w} từ`);
ck("§6.6 giữ nguyên đạt đích (3.000-3.200)", perSec[6].w >= 3000 && perSec[6].w <= 3200, `${perSec[6].w} từ`);
ck("§6.7 đạt đích bảng 2.3 (2.200-2.400)", perSec[7].w >= 2200 && perSec[7].w <= 2400, `${perSec[7].w} từ (đợt 8: 633)`);
ck("§6.7 trích tăng sau mở rộng (50-100 lượt, pool 5 nguồn b8)", perSec[7].c >= 50 && perSec[7].c <= 100, `${perSec[7].c} lượt (đợt 8: 30)`);
ck("§6.8 đạt đích bảng 2.3 (1.250-1.400)", perSec[8].w >= 1250 && perSec[8].w <= 1400, `${perSec[8].w} từ (đợt 8: 371)`);
ck("§6.8 trích tăng sau mở rộng (30-60 lượt, pool 2 nguồn b4)", perSec[8].c >= 30 && perSec[8].c <= 60, `${perSec[8].c} lượt (đợt 8: 14)`);
ck("mục khác không đổi (657/451)", perSec[9].w === 657 && perSec[10].w === 451);
ck("mỗi mục §6.1-§6.9 có trích, §6.10 tổng hợp 0 trích", perSec[10].c === 0 && [1,2,3,4,5,6,7,8,9].every((s) => perSec[s].c > 0));

console.log("══ 12. CARD-CHECK CỤM E — §6.7 THEO WORKLIST E1.1–E1.6 + §6.8 THEO E2.1–E2.5 ══");
const c67 = [...s67.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c68 = [...s68.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const per67 = {}, per68 = {};
for (const n of c67) per67[n] = (per67[n] || 0) + 1;
for (const n of c68) per68[n] = (per68[n] || 0) + 1;
ck("pool §6.7 đúng 5 nguồn b8 đã map ([8][12][37][38] tái dùng + [116] Bridging)", new Set(c67).size === 5 && [...new Set(c67)].every((n) => [8, 12, 37, 38, 116].includes(n)), [...new Set(c67)].sort((a, b) => a - b).join(","));
ck("pool §6.8 đúng 2 nguồn b4 ([17][37] tái dùng)", new Set(c68).size === 2 && [...new Set(c68)].every((n) => [17, 37].includes(n)), [...new Set(c68)].sort((a, b) => a - b).join(","));
ck("0 nguồn [109]+ ngoài [116] trong cụm E (FA_SEC)", ![...new Set([...c67, ...c68])].some((n) => n >= 109 && n !== 116));
const paras67 = s67.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras68 = s68.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
ck("§6.7 = 6 đoạn (E1.1–E1.6) · §6.8 = 5 đoạn (E2.1–E2.5)", paras67.length === 6 && paras68.length === 5, `${paras67.length}+${paras68.length} đoạn`);
const bw67 = paras67.map(wc), bw68 = paras68.map(wc);
console.log(`     khối E1.1–E1.6: ${bw67.join(" / ")} từ · khối E2.1–E2.5: ${bw68.join(" / ")} từ`);
const band67 = [[350, 390], [320, 360], [380, 420], [400, 440], [380, 420], [350, 390]];
const band68 = [[230, 260], [250, 280], [250, 280], [230, 260], [230, 260]];
let blkOK = true;
bw67.forEach((w, i) => { if (w < band67[i][0] || w > band67[i][1]) { blkOK = false; console.log(`     ★ E1.${i + 1}: ${w} ngoài ${band67[i].join("–")}`); } });
bw68.forEach((w, i) => { if (w < band68[i][0] || w > band68[i][1]) { blkOK = false; console.log(`     ★ E2.${i + 1}: ${w} ngoài ${band68[i].join("–")}`); } });
ck("mọi khối trong băng worklist cụm E", blkOK);
const blockProbes = [
  ["E1.1-guard", "The gate exists because the pool will not clean itself"],
  ["E1.1 poisoned-pool frame", "RAG's whole evolution is a sequence of answers to the generation step's oldest tendency"],
  ["E1.2 pedigree", "the pedigree is older than the hypothetical-document strategy that spread it"],
  ["E1.2 correction presumes", "The correction presumes the external knowledge is external"],
  ["E1.3 ledger", "an explicit ledger, not a gestalt"],
  ["E1.3 credibility pass", "the credibility pass is where the pipeline learns otherwise"],
  ["E1.4 equaliser", "In this role it is the equaliser"],
  ["E1.4 corroboration", "The logic is corroboration"],
  ["E1.5 dimensions", "the dimensions do not share"],
  ["E1.5 placement debate", "The placement debate is genuine rather than rhetorical"],
  ["E1.6 adaptive thread", "The adaptive thread spends the budget where it pays"],
  ["E1.6 metadata", "Metadata is the pool volunteering its provenance"],
  ["E2.1 ordinary failure", "The failure is ordinary rather than exceptional"],
  ["E2.2 small diff", "a paradigm shift with a small diff"],
  ["E2.3 trained tell", "The attention patterns are the trained tell"],
  ["E2.4 mirror image", "the mirror image of the robustness"],
  ["E2.5 honest advertisement", "The healthcare case is the honest advertisement"],
  ["E2.5 bridge §6.9", "into multimodal pools where the sources themselves disagree"],
];
for (const [name, s] of blockProbes) ck(name, (s67 + s68).includes(s));
ck("guard câu E1.1 đúng 1 lần toàn body", body.split("The gate exists because the pool will not clean itself").length - 1 === 1);
ck("衜 b8[5] legal/healthcare detail KHÔNG dùng ('evaluate the relevance and accuracy' 0 lượt)", !(s67 + s68).includes("evaluate the relevance and accuracy"));
ck("衜 b4[1] attention detail KHÔNG dùng ('consistently relevant across multiple documents' 0 lượt)", !(s67 + s68).includes("consistently relevant across multiple documents"));
ck("衜 b8[3] adaptive detail KHÔNG dùng ('adaptive reranking strategies' 0 lượt)", !(s67 + s68).includes("adaptive reranking strategies"));
// skeleton nguyên văn sau ghi
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const flat67 = strip(s67), flat68 = strip(s68);
const sents67 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-cur-s67.md", "utf-8"));
const sents68 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-cur-s68.md", "utf-8"));
let missS67 = 0, missS68 = 0;
for (const s of sents67) if (!flat67.includes(s)) { missS67++; console.log(`     ★ thiếu §6.7: ${s.slice(0, 70)}...`); }
for (const s of sents68) if (!flat68.includes(s)) { missS68++; console.log(`     ★ thiếu §6.8: ${s.slice(0, 70)}...`); }
ck("19 câu skeleton §6.7 còn nguyên văn trong body DB", missS67 === 0, `${sents67.length - missS67}/${sents67.length}`);
ck("11 câu skeleton §6.8 còn nguyên văn trong body DB", missS68 === 0, `${sents68.length - missS68}/${sents68.length}`);
console.log("     §6.7: " + Object.entries(per67).map(([k, v]) => `[${k}]:${v}`).join(" "));
console.log("     §6.8: " + Object.entries(per68).map(([k, v]) => `[${k}]:${v}`).join(" "));
ck("trục card b8 §6.7: [8]≥29 · [37]≥18 · [12]≥16 · [38]≥6 · [116]≥1", per67[8] >= 29 && per67[37] >= 18 && per67[12] >= 16 && per67[38] >= 6 && per67[116] >= 1,
  `[8]:${per67[8]} · [37]:${per67[37]} · [12]:${per67[12]} · [38]:${per67[38]} · [116]:${per67[116]}`);
ck("trục card b4 §6.8: [37]≥27 · [17]≥10", per68[37] >= 27 && per68[17] >= 10, `[37]:${per68[37]} · [17]:${per68[17]}`);

console.log(`\n════ KẾT QUẢ ĐỢT 9 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
if (FAIL > 0) process.exit(1);
