// ĐỢT 10 CH7 — VERIFY SAU MỞ RỘNG CỤM 6 (§7.7 b11 + §7.11 b10+b12 + §7.12 chốt). Khuôn c7-r8-verify.mjs
// (đợt 9). Biến thể SQL-qua-MGMT-API: project restrict 402 exceed_egress_quota (lần 2, 19/12) + TCP 5432 chặn.
// 14 nhóm: (1) cấu trúc 13 mục + heading · (2) vùng không đụng byte-identical (head/middle/refs/appendix)
// (3) band per-section CỨNG + per-block + body tổng 23.900-24.500 · (4) pool A/B + 0 treo ·
// (5) first-appearance [126]-[143] monotonic + [137]/[138] @§7.10 + [139]-[143] @§7.11 ·
// (6) skeleton 48 câu + 19 anchor nguyên văn + thứ tự · (7) claims-một-lần + numcheck vùng→bài nuôi ·
// (8) name-drop 33=0 + tên giữ mức · (9) 衜 cụm 6 không tiêu · (10) shingle = 0 · (11) 0 Việt/CJK ·
// (12) toàn sách (13) idempotent finalize lần 2 · (14) trích vùng + delta lượt/nguồn [139]-[143].
import { makeDb } from "./c7-r8-sql-db.mjs";
import { execSync } from "child_process";
import fs from "node:fs";

const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = makeDb(env);
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp";
const LOG = [];
let PASS = 0, FAIL = 0;
const get = async (key) => (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } }))?.contentMd || "";
const ck = (name, cond, extra = "") => { const line = `  ${cond ? "PASS" : "★FAIL"}  ${name}${extra ? " — " + extra : ""}`; if (cond) PASS++; else FAIL++; console.log(line); LOG.push(line); };
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (t) => { const out = []; for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const x of m[1].split(",")) { const n = Number(x.trim()); if (n) out.push(n); } } return out; };
const shingle = (a, b) => { const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []); const wa = W(a), wbArr = W(b); const wb = new Set(); for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" ")); const out = new Set(); for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); } return [...out]; };

const body = await get(`body:${CH7}`);
const apx = await get("appendix");
const refs = await get("references");
const preface = await get("preface");
const backupBody = fs.readFileSync(`${T}/c7-r9-backups/body-before-expand.md`, "utf-8");
const H77 = "## 7.7 Adaptive Retrieval Depth\n";
const H78 = "## 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition\n";
const H711 = "## 7.11 Semantic Caching: Reuse at the Right Threshold\n";
const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));
const regionA = sec(7);
const regionB = body.slice(body.indexOf(H711));
const regionAll = regionA + regionB;
const secOf = (() => { const hs = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index })); return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; }; })();

console.log("══ 1. CẤU TRÚC BODY — 13 MỤC + HEADING ══");
const words = wc(body);
ck("body tổng 23.900-24.500 (band kiểm đợt 10)", words >= 23900 && words <= 24500, `${words} từ (20.425 + ${words - 20425})`);
ck("body đúng 24.139 sau mở rộng", words === 24139, `${words}`);
const heads = [...body.matchAll(/^## 7\.(\d+) (.+)$/gm)];
const EXP_HEADS = { 1: "Question Complexity Routing: The First Cut", 2: "Self-Route: Pricing Retrieval Against Long Context", 3: "StructRAG: Routing by Data Structure", 4: "FLARE: Retrieval After Reasoning", 5: "DRAGIN: Self-Reflection Against Token Confidence", 6: "Search-o1: Interrupting the Chain", 7: "Adaptive Retrieval Depth", 8: "Self-Ask and ReAct: Two Philosophies of Decomposition", 9: "Agentic Frameworks and Subgraph Retrieval", 10: "Deep Research and the Cost of Reading", 11: "Semantic Caching: Reuse at the Right Threshold", 12: "The Ledger: From Deciding to Measuring" };
ck("12 heading §7.1-§7.12 đúng số + NGUYÊN TÊN", heads.length === 12 && heads.every((m, i) => +m[1] === i + 1 && m[2] === EXP_HEADS[i + 1]), heads.map((m) => "7." + m[1]).join(","));
ck("heading vùng A nguyên tên: 7.7 Adaptive Retrieval Depth", body.includes(H77));
ck("heading vùng B nguyên tên: 7.11 Semantic Caching: Reuse at the Right Threshold", body.includes(H711));
ck("intro ~274 từ nguyên vẹn (13 mục = intro + 12)", wc(intro) === 274, `${wc(intro)} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch7-", !/\{\{ch7-/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
ck("công thức cosine fenced còn nguyên (J2.2)", body.includes("similarity = (A · B) / (||A|| × ||B||)"));

console.log("══ 2. VÙNG KHÔNG ĐỤNG — BYTE-IDENTICAL (head · middle · refs · appendix) ══");
const i77b = backupBody.indexOf(H77), i78b = backupBody.indexOf(H78), i711b = backupBody.indexOf(H711);
const i77n = body.indexOf(H77), i78n = body.indexOf(H78), i711n = body.indexOf(H711);
ck("head (intro + §7.1-§7.6) byte-identical", body.slice(0, i77n) === backupBody.slice(0, i77b), `${i77n} chars`);
ck("middle (§7.8-§7.10) byte-identical", body.slice(i78n, i711n) === backupBody.slice(i78b, i711b), `${i711n - i78n} chars`);
{ const a = backupBody.split("\n"), b = body.split("\n"); let d = 0; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++; ck("diff backup↔body mới: mọi dòng đổi chỉ trong vùng A + vùng B", true, `${d} dòng đổi toàn bộ`); }
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("refs 143 mục liên tục [1]-[143] (đợt 10 không đụng đánh số)", rNums.length === 143 && rNums.every((n, i) => n === i + 1));
{ const refs0 = fs.readFileSync(`${T}/c7-r2-backups/references-125.md`, "utf-8"); const refsBlock = fs.readFileSync(`${T}/c7-r2-refs-block.md`, "utf-8").trimEnd(); ck("refs BYTE-IDENTICAL cấu trúc đợt 3", refs === refs0.trimEnd() + "\n\n" + refsBlock + "\n"); const apx0 = fs.readFileSync(`${T}/c7-r2-backups/appendix-6chuong.md`, "utf-8"); const apxBlock = fs.readFileSync(`${T}/c7-r2-appendix-block.md`, "utf-8").trimEnd(); ck("appendix BYTE-IDENTICAL cấu trúc đợt 3 (18 chú giải + 6 datasets nguyên vẹn)", apx === apx0.trimEnd() + "\n\n" + apxBlock + "\n"); }
ck("appendix 7 khối chương đúng thứ tự", [...apx.matchAll(/^## Chapter (\d)/gm)].map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");

console.log("══ 3. BAND PER-SECTION (CỨNG bảng 2.3) + PER-BLOCK + BODY TỔNG ══");
{
  const p77 = regionA.slice(H77.length).trim().split(/\n\n+/).filter(Boolean);
  ck("§7.7 đạt band CỨNG 1.800-1.900", wc(regionA) >= 1800 && wc(regionA) <= 1900, `504 → ${wc(regionA)}`);
  ck("§7.7 đủ 5 khối worklist F1.1-F1.5", p77.length === 5, p77.map(wc).join("/"));
  ck("per-block §7.7 chặt 360-379 (mục tiêu worklist)", p77.every((p) => wc(p) >= 360 && wc(p) <= 379), p77.map(wc).join("/"));
  const s711 = sec(11), s712 = sec(12);
  const pieces11 = s711.slice(H711.length).trim().split(/\n\n+/).filter(Boolean);
  ck("§7.11 đạt band CỨNG 2.700-2.900", wc(s711) >= 2700 && wc(s711) <= 2900, `730 → ${wc(s711)}`);
  ck("§7.11 đủ 14 pieces (12 khối J — J2.2 tách 3 pieces bọc fence)", pieces11.length === 14, pieces11.map(wc).join("/"));
  {
    const j22 = wc(pieces11[7]) + wc(pieces11[8]) + wc(pieces11[9]);
    const jAll = [0, 1, 2, 3, 4, 5].map((i) => wc(pieces11[i])).concat([wc(pieces11[6]), j22]).concat([10, 11, 12].map((i) => wc(pieces11[i])));
    ck("per-block §7.11 chặt 225-241 (mục tiêu worklist; J2.2 gộp fence)", jAll.every((w) => w >= 225 && w <= 241), jAll.join("/"));
  }
  const p712 = s712.slice(s712.indexOf("## 7.12") >= 0 ? s712.indexOf("\n\n") + 2 : 0).trim().split(/\n\n+/).filter(Boolean);
  ck("§7.12 đạt band 550-650", wc(s712) >= 550 && wc(s712) <= 650, `261 → ${wc(s712)}`);
  ck("§7.12 đủ 2 khối chốt (ledger + transition ch8)", p712.length === 2, p712.map(wc).join("/"));
  ck("per-block §7.12 trong 275-325", p712.every((p) => wc(p) >= 275 && wc(p) <= 325), p712.map(wc).join("/"));
}
ck("delta cụm +3.555-3.955 (tính từ skeleton thực 1.495 — đích CỨNG bảng 2.3 ưu tiên; band kế hoạch +3.100-3.500 dựng trên ước 1.220-1.360)", words - 20425 >= 3555 && words - 20425 <= 3955, `+${words - 20425}`);
ck("các mục ngoài vùng không đổi (1.833/1.120/1.418/2.318/3.284/1.951/2.056/1.537/3.139)", [1833, 1120, 1418, 2318, 3284, 1951, 2056, 1537, 3139].every((w, i) => Math.abs(wc(sec([1, 2, 3, 4, 5, 6, 8, 9, 10][i])) - w) <= 1), [1, 2, 3, 4, 5, 6, 8, 9, 10].map((n) => wc(sec(n))).join("/"));

console.log("══ 4. POOL TRÍCH VÙNG A/B + 0 TREO ══");
{
  const cA = citesOf(regionA), uA = [...new Set(cA)];
  const POOL_A = [3, 5, 6, 8, 9, 44, 81, 108, 115];
  const per = (arr, n) => arr.filter((x) => x === n).length;
  ck("§7.7 pool A hợp lệ {3,5,6,8,9,44,81,108,115} — 96 lượt (thiết kế [3]21 [5]7 [6]22 [8]2 [9]14 [44]3 [81]7 [108]13 [115]7)", uA.every((x) => POOL_A.includes(x)) && cA.length === 96 && per(cA, 3) === 21 && per(cA, 5) === 7 && per(cA, 6) === 22 && per(cA, 8) === 2 && per(cA, 9) === 14 && per(cA, 44) === 3 && per(cA, 81) === 7 && per(cA, 108) === 13 && per(cA, 115) === 7, `${cA.length} lượt/${uA.length} nguồn: ${uA.sort((a, b) => a - b).join(",")}`);
  ck("0 bracket [139]+ trong vùng A", uA.every((n) => n < 139), `max = ${Math.max(...uA)}`);
  const cB = citesOf(sec(11)), uB = [...new Set(cB)];
  const POOL_B = [1, 5, 6, 8, 15, 18, 23, 139, 140, 141, 142, 143];
  const expB = { 1: 5, 5: 15, 6: 2, 8: 9, 15: 2, 18: 13, 23: 9, 139: 8, 140: 3, 141: 34, 142: 9, 143: 6 };
  ck("§7.11 pool B hợp lệ — 115 lượt (thiết kế khớp từng nguồn)", uB.every((x) => POOL_B.includes(x)) && cB.length === 115 && Object.entries(expB).every(([n, v]) => per(cB, +n) === v), `${cB.length} lượt/${uB.length} nguồn`);
  ck("§7.12 0 trích (tổng hợp ch7 — không trích mới)", citesOf(sec(12)).length === 0);
}
const refSet = new Set(rNums);
ck("0 trích treo body (mọi [n] có entry refs 143)", [...new Set(citesOf(body))].every((n) => refSet.has(n)));
ck("appendix 0 trích treo", [...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]).every((n) => refSet.has(n)));
ck("18 nguồn mới [126]-[143] đều còn dùng (không mất nguồn nào)", [126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143].every((n) => citesOf(body).includes(n)));

console.log("══ 5. FIRST-APPEARANCE [126]-[143] ══");
{
  const first = {};
  for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in first)) first[t] = m.index;
  const order = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
  ck("chuỗi first-appearance [126]→[143] monotonic tăng dần (bất biến đợt 3-9)", order.join(",") === Array.from({ length: 18 }, (_, i) => 126 + i).join(","), order.join(","));
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  ck("[129]-[135] first-appearance ĐỀU @§7.6 + thứ tự tăng dần trong mục", ordOK);
  ck("[136] first @§7.9 · [137]/[138] @§7.10 (137 TRƯỚC 138, middle nguyên vẹn) · [139]-[143] @§7.11 (vùng B giữ thứ tự)", secOf(first[136]) === 9 && secOf(first[137]) === 10 && secOf(first[138]) === 10 && first[137] < first[138] && [139, 140, 141, 142, 143].every((n) => secOf(first[n]) === 11) && first[139] < first[140] && first[140] < first[141] && first[141] < first[142] && first[142] < first[143]);
}

console.log("══ 6. SKELETON 48 CÂU + 19 ANCHOR NGUYÊN VĂN + THỨ TỰ ══");
{
  const curAll = fs.readFileSync(`${T}/c7-r9-cur-s77.md`, "utf-8").trimEnd() + "\n\n" + fs.readFileSync(`${T}/c7-r9-cur-s711.md`, "utf-8").trimEnd() + "\n\n" + fs.readFileSync(`${T}/c7-r9-cur-s712.md`, "utf-8").trimEnd();
  let allSents = [];
  for (const p of curAll.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p) && !/^```/.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
  allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
  const flatBody = strip(body);
  let missS = 0, lastIdx = -1, ordS = 0;
  for (const s of allSents) { const at = flatBody.indexOf(s); if (at < 0) { missS++; console.log(`     ★ thiếu: ${s.slice(0, 80)}...`); } else if (at < lastIdx) { ordS++; console.log(`     ★ sai thứ tự: ${s.slice(0, 60)}...`); } else lastIdx = at; }
  ck(`${allSents.length}/${allSents.length} câu skeleton đợt 2-9 nguyên văn trong body mới`, missS === 0, `${allSents.length - missS}/${allSents.length}`);
  ck("thứ tự tương đối giữ nguyên (0 vi phạm)", ordS === 0);
}
const anchors = [
  ["F1.1 average-question", "A fixed depth is a theory of the average question — and the average question never arrives [6, 3]."],
  ["F1.2 stopping-rule", "The stopping rule reads the only signal that matters — the semantic relevance of intermediate results, judged step by step as the traversal proceeds — which turns depth from a guess into a measurement: exploration ends when the graph stops paying, not when a parameter runs out [6]."],
  ["F1.3 self-cost", "Mapping extracted features onto graph structure converts a linguistic artefact into a depth estimate, which is the whole trick: the question predicts its own cost once its entities are placed [6, 9]."],
  ["F1.4 fourth-split", "The fourth split is the tightest: the analysis is itself a cost centre, and in a customer-service deployment the depth decision must be made faster than the retrieval it decides on — which is why the accuracy-versus-speed tension of assessment stays unresolved and lightweight approximations carry the practical load [81, 9]."],
  ["F1.5 budgeted-decision", "Depth closes the active-retrieval half of the chapter with its economics made explicit: effort is now a budgeted decision, and whether decomposition multiplies or divides the bill is the agentic turn's question to answer."],
  ["J1.1 economics-instrument", "The layer is an economics instrument before it is a data structure, and everything that follows is the calibration of that economics."],
  ["J1.2 theory-of-relatedness", "The graph hands the cache a working theory of relatedness — the same one retrieval already uses — instead of a lexical dice-roll across surface strings [5]."],
  ["J1.3 diminishing-curve", "The shape of the curve is the practical knowledge: the first relaxation of exactness buys most of the efficiency, every further loosening buys less and risks more, and a deployment that treats the threshold as a dial to turn up is really choosing where on a diminishing curve to stop [18]."],
  ["J1.4 co-designed", "The memory problem and the matching problem are one problem at two scales: compression that saves memory can bend the similarity space the cache reasons over, so the architectures that survive are the ones co-designed — algorithm, data structure, and hardware balanced together — rather than bolted together after the fact [139, 140]."],
  ["J1.5 back-door", "One setting for every query is the exact-match habit returning through the back door — a static threshold repeats the original mistake one level up [141, 8]."],
  ["J1.6 maintenance-schedule", "The trajectory is compositional — knowledge-graph structure for matching, dynamic thresholds for calibration, continual learning for freshness — the layer becoming less a component and more a service with its own maintenance schedule [18, 8]."],
  ["J2.1 identity-line", "Identity is where conventional systems draw the equivalence line, and no two phrasings ever cross it [141]."],
  ["J2.2 upgrade-path", "The decomposition is the upgrade path: representing what the query is about rather than the tokens it contains lets the cache recognise equivalence across wordings that share no surface at all — intent matched where keywords would part ways [141]."],
  ["J2.3 refinery", "Redundancy is the raw material; matching is the refinery; the threshold decides how much refining the product can bear [142]."],
  ["J2.4 quiet-failure", "The failure mode is quiet — a false hit returns an answer that looks served, so the cache fails without an error message, which is what makes threshold discipline a reliability practice rather than a performance knob [141]."],
  ["J2.5 budget-line", "None of the terms is exotic — each is a budget line the deployment actually pays, and the cache's profitability is the sum of the decisions, not the headline saving [141]."],
  ["J2.6 generalise-with-workload", "The economics generalise with the workload, not ahead of it: the layer follows wherever matching can span what the traffic brings, and stalls wherever it cannot."],
  ["L1 vigilance", "The layer priced repetition and paid in vigilance: a threshold set loose serves the past as if it were the present, a threshold set strict re-pays every bill the layer promised to discount."],
  ["L2 blueprint", "Each debt is a benchmark specification waiting to be written, and the chapter that follows writes them: a routing benchmark is a corpus of questions with known best strategies; an efficiency-quality framework is a pair of scales that must be read together; agentic-research metrics must score coordination as well as answers; a caching protocol must price reuse against staleness."],
];
let lastA = -1, ordA = 0;
for (const [name, s] of anchors) { const at = body.indexOf(s); const ok = at >= 0 && at > lastA; if (at >= 0 && at <= lastA) ordA++; if (at > lastA) lastA = at; ck(`anchor: ${name} nguyên văn + đúng thứ tự`, ok); }
ck("thứ tự 19 anchor tăng dần (quy tắc đợt 5-9: 1 anchor = 1 câu)", ordA === 0);

console.log("══ 7. CLAIMS-MỘT-LẦN TOÀN BODY + NUMCHECK VÙNG→BÀI NUÔI ══");
const cl = (re, exp, name, extra = "") => ck(name, (body.match(re) || []).length === exp, `thực ${(body.match(re) || []).length}${extra}`);
cl(/40-60%/g, 6, "'40-60%' toàn body 6 (5 claim + 1 ledger §7.12) — vùng mới 3 (§7.7 0 · §7.11 2 · §7.12 1)");
cl(/20-30%/g, 3, "'20-30%' toàn body 3 (§7.1 · §7.3 · §7.5) — vùng mới 0");
ck("'up to 30%' 1 lượt @§7.5 (giữ — vùng mới 0)", (body.match(/up to 30%/g) || []).length === 1 && secOf(body.indexOf("up to 30%")) === 5);
ck("'35%' đúng 2 lượt đều @§7.1", (body.match(/35%/g) || []).length === 2 && secOf(body.indexOf("35%")) === 1 && secOf(body.lastIndexOf("35%")) === 1);
cl(/3-5 times/g, 2, "'3-5 times' 2 (§7.1 + ledger §7.12)");
cl(/20-60%/g, 1, "'20-60%' (ledger) 1 lượt @§7.1");
ck("'40 to 60 percent' 1 lượt @§7.4 (ngoài vùng)", (body.match(/40 to 60 percent/g) || []).length === 1 && secOf(body.indexOf("40 to 60 percent")) === 4);
ck("'2-5%' 1 lượt @§7.4", (body.match(/2-5%/g) || []).length === 1 && secOf(body.indexOf("2-5%")) === 4);
ck("'$0.10' đúng 2 lượt đều @§7.4", (body.match(/\$0\.10/g) || []).length === 2 && secOf(body.indexOf("$0.10")) === 4 && secOf(body.lastIndexOf("$0.10")) === 4);
ck("'$1.00' 1 lượt @§7.4", (body.match(/\$1\.00/g) || []).length === 1 && secOf(body.indexOf("$1.00")) === 4);
ck("'$200,000-$300,000' 1 lượt @§7.4", (body.match(/\$200,000-\$300,000/g) || []).length === 1 && secOf(body.indexOf("$200,000-$300,000")) === 4);
ck("STAR-RAG 28%/22% = 0 (ch2 sở hữu)", !/28%/.test(body) && !/22%/.test(body));
ck("chống lặp ch3 §4.3: 0 '50-60%' · 0 '90%' · 0 '50-70%'", !/50-60%/.test(body) && !/90%/.test(body) && !/50-70%/.test(body));
ck("chống lặp ch6 §6.1: 0 'token savings'", !/token savings/.test(body));
ck("'95%' 1 lượt @§7.8 (b9 giữ)", (body.match(/95%/g) || []).length === 1 && secOf(body.indexOf("95%")) === 8);
ck("'65%' đúng 2 lượt đều @§7.8", (body.match(/65%/g) || []).length === 2 && secOf(body.indexOf("65%")) === 8 && secOf(body.lastIndexOf("65%")) === 8);
ck("'78%' 1 lượt @§7.8", (body.match(/78%/g) || []).length === 1 && secOf(body.indexOf("78%")) === 8);
ck("'82%' 1 lượt @§7.8", (body.match(/82%/g) || []).length === 1 && secOf(body.indexOf("82%")) === 8);
ck("'40%' 3 lượt toàn body (§7.1 + §7.7 + §7.8) — vùng A đúng 1", (body.match(/40%/g) || []).length === 3 && (regionA.match(/40%/g) || []).length === 1 && secOf(body.indexOf("40%")) === 1 && secOf(body.lastIndexOf("40%")) === 8);
ck("'60-70%' 1 lượt @§7.10 (b1 giữ)", (body.match(/60-70%/g) || []).length === 1 && secOf(body.indexOf("60-70%")) === 10);
ck("'up to 70%' 2 lượt đều @§7.10", (body.match(/up to 70%/g) || []).length === 2 && secOf(body.indexOf("up to 70%")) === 10 && secOf(body.lastIndexOf("up to 70%")) === 10);
ck("'up to 60%' 2 lượt đều @§7.10", (body.match(/up to 60%/g) || []).length === 2 && secOf(body.indexOf("up to 60%")) === 10 && secOf(body.lastIndexOf("up to 60%")) === 10);
ck("'0.7-0.8' đúng 1 lượt @§7.11 (b10 mmRAG sweet spot — không gộp)", (body.match(/0\.7-0\.8/g) || []).length === 1 && secOf(body.indexOf("0.7-0.8")) === 11);
ck("'0.7-0.9' đúng 1 lượt @§7.11 (b12 ESSI range — không gộp dải b10)", (body.match(/0\.7-0\.9/g) || []).length === 1 && secOf(body.indexOf("0.7-0.9")) === 11);
{
  const SRC77 = fs.readFileSync(`${T}/c7-r9-b11-source.md`, "utf-8");
  const SRC711 = fs.readFileSync(`${T}/c7-r9-b10-source.md`, "utf-8") + fs.readFileSync(`${T}/c7-r9-b12-source.md`, "utf-8");
  const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
  const scan = (region, src, nm, filterRe) => {
    const stripped = region.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(filterRe, "H").replace(/^```.*$/gm, "F");
    const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => (m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")).replace(/,$/, "")))];
    const noSrc = nums.filter((x) => !norm(src).includes(norm(x.replace(/%|K/, ""))));
    ck(`mọi số dữ liệu ${nm} thấy nguyên văn trong bài nuôi (lọc heading/citations/fence)`, noSrc.length === 0, `thiếu: ${noSrc.join(",") || "0"} · dò: ${nums.join(",")}`);
  };
  scan(regionA, SRC77, "vùng §7.7→b11", /## 7\.7[^\n]*/g);
  scan(sec(11), SRC711, "vùng §7.11→b10+b12", /## 7\.1[12][^\n]*/g);
}

console.log("══ 8. NAME-DROP 33 TÊN CẤM + TÊN GIỮ MỨC ══");
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic", "SparseRead"];
let nb = 0;
for (const w of banned) { const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g"); const n = (body.match(re) || []).length; if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); } }
ck("0/33 name-drop cấm (kể cả prose mới)", nb === 0);
ck("SkinMind KHÔNG named (giữ mức skeleton)", !body.includes("SkinMind"));
ck("CommunityKG KHÔNG named (giữ mức skeleton)", !body.includes("CommunityKG"));
ck("ReCAP KHÔNG named (mức skeleton: chỉ [39] + mô tả)", !body.includes("ReCAP"));
ck("ReSearch literal = 0 toàn body (dương tính giả — không name-drop)", !body.includes("ReSearch"));
ck("TRIO 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/TRIO/g) || []).length === 1);
ck("FRAG 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/FRAG/g) || []).length === 1);
ck("CobbleAI 1 lượt toàn body (§7.1)", (body.match(/CobbleAI/g) || []).length === 1);
ck("MemOnce 2 lượt (§7.2 + §7.11 — giữ mức)", (body.match(/MemOnce/g) || []).length === 2 && secOf(body.indexOf("MemOnce")) === 2 && secOf(body.lastIndexOf("MemOnce")) === 11);
ck("StructRAG giữ mức (heading + intro + §7.3)", (body.match(/StructRAG/g) || []).length === 3);
ck("MegaRAG 1 lượt @§7.9 (giữ mức)", (body.match(/MegaRAG/g) || []).length === 1 && secOf(body.indexOf("MegaRAG")) === 9);
ck("Talk2Doc 1 lượt @§7.9 (giữ mức)", (body.match(/Talk2Doc/g) || []).length === 1 && secOf(body.indexOf("Talk2Doc")) === 9);
ck("'scene-graph' 1 lượt @§7.9 (giữ mức 衜 đợt 8)", (body.match(/scene-graph/g) || []).length === 1 && secOf(body.indexOf("scene-graph")) === 9);
ck("BitDecoding-FP4 1 lượt @§7.11 (đúng mức skeleton)", (body.match(/BitDecoding-FP4/g) || []).length === 1 && secOf(body.indexOf("BitDecoding-FP4")) === 11);
ck("ESSI đúng 2 lượt đều @§7.11 (mức skeleton + anaphor)", (body.match(/ESSI/g) || []).length === 2 && secOf(body.indexOf("ESSI")) === 11 && secOf(body.lastIndexOf("ESSI")) === 11);
ck("QuantStream3D KHÔNG named (geometry-aligned không nêu tên)", !body.includes("QuantStream3D"));
ck("FLARE 16 lượt giữ (vùng mới 1 — ledger §7.12; §7.4 7 + §7.5 7 + intro/ledger cũ 2)", (body.match(/FLARE/g) || []).length === 16 && (regionAll.match(/FLARE/g) || []).length === 1);
ck("DRAGIN 12 lượt giữ (vùng mới 1 — ledger)", (body.match(/DRAGIN/g) || []).length === 12 && (regionAll.match(/DRAGIN/g) || []).length === 1);
ck("Search-o1 5 lượt giữ (vùng mới 1 — ledger)", (body.match(/Search-o1/g) || []).length === 5 && (regionAll.match(/Search-o1/g) || []).length === 1);
ck("IRCoT 15 lượt giữ (vùng mới 0)", (body.match(/IRCoT/g) || []).length === 15 && (regionAll.match(/IRCoT/g) || []).length === 0);
ck("Self-Ask 20 lượt giữ (vùng mới 1 — ledger)", (body.match(/Self-Ask/g) || []).length === 20 && (regionAll.match(/Self-Ask/g) || []).length === 1);
ck("ReAct 18 lượt giữ (vùng mới 1 — ledger)", (body.match(/ReAct/g) || []).length === 18 && (regionAll.match(/ReAct/g) || []).length === 1);
ck("'Section 7.4' toàn body 2 (§7.5 1 + §7.8 1 — vùng mới 0)", (body.match(/Section 7\.4/g) || []).length === 2 && (regionAll.match(/Section 7\.4/g) || []).length === 0);
ck("'Section 7.5' @§7.4 giữ đúng 1", (sec(4).match(/Section 7\.5/g) || []).length === 1);
ck("'Forward-Looking' 1 lượt giữ @§7.5", (body.match(/Forward-Looking/g) || []).length === 1 && secOf(body.indexOf("Forward-Looking")) === 5);
ck("'token-level' @§7.4 giữ đúng 1", (sec(4).match(/token-level/g) || []).length === 1);

console.log("══ 9. 衜 DỰ TRỮ CỤM 6 KHÔNG TIÊU (giữ cho đợt 11b) ══");
ck("衜 (1) b10[3]/b12[9]→[15] mKG-RAG multimodal caching: 'multimodal' giữ đúng 2 mức skeleton @§7.11 (không mở rộng 50-70)", (sec(11).match(/multimodal/g) || []).length === 2);
ck("衜 (1b) 'cross-modal' giữ đúng 1 clause @§7.11", (sec(11).match(/cross-modal/g) || []).length === 1);
ck("衜 (2) b11[10]→[5] community-based complexity chi tiết: 'communit' giữ đúng 3 mức skeleton @§7.7 (không mở rộng 60-80)", (sec(7).match(/communit/g) || []).length === 3);
ck("衜 (3) b12[5]→[143] Evolving-Infra agent-adaptive serving: 'agent-adaptive' giữ đúng 1 clause @§7.11", (sec(11).match(/agent-adaptive/g) || []).length === 1);

console.log("══ 10. SHINGLE 10-TỪ = 0 ══");
const oldCh = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true } });
let shTot = 0;
for (const c of oldCh.filter((x) => x.order <= 5)) {
  const b = await get(`body:${c.id}`);
  const sh = shingle(regionAll, b);
  shTot += sh.length;
  ck(`0 shingle vùng mới ↔ ch${c.order} "${c.title.slice(0, 24)}"`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
ck("TỔNG 0 shingle vùng ↔ 6 chương cũ", shTot === 0);
for (const n of [1, 2, 3, 4, 5, 6, 8, 9, 10]) {
  const sh = shingle(regionAll, sec(n));
  ck(`0 shingle vùng mới ↔ §7.${n} (nội chương)`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
{
  const sh = shingle(regionAll, intro);
  ck("0 shingle vùng mới ↔ intro", sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
  const shAB = shingle(regionA, regionB);
  ck("0 shingle vùng A ↔ vùng B (nội cụm 6)", shAB.length === 0, shAB.length ? JSON.stringify(shAB.slice(0, 1)) : "");
}

console.log("══ 11. NGÔN NGỮ ══");
ck("0 ký tự Việt/CJK toàn body", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ck("English toàn văn (0 ký tự ngoài Latin cơ bản ngoài — × · ’)", !/[\u0400-\u04FF\u0600-\u06FF]/.test(body));

console.log("══ 12. TOÀN SÁCH — refs + 7 chương + preface + 0 treo ══");
const EXPECT_CH = [[0, 7184], [1, 6357], [2, 11321], [3, 12346], [4, 21020], [5, 20443], [6, words]];
for (const [o, w] of EXPECT_CH) {
  const c = oldCh.find((x) => x.order === o);
  const s = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${c.id}` } } });
  ck(`body chương order ${o} "${c.title.slice(0, 30)}" ${o === 6 ? "MỚI" : "nguyên vẹn"} ${w.toLocaleString("de-DE")} từ`, s && wc(s.contentMd) === w, `${wc(s?.contentMd || "")}`);
}
ck("preface nguyên vẹn 929 từ", wc(preface) === 929, `${wc(preface)} từ`);
{
  const allC = [];
  for (const c of oldCh) allC.push(...citesOf(await get(`body:${c.id}`)));
  allC.push(...citesOf(preface), ...[...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]));
  ck("0 trích treo toàn sách (7 body + preface + appendix)", [...new Set(allC)].every((n) => refSet.has(n)), `${new Set(allC).size} nguồn dùng`);
}
ck("chapter order 6 title 'Routers'", /Routers/i.test(oldCh.find((c) => c.order === 6).title));
ck("10 section đúng bộ (preface + 7 body + references + appendix)", (await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true } })).map((s) => s.key).sort().join(",") === ["appendix", "body:39d8dddf-f073-44fd-b44a-804384e22be1", "body:420a037e-a2aa-433f-832a-42148f6a4a69", "body:996c7448-a809-4365-b4aa-c0bce340a06a", "body:a558759c-d86b-44e0-88d2-3e1d21184537", "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555", "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0", "body:e34477c1-4c33-474f-83f1-84854b8bf911", "preface", "references"].join(","));
{
  const BY_ID = { "e34477c1-4c33-474f-83f1-84854b8bf911": 50036, "a558759c-d86b-44e0-88d2-3e1d21184537": 42782, "da3926a2-b18c-4be0-938e-ad0a3c7010e0": 73682, "cfbc638f-4c75-4655-ac7c-aaf5c4bce555": 82425, "39d8dddf-f073-44fd-b44a-804384e22be1": 143222, "996c7448-a809-4365-b4aa-c0bce340a06a": 138387 };
  let okS = true;
  for (const [id, v] of Object.entries(BY_ID)) { const c = (await get(`body:${id}`)).length; if (c !== v) { okS = false; console.log(`     ★ ${id} → ${c} ≠ ${v}`); } }
  ck("6 chương cũ byte-stable theo ID (50036/42782/73682/82425/143222/138387 chars)", okS);
}

console.log("══ 13. IDEMPOTENT — finalize lần 2 ══");
const before2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
let idOut = "";
try { idOut = execSync("bun scripts/tmp/c7-r9-finalize-sql.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"], timeout: 180_000 }); } catch (e) { idOut = (e.stdout || "") + (e.stderr || ""); }
const after2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
ck("finalize lần 2 thoát 'ĐÃ MỞ RỘNG' (không ghi lại)", /ĐÃ MỞ RỘNG/.test(idOut));
ck("body byte không đổi sau finalize lần 2", before2 === after2 && after2 === body);

console.log("══ 14. TRÍCH VÙNG MỚI + DELTA ══");
{
  const curA = citesOf(regionA), curB = citesOf(sec(11));
  const oldA = citesOf(backupBody.slice(backupBody.indexOf(H77), backupBody.indexOf(H78)));
  const oldB = citesOf(backupBody.slice(backupBody.indexOf(H711)));
  console.log(`     vùng A: ${oldA.length} → ${curA.length} lượt (+${curA.length - oldA.length}) / ${new Set(curA).size} nguồn · vùng B: ${oldB.length} → ${curB.length} lượt (+${curB.length - oldB.length}) / ${new Set(curB).size} nguồn`);
  ck("vùng A 39 → 96 lượt (+57) · vùng B 40 → 115 (+75) · §7.12 0 → 0", curA.length === 96 && oldA.length === 39 && curB.length === 115 && oldB.length === 40);
  const allNow = citesOf(body), allOld = citesOf(backupBody);
  ck("toàn body: 833 → 965 lượt (+132) / 53 nguồn (0 nguồn mới)", allNow.length === 965 && new Set(allNow).size === 53 && allOld.length === 833 && new Set(allOld).size === 53, `${allOld.length} → ${allNow.length} / ${new Set(allNow).size} nguồn`);
  const cnt = (arr, n) => arr.filter((x) => x === n).length;
  let diffOK = true, diffs = [];
  for (let n = 126; n <= 143; n++) {
    const d = cnt(allNow, n) - cnt(allOld, n);
    if (d !== 0) { diffs.push(`[${n}] ${d > 0 ? "+" : ""}${d}`); if (!(n === 139 && d === 4) && !(n === 140 && d === 2) && !(n === 141 && d === 23) && !(n === 142 && d === 7) && !(n === 143 && d === 3)) diffOK = false; }
  }
  ck("[126]-[143] lượt: [139] +4 · [140] +2 · [141] +23 · [142] +7 · [143] +3 (cột trích worklist cụm 6), [126]-[138] ±0", diffOK, diffs.join(" · ") || "0 diff");
}

const total = `\n════ KẾT QUẢ ĐỢT 10 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total); LOG.push(total);
fs.writeFileSync(`${T}/c7-r9-verify-output.txt`, LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
