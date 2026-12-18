// ĐỢT 4 CH7 (18/12/2026) — VERIFY SAU VÁ P1–P8 (khuôn c6-r3-verify.mjs mở rộng cho ch7).
// 11 nhóm: cấu trúc · trích (336/53 + delta vá + first-appearance + lượt nguồn mới) · patch-probes ·
// card-check vòng 1 (154 ô/khối) · numcheck chốt · name-drop · ownership 3 điểm · transition 2 đầu ·
// toàn sách (refs/appendix byte-reconstruct từ backup đợt 3 + 7 chương + 0 treo) · byte-identical ·
// idempotent. CHỈ ĐỌC (trừ idempotent re-run patch — patch tự guard thoát). Mục tiêu 0 FAIL.
import { createRequire } from "module";
import { execSync } from "child_process";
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const T = "/home/z/my-project/scripts/tmp";
const LOG = [];
const get = async (key) => (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } }))?.contentMd || "";

let PASS = 0, FAIL = 0;
const ck = (name, cond, extra = "") => {
  const line = `  ${cond ? "PASS" : "★FAIL"}  ${name}${extra ? " — " + extra : ""}`;
  if (cond) PASS++; else FAIL++;
  console.log(line); LOG.push(line);
};
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const citesOf = (t) => {
  const out = [];
  for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) {
    const g = m[1].trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue;
    for (const x of g.split(",")) { const n = Number(x.trim()); if (n) out.push(n); }
  }
  return out;
};

const body = await get(`body:${CH7}`);
const apx = await get("appendix");
const refs = await get("references");
const body0 = await get(`body:${CH0}`);
const body6 = await get(`body:${CH6}`);
const preface = await get("preface");
const backupBody = fs.readFileSync(`${T}/c7-r3-backups/body-before-patch.md`, "utf-8");

const secOf = (() => {
  const hs = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
  return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
})();
const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));

console.log("══ 1. CẤU TRÚC BODY ══");
const words = wc(body);
ck("body trong băng đợt 4 (5.500-6.800)", words >= 5500 && words <= 6800, `${words} từ (6.421 trước vá +3 bracket-token)`);
ck("body đúng 6.424 sau vá (6.421 + 3 token bracket)", words === 6424, `${words}`);
const heads = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => +m[1]);
ck("12 heading §7.1-§7.12 đúng thứ tự", heads.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12", heads.join(","));
ck("intro trước §7.1 có nội dung ~280", wc(intro) >= 240 && wc(intro) <= 320, `${wc(intro)} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch7-", !/\{\{ch7-/.test(body));
ck("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
ck("công thức cosine fenced còn nguyên", body.includes("similarity = (A · B) / (||A|| × ||B||)"));
const expSec = { 0: [274, "intro"], 1: [514, "§7.1"], 2: [321, "§7.2"], 3: [402, "§7.3"], 4: [586, "§7.4"], 5: [760, "§7.5"], 6: [421, "§7.6"], 7: [504, "§7.7"], 8: [536, "§7.8"], 9: [349, "§7.9"], 10: [766, "§7.10"], 11: [730, "§7.11"], 12: [261, "§7.12"] };
let secWordsOK = true;
for (const [n, [w, label]] of Object.entries(expSec)) {
  const got = +n === 0 ? wc(intro) : wc(sec(+n));
  if (got !== w) { secWordsOK = false; console.log(`     ★ ${label}: ${got} ≠ ${w}`); }
}
ck("13 mục từ đúng phân bổ sau vá (intro+12)", secWordsOK, "274/514/321/402/586/760/421/504/536/349/766/730/261");

console.log("══ 2. TRÍCH DẪN — 333 → 336 lượt / 53 nguồn (delta +3 vá) ══");
const cites = citesOf(body);
const uniq = [...new Set(cites)];
ck("tổng trích 336 lượt / 53 nguồn", cites.length === 336 && uniq.length === 53, `${cites.length} lượt / ${uniq.length} nguồn (333 trước vá + 3: P1+1 P2+1 P4+1 P7+2 − P3−1 P5−1 P8−1)`);
ck("mọi trích trong [1]-[143]", uniq.every((n) => n >= 1 && n <= 143));
const citeB = citesOf(backupBody);
const deltaCnt = {};
for (const n of cites) deltaCnt[n] = (deltaCnt[n] || 0) + 1;
for (const n of citeB) deltaCnt[n] = (deltaCnt[n] || 0) - 1;
const delta = Object.fromEntries(Object.entries(deltaCnt).filter(([, c]) => c !== 0));
ck("delta lượt đúng kế hoạch vá: {3:−1, 12:+2, 14:−1, 18:+1, 21:+1, 24:−1, 37:+1, 108:+1}",
  JSON.stringify(Object.keys(delta).map(Number).sort((a, b) => a - b).reduce((o, k) => (o[k] = delta[k], o), {})) === JSON.stringify({ "3": -1, "12": 2, "14": -1, "18": 1, "21": 1, "24": -1, "37": 1, "108": 1 }),
  JSON.stringify(delta) + " — P2 thêm [37] vào bracket đã có [12]; P5 bỏ [14] giữ [65]");
const newCited = cites.filter((n) => n >= 126);
ck("51 lượt nguồn mới [126]-[143] KHÔNG đổi sau vá", newCited.length === 51, `${newCited.length} lượt`);
const expectedNew = { 126: 3, 127: 2, 128: 1, 129: 7, 130: 3, 131: 3, 132: 1, 133: 2, 134: 1, 135: 1, 136: 1, 137: 3, 138: 2, 139: 4, 140: 1, 141: 11, 142: 2, 143: 3 };
const gotNew = {};
for (const n of newCited) gotNew[n] = (gotNew[n] || 0) + 1;
ck("lượt từng nguồn mới khớp key-map đợt 3 (±0)", Object.entries(expectedNew).every(([n, c]) => gotNew[n] === c), JSON.stringify(gotNew));
const firstIdx = {};
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in firstIdx)) firstIdx[t] = m.index;
const faOrder = Object.entries(firstIdx).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
ck("first-appearance [126]→[143] tăng dần (KHÔNG lệch — vá chỉ đụng [1]-[125])", faOrder.join(",") === "126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143", faOrder.join(","));
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(rNums);
ck("0 trích treo body (mọi [n] có entry refs 143)", uniq.every((n) => refSet.has(n)));
ck("18 nguồn mới đều dùng đủ", [126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143].every((n) => uniq.includes(n)));
// 9 điểm map đặc biệt + GPTCache content-map + 3 nguồn 2-bài-1-số (đối chiếu lại sau vá)
ck("TRIO [14] §7.1 (b2[1]) + trích thuần [14] §7.9 (b4[8])", sec(1).includes("TRIO framework") && citesOf(sec(9)).includes(14) && citesOf(sec(1)).includes(14));
ck("MemOnce [23] §7.2 + §7.11", citesOf(sec(2)).includes(23) && citesOf(sec(11)).includes(23));
ck("b12'[8]'→[5] CommunityKG-RAG §7.11: 'community structures to refine similarity assessments [5]'", sec(11).includes("community structures to refine similarity assessments [5]"));
ck("MegaRAG [84] §7.9 name-evidence 1-2 câu", sec(9).includes("MegaRAG") && citesOf(sec(9)).includes(84));
ck("Simple-Is-Effective [3] 6 mục (§7.1 §7.2 §7.4 §7.5 §7.7 §7.9)", [1, 2, 4, 5, 7, 9].every((n) => citesOf(sec(n)).includes(3)) && ![3, 6, 8, 10, 11, 12].some((n) => citesOf(sec(n)).includes(3)));
ck("b1[1]→[21] §7.10 (60-70%/70%/60% kèm [21])", sec(10).includes("60-70%") && citesOf(sec(10)).includes(21));
ck("b6[3]→[75] §7.3 (CEO trace + margins)", sec(3).includes("CEO") && sec(3).includes("[75, 13]"));
ck("b10[4]→[18] §7.11 (40-60% calibrated)", sec(11).includes("properly calibrated") && citesOf(sec(11)).includes(18));
ck("b2[8]→[41] §7.1 (power systems + topic modelling anchored)", sec(1).includes("[44, 41]") && sec(1).includes("topic modelling anchored on a knowledge graph [41]"));
ck("GPTCache content-map [142]: 'high query similarity [142]' (KHÔNG phải MemOnce [23])", sec(11).includes("up to 40-60% in applications with high query similarity [142]"));
ck("3 nguồn 2-bài-1-số: [130] §7.6+§7.10 · [139] §7.11 · [141] §7.11", citesOf(sec(6)).includes(130) && citesOf(sec(10)).includes(130) && citesOf(sec(11)).includes(139) && citesOf(sec(11)).includes(141));
// phân bổ trích từng mục sau vá
const expCite = { 1: 40, 2: 25, 3: 22, 4: 31, 5: 45, 6: 20, 7: 39, 8: 18, 9: 23, 10: 33, 11: 40, 12: 0 };
let perOK = true;
for (let n = 1; n <= 12; n++) {
  const c = citesOf(sec(n)).length;
  if (c !== expCite[n]) { perOK = false; console.log(`     ★ §7.${n}: ${c} trích ≠ ${expCite[n]}`); }
}
ck("phân bổ trích từng mục sau vá (§7.3 +1 · §7.4 +0 · §7.7 +1 · §7.9 −1 · §7.10 +2)", perOK, "40/25/22/31/45/20/39/18/23/33/40/0");
ck("intro + §7.12 tổng hợp 0 trích", citesOf(intro).length === 0 && citesOf(sec(12)).length === 0);

console.log("══ 3. PATCH-PROBES P1-P8 (chuỗi 'trước' biến mất + 'sau' đúng 1 lần) ══");
const patchProbes = [
  ["P1", "plus temporal-causal encoding for narrative documents [18, 28], and tailored deployments", "plus temporal-causal encoding for narrative documents [28],"],
  ["P2", "the field split over when and how to retrieve during reasoning [12, 3, 37].", "retrieve during reasoning [12, 3]."],
  ["P3", "precedent alignment in law [12, 37].", "precedent alignment in law [12, 3, 37]."],
  ["P4", "education sizing retrieval depth to the student [108];", "education sizing retrieval depth to the student;"],
  ["P5", "one mechanism regardless of complexity [65];", "one mechanism regardless of complexity [65, 14];"],
  ["P6", "the speed and the quality of what the system knows [24, 12].", "what the system knows [24]."],
  ["P7", "a gap strategic sparse-plus-knowledge-guided implementation narrows [16, 21, 12].", "implementation narrows [16]."],
  ["P8", "self-improving frameworks that learn from their own outcomes [21, 12].", "their own outcomes [21, 12, 24]."],
];
for (const [id, afterS, beforeS] of patchProbes) {
  ck(`${id} áp đúng (sau 1 lần + trước biến mất)`, body.includes(afterS) && body.split(afterS).length - 1 === 1 && !body.includes(beforeS));
}
ck("P5: [14] §7.9 còn 2 lượt hợp lệ (iterative-refinement + component-level)", (sec(9).match(/\[14\]/g) || []).length === 2);
ck("P3: [3] §7.4 còn 7 lượt hợp lệ (when-how + IRCoT×2 + waste + real-money + honest-edges×2 — tổng citesOf)", citesOf(sec(4)).filter((n) => n === 3).length === 7);
ck("P8: [24] §7.10 còn 2 lượt hợp lệ (cycle-def + what-remains-hard)", (sec(10).match(/\[24\]/g) || []).length === 2);

console.log("══ 4. CARD-CHECK VÒNG 1 — 131 ô F × 11 hệ + phụ hệ (154 ô/khối probe) ══");
const CELLS = JSON.parse(fs.readFileSync(`${T}/c7-r3-cells.json`, "utf-8"));
let ccOK = 0, ccTotal = 0;
for (const [secName, cells] of CELLS) {
  const n = +secName.match(/§7\.(\d+)/)[1];
  const text = sec(n);
  let okc = 0;
  for (const [cellName, probes] of cells) {
    ccTotal++;
    const missing = probes.filter((p) => !text.includes(p));
    if (!missing.length) okc++; else console.log(`     ★ thiếu ${secName} ${cellName}: ${JSON.stringify(missing)}`);
  }
  ccOK += okc;
  ck(`${secName}: ${okc}/${cells.length} ô/khối baseline`, okc === cells.length);
}
ck("154/154 ô/khối baseline (131 ô F + 23 khối phụ hệ/mảng)", ccOK === ccTotal, `${ccOK}/${ccTotal}`);
const F_COUNTS = { 1: 12, 2: 11, 3: 14, 4: 12, 5: 12, 6: 12, 7: 12, 8: 11, 9: 9, 10: 13, 11: 13 };
let fSum = 0; for (const c of Object.values(F_COUNTS)) fSum += c;
ck("tổng ô F theo card = 131 (chuẩn 131 — 0 ô thiếu → KHÔNG ghi worklist cụm)", fSum === 131);
ck("7 phụ hệ đúng mục: IRCoT+budget §7.4 · determinants §7.2 · pause-resume §7.6 · subgraph §7.9 · orchestration §7.10 · threshold-opt §7.11 · education §7.7",
  sec(4).includes("retrieve at each stage of the reasoning chain") && sec(2).includes("Task complexity comes first") && sec(6).includes("pause; extract a search query") && sec(9).includes("relational structure of the domain") && sec(10).includes("single-agent against multi-agent") && sec(11).includes("adjust dynamically to query complexity") && sec(7).includes("education sizing retrieval depth to the student [108]"));

console.log("══ 5. NUMCHECK — probe số chốt + số kép + chống lặp chéo chương ══");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRC = fs.readFileSync(`${T}/c7-r0-bodies.txt`, "utf-8");
const artTxt = {};
const marks = [...SRC.matchAll(/@@@@ \[(\d{2})\]/g)].map((m) => ({ b: +m[1], idx: m.index }));
for (let i = 0; i < marks.length; i++) artTxt[marks[i].b] = norm(SRC.slice(marks[i].idx, i + 1 < marks.length ? marks[i + 1].idx : SRC.length));
const numProbes = [
  ["§7.1 latency 40-60% [14]", "40-60%", "40-60%", 2],
  ["§7.4 ops 40-60% [12]", "40-60%", "40-60%", 3],
  ["§7.5 gen-time 40-60% [12]", "40-60%", "40-60%", 7],
  ["§7.11 calibrated 40-60% [18]", "40-60%", "40-60%", 10],
  ["§7.11 high-similarity 40-60% [142]", "40-60%", "40-60%", 12],
  ["§7.4 resources '40 to 60 percent' (feed dạng số)", "40 to 60 percent", "40-60%", 3],
  ["§7.1 single-hop 20-30% [14]", "20-30%", "20-30%", 2],
  ["§7.3 margins 20-30% [75,13]", "20-30%", "20-30%", 6],
  ["§7.5 FLARE gen-time 20-30% [3]", "20-30%", "20-30%", 7],
  ["2 con 35% (enterprise [8] + IoT [44])", "35%", "35%", 2],
  ["dải 0.7-0.8 (b10/[18])", "0.7-0.8", "between 0.7 and 0.8", 10],
  ["dải 0.7-0.9 (b12/[141])", "0.7-0.9", "0.7 to 0.9", 12],
  ["3-5 times (§7.1 + ledger §7.12)", "3-5 times", "3-5 times", 2],
  ["CobbleAI 40% [22]", "up to 40% savings", "up to 40%", 2],
  ["adaptive 40% [6] §7.7", "up to 40% while maintaining", "up to 40%", 11],
  ["Self-Ask 40% fewer [24] §7.8", "40% fewer computational resources", "40% fewer computational resources", 9],
  ["§7.10 60-70% [21]", "60-70%", "60-70%", 1],
  ["§7.10 up to 70% [21]", "up to 70%", "up to 70%", 1],
  ["§7.10 up to 60% [21]", "up to 60%", "up to 60%", 1],
  ["§7.4 2-5% [12]", "2-5%", "2-5%", 3],
  ["§7.4 $0.10 [12]/[37]", "$0.10", "$0.10", 3],
  ["§7.4 $1.00 [37]", "$1.00", "$1.00", 3],
  ["§7.4 $200,000-$300,000 [12]", "$200,000-$300,000", "$200,000-$300,000", 3],
  ["§7.5 hybrid up to 30% [12]", "up to 30%", "up to 30%", 7],
  ["§7.8 95%/65%/78%/82% [24]", "95%", "95%", 9],
  ["§7.3 10,000+ benchmark", "10,000+", "10,000+", 6],
  ["§7.3 K=1, 3, 5, and 10 (feed K=1,3,5,10)", "K=1, 3, 5, and 10", "K=1,3,5,10", 6],
  ["§7.11 cosine -1 to 1", "-1 to 1", "-1 to 1", 12],
];
for (const [label, bNeedle, fNeedle, feed] of numProbes) {
  const bHit = [bNeedle, norm(bNeedle), bNeedle.replace(/-/g, "–")].some((v) => body.includes(v));
  const fHit = [fNeedle, norm(fNeedle), fNeedle.replace(/-/g, "–")].some((v) => artTxt[feed].includes(v));
  ck(`số chốt: ${label}`, bHit && fHit, `body:${bHit ? "✓" : "✗"} b${feed}:${fHit ? "✓" : "✗"}`);
}
ck("'40-60%' đúng 6 string (5 claim + 1 ledger §7.12)", (body.match(/40-60%/g) || []).length === 6);
ck("'40 to 60 percent' đúng 1 (§7.4 resources)", (body.match(/40 to 60 percent/g) || []).length === 1);
ck("'20-30%' đúng 3 (§7.1 · §7.3 · §7.5)", (body.match(/20-30%/g) || []).length === 3);
ck("'35%' đúng 2 lượt §7.1 (enterprise + IoT mỗi con 1 lần)", (body.match(/35%/g) || []).length === 2 && secOf(body.indexOf("35%")) === 1);
ck("2 dải KHÔNG gộp: 0.7-0.8 đúng 1 · 0.7-0.9 đúng 1", (body.match(/0\.7-0\.8/g) || []).length === 1 && (body.match(/0\.7-0\.9/g) || []).length === 1);
ck("'3-5 times' đúng 2 (§7.1 + §7.12 ledger)", (body.match(/3-5 times/g) || []).length === 2);
ck("chống lặp ch3 §4.3: 0 '50-60%' · 0 '90%' · 0 '50-70%'", !/50-60%/.test(body) && !/90%/.test(body) && !/50-70%/.test(body));
ck("chống lặp ch6 §6.1: 0 'token savings'", !/token savings/.test(body));
ck("STAR-RAG 28%/22% ch2 sở hữu — ch7: 0/0", !/28%/.test(body) && !/22%/.test(body));
ck("§7.10 bộ số [21] không lặp ch3: 60-70%/70%/60% đúng 1 mỗi con", (body.match(/60-70%/g) || []).length === 1 && (body.match(/up to 70%/g) || []).length === 1 && (body.match(/up to 60%/g) || []).length === 1);

console.log("══ 6. NAME-DROP CẤM (0 bằng chứng) + ReSearch ══");
let nb = 0;
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
for (const w of banned) {
  const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g");
  const n = (body.match(re) || []).length;
  if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); }
}
ck(`0/${banned.length} name-drop cấm (kể cả cụm khái niệm inner monologue/theory of mind/monte carlo — 0 lượt)`, nb === 0);
ck("literal 'ReSearch' = 0 toàn body (dương tính giả đợt 1)", !/\bReSearch\b/.test(body));
ck("3 ngoại lệ được phép nêu tên: BitDecoding-FP4 · ESSI (QuantStream3D mô tả 'geometry-aligned' kèm [140])", body.includes("BitDecoding-FP4") && body.includes("ESSI"));
ck("MegaRAG nêu đúng 1 lượt §7.9 · Talk2Doc 1 lượt §7.9 · TRIO 1 lượt §7.1", (body.match(/MegaRAG/g) || []).length === 1 && (body.match(/Talk2Doc/g) || []).length === 1 && (body.match(/TRIO/g) || []).length === 1);

console.log("══ 7. OWNERSHIP 3 ĐIỂM ══");
const shingle = (a, b) => {
  const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []);
  const wa = W(a), wb = new Set();
  for (let i = 0; i + 10 <= W(b).length; i++) wb.add(W(b).slice(i, i + 10).join(" "));
  const out = new Set();
  for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); }
  return [...out];
};
ck("§7.4 KHÔNG nhắc DRAGIN + KHÔNG 'Forward-Looking'", !/DRAGIN/.test(sec(4)) && !/Forward-Looking/.test(sec(4)));
ck("§7.4 'token-level' đúng 1 lần (liệt kê chỉ báo)", (sec(4).match(/token-level/g) || []).length === 1);
ck("§7.4 tham chiếu ngắn §7.5 đúng 1 câu", (sec(4).match(/Section 7\.5/g) || []).length === 1 && sec(4).includes("the one Section 7.5 takes up in depth"));
ck("§7.5 sở hữu 'Forward-Looking Active Retrieval' + token-level sâu", sec(5).includes("Forward-Looking Active Retrieval") && sec(5).includes("token by token") && sec(5).includes("token-level"));
ck("cost KHÔNG lấn: §7.4 0 'generation time' + 0 '20-30%'", !/generation time/.test(sec(4)) && !/20-30%/.test(sec(4)));
ck("cost KHÔNG lấn: §7.5 0 $0.10 / 2-5% / $200,000", !/\$0\.10/.test(sec(5)) && !/2-5%/.test(sec(5)) && !/\$200,000/.test(sec(5)));
const s45 = shingle(sec(4), sec(5));
ck("0 shingle 10-từ §7.4 ↔ §7.5 (tái chạy probe đợt 2)", s45.length === 0, `thực ${s45.length}`);
const b10Half = sec(11).slice(0, sec(11).indexOf("The matching half"));
const b12Half = sec(11).slice(sec(11).indexOf("The matching half"));
ck("§7.11 b10 trước (định lượng: 0.7-0.8 + calibrated + memory + protocols)", b10Half.includes("0.7-0.8") && b10Half.includes("properly calibrated"));
ck("§7.11 b12 sau (matching: công thức + SAE; precision: 0.7-0.9 + false-positives; implementation: overhead + KV + agent-adaptive)", b12Half.includes("similarity = (A · B)") && b12Half.includes("0.7-0.9") && b12Half.includes("false positives") && b12Half.includes("agent-adaptive serving"));
ck("2 mảng phân rõ: 0.7-0.8 chỉ b10 · 0.7-0.9 chỉ b12", !b12Half.includes("0.7-0.8") && !b10Half.includes("0.7-0.9"));
ck("2 con 40-60% đúng 2 nguồn riêng: [18] b10-half + [142] b12-half", b10Half.includes("properly calibrated") && b10Half.includes("[18]") && b12Half.includes("high query similarity [142]"));
const s1012 = shingle(b10Half, b12Half);
ck("0 shingle 10-từ giữa 2 mảng b10/b12 §7.11 (tái chạy probe đợt 2)", s1012.length === 0, `thực ${s1012.length}`);
ck("ReSearch xuyên: 'research-read-synthesis' chỉ §7.10 (1 lần), các mục khác 0 cơ chế lặp", (body.match(/research-read-synthesis/g) || []).length === 1 && sec(10).includes("research-read-synthesis") && ![1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12].some((n) => sec(n).includes("research-read-synthesis")));

console.log("══ 8. TRANSITION 2 ĐẦU CHƯƠNG ══");
ck("mầm 1: ch0 §1.8 — 'routers, active retrieval, and agentic control' đúng 1 lần (intro)", (intro.match(/routers, active retrieval, and agentic control/g) || []).length === 1);
ck("mầm 2: ch6 §6.10 — 'from correcting retrieval to deciding retrieval' đúng 1 lần", (body.match(/from correcting retrieval to deciding retrieval/g) || []).length === 1 && intro.includes("from correcting retrieval to deciding retrieval"));
ck("mầm 3: ch6 §6.5 — 'how much retrieval to attempt before the loop even starts' đúng 1 lần", (body.match(/how much retrieval to attempt before the loop even starts/g) || []).length === 1);
ck("ch6 §6.10 (DB) kết bằng lời hứa routers/active/agentic — nguyên vẹn", body6.includes("Routers, active retrieval, and agentic control govern how much retrieval happens at all"));
ck("ch0 §1.8 (DB) hứa ch7 nguyên văn", body0.includes("Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control"));
ck("§7.12 transition ch8 đúng 1 hướng 'measuring RAG'", sec(12).includes("measuring RAG") && sec(12).includes("Chapter 8"));
ck("0 'measuring RAG' ngoài §7.12", !intro.includes("measuring RAG") && ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].some((n) => sec(n).includes("measuring RAG")));

console.log("══ 9. TOÀN SÁCH — refs/appendix nguyên vẹn + 7 chương + 0 trích treo ══");
ck("refs 143 mục liên tục [1]-[143] không trùng", rNums.length === 143 && new Set(rNums).size === 143 && rNums.every((n, i) => n === i + 1));
const refs0 = fs.readFileSync(`${T}/c7-r2-backups/references-125.md`, "utf-8");
const refsBlock = fs.readFileSync(`${T}/c7-r2-refs-block.md`, "utf-8").trimEnd();
ck("refs BYTE-IDENTICAL với cấu trúc đợt 3 (references-125 + khối ch7)", refs === refs0.trimEnd() + "\n\n" + refsBlock + "\n");
const apx0 = fs.readFileSync(`${T}/c7-r2-backups/appendix-6chuong.md`, "utf-8");
const apxBlock = fs.readFileSync(`${T}/c7-r2-appendix-block.md`, "utf-8").trimEnd();
ck("appendix BYTE-IDENTICAL với cấu trúc đợt 3 (appendix-6chuong + khối ch7 — đợt 4 không đụng)", apx === apx0.trimEnd() + "\n\n" + apxBlock + "\n");
ck("appendix 7 khối chương đúng thứ tự", [...apx.matchAll(/^## Chapter (\d)/gm)].map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");
const ch7Apx = apx.slice(apx.indexOf("## Chapter 7"));
ck("18 chú giải [126]-[143] khớp title refs 18/18 (byte)", [126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143].every((n) => {
  const refTitle = ((refs.match(new RegExp(`^\\[${n}\\] (.+)$`, "m")) || [])[1] || "").split(" — ")[0].replace(/\.$/, "").trim();
  const ann = ((ch7Apx.match(new RegExp(`\\*\\*\\[${n}\\] (.+?)\\.\\*\\*`)) || [])[1] || "").trim();
  return ann === refTitle;
}));
ck("6 nhóm datasets khối ch7 (Routing · Active-retrieval cost · Mid-chain · Decomposition · Deep-research · Depth+caching)",
  ["Routing benchmarks", "Active-retrieval cost instruments", "Mid-chain search evaluation", "Decomposition benchmarks", "Deep-research efficiency instruments", "Depth and caching instruments"].every((s) => ch7Apx.includes(s)));
ck("appendix 0 trích treo", [...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]).every((n) => refSet.has(n)));
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true } });
const EXPECT_CH = [[0, 7184], [1, 6357], [2, 11321], [3, 12346], [4, 21020], [5, 20443], [6, 6424]];
for (const [o, w] of EXPECT_CH) {
  const c = chapters.find((x) => x.order === o);
  const s = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${c.id}` } } });
  ck(`body ch${o} "${c.title.slice(0, 26)}" nguyên vẹn ${w.toLocaleString("de-DE")} từ`, s && wc(s.contentMd) === w, `${wc(s?.contentMd || "")}`);
}
ck("preface nguyên vẹn 929 từ", wc(preface) === 929, `${wc(preface)}`);
ck("0 trích treo toàn sách (7 body + preface + appendix)", (await Promise.all(chapters.map(async (c) => citesOf((await get(`body:${c.id}`)) || "")))).flat().concat(citesOf(preface)).every((n) => refSet.has(n)));
ck("chapter #6 title khớp 'Routers' + order 6", /Routers/i.test(chapters.find((c) => c.order === 6).title));
ck("10 section đúng bộ (preface + 7 body + references + appendix)", (await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true } })).map((s) => s.key).sort().join(",") === ["appendix", "body:39d8dddf-f073-44fd-b44a-804384e22be1", "body:420a037e-a2aa-433f-832a-42148f6a4a69", "body:996c7448-a809-4365-b4aa-c0bce340a06a", "body:a558759c-d86b-44e0-88d2-3e1d21184537", "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555", "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0", "body:e34477c1-4c33-474f-83f1-84854b8bf911", "preface", "references"].join(","));

console.log("══ 10. BYTE-IDENTICAL PHẦN KHÔNG ĐỤNG + BACKUP ══");
const sizes = { ch0: 50036, ch1: 42782, ch2: 82425, ch3: 73682, ch5: 143222 };
for (const [k, v] of Object.entries(sizes)) {
  const id = { ch0: CH0, ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch3: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch5: "39d8dddf-f073-44fd-b44a-804384e22be1" }[k];
  const c = (await get(`body:${id}`)).length;
  ck(`${k} nguyên vẹn (${v} chars — snapshot c6 đợt 4)`, c === v, `${c}`);
}
ck("ch6 (Self-Reflection, order 5 — 'ch6' nội bộ) 20.443 từ chốt + 2 patch-probe c6-đợt-4 còn đúng (byte-stability)", wc(body6) === 20443 && body6.includes("at savings of up to 60% of the tokens") && body6.includes("or a distribution [3, 120, 119]"));
ck("backup body-before-patch khớp body trước vá (6.421 từ)", wc(backupBody) === 6421 && backupBody !== body);
ck("diff backup↔body: đúng 7 dòng đổi = 8 vá (P7+P8 cùng dòng §7.10)", (() => {
  const a = backupBody.split("\n"), b = body.split("\n");
  let d = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  return d === 7;
})(), "7 dòng (31·35·47·79·95·101·113) — P7+P8 chung dòng 113");

console.log("══ 11. IDEMPOTENT — patch lần 2 ══");
const before2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
let idOut = "";
try { idOut = execSync("bun scripts/tmp/c7-r3-patch.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { idOut = (e.stdout || "") + (e.stderr || ""); }
const after2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
ck("patch lần 2 thoát idempotent (không ghi lại)", /thoát idempotent/.test(idOut));
ck("body byte không đổi sau patch lần 2", before2 === after2 && after2 === body);

const total = `\n════ KẾT QUẢ ĐỢT 4 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total); LOG.push(total);
fs.writeFileSync(`${T}/c7-r3-verify-output.txt`, LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
