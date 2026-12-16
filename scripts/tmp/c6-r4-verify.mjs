// ĐỢT 5 CH6 (18/12/2026) — VERIFY SAU MỞ RỘNG CỤM A §6.1 (khuôn c6-r3-verify.mjs + card-check cụm A).
// Khuôn chốt: cấu trúc · trích · patch-probes · 32 probe hệ · numcheck quy tắc đặc biệt ·
// name-drop cấm · trích treo toàn sách · refs/appendix · ownership b2/b9 · transition 2 đầu ·
// byte-identical phần không đụng (ch0-ch5 + preface-mảng + refs) · phân bổ trích từng mục ·
// MỚI ĐỢT 5: card-check cụm A (8 khối A1.1–A1.8 theo worklist + 26 câu skeleton + pool 10 nguồn
// + block probes + 60% standalone 2 lượt). CHỈ ĐỌC.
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
ck("body trong băng đợt 5 (8.950-9.300)", words >= 8950 && words <= 9300, `${words} từ (6.495 + ${words - 6495})`);
const heads = [...body.matchAll(/^## 6\.(\d+)/gm)].map((m) => +m[1]);
ck("10 heading §6.1-§6.10 đúng thứ tự", heads.join(",") === "1,2,3,4,5,6,7,8,9,10", heads.join(","));
ck("intro trước §6.1 nguyên vẹn (>100 từ)", wc(body.slice(0, body.search(/^## 6\.1/m))) > 100, `${wc(body.slice(0, body.search(/^## 6\.1/m)))} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch6-", !/\{\{ch6-/.test(body));
ck("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ck("công thức CRAG fenced còn nguyên", body.includes("Final Confidence = w₁×Semantic Relevance + w₂×Factual Consistency + w₃×Completeness + w₄×Recency"));
ck("prompt verbatim còn nguyên", body.includes("How confident are you in this answer? (0-100%)"));

console.log("══ 2. TRÍCH DẪN ══");
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
ck("mọi trích trong [1]-[125]", uniq.every((n) => n >= 1 && n <= 125), `${uniq.length} nguồn khác nhau · ${cites.length} lượt`);
ck("17 nguồn mới [109]-[125] đều dùng", [109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125].every((n) => uniq.includes(n)));
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("references 125 mục liên tục 1-125 (nguyên vẹn đợt 5)", rNums.length === 125 && rNums.every((n, i) => n === i + 1));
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
ck("P4: [11] còn 3 lượt hợp lệ", (body.match(/\[11\]/g) || []).length === 3);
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

console.log("══ 5. NUMCHECK QUY TẮC ĐẶC BIỆT (sau mở rộng) ══");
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

console.log("══ 7. APPENDIX + CHÚ GIẢI (nguyên vẹn đợt 5) ══");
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

console.log("══ 10. BYTE-IDENTICAL PHẦN KHÔNG ĐỤNG ══");
const sizes = { ch0: 50036, ch1: 42782, ch2: 82425, ch3: 73682, ch5: 143222 };
for (const [k, v] of Object.entries(sizes)) {
  const id = { ch0: "e34477c1-4c33-474f-83f1-84854b8bf911", ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch3: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch5: CH5 }[k];
  const c = (await get(`body:${id}`)).length;
  ck(`${k} nguyên vẹn (${v} chars)`, c === v, `${c}`);
}
const backupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r4-backups/body-before-expand.md", "utf-8");
ck("backup body-before-expand khớp body trước mở rộng (6.495 từ)", wc(backupBody) === 6495);
const dumpBackup = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r4-body-backup.md", "utf-8");
ck("dump đợt 5 khớp backup (2 bản chốt 6.495)", backupBody === dumpBackup);
const i62b = body.indexOf("## 6.2 ");
const tailNew = body.slice(i62b);
const tailOld = backupBody.slice(backupBody.indexOf("## 6.2 "));
ck("§6.2-§6.10 + intro byte-identical sau mở rộng", tailNew === tailOld && body.slice(0, body.indexOf("## 6.1 ")) === backupBody.slice(0, backupBody.indexOf("## 6.1 ")));

console.log("══ 11. PHÂN BỔ TRÍCH TỪNG MỤC (đo sau mở rộng cụm A) ══");
const heads2 = [...body.matchAll(/^## (6\.\d+.*?)$/gm)];
const perSec = {};
for (let i = 0; i < heads2.length; i++) {
  const from = heads2[i].index, to = i + 1 < heads2.length ? heads2[i + 1].index : body.length;
  const chunk = body.slice(from, to);
  const cs = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  perSec[i + 1] = { w: wc(chunk), c: cs.length };
  console.log(`     §6.${i + 1}: ${perSec[i + 1].w} từ · ${perSec[i + 1].c} trích`);
}
ck("§6.1 đạt đích bảng 2.3 (3.400-3.600)", perSec[1].w >= 3400 && perSec[1].w <= 3600, `${perSec[1].w} từ (đợt 4: 904)`);
ck("§6.1 trích tăng sau mở rộng (≥90 lượt, pool 10 nguồn)", perSec[1].c >= 90 && perSec[1].c <= 150, `${perSec[1].c} lượt (đợt 4: 48)`);
ck("mục khác không đổi lệch", [2, 3, 4, 5, 6, 7, 8, 9].every((s) => perSec[s].w > 300), "tất cả >300 từ");
ck("mỗi mục §6.1-§6.9 có trích, §6.10 tổng hợp 0 trích", perSec[10].c === 0 && [1,2,3,4,5,6,7,8,9].every((s) => perSec[s].c > 0));

console.log("══ 12. CARD-CHECK CỤM A — §6.1 THEO WORKLIST A1.1–A1.8 (MỚI ĐỢT 5) ══");
const s61 = body.slice(body.indexOf("## 6.1 "), body.indexOf("## 6.2 "));
const s61c = [...s61.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
ck("pool §6.1 đúng 10 nguồn đã map", new Set(s61c).size === 10 && [...new Set(s61c)].every((n) => [1, 21, 42, 49, 109, 110, 111, 112, 113, 114].includes(n)), [...new Set(s61c)].sort((a, b) => a - b).join(","));
ck("0 nguồn [115]+ trong §6.1", ![...new Set(s61c)].some((n) => n >= 115));
const paras61 = s61.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
ck("8 khối A1.1–A1.8 = 8 đoạn văn", paras61.length === 8, `${paras61.length} đoạn`);
const blockWC = paras61.map(wc);
console.log(`     khối: ${blockWC.join(" / ")} từ (ước worklist 410–450/khối)`);
ck("mỗi khối trong biên vận hành 370–480", blockWC.every((w) => w >= 370 && w <= 480));
const blockProbes = [
  ["A1.1 mechanics", "holding a working memory of the thought process"],
  ["A1.1 hybrid dilemma", "err on the side of thoroughness"],
  ["A1.1 saving at source", "declines to generate the steps at all"],
  ["A1.1 standing question", "to what extent can internal critique stand in for external verification"],
  ["A1.2 boundary static", "no route to real-time information"],
  ["A1.2 zero-or-T edge", "token savings hold while queries stay inside the training distribution"],
  ["A1.2 latency", "external API calls and database queries"],
  ["A1.2 division of labour", "division of labour"],
  ["A1.3 datasets constructed", "they have to be constructed"],
  ["A1.3 expanded objective", "makes training substantially more challenging than standard language modelling"],
  ["A1.3 curriculum staging", "basic reflection first, more sophisticated self-evaluation"],
  ["A1.3 distillation", "smaller ones inherit the capability without the same computational outlay"],
  ["A1.3 subscription", "least like a bill and most like a subscription"],
  ["A1.4 walk steps", "validation steps a reviewer can walk"],
  ["A1.4 input-output lens", "input-output pairs"],
  ["A1.4 think-out-loud tension", "preserve the efficiency while supplying enough visibility"],
  ["A1.4 two-pass isolate", "isolates what reflection itself changed"],
  ["A1.5 decision model", "routes each input between thinking and answering"],
  ["A1.5 allocation", "high-uncertainty cases where reflection pays"],
  ["A1.5 probabilistic UQ", "the full distribution of possible outputs"],
  ["A1.5 misjudge gate", "gates everything downstream"],
  ["A1.6 cognitive failure", "cognitive failure rather than an engineering nuisance"],
  ["A1.6 experiment design", "looks less sophisticated than the incorrect one"],
  ["A1.6 explanation", "an association of longer, more complex reasoning with higher accuracy"],
  ["A1.6 remedy", "simple-correct answers over complex-incorrect ones"],
  ["A1.6 multi-agent gap", "no such external check"],
  ["A1.7 founding motivation", "it is a founding motivation"],
  ["A1.7 sparse waste", "process entire documents when only small portions contain relevant information"],
  ["A1.7 operating cost", "an operating cost rather than a benchmark flourish"],
  ["A1.7 gating", "gate the mechanism on whether internal reasoning justifies its cost"],
  ["A1.7 simple-task overhead", "reflection's extra machinery is pure overhead"],
  ["A1.8 router", "the router in the middle"],
  ["A1.8 G-CAST stale", "accurate-then-stale"],
  ["A1.8 KG foundation", "reliable foundation for internal reasoning"],
  ["A1.8 multi-agent benefit", "the multi-agent benefit without the multi-agent system"],
  ["A1.8 balance close", "efficiency, reliability, and autonomy are large, and the bills are at least knowable"],
];
for (const [name, s] of blockProbes) ck(name, s61.includes(s));
ck("guard câu A1.1 đúng 1 lần toàn body", body.split("holding a working memory of the thought process").length - 1 === 1);
const curS61File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r4-cur-s61.md", "utf-8").trimEnd();
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const flat61 = strip(s61);
const curParas = curS61File.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
let sents = [];
for (const p of curParas) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
sents = sents.map((s) => s.trim()).filter((s) => s.length > 45);
let missS = 0;
for (const s of sents) if (!flat61.includes(s)) { missS++; console.log(`     ★ thiếu: ${s.slice(0, 70)}...`); }
ck("26 câu skeleton đợt 2–4 còn nguyên văn trong §6.1 mới", missS === 0, `${sents.length - missS}/${sents.length}`);
const per61 = {};
for (const n of s61c) per61[n] = (per61[n] || 0) + 1;
console.log("     đếm từng nguồn §6.1: " + Object.entries(per61).map(([k, v]) => `[${k}]:${v}`).join(" "));
ck("[109] ≥ 12 lượt · [114] ≥ 20 lượt (2 trục card)", (per61[109] || 0) >= 12 && (per61[114] || 0) >= 20, `[109]:${per61[109] || 0} · [114]:${per61[114] || 0}`);

console.log(`\n════ KẾT QUẢ ĐỢT 5 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
if (FAIL > 0) process.exit(1);
