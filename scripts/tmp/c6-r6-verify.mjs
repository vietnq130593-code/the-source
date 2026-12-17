// ĐỢT 7 CH6 (18/12/2026) — VERIFY SAU MỞ RỘNG CỤM C §6.3 + §6.4 (khuôn c6-r5-verify.mjs + card-check cụm C).
// Khuôn chốt: cấu trúc · trích · patch-probes · 32 probe hệ · numcheck quy tắc đặc biệt ·
// name-drop cấm · trích treo toàn sách · refs/appendix · ownership b2/b9 trên VÙNG MỚI ·
// transition 2 đầu · byte-identical phần không đụng (head intro+§6.1+§6.2 · tail §6.5-§6.10
// + ch0-ch5 + refs) · phân bổ trích từng mục · MỚI ĐỢT 7: card-check cụm C (17 khối C1.1–C1.8 +
// C2.1–C2.9 theo worklist + 39 câu skeleton + pool 8+11 nguồn + trục card + 衜 dự trữ KHÔNG dùng).
// CHỈ ĐỌC.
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
const i63n = body.indexOf("## 6.3 "), i64n = body.indexOf("## 6.4 "), i65n = body.indexOf("## 6.5 "), i66n = body.indexOf("## 6.6 ");
const s63 = body.slice(i63n, i64n), s64 = body.slice(i64n, i65n);

console.log("══ 1. CẤU TRÚC BODY ══");
const words = wc(body);
ck("body trong băng đợt 7 (13.550-14.100)", words >= 13550 && words <= 14100, `${words} từ (10.706 + ${words - 10706})`);
const heads = [...body.matchAll(/^## 6\.(\d+)/gm)].map((m) => +m[1]);
ck("10 heading §6.1-§6.10 đúng thứ tự", heads.join(",") === "1,2,3,4,5,6,7,8,9,10", heads.join(","));
ck("intro trước §6.1 nguyên vẹn (>100 từ)", wc(body.slice(0, body.search(/^## 6\.1/m))) > 100, `${wc(body.slice(0, body.search(/^## 6\.1/m)))} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch6-", !/\{\{ch6-/.test(body));
ck("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ck("công thức CRAG fenced còn nguyên", body.includes("```\nFinal Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency\n```"));
ck("prompt verbatim còn nguyên", body.includes("How confident are you in this answer? (0-100%)"));

console.log("══ 2. TRÍCH DẪN ══");
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
ck("mọi trích trong [1]-[125]", uniq.every((n) => n >= 1 && n <= 125), `${uniq.length} nguồn khác nhau · ${cites.length} lượt`);
ck("17 nguồn mới [109]-[125] đều dùng", [109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125].every((n) => uniq.includes(n)));
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("references 125 mục liên tục 1-125 (nguyên vẹn đợt 7)", rNums.length === 125 && rNums.every((n, i) => n === i + 1));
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
ck("[11] 5 lượt hợp lệ (đợt 2-6, cụm C không đụng)", (body.match(/\[11\]/g) || []).length === 5, `${(body.match(/\[11\]/g) || []).length} lượt`);
ck("P12: [121] vẫn còn 2 lượt §6.6", (body.match(/\[121\]/g) || []).length === 2);

console.log("══ 4. CARD-CHECK VÒNG 1 — 32 probe chốt 9 hệ (chống tụt) ══");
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
  ["b8 poisoned pool", "carry the generating model's own hallucinations"],
  ["b8 Paris ví dụ", "Paris is the capital of Germany"],
  ["b8 RRF 2 câu không công thức", "the balance Chapter 3 details with its formula"],
  ["b8 cross-verification", "information appearing in multiple independent sources earns credibility"],
  ["b4 format triples", "query, oracle documents plus distractor documents, reasoning chain"],
  ["b4 ratio 30/70", "30%-distractor-to-70%-relevant ratio"],
  ["b4 self-supervised", "self-supervised distractor generation"],
  ["b3 Entity-A-X", "says Entity A has Property X"],
  ["b3 3 tiêu chí", "source credibility weighs provenance and reliability, temporal consistency"],
  ["b3 feedback loop", "resolved conflicts and their outcomes update the graph's evaluation criteria"],
  ["b3 asymmetrical lesion", "textual notes describe a lesion as asymmetrical while the image appears symmetrical"],
];
for (const [name, s] of sysProbes) ck(name, body.includes(s));

console.log("══ 5. NUMCHECK QUY TẮC ĐẶC BIỆT (sau mở rộng cụm C) ══");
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

console.log("══ 6. NAME-DROP CẶM (0 bằng chứng đợt 1 — 0 nhắc) ══");
const banned = ["Self-RAG", "SelfRAG", "CoVe", "Chain-of-Verification", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MIRIX", "MemFolder", "CobbleAI", "Document GraphRAG", "HiVe-Mem", "HybridRAG", "GNN-RAG", "KAPING", "SubgraphRAG", "Inner Monologue"];
let nb = 0;
for (const w of banned) { const n = (body.match(new RegExp(w.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "g")) || []).length; if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); } }
ck("0/25 name-drop cấm", nb === 0);
ck("tên được phép: CRAG · RAFT · TruthfulRAG · Speculative RAG có mặt", ["CRAG", "RAFT", "TruthfulRAG", "Speculative RAG"].every((w) => body.includes(w)));
ck("SkinMind tên đúng 1 lượt §6.9", (body.match(/SkinMind/g) || []).length === 1 && secOf(body.indexOf("SkinMind")) === 9);
ck("[65] trích đủ 2 mảng (§6.6 probing + §6.9 dermatology)", [6, 9].every((s) => {
  const hs = [...body.matchAll(new RegExp("\\[65\\]", "g"))];
  return hs.some((m) => secOf(m.index) === s);
}));
ck("TRIO chỉ §6.6 (tầng đoạn, [14] tái dùng)", (body.match(/TRIO/g) || []).length === 1 && secOf(body.indexOf("TRIO")) === 6);

console.log("══ 7. APPENDIX + CHÚ GIẢI (nguyên vẹn đợt 7) ══");
const ch6Block = apx.slice(apx.indexOf("## Chapter 6 — Self-Reflection"));
ck("appendix có khối ch6", ch6Block.length > 2000);
ck("17 chú giải [109]-[125] đủ", [109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125].every((n) => ch6Block.includes(`**[${n}] `)));
const annCount = [...ch6Block.matchAll(/\*\*\[(\d+)\]/g)].map((m) => +m[1]);
ck("đúng 17 chú giải đánh số trong khối", annCount.length === 17);
ck("7 đoạn datasets", ["Reflection accounting", "Error-map datasets", "Corrective-loop measurements", "Calibration and abstention instruments", "Reranking evaluation", "Training-robustness instruments", "Multimodal conflict instruments"].every((s) => ch6Block.includes(s)));

console.log("══ 8. OWNERSHIP b2/b9 (mục 2.5 — xác nhận TRÊN VÙNG MỚI) ══");
ck("§6.3 sở hữu chi phí LỚP (5–10 / 200–500)", s63.includes("5–10% processing time") && s63.includes("200–500%"));
ck("§6.3 sở hữu grader-first 40–60%", s63.includes("trims 40–60%"));
ck("§6.4 sở hữu trình tự", ["40 to 60%", "35–50%", "30–50% below", "25–40%", "20–30% of queries", "15–20% over static sequences"].every((s) => s64.includes(s)));
ck("§6.4 KHÔNG có chi phí lớp §6.3", !s64.includes("5–10%") && !s64.includes("200–500%") && !s64.includes("1–2% grader"));
ck("§6.3 KHÔNG có chuỗi '40 to 60%'", !s63.includes("40 to 60%"));
ck("§6.4 KHÔNG có chuỗi '40–60%'", !s64.includes("40–60%"));
ck("§6.4 trỏ chéo §6.3 tường minh", s64.includes("starting from the error map of §6.3"));
ck("0 mảng adaptive-future lặp nguyên văn", (body.match(/improve cost-effectiveness by/g) || []).length === 0 && (body.match(/cost-effectiveness 20–30%/g) || []).length <= 1 && (body.match(/30–50% better cost-effectiveness/g) || []).length <= 1);

console.log("══ 9. TRANSITION 2 ĐẦU CHƯƠNG ══");
ck("ch6 intro nối §5.12 ch5 (mirror + promised)", body.includes("handing this chapter a mirror") && body.includes("Chapter 1 promised self-reflection"));
ck("ch5 §5.12 đúng lời hứa (DB)", body5.includes("self-reflection, the intervention Chapter 1 promised"));
ck("§6.10 transition ch7 (routers/active/agentic)", body.includes("Routers, active retrieval, and agentic control govern how much retrieval happens at all"));
ck("ch0 §1.8 hứa ch6 + ch7 (DB)", body0.includes("Chapter 6 lets the system reflect on and correct its own retrieval") && body0.includes("Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control"));
ck("§6.10 'promised next' khớp trình tự ch0", body.includes("the intervention Chapter 1 promised next"));
ck("§6.5 forward-ref ch7 router (không lấn adaptive depth)", body.includes("how much retrieval to attempt before any loop starts is a routing question — Chapter 7's question"));

console.log("══ 10. BYTE-IDENTICAL PHẦN KHÔNG ĐỤNG ══");
const sizes = { ch0: 50036, ch1: 42782, ch2: 82425, ch3: 73682, ch5: 143222 };
for (const [k, v] of Object.entries(sizes)) {
  const id = { ch0: "e34477c1-4c33-474f-83f1-84854b8bf911", ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch3: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch5: CH5 }[k];
  const c = (await get(`body:${id}`)).length;
  ck(`${k} nguyên vẹn (${v} chars)`, c === v, `${c}`);
}
const backupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r6-backups/body-before-expand.md", "utf-8");
ck("backup body-before-expand khớp body trước mở rộng (10.706 từ)", wc(backupBody) === 10706);
const dumpBackup = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r6-body-backup.md", "utf-8");
ck("dump đợt 7 khớp backup (2 bản chốt 10.706)", backupBody === dumpBackup);
const i63b = backupBody.indexOf("## 6.3 "), i65b = backupBody.indexOf("## 6.5 ");
ck("head (intro + §6.1 + §6.2) byte-identical", body.slice(0, i63n) === backupBody.slice(0, i63b), `${i63n} chars`);
ck("tail (§6.5–§6.10) byte-identical", body.slice(i65n) === backupBody.slice(i65b), `${body.length - i65n} chars`);

console.log("══ 11. PHÂN BỔ TRÍCH TỪNG MỤC (đo sau mở rộng cụm C) ══");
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
ck("§6.3 đạt đích bảng 2.3 (2.700-2.900)", perSec[3].w >= 2700 && perSec[3].w <= 2900, `${perSec[3].w} từ (đợt 6: 780)`);
ck("§6.4 đạt đích bảng 2.3 (1.450-1.650)", perSec[4].w >= 1450 && perSec[4].w <= 1650, `${perSec[4].w} từ (đợt 6: 515)`);
ck("§6.5 giữ nguyên đạt đích (1.150-1.350)", perSec[5].w >= 1150 && perSec[5].w <= 1350, `${perSec[5].w} từ`);
ck("§6.3 trích tăng sau mở rộng (≥100 lượt, pool 8 nguồn)", perSec[3].c >= 100 && perSec[3].c <= 160, `${perSec[3].c} lượt (đợt 6: 41)`);
ck("§6.4 trích tăng sau mở rộng (≥70 lượt, pool 11 nguồn)", perSec[4].c >= 70 && perSec[4].c <= 130, `${perSec[4].c} lượt (đợt 6: 32)`);
ck("mục khác không đổi lệch", [6, 7, 8, 9].every((s) => perSec[s].w > 300), "tất cả >300 từ");
ck("mỗi mục §6.1-§6.9 có trích, §6.10 tổng hợp 0 trích", perSec[10].c === 0 && [1,2,3,4,5,6,7,8,9].every((s) => perSec[s].c > 0));

console.log("══ 12. CARD-CHECK CỤM C — §6.3 + §6.4 THEO WORKLIST C1.1–C1.8 + C2.1–C2.9 (MỚI ĐỢT 7) ══");
const c63 = [...s63.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c64 = [...s64.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
ck("pool §6.3 đúng 8 nguồn b2 đã map", new Set(c63).size === 8 && [...new Set(c63)].every((n) => [4, 12, 18, 21, 28, 37, 38, 116].includes(n)), [...new Set(c63)].sort((a, b) => a - b).join(","));
ck("pool §6.4 đúng 11 nguồn b9 đã map", new Set(c64).size === 11 && [...new Set(c64)].every((n) => [8, 12, 18, 21, 28, 37, 41, 82, 85, 116, 117].includes(n)), [...new Set(c64)].sort((a, b) => a - b).join(","));
ck("0 nguồn [109]-[115]/[117]+ trong §6.3 (FA_SEC — [116] Bridging hợp lệ)", ![...new Set(c63)].some((n) => (n >= 109 && n <= 115) || (n >= 117 && n <= 125)));
ck("0 nguồn [109]-[115]/[118]+ trong §6.4 (FA_SEC — [116]+[117] hợp lệ)", ![...new Set(c64)].some((n) => (n >= 109 && n <= 115) || (n >= 118 && n <= 125)));
const paras63 = s63.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras64 = s64.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
ck("§6.3 = 8 đoạn (8 khối C1.1–C1.8)", paras63.length === 8, `${paras63.length} đoạn`);
ck("§6.4 = 9 đoạn (9 khối C2.1–C2.9)", paras64.length === 9, `${paras64.length} đoạn`);
const b3w = paras63.map(wc), b4w = paras64.map(wc);
console.log(`     khối §6.3: ${b3w.join(" / ")} từ · khối §6.4: ${b4w.join(" / ")} từ`);
const band63 = [[295, 480], [295, 480], [295, 480], [285, 480], [285, 480], [240, 400], [240, 400], [145, 265]];
const band64 = [[135, 240], [135, 240], [135, 240], [125, 235], [125, 235], [135, 240], [135, 240], [125, 235], [100, 195]];
let blkOK = true;
b3w.forEach((w, i) => { if (w < band63[i][0] || w > band63[i][1]) { blkOK = false; console.log(`     ★ C1.${i + 1}: ${w} ngoài ${band63[i].join("–")}`); } });
b4w.forEach((w, i) => { if (w < band64[i][0] || w > band64[i][1]) { blkOK = false; console.log(`     ★ C2.${i + 1}: ${w} ngoài ${band64[i].join("–")}`); } });
ck("mọi khối trong biên vận hành", blkOK);
const blockProbes = [
  ["C1.1 price points", "absence and mis-indexing answer to different tools at different prices"],
  ["C1.1 aging", "knowledge bases age faster than the questions stop coming"],
  ["C1.1 gate score", "grader systems assess whether the knowledge base contains sufficient information"],
  ["C1.1 double pay", "once for the search itself and once for integrating what comes back"],
  ["C1.2 quiet type", "nothing is missing, and retrieval still returns nothing useful"],
  ["C1.2 synonym edge", "letting reformulation follow the synonym edge rather than guess at paraphrase"],
  ["C1.2 discrimination", "stamps answerable questions unanswerable"],
  ["C1.2 temporal success", "fails in a standard system and succeeds against a graph that holds temporal relationships"],
  ["C1.2 modelling destiny", "misalignment-prone or misalignment-resistant"],
  ["C1.3 repository gap", "the gap is in the repository rather than the retrieval"],
  ["C1.3 currency", "absence concentrates exactly where currency matters most"],
  ["C1.3 seductive failure", "looks like success while answering a different question"],
  ["C1.3 hybrid discipline", "cutting the risk of importing inconsistency alongside novelty"],
  ["C1.3 acquisition problem", "keeping it closed is a standing acquisition problem"],
  ["C1.4 design decision", "make the sequence a design decision rather than a tuning detail"],
  ["C1.4 invoices", "the abstract percentages become invoices"],
  ["C1.4 capacity plan", "reads on a capacity plan"],
  ["C1.4 every currency", "the cheap tool is cheap in every currency the pipeline pays"],
  ["C1.5 capability upgrade", "a better ability to distinguish error types and match mitigations to them"],
  ["C1.5 connectivity", "a query whose concepts touch nothing has an absence"],
  ["C1.5 traversal", "as traversal destinations, not guesses"],
  ["C1.5 structure not pile", "lands as structure rather than as pile"],
  ["C1.5 granularity ratio", "wins on the ratio rather than on either term alone"],
  ["C1.6 philosophical", "the disagreement is really about what knowledge representation should be"],
  ["C1.6 universal applicability", "the universal-applicability question follows"],
  ["C1.6 context-aware", "an argument for context-aware mechanisms rather than a winner"],
  ["C1.6 simplicity case", "may beat a coordination that is occasionally brilliant"],
  ["C1.6 provisional", "definitive guidelines stay provisional"],
  ["C1.7 race", "sequence as a race rather than a queue"],
  ["C1.7 ontology routing", "route case-law queries and statutory queries differently"],
  ["C1.7 inherits mistake", "mitigation selection inherits the mistake"],
  ["C1.7 collaboration", "make human-AI collaboration workable"],
  ["C1.7 one program", "measure the failure, price the options, choose adaptively"],
  ["C1.8 discipline", "What the framework adds up to is a discipline rather than a toolkit"],
  ["C1.8 honest at volume", "cheapest tool first where it suffices"],
  ["C1.8 scale vs answer", "separates the systems that scale from the systems that merely answer"],
  ["C2.1 tailored", "tailored approaches are what hold performance up while computational costs stay controlled"],
  ["C2.1 hidden variable", "Domain tolerance is the hidden variable"],
  ["C2.1 both directions", "insufficient resolution where only the expensive one could"],
  ["C2.2 prevention at source", "so the computational waste of processing flawed data through every subsequent step never happens"],
  ["C2.2 compound", "Filtering at the retrieval stage is what makes the saving compound"],
  ["C2.2 asymmetric", "because the error costs are asymmetric"],
  ["C2.2 largest relative", "the cheapest intervention posts the largest relative saving"],
  ["C2.3 in-place", "The economy is in-place modification"],
  ["C2.3 resources at hand", "with resources the system already has"],
  ["C2.3 whom reformulation serves", "users who employ different terminology than the knowledge base holds are exactly whom reformulation serves"],
  ["C2.3 thread", "keeps the conversational thread while improving the match"],
  ["C2.4 trade", "the trade that defines its price"],
  ["C2.4 asymmetry priced", "the ratio prices that asymmetry"],
  ["C2.4 existential", "The filtering demand is existential rather than preferential"],
  ["C2.4 unfiltered danger", "where the unfiltered alternative is most dangerous"],
  ["C2.5 prevention dividend", "The grader advantage is a prevention dividend"],
  ["C2.5 competitors", "measured against its nearest competitors"],
  ["C2.5 invert", "the economics invert rather than soften"],
  ["C2.6 priorities", "The reordering tracks each domain's priorities and constraints"],
  ["C2.6 fears", "the sequence a domain runs is a readable summary of what it fears"],
  ["C2.6 physical world", "extends beyond computational resources into the physical world"],
  ["C2.6 standing component", "a standing component rather than an emergency measure"],
  ["C2.7 monitoring", "monitoring turned into decision"],
  ["C2.7 substrate", "gives prediction a substrate"],
  ["C2.7 compound learning", "improving as the data does"],
  ["C2.7 behaviour", "stops merely having a strategy and starts choosing one"],
  ["C2.8 pricing nuance", "decisions get nuanced exactly as far as the pricing does"],
  ["C2.8 unpriced", "the diversity of real failures goes unpriced"],
  ["C2.8 timeliness", "as systems get better at assessing information timeliness"],
  ["C2.9 configurational", "The dependence is fundamental rather than configurational"],
  ["C2.9 balance", "What holds the three together is balance"],
  ["C2.9 sharpen", "promises to sharpen the cost-effectiveness of failure resolution further"],
];
for (const [name, s] of blockProbes) ck(name, (name.startsWith("C1") ? s63 : s64).includes(s));
ck("guard câu C1.8 đúng 1 lần toàn body", body.split("What the framework adds up to is a discipline rather than a toolkit").length - 1 === 1);
ck("衜 b2[5] temporal-causal detail KHÔNG dùng ('historical analysis' 0 lượt §6.3)", !/historical analysis/i.test(s63));
ck("衜 b2[6] legal/medical depth KHÔNG dùng ('new legislation...' đúng 1 lượt baseline)", s63.split("new legislation, court rulings, and regulatory changes").length - 1 === 1);
ck("衜 b9[13] temporal expansion KHÔNG dùng ('assessing information timeliness' đúng 1 lượt)", s64.split("assessing information timeliness").length - 1 === 1);
// skeleton nguyên văn sau ghi
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const flat63 = strip(s63), flat64 = strip(s64);
const sents63 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r6-cur-s63.md", "utf-8"));
const sents64 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r6-cur-s64.md", "utf-8"));
let missS = 0;
for (const s of sents63) if (!flat63.includes(s)) { missS++; console.log(`     ★ thiếu §6.3: ${s.slice(0, 70)}...`); }
for (const s of sents64) if (!flat64.includes(s)) { missS++; console.log(`     ★ thiếu §6.4: ${s.slice(0, 70)}...`); }
ck("39 câu skeleton đợt 2–4 còn nguyên văn (25 §6.3 + 14 §6.4)", missS === 0, `${sents63.length + sents64.length - missS}/${sents63.length + sents64.length}`);
const per63 = {}, per64 = {};
for (const n of c63) per63[n] = (per63[n] || 0) + 1;
for (const n of c64) per64[n] = (per64[n] || 0) + 1;
console.log("     §6.3: " + Object.entries(per63).map(([k, v]) => `[${k}]:${v}`).join(" "));
console.log("     §6.4: " + Object.entries(per64).map(([k, v]) => `[${k}]:${v}`).join(" "));
ck("trục §6.3: [21]≥14 · [4]≥17 · [37]≥18 · [116]≥18 · [38]≥16 · [12]≥9 · [28]≥9 · [18]≥6",
  per63[21] >= 14 && per63[4] >= 17 && per63[37] >= 18 && per63[116] >= 18 && per63[38] >= 16 && per63[12] >= 9 && per63[28] >= 9 && per63[18] >= 6,
  `[21]:${per63[21]} · [4]:${per63[4]} · [37]:${per63[37]} · [116]:${per63[116]} · [38]:${per63[38]} · [12]:${per63[12]} · [28]:${per63[28]} · [18]:${per63[18]}`);
ck("trục §6.4: [18]≥17 · [85]≥9 · [116]≥8 · [8]≥7 · [41]≥7 · [117]≥7 · [12]≥6 · [21]≥5 · [28]≥5 · [37]≥5 · [82]≥3",
  per64[18] >= 17 && per64[85] >= 9 && per64[116] >= 8 && per64[8] >= 7 && per64[41] >= 7 && per64[117] >= 7 && per64[12] >= 6 && per64[21] >= 5 && per64[28] >= 5 && per64[37] >= 5 && per64[82] >= 3,
  `[18]:${per64[18]} · [85]:${per64[85]} · [116]:${per64[116]} · [8]:${per64[8]} · [41]:${per64[41]} · [117]:${per64[117]} · [12]:${per64[12]} · [21]:${per64[21]} · [28]:${per64[28]} · [37]:${per64[37]} · [82]:${per64[82]}`);

console.log(`\n════ KẾT QUẢ ĐỢT 7 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
if (FAIL > 0) process.exit(1);
