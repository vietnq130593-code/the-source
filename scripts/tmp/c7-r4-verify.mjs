// ĐỢT 5 CH7 (18/12/2026) — VERIFY SAU MỞ RỘNG CỤM 1 ROUTING (§7.1 b2 + §7.2 b5 + §7.3 b6).
// Khuôn c7-r3-verify.mjs + c6-r4-verify.mjs. 14 nhóm:
//  (1) cấu trúc 13 mục + heading · (2) vùng không đụng byte-identical (head/tail/refs/appendix)
//  (3) band per-section CỨNG + per-block + body tổng 9.400–9.800 · (4) pool trích + 0 [129]+ vùng
//  + 0 treo · (5) first-appearance [126]-[143] monotonic + [126]/[127]/[128] đúng mục ·
//  (6) skeleton 36 câu + 16 anchor nguyên văn + thứ tự · (7) claims-một-lần + mọi số vùng có
//  nguồn b2/b5/b6 · (8) name-drop 32 = 0 + SkinMind/CommunityKG/ReCAP không named ·
//  (9) 衜 3 chủ đề không tiêu · (10) shingle: vùng vs 6 chương cũ + 3 cặp nội bộ = 0 ·
//  (11) 0 Việt/CJK · (12) toàn sách: refs 143 + 7 chương + preface + 0 treo ·
//  (13) idempotent finalize lần 2 · (14) trích vùng + delta lượt/nguồn. CHỈ ĐỌC (trừ idempotent re-run).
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
const T = "/home/z/my-project/scripts/tmp";
const LOG = [];
const get = async (key) => (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } }))?.contentMd || "";

let PASS = 0, FAIL = 0;
const ck = (name, cond, extra = "") => {
  const line = `  ${cond ? "PASS" : "★FAIL"}  ${name}${extra ? " — " + extra : ""}`;
  if (cond) PASS++; else FAIL++;
  console.log(line); LOG.push(line);
};
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (t) => {
  const out = [];
  for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const x of m[1].split(",")) { const n = Number(x.trim()); if (n) out.push(n); }
  }
  return out;
};
const shingle = (a, b) => {
  const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []);
  const wa = W(a), wb = new Set();
  for (let i = 0; i + 10 <= W(b).length; i++) wb.add(W(b).slice(i, i + 10).join(" "));
  const out = new Set();
  for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); }
  return [...out];
};

const body = await get(`body:${CH7}`);
const apx = await get("appendix");
const refs = await get("references");
const preface = await get("preface");
const backupBody = fs.readFileSync(`${T}/c7-r4-backups/body-before-expand.md`, "utf-8");

const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));
const region = body.slice(body.indexOf("## 7.1 "), body.indexOf("## 7.4 "));
const secOf = (() => {
  const hs = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
  return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
})();

console.log("══ 1. CẤU TRÚC BODY — 13 MỤC + HEADING ══");
const words = wc(body);
ck("body tổng 9.400-9.800 (band kiểm đợt 5)", words >= 9400 && words <= 9800, `${words} từ (6.424 + ${words - 6424})`);
ck("body đúng 9.558 sau mở rộng", words === 9558, `${words}`);
const heads = [...body.matchAll(/^## 7\.(\d+) (.+)$/gm)];
const EXP_HEADS = { 1: "Question Complexity Routing: The First Cut", 2: "Self-Route: Pricing Retrieval Against Long Context", 3: "StructRAG: Routing by Data Structure", 4: "FLARE: Retrieval After Reasoning", 5: "DRAGIN: Self-Reflection Against Token Confidence", 6: "Search-o1: Interrupting the Chain", 7: "Adaptive Retrieval Depth", 8: "Self-Ask and ReAct: Two Philosophies of Decomposition", 9: "Agentic Frameworks and Subgraph Retrieval", 10: "Deep Research and the Cost of Reading", 11: "Semantic Caching: Reuse at the Right Threshold", 12: "The Ledger: From Deciding to Measuring" };
let hOK = heads.length === 12 && heads.every((m, i) => +m[1] === i + 1 && m[2] === EXP_HEADS[i + 1]);
ck("12 heading §7.1-§7.12 đúng số + NGUYÊN TÊN (3 mục vùng giữ tên gốc)", hOK, heads.map((m) => "7." + m[1]).join(","));
ck("3 heading vùng nguyên tên: 7.1 First Cut · 7.2 Self-Route · 7.3 StructRAG", body.includes("## 7.1 Question Complexity Routing: The First Cut\n") && body.includes("## 7.2 Self-Route: Pricing Retrieval Against Long Context\n") && body.includes("## 7.3 StructRAG: Routing by Data Structure\n"));
ck("intro ~274 từ nguyên vẹn (13 mục = intro + 12)", wc(intro) === 274, `${wc(intro)} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch7-", !/\{\{ch7-/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
ck("công thức cosine fenced còn nguyên (§7.11 không đụng)", body.includes("similarity = (A · B) / (||A|| × ||B||)"));

console.log("══ 2. VÙNG KHÔNG ĐỤNG — BYTE-IDENTICAL ══");
const i71b = backupBody.indexOf("## 7.1 Question Complexity Routing: The First Cut\n");
const i74b = backupBody.indexOf("## 7.4 FLARE: Retrieval After Reasoning\n");
const i71n = body.indexOf("## 7.1 Question Complexity Routing: The First Cut\n");
const i74n = body.indexOf("## 7.4 FLARE: Retrieval After Reasoning\n");
ck("head (intro trước §7.1) byte-identical", body.slice(0, i71n) === backupBody.slice(0, i71b), `${i71n} chars`);
ck("tail (§7.4-§7.12) byte-identical", body.slice(i74n) === backupBody.slice(i74b), `${body.length - i74n} chars`);
{
  const headOK2 = backupBody.slice(0, i71b).split("\n").every((l, i) => l === body.slice(0, i71n).split("\n")[i]);
  const tailA = backupBody.slice(i74b).split("\n"), tailB = body.slice(i74n).split("\n");
  const tailOK2 = tailA.length === tailB.length && tailA.every((l, i) => l === tailB[i]);
  const a = backupBody.split("\n"), b = body.split("\n");
  let d = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  ck("diff backup↔body mới: head/tail từng-dòng khớp — mọi dòng đổi chỉ ở vùng §7.1–§7.3", headOK2 && tailOK2, `${d} dòng đổi toàn bộ, đều thuộc vùng`);
}
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("refs 143 mục liên tục [1]-[143] (đợt 5 không đụng đánh số)", rNums.length === 143 && rNums.every((n, i) => n === i + 1));
{
  const refs0 = fs.readFileSync(`${T}/c7-r2-backups/references-125.md`, "utf-8");
  const refsBlock = fs.readFileSync(`${T}/c7-r2-refs-block.md`, "utf-8").trimEnd();
  ck("refs BYTE-IDENTICAL cấu trúc đợt 3", refs === refs0.trimEnd() + "\n\n" + refsBlock + "\n");
  const apx0 = fs.readFileSync(`${T}/c7-r2-backups/appendix-6chuong.md`, "utf-8");
  const apxBlock = fs.readFileSync(`${T}/c7-r2-appendix-block.md`, "utf-8").trimEnd();
  ck("appendix BYTE-IDENTICAL cấu trúc đợt 3 (18 chú giải + 6 datasets nguyên vẹn)", apx === apx0.trimEnd() + "\n\n" + apxBlock + "\n");
}
ck("appendix 7 khối chương đúng thứ tự", [...apx.matchAll(/^## Chapter (\d)/gm)].map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");

console.log("══ 3. BAND PER-SECTION (CỨNG) + PER-BLOCK + BODY TỔNG ══");
const expBand = { 1: [1800, 1900], 2: [1100, 1200], 3: [1400, 1500] };
const before = { 1: 514, 2: 321, 3: 402 };
const blockReport = [];
for (const n of [1, 2, 3]) {
  const w = wc(sec(n));
  const paras = sec(n).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  blockReport.push(`§7.${n}: ${before[n]} → ${w} (band ${expBand[n][0]}-${expBand[n][1]}) · ${paras.length} khối ${paras.map(wc).join("/")}`);
  ck(`§7.${n} đạt band CỨNG ${expBand[n][0]}-${expBand[n][1]}`, w >= expBand[n][0] && w <= expBand[n][1], `${before[n]} → ${w}`);
  ck(`§7.${n} đủ khối worklist (9/5/6)`, paras.length === { 1: 9, 2: 5, 3: 6 }[n], paras.map(wc).join("/"));
}
console.log("     " + blockReport.join(" | "));
{
  // per-block trong ±10% ước thiết kế (200-210 / 220-238 / 234-249)
  const lim = { 1: [180, 231], 2: [198, 262], 3: [211, 274] };
  let ok = true;
  for (const n of [1, 2, 3]) {
    const ws = sec(n).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p)).map(wc);
    for (const w of ws) if (w < lim[n][0] || w > lim[n][1]) ok = false;
  }
  ck("per-block trong ±10% ước thiết kế (200-210 / 220-238 / 234-249)", ok);
}
ck("delta cụm +3.000-3.400", words - 6424 >= 3000 && words - 6424 <= 3400, `+${words - 6424}`);
ck("các mục ngoài vùng không đổi (586/760/421/504/536/349/766/730/261 ±bracket)", [586, 760, 421, 504, 536, 349, 766, 730, 261].every((w, i) => Math.abs(wc(sec(i + 4)) - w) <= 1), [4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => wc(sec(n))).join("/"));

console.log("══ 4. POOL TRÍCH VÙNG + 0 BRACKET [129]+ + 0 TREO ══");
const POOL = { 1: [3, 5, 8, 14, 18, 22, 29, 37, 41, 44, 65, 97, 126], 2: [3, 20, 23, 24, 39, 83, 95, 127, 128], 3: [4, 5, 6, 13, 15, 18, 28, 40, 75, 115] };
for (const n of [1, 2, 3]) {
  const c = citesOf(sec(n));
  const uniq = [...new Set(c)];
  ck(`§7.${n} pool hợp lệ (chỉ ${POOL[n].length} nguồn cụm 1)`, uniq.every((x) => POOL[n].includes(x)), `${c.length} lượt/${uniq.length} nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
}
const regionCites = citesOf(region);
ck("0 bracket [129]+ trong vùng §7.1-§7.3", [...new Set(regionCites)].every((n) => n < 129), `max = ${Math.max(...regionCites)}`);
const refSet = new Set(rNums);
ck("0 trích treo body (mọi [n] có entry refs 143)", [...new Set(citesOf(body))].every((n) => refSet.has(n)));
ck("appendix 0 trích treo", [...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]).every((n) => refSet.has(n)));
ck("18 nguồn mới [126]-[143] đều còn dùng (không mất nguồn nào)", [126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143].every((n) => citesOf(body).includes(n)));

console.log("══ 5. FIRST-APPEARANCE [126]-[143] ══");
{
  const first = {};
  for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in first)) first[t] = m.index;
  const order = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
  ck("chuỗi first-appearance [126]→[143] monotonic tăng dần (bất biến đợt 3/4)", order.join(",") === Array.from({ length: 18 }, (_, i) => 126 + i).join(","), order.join(","));
  const i72 = body.indexOf("## 7.2 Self-Route: Pricing Retrieval Against Long Context\n");
  ck("[126] first-appearance @§7.1 (trước §7.2)", first[126] < i72 && secOf(first[126]) === 1);
  ck("[127] first-appearance @§7.2", secOf(first[127]) === 2);
  ck("[128] first-appearance @§7.2 SAU [127]", secOf(first[128]) === 2 && first[128] > first[127]);
  ck("[129] first-appearance @§7.6 (không đổi)", secOf(first[129]) === 6);
}

console.log("══ 6. SKELETON 36 CÂU + 16 ANCHOR NGUYÊN VĂN + THỨ TỰ ══");
const curS = ["c7-r4-cur-s71.md", "c7-r4-cur-s72.md", "c7-r4-cur-s73.md"].map((f) => fs.readFileSync(`${T}/${f}`, "utf-8").trimEnd());
let allSents = [];
for (const f of curS) {
  const ps = f.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  for (const p of ps) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
}
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
const flatBody = strip(body);
let missS = 0, lastIdx = -1, ordS = 0;
for (const s of allSents) {
  const at = flatBody.indexOf(s);
  if (at < 0) { missS++; console.log(`     ★ thiếu: ${s.slice(0, 80)}...`); }
  else if (at < lastIdx) { ordS++; console.log(`     ★ sai thứ tự: ${s.slice(0, 60)}...`); }
  else lastIdx = at;
}
ck("36/36 câu skeleton đợt 2-4 nguyên văn trong body mới", missS === 0, `${allSents.length - missS}/${allSents.length}`);
ck("thứ tự tương đối giữ nguyên (0 vi phạm)", ordS === 0);
const anchors = [
  ["40-60% + 20-30% (§7.1 A1.2)", "Routing simple questions to no retrieval cuts latency by 40-60% against full pipeline execution, and moderately complex questions routed single-hop still save 20-30% [14]."],
  ["35% enterprise", "Enterprise knowledge graph deployments report costs down by up to 35% while holding acceptable accuracy for the majority of queries [8];"],
  ["40% CobbleAI", "educational deployments like CobbleAI reach up to 40% savings without hurting learning outcomes [22];"],
  ["35% IoT", "IoT security compliance work saves 35% on compliance queries [44]."],
  ["20-60% band", "the savings land in a 20-60% band set by the complexity distribution of the query stream."],
  ["3-5 times", "Multi-hop questions misroute at 3-5 times the rate of single-hop ones"],
  ["quadratic (§7.2 B1.1)", "attention relates distant tokens at quadratic cost in context length — double the context, quadruple the computation [83]"],
  ["L×L", "optimal-transport principles replace the dense L×L attention matrices with linear operations"],
  ["MemOnce", "reusable-state designs such as MemOnce keep token-level KV caches from growing linearly in GPU memory [23]"],
  ["3 threshold factors (B1.3) — câu mở", "Three factors set the threshold."],
  ["B1.3 task complexity — câu 1 sau prose đan", "Task complexity comes first: multi-step reasoning favours structured retrieval to avoid context drift"],
  ["CEO-trace", "the CEO who led the company that acquired the firm founded by the smartphone's inventor is a chain of relations flat similarity cannot walk [75]"],
  ["gatekeeper", "The router is a gatekeeper over both sides, the choice learnable rather than hard-coded"],
  ["20-30% (§7.3 B2.4)", "multi-hop accuracy rises by margins of 20-30% on complex benchmarks"],
  ["defer (B2.6)", "deferring structural construction until a query needs it"],
  ["K=1, 3, 5, and 10", "structural routing accuracy, precision at K=1, 3, 5, and 10 for structured against flat retrieval"],
  ["10,000+", "over benchmark sets of 10,000+ questions annotated with their optimal representations."],
];
let lastA = -1, ordA = 0;
for (const [name, s] of anchors) {
  const at = body.indexOf(s);
  const ok = at >= 0 && at > lastA;
  if (at >= 0 && at <= lastA) ordA++;
  if (at > lastA) lastA = at;
  ck(`anchor: ${name} nguyên văn + đúng thứ tự`, ok);
}

console.log("══ 7. CLAIMS-MỘT-LẦN (d) + SỐ VÙNG CÓ NGUỒN ══");
const cl = (re, exp, name, extra = "") => ck(name, (body.match(re) || []).length === exp, `thực ${(body.match(re) || []).length}${extra}`);
cl(/40-60%/g, 6, "'40-60%' toàn body 6 (5 claim + 1 ledger §7.12) — vùng đúng 1 lượt §7.1", ` · vùng ${((region.match(/40-60%/g) || []).length)} · §7.2/§7.3 = ${((sec(2).match(/40-60%/g) || []).length)}/${((sec(3).match(/40-60%/g) || []).length)}`);
cl(/20-30%/g, 3, "'20-30%' toàn body 3 (§7.1 ×1 + §7.3 ×1 + §7.5 ×1)");
ck("'35%' đúng 2 lượt đều @§7.1 (enterprise + IoT)", (body.match(/35%/g) || []).length === 2 && secOf(body.indexOf("35%")) === 1 && secOf(body.lastIndexOf("35%")) === 1);
ck("'up to 40%' CobbleAI đúng 1 lượt @§7.1 (§7.7 giữ 'up to 40% while maintaining' của b11 — nguồn khác)", (sec(1).match(/up to 40%/g) || []).length === 1 && sec(1).includes("up to 40% savings without hurting learning outcomes") && sec(7).includes("up to 40% while maintaining"));
cl(/3-5 times/g, 2, "'3-5 times' 2 (§7.1 + ledger §7.12)");
ck("'3-5' 1 lượt @§7.1", (region.match(/3-5/g) || []).length === 1 && secOf(body.indexOf("3-5")) === 1);
cl(/20-60%/g, 1, "'20-60%' (ledger) 1 lượt @§7.1");
cl(/K=1, 3, 5, and 10/g, 1, "'K=1, 3, 5, and 10' 1 lượt @§7.3");
cl(/10,000\+/g, 1, "'10,000+' 1 lượt @§7.3");
ck("STAR-RAG 28%/22% = 0 (ch2 sở hữu)", !/28%/.test(body) && !/22%/.test(body));
ck("chống lặp ch3 §4.3: 0 '50-60%' · 0 '90%' · 0 '50-70%'", !/50-60%/.test(body) && !/90%/.test(body) && !/50-70%/.test(body));
ck("chống lặp ch6 §6.1: 0 'token savings'", !/token savings/.test(body));
// mọi số digit trong vùng phải thấy trong b2/b5/b6 (chuẩn hoá en-dash/comma) — numcheck chi tiết ở c7-r4-numcheck.mjs
{
  const SRC = fs.readFileSync(`${T}/c7-r0-bodies.txt`, "utf-8");
  const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
  const artN = {};
  const marks = [...SRC.matchAll(/@@@@ \[(\d{2})\]/g)].map((m) => ({ b: +m[1], idx: m.index }));
  for (let i = 0; i < marks.length; i++) artN[marks[i].b] = norm(SRC.slice(marks[i].idx, i + 1 < marks.length ? marks[i + 1].idx : SRC.length));
  const feedTxt = [2, 5, 6].map((b) => artN[b]).join("\n");
  const stripped = region.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/§\s?7\.\d+/g, "§");
  const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")))].filter((n) => !/^7\.[123]$/.test(n));
  let noSrc = [];
  for (const n of nums) {
    const bare = norm(n.replace(/%|K$/, ""));
    if (!feedTxt.includes(bare)) noSrc.push(n);
  }
  ck("mọi số dữ liệu vùng thấy nguyên văn trong b2/b5/b6 (chuẩn hoá)", noSrc.length === 0, `${nums.length} số · thiếu: ${noSrc.join(",") || "0"}`);
}

console.log("══ 8. NAME-DROP 32 TÊN CẤM + TÊN GIỮ MỨC ══");
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) {
  const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g");
  const n = (body.match(re) || []).length;
  if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); }
}
ck("0/32 name-drop cấm (kể cả prose mới)", nb === 0);
ck("SkinMind KHÔNG named (giữ mức skeleton)", !body.includes("SkinMind"));
ck("CommunityKG KHÔNG named (giữ mức skeleton)", !body.includes("CommunityKG"));
ck("ReCAP KHÔNG named (mức skeleton: chỉ [39] + mô tả)", !body.includes("ReCAP"));
ck("TRIO 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/TRIO/g) || []).length === 1);
ck("FRAG 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/FRAG/g) || []).length === 1);
ck("CobbleAI 1 lượt toàn body (§7.1)", (body.match(/CobbleAI/g) || []).length === 1);
ck("MemOnce 2 lượt (§7.2 + §7.11 — giữ mức)", (body.match(/MemOnce/g) || []).length === 2);
ck("StructRAG giữ mức (heading + intro + §7.3, không thêm mục mới)", (body.match(/StructRAG/g) || []).length === 3, `${(body.match(/StructRAG/g) || []).length} lượt`);
ck("MegaRAG 1 lượt §7.9 (ngoài vùng — không đụng)", (body.match(/MegaRAG/g) || []).length === 1 && secOf(body.indexOf("MegaRAG")) === 9);

console.log("══ 9. 衜 DỰ TRỮ CỤM 1 KHÔNG TIÊU (giữ cho đợt 11b) ══");
console.log("     câu chạm chủ đề (phải đúng mức câu, không thêm cơ chế):");
console.log("     (1) tutoring: 'tutoring systems distributing routing decisions across specialised agents [97]' (skeleton) + 'Intelligent tutoring systems earn their efficiency but at a calibration cost... [97]' (A1.6 — calibration, không orchestration)");
console.log("     (2) IoT: 'IoT security compliance work saves 35% on compliance queries [44]' (skeleton) + 'IoT security compliance holds the line that matters, accuracy on compliance-related queries [44]' (A1.6 — domain, không workflow)");
console.log("     (3) [20] RL: 'tight coupling of knowledge acquisition and reasoning favours retrieval [20, 24]' (skeleton) + 'medical diagnosis and legal reasoning sit on different parametric foundations... [20, 24]' (B1.3 — domain-familiarity, không RL mechanism)");
ck("衜 (1) tutoring multi-LLM orchestration: 0 'orchestration'/'multi-LLM' toàn vùng", !/orchestration|multi-LLM/i.test(region));
ck("衜 (2) IoT compliance workflow chi tiết: 0 'workflow'/'device'/'certificate' toàn vùng", !/workflow|device|certificate/i.test(region));
ck("衜 (3) RL self-learning cơ chế (b5[3]): 0 'reinforcement'/'self-learning'/'Incentivizing' toàn vùng", !/reinforcement|self-learning|Incentivizing/i.test(region));

console.log("══ 10. SHINGLE 10-TỪ = 0 ══");
const oldCh = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true } });
let shTot = 0;
for (const c of oldCh.filter((x) => x.order <= 5)) {
  const b = await get(`body:${c.id}`);
  const sh = shingle(region, b);
  shTot += sh.length;
  ck(`0 shingle vùng mới ↔ ch${c.order} "${c.title.slice(0, 24)}"`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
ck("TỔNG 0 shingle vùng ↔ 6 chương cũ", shTot === 0);
const sh12 = shingle(sec(1), sec(2)), sh13 = shingle(sec(1), sec(3)), sh23 = shingle(sec(2), sec(3));
ck("0 shingle nội bộ §7.1 ↔ §7.2", sh12.length === 0, sh12.length ? JSON.stringify(sh12.slice(0, 1)) : "");
ck("0 shingle nội bộ §7.1 ↔ §7.3", sh13.length === 0, sh13.length ? JSON.stringify(sh13.slice(0, 1)) : "");
ck("0 shingle nội bộ §7.2 ↔ §7.3", sh23.length === 0, sh23.length ? JSON.stringify(sh23.slice(0, 1)) : "");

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
  // byte-stability 6 chương cũ — map theo ID (khớp đợt 3/4; nhãn chN = số sách, DB order trùng số sách)
  const BY_ID = { "e34477c1-4c33-474f-83f1-84854b8bf911": 50036, "a558759c-d86b-44e0-88d2-3e1d21184537": 42782, "da3926a2-b18c-4be0-938e-ad0a3c7010e0": 73682, "cfbc638f-4c75-4655-ac7c-aaf5c4bce555": 82425, "39d8dddf-f073-44fd-b44a-804384e22be1": 143222, "996c7448-a809-4365-b4aa-c0bce340a06a": 138387 };
  let okS = true;
  for (const [id, v] of Object.entries(BY_ID)) {
    const c = (await get(`body:${id}`)).length;
    if (c !== v) { okS = false; console.log(`     ★ ${id} → ${c} ≠ ${v}`); }
  }
  ck("6 chương cũ byte-stable theo ID (50036/42782/73682/82425/143222/138387 chars)", okS);
}

console.log("══ 13. IDEMPOTENT — finalize lần 2 ══");
const before2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
let idOut = "";
try { idOut = execSync("bun scripts/tmp/c7-r4-finalize.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { idOut = (e.stdout || "") + (e.stderr || ""); }
const after2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
ck("finalize lần 2 thoát 'ĐÃ MỞ RỘNG' (không ghi lại)", /ĐÃ MỞ RỘNG/.test(idOut));
ck("body byte không đổi sau finalize lần 2", before2 === after2 && after2 === body);

console.log("══ 14. TRÍCH VÙNG MỚI + DELTA ══");
{
  const cur = { 1: citesOf(sec(1)), 2: citesOf(sec(2)), 3: citesOf(sec(3)) };
  const old = { 1: citesOf(backupBody.slice(backupBody.indexOf("## 7.1 "), backupBody.indexOf("## 7.2 "))), 2: citesOf(backupBody.slice(backupBody.indexOf("## 7.2 "), backupBody.indexOf("## 7.3 "))), 3: citesOf(backupBody.slice(backupBody.indexOf("## 7.3 "), backupBody.indexOf("## 7.4 "))) };
  for (const n of [1, 2, 3]) console.log(`     §7.${n}: ${old[n].length} → ${cur[n].length} lượt (+${cur[n].length - old[n].length}) / ${new Set(cur[n]).size} nguồn`);
  const regNow = cur[1].length + cur[2].length + cur[3].length;
  const regOld = old[1].length + old[2].length + old[3].length;
  const allNow = citesOf(body), allOld = citesOf(backupBody);
  ck("vùng: 87 → 210 lượt (+123)", regNow === 210 && regOld === 87, `${regOld} → ${regNow}`);
  ck("toàn body: 336 → 459 lượt (+123) / 53 nguồn (0 nguồn mới)", allNow.length === 459 && new Set(allNow).size === 53 && allOld.length === 336 && new Set(allOld).size === 53);
  const perN = {};
  for (const n of [126, 127, 128]) {
    perN[n] = { now: allNow.filter((x) => x === n).length, old: allOld.filter((x) => x === n).length };
  }
  console.log(`     lượt nguồn mới vùng chạm: [126] ${perN[126].old}→${perN[126].now} · [127] ${perN[127].old}→${perN[127].now} · [128] ${perN[128].old}→${perN[128].now} (tổng [126]-[143]: ${allOld.filter((x) => x >= 126).length} → ${allNow.filter((x) => x >= 126).length})`);
  ck("[126] first §7.1 + lượt tăng 3→10 · [127] 2→4 · [128] 1→3 — chuỗi monotonic giữ (nhóm 5)", perN[126].now === 10 && perN[127].now === 4 && perN[128].now === 3);
  const expNewOther = { 129: 7, 130: 3, 131: 3, 132: 1, 133: 2, 134: 1, 135: 1, 136: 1, 137: 3, 138: 2, 139: 4, 140: 1, 141: 11, 142: 2, 143: 3 };
  const gotNew = {};
  for (const n of allNow.filter((x) => x >= 129)) gotNew[n] = (gotNew[n] || 0) + 1;
  ck("[129]-[143] lượt giữ nguyên 48 (không đụng first-appearance mục khác)", JSON.stringify(gotNew) === JSON.stringify(expNewOther), JSON.stringify(gotNew));
}

const total = `\n════ KẾT QUẢ ĐỢT 5 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total); LOG.push(total);
fs.writeFileSync(`${T}/c7-r4-verify-output.txt`, LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
