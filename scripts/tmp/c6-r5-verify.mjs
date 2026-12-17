// ĐỢT 6 CH6 (18/12/2026) — VERIFY SAU MỞ RỘNG CỤM B §6.2 + §6.5 (khuôn c6-r4-verify.mjs + card-check cụm B).
// Khuôn chốt: cấu trúc · trích · patch-probes · 32 probe hệ · numcheck quy tắc đặc biệt ·
// name-drop cấm · trích treo toàn sách · refs/appendix · ownership b2/b9 · transition 2 đầu ·
// byte-identical 3 vùng không đụng (head intro+§6.1 · mid §6.3-§6.4 · tail §6.6-§6.10 + ch0-ch5 + refs) ·
// phân bổ trích từng mục · MỚI ĐỢT 6: card-check cụm B (12 khối B1.1–B1.6 + B2.1–B2.6 theo worklist
// + 34 câu skeleton + pool 8+6 nguồn + [11] 5 lượt + 衜 dự trữ KHÔNG dùng). CHỈ ĐỌC.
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

console.log("══ 1. CẤU TRÚC BODY ══");
const words = wc(body);
ck("body trong băng đợt 6 (10.550-11.150)", words >= 10550 && words <= 11150, `${words} từ (9.048 + ${words - 9048})`);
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
ck("references 125 mục liên tục 1-125 (nguyên vẹn đợt 6)", rNums.length === 125 && rNums.every((n, i) => n === i + 1));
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
ck("P4 mở rộng đợt 6: [11] 5 lượt hợp lệ (3 đợt 2-4 + 2 B1.2)", (body.match(/\[11\]/g) || []).length === 5, `${(body.match(/\[11\]/g) || []).length} lượt`);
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

console.log("══ 5. NUMCHECK QUY TẮC ĐẶC BIỆT (sau mở rộng cụm B) ══");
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
ck("10,000 queries daily", body.includes("10,000 queries daily"));
ck("prompt verbatim đúng 1 lượt", (body.match(/How confident are you in this answer\? \(0-100%\)/g) || []).length === 1);
const raw60 = [...body.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => body[m.index - 1] !== "–" && body.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
ck("60% đứng riêng đúng 2 lượt (§6.1 probe + §6.10 savings)", standalone60.length === 2, `thô ${raw60.length} (2 lọt trong 40–60%/40 to 60%)`);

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

console.log("══ 7. APPENDIX + CHÚ GIẢI (nguyên vẹn đợt 6) ══");
const ch6Block = apx.slice(apx.indexOf("## Chapter 6 — Self-Reflection"));
ck("appendix có khối ch6", ch6Block.length > 2000);
ck("17 chú giải [109]-[125] đủ", [109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125].every((n) => ch6Block.includes(`**[${n}] `)));
const annCount = [...ch6Block.matchAll(/\*\*\[(\d+)\]/g)].map((m) => +m[1]);
ck("đúng 17 chú giải đánh số trong khối", annCount.length === 17);
ck("7 đoạn datasets", ["Reflection accounting", "Error-map datasets", "Corrective-loop measurements", "Calibration and abstention instruments", "Reranking evaluation", "Training-robustness instruments", "Multimodal conflict instruments"].every((s) => ch6Block.includes(s)));

console.log("══ 8. OWNERSHIP b2/b9 (mục 2.5 — vùng không đụng, tái xác nhận) ══");
const sec3 = body.slice(body.indexOf("## 6.3"), body.indexOf("## 6.4"));
const sec4 = body.slice(body.indexOf("## 6.4"), body.indexOf("## 6.5"));
ck("§6.3 sở hữu chi phí LỚP (5–10 / 200–500)", sec3.includes("5–10% processing time") && sec3.includes("200–500%"));
ck("§6.3 sở hữu grader-first 40–60%", sec3.includes("trims 40–60%"));
ck("§6.4 sở hữu trình tự", ["40 to 60%", "35–50%", "30–50% below", "25–40%", "20–30% of queries", "15–20% over static sequences"].every((s) => sec4.includes(s)));
ck("§6.4 KHÔNG có chi phí lớp §6.3", !sec4.includes("5–10%") && !sec4.includes("200–500%") && !sec4.includes("1–2% grader"));
ck("§6.3 KHÔNG có chuỗi '40 to 60%'", !sec3.includes("40 to 60%"));
ck("§6.4 trỏ chéo §6.3 tường minh", sec4.includes("starting from the error map of §6.3"));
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
const backupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r5-backups/body-before-expand.md", "utf-8");
ck("backup body-before-expand khớp body trước mở rộng (9.048 từ)", wc(backupBody) === 9048);
const dumpBackup = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r5-body-backup.md", "utf-8");
ck("dump đợt 6 khớp backup (2 bản chốt 9.048)", backupBody === dumpBackup);
const i62n = body.indexOf("## 6.2 "), i63n = body.indexOf("## 6.3 "), i65n = body.indexOf("## 6.5 "), i66n = body.indexOf("## 6.6 ");
const i62b = backupBody.indexOf("## 6.2 "), i63b = backupBody.indexOf("## 6.3 "), i65b = backupBody.indexOf("## 6.5 "), i66b = backupBody.indexOf("## 6.6 ");
ck("head (intro + §6.1) byte-identical", body.slice(0, i62n) === backupBody.slice(0, i62b), `${i62n} chars`);
ck("mid (§6.3–§6.4) byte-identical", body.slice(i63n, i65n) === backupBody.slice(i63b, i65b), `${i65n - i63n} chars`);
ck("tail (§6.6–§6.10) byte-identical", body.slice(i66n) === backupBody.slice(i66b), `${body.length - i66n} chars`);

console.log("══ 11. PHÂN BỔ TRÍCH TỪNG MỤC (đo sau mở rộng cụm B) ══");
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
ck("§6.2 đạt đích bảng 2.3 (1.550-1.750)", perSec[2].w >= 1550 && perSec[2].w <= 1750, `${perSec[2].w} từ (đợt 5: 681)`);
ck("§6.5 đạt đích bảng 2.3 (1.150-1.350)", perSec[5].w >= 1150 && perSec[5].w <= 1350, `${perSec[5].w} từ (đợt 5: 438)`);
ck("§6.2 trích tăng sau mở rộng (≥40 lượt, pool 8 nguồn)", perSec[2].c >= 40 && perSec[2].c <= 90, `${perSec[2].c} lượt (đợt 5: 26)`);
ck("§6.5 trích tăng sau mở rộng (≥32 lượt, pool 6 nguồn)", perSec[5].c >= 32 && perSec[5].c <= 80, `${perSec[5].c} lượt (đợt 5: 20)`);
ck("mục khác không đổi lệch", [3, 4, 6, 7, 8, 9].every((s) => perSec[s].w > 300), "tất cả >300 từ");
ck("mỗi mục §6.1-§6.9 có trích, §6.10 tổng hợp 0 trích", perSec[10].c === 0 && [1,2,3,4,5,6,7,8,9].every((s) => perSec[s].c > 0));

console.log("══ 12. CARD-CHECK CỤM B — §6.2 + §6.5 THEO WORKLIST B1.1–B1.6 + B2.1–B2.6 (MỚI ĐỢT 6) ══");
const s62 = body.slice(i62n, i63n);
const s65 = body.slice(i65n, i66n);
const c62 = [...s62.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c65 = [...s65.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
ck("pool §6.2 đúng 8 nguồn b5 đã map", new Set(c62).size === 8 && [...new Set(c62)].every((n) => [6, 11, 13, 15, 18, 40, 115, 116].includes(n)), [...new Set(c62)].sort((a, b) => a - b).join(","));
ck("pool §6.5 đúng 6 nguồn b6 đã map", new Set(c65).size === 6 && [...new Set(c65)].every((n) => [1, 6, 8, 37, 75, 118].includes(n)), [...new Set(c65)].sort((a, b) => a - b).join(","));
ck("0 nguồn [109]-[114]/[117]/[119]+ trong §6.2", ![...new Set(c62)].some((n) => (n >= 109 && n <= 114) || n === 117 || (n >= 119 && n <= 125)));
ck("0 nguồn [109]-[117]/[119]+ trong §6.5", ![...new Set(c65)].some((n) => (n >= 109 && n <= 117) || (n >= 119 && n <= 125)));
const paras62 = s62.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras65 = s65.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
ck("§6.2 = 8 đoạn (6 khối, B1.2 xẻ bởi fenced)", paras62.length === 8, `${paras62.length} đoạn`);
ck("§6.5 = 6 đoạn (6 khối B2.1–B2.6)", paras65.length === 6, `${paras65.length} đoạn`);
const isF = paras62.map((p) => /^```/.test(p));
ck("fenced formula là đoạn thứ 3 của §6.2", isF[2] && isF.filter(Boolean).length === 1);
const bw = paras62.map(wc), b5w = paras65.map(wc);
const blocks62 = [bw[0], bw[1] + bw[3], bw[4], bw[5], bw[6], bw[7]];
console.log(`     khối §6.2: ${blocks62.join(" / ")} từ · khối §6.5: ${b5w.join(" / ")} từ`);
const band62 = [[195, 300], [255, 380], [212, 322], [238, 356], [195, 300], [195, 300]];
const band65 = [[160, 253], [160, 253], [160, 253], [170, 264], [153, 241], [153, 241]];
let blkOK = true;
blocks62.forEach((w, i) => { if (w < band62[i][0] || w > band62[i][1]) { blkOK = false; console.log(`     ★ B1.${i + 1}: ${w} ngoài ${band62[i].join("–")}`); } });
b5w.forEach((w, i) => { if (w < band65[i][0] || w > band65[i][1]) { blkOK = false; console.log(`     ★ B2.${i + 1}: ${w} ngoài ${band65[i].join("–")}`); } });
ck("mọi khối trong biên vận hành", blkOK);
const blockProbes = [
  ["B1.1 knowledge currency", "the knowledge currency problem, a static store falling behind"],
  ["B1.1 false sense", "creates a false sense of reliability"],
  ["B1.1 bottleneck", "a standing bottleneck of retrieval"],
  ["B1.2 division of labour", "division of labour rather than a single smarter retriever"],
  ["B1.2 handoff", "each handoff is a decision the next stage can refuse"],
  ["B1.2 score gauges", "each score on a 0-to-1 scale, the weighted sum a single verdict"],
  ["B1.2 targeted intent", "aimed at the shelf the knowledge base actually indexes"],
  ["B1.2 labelled datasets", "rigorous evaluation on manually labelled datasets"],
  ["B1.3 hybrid design", "The hybrid is the design, not a patch"],
  ["B1.3 step unpack", "content freshness, and expertise indicators"],
  ["B1.3 real-time update", "effectively updating its knowledge base in real time"],
  ["B1.3 FDA case", "contradicts recent FDA guidance resolves in favour of the guidance"],
  ["B1.4 ledger lead", "puts its trade on the table"],
  ["B1.4 asymmetry", "the largest gains land on the queries static pipelines fail hardest"],
  ["B1.4 frontier effect", "The stratification reads as a frontier effect"],
  ["B1.4 maintenance dial", "threshold tuning is maintenance work rather than installation"],
  ["B1.5 KB dependence", "poorly structured or incomplete knowledge base the system struggles to identify appropriate rewrite strategies"],
  ["B1.5 overload", "numerous conflicting results force robust mechanisms for evaluating source credibility"],
  ["B1.5 meter", "a service with a meter running"],
  ["B1.6 two things", "Each domain buys the same two things"],
  ["B1.6 self-improving", "refine their own knowledge bases and retrieval strategies on performance feedback"],
  ["B1.6 standard component", "a standard component of advanced RAG implementations"],
  ["B2.1 parallel paths", "explores multiple retrieval paths simultaneously"],
  ["B2.1 disposable/dear", "Drafting is cheap enough to be disposable, verification dear enough to be rationed"],
  ["B2.1 heaviest", "most of the retrieval effort runs on minimal resources, domain-specific knowledge integration included"],
  ["B2.2 filter honest", "only the most uncertain or critical parts of a response go up for expensive verification"],
  ["B2.2 KG mechanism", "grounding retrieval in structured knowledge representations minimises the factual inaccuracies"],
  ["B2.2 stage-by-stage", "model size is set against task complexity stage by stage"],
  ["B2.3 progressive", "zeros in on relevant information over time"],
  ["B2.3 one connection per cycle", "one connection per cycle"],
  ["B2.3 compound", "The loop buys relevance the way compound interest buys capital"],
  ["B2.4 art and science", "Identifying the threshold is art and science at once"],
  ["B2.4 topology basis", "analysing the strength of connections between concepts predicts"],
  ["B2.4 budget", "Stopping is also a budget decision"],
  ["B2.5 tailoring", "The net-savings criticism is a tailoring argument at root"],
  ["B2.5 costume", "an architecture question wearing an economics costume"],
  ["B2.5 no one-size", "the difference between savings and their negation"],
  ["B2.6 adaptive scale", "scale gracefully with requirements and constraints"],
  ["B2.6 enterprise infra", "on existing infrastructure rather than rebuilding around it"],
  ["B2.6 know when to quit", "the systems that know when to quit are the ones that can afford to start"],
];
for (const [name, s] of blockProbes) ck(name, (name.startsWith("B1") ? s62 : s65).includes(s));
ck("guard câu B1.6 đúng 1 lần toàn body", body.split("the recognition that retrieval can fail is becoming part of what a serious pipeline assumes").length - 1 === 1);
ck("衜 dự trữ cụm B KHÔNG dùng: 'educational' 0 trong 2 vùng", !/educational/i.test(s62 + s65));
ck("衜 police workflow KHÔNG triển khai: 'police equipment' 1 lượt (skeleton)", (body.match(/police equipment/g) || []).length === 1);
// skeleton nguyên văn sau ghi
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const flat62 = strip(s62), flat65 = strip(s65);
const sents62 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r5-cur-s62.md", "utf-8"));
const sents65 = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r5-cur-s65.md", "utf-8"));
let missS = 0;
for (const s of sents62) if (!flat62.includes(s)) { missS++; console.log(`     ★ thiếu §6.2: ${s.slice(0, 70)}...`); }
for (const s of sents65) if (!flat65.includes(s)) { missS++; console.log(`     ★ thiếu §6.5: ${s.slice(0, 70)}...`); }
ck("34 câu skeleton đợt 2–4 còn nguyên văn (22 §6.2 + 12 §6.5)", missS === 0, `${sents62.length + sents65.length - missS}/${sents62.length + sents65.length}`);
const per62 = {}, per65 = {};
for (const n of c62) per62[n] = (per62[n] || 0) + 1;
for (const n of c65) per65[n] = (per65[n] || 0) + 1;
console.log("     §6.2: " + Object.entries(per62).map(([k, v]) => `[${k}]:${v}`).join(" "));
console.log("     §6.5: " + Object.entries(per65).map(([k, v]) => `[${k}]:${v}`).join(" "));
ck("trục §6.2: [11]=5 · [115]≥6 · [18]≥7 · [13]≥5 · [116]≥8 · [40]≥6 · [15]≥4 · [6]≥2",
  per62[11] === 5 && per62[115] >= 6 && per62[18] >= 7 && per62[13] >= 5 && per62[116] >= 8 && per62[40] >= 6 && per62[15] >= 4 && per62[6] >= 2,
  `[11]:${per62[11]} · [115]:${per62[115]} · [18]:${per62[18]} · [13]:${per62[13]} · [116]:${per62[116]} · [40]:${per62[40]} · [15]:${per62[15]} · [6]:${per62[6]}`);
ck("trục §6.5: [75]≥11 · [118]≥8 · [1]≥5 · [6]≥3 · [8]≥3 · [37]=2",
  per65[75] >= 11 && per65[118] >= 8 && per65[1] >= 5 && per65[6] >= 3 && per65[8] >= 3 && per65[37] === 2,
  `[75]:${per65[75]} · [118]:${per65[118]} · [1]:${per65[1]} · [6]:${per65[6]} · [8]:${per65[8]} · [37]:${per65[37]}`);

console.log(`\n════ KẾT QUẢ ĐỢT 6 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
if (FAIL > 0) process.exit(1);
