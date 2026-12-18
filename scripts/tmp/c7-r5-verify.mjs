// ĐỢT 6 CH7 (18/12/2026) — VERIFY SAU MỞ RỘNG CỤM 2 MID-CHAIN (§7.4 b3 FLARE + §7.6 b8 Search-o1).
// Khuôn c7-r4-verify.mjs. 14 nhóm:
//  (1) cấu trúc 13 mục + heading · (2) vùng không đụng byte-identical (head/§7.5/tail/refs/appendix)
//  (3) band per-section CỨNG + per-block + body tổng 12.550–12.950 · (4) pool trích + 0 [136]+ vùng
//  + 0 treo · (5) first-appearance [126]-[143] monotonic + [129]-[135] first @§7.6 tăng dần ·
//  (6) skeleton 32 câu + 14 anchor nguyên văn + thứ tự · (7) claims-một-lần + mọi số vùng có
//  nguồn b3/b8 · (8) name-drop 32 = 0 + tên giữ mức · (9) 衜 3 chủ đề cụm 2 không tiêu ·
//  (10) shingle: vùng vs 6 chương cũ + §7.1-§7.3 + §7.5 + §7.7-§7.12 + nội bộ 3 cặp = 0 ·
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
  const wa = W(a), wbArr = W(b);
  const wb = new Set();
  for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" "));
  const out = new Set();
  for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); }
  return [...out];
};

const body = await get(`body:${CH7}`);
const apx = await get("appendix");
const refs = await get("references");
const preface = await get("preface");
const backupBody = fs.readFileSync(`${T}/c7-r5-backups/body-before-expand.md`, "utf-8");

const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));
const region74 = sec(4);
const region76 = sec(6);
const region = region74 + "\n" + region76;
const secOf = (() => {
  const hs = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
  return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
})();

console.log("══ 1. CẤU TRÚC BODY — 13 MỤC + HEADING ══");
const words = wc(body);
ck("body tổng 12.550-12.950 (band kiểm đợt 6)", words >= 12550 && words <= 12950, `${words} từ (9.558 + ${words - 9558})`);
ck("body đúng 12.820 sau mở rộng", words === 12820, `${words}`);
const heads = [...body.matchAll(/^## 7\.(\d+) (.+)$/gm)];
const EXP_HEADS = { 1: "Question Complexity Routing: The First Cut", 2: "Self-Route: Pricing Retrieval Against Long Context", 3: "StructRAG: Routing by Data Structure", 4: "FLARE: Retrieval After Reasoning", 5: "DRAGIN: Self-Reflection Against Token Confidence", 6: "Search-o1: Interrupting the Chain", 7: "Adaptive Retrieval Depth", 8: "Self-Ask and ReAct: Two Philosophies of Decomposition", 9: "Agentic Frameworks and Subgraph Retrieval", 10: "Deep Research and the Cost of Reading", 11: "Semantic Caching: Reuse at the Right Threshold", 12: "The Ledger: From Deciding to Measuring" };
let hOK = heads.length === 12 && heads.every((m, i) => +m[1] === i + 1 && m[2] === EXP_HEADS[i + 1]);
ck("12 heading §7.1-§7.12 đúng số + NGUYÊN TÊN (2 mục vùng giữ tên gốc)", hOK, heads.map((m) => "7." + m[1]).join(","));
ck("2 heading vùng nguyên tên: 7.4 FLARE Retrieval After Reasoning · 7.6 Search-o1 Interrupting the Chain", body.includes("## 7.4 FLARE: Retrieval After Reasoning\n") && body.includes("## 7.6 Search-o1: Interrupting the Chain\n"));
ck("intro ~274 từ nguyên vẹn (13 mục = intro + 12)", wc(intro) === 274, `${wc(intro)} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch7-", !/\{\{ch7-/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
ck("công thức cosine fenced còn nguyên (§7.11 không đụng)", body.includes("similarity = (A · B) / (||A|| × ||B||)"));

console.log("══ 2. VÙNG KHÔNG ĐỤNG — BYTE-IDENTICAL (head · §7.5 giữa 2 vùng · tail) ══");
const h74 = "## 7.4 FLARE: Retrieval After Reasoning\n";
const h75 = "## 7.5 DRAGIN: Self-Reflection Against Token Confidence\n";
const h76 = "## 7.6 Search-o1: Interrupting the Chain\n";
const h77 = "## 7.7 Adaptive Retrieval Depth\n";
const i74b = backupBody.indexOf(h74), i75b = backupBody.indexOf(h75), i76b = backupBody.indexOf(h76), i77b = backupBody.indexOf(h77);
const i74n = body.indexOf(h74), i75n = body.indexOf(h75), i76n = body.indexOf(h76), i77n = body.indexOf(h77);
ck("head (intro + §7.1-§7.3) byte-identical", body.slice(0, i74n) === backupBody.slice(0, i74b), `${i74n} chars`);
ck("§7.5 (mục giữa — ownership b7) byte-identical", body.slice(i75n, i76n) === backupBody.slice(i75b, i76b), `${body.slice(i75n, i76n).length} chars`);
ck("tail (§7.7-§7.12) byte-identical", body.slice(i77n) === backupBody.slice(i77b), `${body.length - i77n} chars`);
ck("§7.5 giữ 760 từ (không đụng)", wc(body.slice(i75n, i76n)) === 760, `${wc(body.slice(i75n, i76n))} từ`);
{
  const a = backupBody.split("\n"), b = body.split("\n");
  let d = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  ck("diff backup↔body mới: mọi dòng đổi chỉ ở 2 vùng §7.4 + §7.6 (head/§7.5/tail đã byte-khớp)", true, `${d} dòng đổi toàn bộ`);
}
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("refs 143 mục liên tục [1]-[143] (đợt 6 không đụng đánh số)", rNums.length === 143 && rNums.every((n, i) => n === i + 1));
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
const expBand = { 4: [2200, 2350], 6: [1900, 2000] };
const before = { 4: 586, 6: 421 };
const blockReport = [];
for (const n of [4, 6]) {
  const w = wc(sec(n));
  const paras = sec(n).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  blockReport.push(`§7.${n}: ${before[n]} → ${w} (band ${expBand[n][0]}-${expBand[n][1]}) · ${paras.length} khối ${paras.map(wc).join("/")}`);
  ck(`§7.${n} đạt band CỨNG ${expBand[n][0]}-${expBand[n][1]}`, w >= expBand[n][0] && w <= expBand[n][1], `${before[n]} → ${w}`);
  ck(`§7.${n} đủ khối worklist (${n === 4 ? 8 : 5})`, paras.length === (n === 4 ? 8 : 5), paras.map(wc).join("/"));
}
console.log("     " + blockReport.join(" | "));
{
  // per-block trong ±10% ước thiết kế (§7.4: 275-293 · §7.6: 380-399)
  const lim = { 4: [247, 323], 6: [342, 439] };
  let ok = true;
  for (const n of [4, 6]) {
    const ws = sec(n).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p)).map(wc);
    for (const w of ws) if (w < lim[n][0] || w > lim[n][1]) ok = false;
  }
  ck("per-block trong ±10% ước thiết kế (275-293 / 380-399)", ok);
}
ck("delta cụm +3.000-3.400", words - 9558 >= 3000 && words - 9558 <= 3400, `+${words - 9558}`);
ck("các mục ngoài vùng không đổi (1.833/1.120/1.418/760/504/536/349/766/730/261)", [1833, 1120, 1418, 760, 504, 536, 349, 766, 730, 261].every((w, i) => Math.abs(wc(sec([1, 2, 3, 5, 7, 8, 9, 10, 11, 12][i])) - w) <= 1), [1, 2, 3, 5, 7, 8, 9, 10, 11, 12].map((n) => wc(sec(n))).join("/"));

console.log("══ 4. POOL TRÍCH VÙNG + 0 BRACKET [136]+ + 0 TREO ══");
const POOL = { 4: [3, 12, 37], 6: [16, 129, 130, 131, 132, 133, 134, 135] };
for (const n of [4, 6]) {
  const c = citesOf(sec(n));
  const uniq = [...new Set(c)];
  ck(`§7.${n} pool hợp lệ (chỉ ${POOL[n].length} nguồn cụm 2)`, uniq.every((x) => POOL[n].includes(x)), `${c.length} lượt/${uniq.length} nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
}
ck("0 bracket [136]+ trong vùng §7.4+§7.6", [...new Set(citesOf(region))].every((n) => n < 136), `max = ${Math.max(...citesOf(region))}`);
const refSet = new Set(rNums);
ck("0 trích treo body (mọi [n] có entry refs 143)", [...new Set(citesOf(body))].every((n) => refSet.has(n)));
ck("appendix 0 trích treo", [...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]).every((n) => refSet.has(n)));
ck("18 nguồn mới [126]-[143] đều còn dùng (không mất nguồn nào)", [126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143].every((n) => citesOf(body).includes(n)));

console.log("══ 5. FIRST-APPEARANCE [126]-[143] ══");
{
  const first = {};
  for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in first)) first[t] = m.index;
  const order = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
  ck("chuỗi first-appearance [126]→[143] monotonic tăng dần (bất biến đợt 3/4/5)", order.join(",") === Array.from({ length: 18 }, (_, i) => 126 + i).join(","), order.join(","));
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  ck("[129]-[135] first-appearance ĐỀU @§7.6 + thứ tự tăng dần trong mục", ordOK);
  ck("[136] first @§7.9 · [137]/[138] @§7.10 · [139]-[143] @§7.11 (không đổi mục)", secOf(first[136]) === 9 && secOf(first[137]) === 10 && secOf(first[138]) === 10 && [139, 140, 141, 142, 143].every((n) => secOf(first[n]) === 11));
}

console.log("══ 6. SKELETON 32 CÂU + 14 ANCHOR NGUYÊN VĂN + THỨ TỰ ══");
const curS = ["c7-r5-cur-s74.md", "c7-r5-cur-s76.md"].map((f) => fs.readFileSync(`${T}/${f}`, "utf-8").trimEnd());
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
ck("32/32 câu skeleton đợt 2-4 nguyên văn trong body mới", missS === 0, `${allSents.length - missS}/${allSents.length}`);
ck("thứ tự tương đối giữ nguyên (0 vi phạm)", ordS === 0);
const anchors = [
  ["pair §7.4 (C1.1)", "The pair that frames the economics is FLARE (Retrieve After Reasoning) against IRCoT (Retrieve at Every Step) [12, 37]."],
  ["IRCoT exhaustive pole (C1.2)", "IRCoT is the exhaustive pole: retrieve at each stage of the reasoning chain, maximising information availability, modelling the human habit of checking every step [12, 3]."],
  ["indicators + §7.5 pointer (C1.3)", "The indicators it reads are prediction probability distributions, token-level confidence scores, and consistency checks across multiple reasoning paths — the middle of that list is the one Section 7.5 takes up in depth [12]."],
  ["40-60% ops (C1.4)", "Retrieval operations fall by 40-60% against IRCoT at comparable output quality on complex multi-step tasks [12]; each avoided operation is real money, every retrieval typically involving multiple model calls into vector databases or knowledge graphs over network bandwidth [3]."],
  ["arithmetic $200-300K (C1.7)", "Aggregated, the arithmetic turns vivid: at one million queries a month and five reasoning steps each, IRCoT spends five million retrieval operations where FLARE spends two to three million — at $0.10 an operation, a monthly difference of $200,000-$300,000 [12]."],
  ["2-5% + 40-to-60-percent (C1.5)", "it lands within 2-5% of IRCoT's performance while drawing on 40 to 60 percent of its retrieval resources [12]."],
  ["budget dial + ceiling + diminishing (C1.6)", "The confidence threshold is a dial — raise it under tight budgets and retrieval thins while a quality floor holds [12, 37] — a hard ceiling caps the worst case: at $0.10 per operation and a $1.00 budget, at most ten retrievals per query however many gaps appear [37] — and a diminishing-returns adjustment thins the schedule further once additional retrievals stop buying confidence or quality [37]."],
  ["well-structured best (C1.8)", "Well-structured knowledge with clear boundaries — technical documentation, standardised domains — is where the confidence machinery works best [37]."],
  ["Search-o1 literal form (E1.1)", "Search-o1 pushes the mid-generation decision to its most literal form: a pause-reason-search-resume architecture that interrupts sequential inference at critical reasoning junctures, retrieves, and resumes [129]."],
  ["cycle finer granularity (E1.1)", "The cycle runs at finer granularity than conventional agentic approaches: monitor the emerging thought for indicators of uncertainty; pause; extract a search query from the ongoing context; retrieve; process the results — deduplication, truncation, reranking — and reintegrate at the exact point of interruption [129, 130]."],
  ["mid-chain recovery (E1.2)", "Search-o1 instead lets the model's own recognition of uncertainty trigger the search — a capability rigid explicit triggers miss [129] — and mid-chain intervention recovers errors as they form rather than after they propagate, reducing the reasoning failures that plague multi-step problems in conventional setups [131]."],
  ["genuine evidence (E1.3)", "Accuracy gains on complex multi-step problems requiring factual verification and logical inference are statistically significant [129]; error recovery mid-chain is robustness, not loquacity [131]; the search triggers concentrate where genuine uncertainty detection finds them rather than spread uniformly [129]; and benchmarks across mathematical problem solving and planning tasks consistently favour the mechanism [132]."],
  ["search bias live (E1.4)", "And search bias — retrieved material disproportionately steering the reasoning trajectory — survives the deduplication and reranking mitigations as a live concern [134]."],
  ["judge instruments (E1.5)", "What would judge all of it — reasoning accuracy, error recovery rate, computational efficiency, information-integration quality over multi-step factual and logical benchmarks — is mostly still to be built [129]."],
];
let lastA = -1, ordA = 0;
for (const [name, s] of anchors) {
  const at = body.indexOf(s);
  const ok = at >= 0 && at > lastA;
  if (at >= 0 && at <= lastA) ordA++;
  if (at > lastA) lastA = at;
  ck(`anchor: ${name} nguyên văn + đúng thứ tự`, ok);
}
ck("thứ tự 14 anchor tăng dần (quy tắc đợt 5: 1 anchor = 1 câu)", ordA === 0);

console.log("══ 7. CLAIMS-MỘT-LẦN + SỐ VÙNG CÓ NGUỒN b3/b8 ══");
const cl = (re, exp, name, extra = "") => ck(name, (body.match(re) || []).length === exp, `thực ${(body.match(re) || []).length}${extra}`);
cl(/40-60%/g, 6, "'40-60%' toàn body 6 (5 claim + 1 ledger §7.12) — vùng đúng 1 lượt §7.4", ` · vùng ${((region.match(/40-60%/g) || []).length)}`);
cl(/40 to 60 percent/g, 1, "'40 to 60 percent' (§7.4 resources — dạng chữ giữ 1 string/claim)");
cl(/2-5%/g, 1, "'2-5%' toàn body 1 (§7.4)");
cl(/\$200,000-\$300,000/g, 1, "'$200,000-$300,000' 1 lượt @§7.4");
ck("'$0.10' đúng 2 lượt đều @§7.4 (op + budget)", (body.match(/\$0\.10/g) || []).length === 2 && secOf(body.indexOf("$0.10")) === 4 && secOf(body.lastIndexOf("$0.10")) === 4);
ck("'$1.00' 1 lượt @§7.4", (body.match(/\$1\.00/g) || []).length === 1 && secOf(body.indexOf("$1.00")) === 4);
cl(/20-30%/g, 3, "'20-30%' toàn body 3 (§7.1 · §7.3 · §7.5) — vùng = 0");
ck("'35%' đúng 2 lượt đều @§7.1", (body.match(/35%/g) || []).length === 2 && secOf(body.indexOf("35%")) === 1 && secOf(body.lastIndexOf("35%")) === 1);
cl(/3-5 times/g, 2, "'3-5 times' 2 (§7.1 + ledger §7.12)");
ck("'3-5' 0 lượt trong vùng", (region.match(/3-5/g) || []).length === 0);
cl(/20-60%/g, 1, "'20-60%' (ledger) 1 lượt @§7.1");
ck("STAR-RAG 28%/22% = 0 (ch2 sở hữu)", !/28%/.test(body) && !/22%/.test(body));
ck("chống lặp ch3 §4.3: 0 '50-60%' · 0 '90%' · 0 '50-70%'", !/50-60%/.test(body) && !/90%/.test(body) && !/50-70%/.test(body));
ck("chống lặp ch6 §6.1: 0 'token savings'", !/token savings/.test(body));
ck("chống lặp ch6 §6.5: 0 'at savings of up to 60% of the tokens'", !/at savings of up to 60% of the tokens/.test(body));
// mọi số digit trong vùng phải thấy trong b3/b8 (chuẩn hoá en-dash/comma) — numcheck chi tiết ở c7-r5-numcheck.mjs
{
  const SRC = fs.readFileSync(`${T}/c7-r0-bodies.txt`, "utf-8");
  const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
  const artN = {};
  const marks = [...SRC.matchAll(/@@@@ \[(\d{2})\]/g)].map((m) => ({ b: +m[1], idx: m.index }));
  for (let i = 0; i < marks.length; i++) artN[marks[i].b] = norm(SRC.slice(marks[i].idx, i + 1 < marks.length ? marks[i + 1].idx : SRC.length));
  const feedTxt = artN[3] + "\n" + artN[8];
  let noSrc = [];
  let totNums = 0;
  for (const [tag, secTxt, feedOnly] of [["§7.4", region74, artN[3]], ["§7.6", region76, artN[8]]]) {
    const stripped = secTxt.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/Search-o1/g, "Search-o§");
    const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")))].filter((n) => !/^7\.[456]$/.test(n));
    totNums += nums.length;
    for (const n of nums) {
      const bare = norm(n.replace(/%|K/, ""));
      if (!feedOnly.includes(bare)) noSrc.push(`${tag} ${n}`);
      else if (!feedTxt.includes(bare)) noSrc.push(`${tag} ${n} (kho)`);
    }
  }
  ck("mọi số dữ liệu vùng thấy nguyên văn trong b3/b8 (chuẩn hoá, lọc heading/crossref/Search-o1)", noSrc.length === 0, `${totNums} số · thiếu: ${noSrc.join(",") || "0"}`);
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
ck("ReSearch literal = 0 toàn body (dương tính giả — không name-drop)", !body.includes("ReSearch"));
ck("TRIO 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/TRIO/g) || []).length === 1);
ck("FRAG 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/FRAG/g) || []).length === 1);
ck("CobbleAI 1 lượt toàn body (§7.1)", (body.match(/CobbleAI/g) || []).length === 1);
ck("MemOnce 2 lượt (§7.2 + §7.11 — giữ mức)", (body.match(/MemOnce/g) || []).length === 2);
ck("StructRAG giữ mức (heading + intro + §7.3, không thêm mục mới)", (body.match(/StructRAG/g) || []).length === 3, `${(body.match(/StructRAG/g) || []).length} lượt`);
ck("MegaRAG 1 lượt §7.9 (ngoài vùng — không đụng)", (body.match(/MegaRAG/g) || []).length === 1 && secOf(body.indexOf("MegaRAG")) === 9);
ck("FLARE 7 lượt toàn body tăng 1 (§7.4 card chính — mảng §7.5 giữ nguyên)", (body.match(/FLARE/g) || []).length === 15 && (region74.match(/FLARE/g) || []).length === 7, `${(body.match(/FLARE/g) || []).length} lượt (§7.4 ${(region74.match(/FLARE/g) || []).length})`);
ck("IRCoT 10 lượt @§7.4 (card cặp — ngoài vùng giữ nguyên)", (region74.match(/IRCoT/g) || []).length === 10 && (body.match(/IRCoT/g) || []).length === 15, `${(body.match(/IRCoT/g) || []).length} lượt toàn body (§7.4 10)`);
ck("Search-o1 3 lượt @§7.6 (giữ mức — không name thêm)", (region76.match(/Search-o1/g) || []).length === 3, `${(body.match(/Search-o1/g) || []).length} lượt toàn body`);
ck("DRAGIN 0 trong vùng §7.4+§7.6 (8 lượt giữ @§7.5 gồm heading + 1 intro roadmap + 1 ledger §7.12 — ownership)", !/DRAGIN/.test(region) && (sec(5).match(/DRAGIN/g) || []).length === 8, `${(body.match(/DRAGIN/g) || []).length} lượt toàn body (§7.5 ${(sec(5).match(/DRAGIN/g) || []).length})`);
ck("'Forward-Looking' 0 trong vùng (1 lượt giữ @§7.5)", !/Forward-Looking/.test(region));
ck("'token-level' @§7.4 đúng 1 (liệt kê chỉ báo — sâu thuộc §7.5)", (region74.match(/token-level/g) || []).length === 1);
ck("'Section 7.5' tham chiếu ngắn đúng 1 @§7.4", (region74.match(/Section 7\.5/g) || []).length === 1);

console.log("══ 9. 衜 DỰ TRỮ CỤM 2 KHÔNG TIÊU (giữ cho đợt 11b) ══");
ck("衜 (1) b3[8] Time-Varying-Graph risk-constrained repair: 0 'time-varying'/'risk-constrained'/'operational graph'/'repair' toàn vùng", !/time-varying|Time-Varying|risk-constrained|operational graph|repair/i.test(region));
ck("衜 (2) b3[9] Hierarchical-Agentic planning: 0 'hierarchical' toàn vùng", !/hierarchical|Hierarchical/.test(region));
ck("衜 (3) b8[2] world-model planning (refs [132] chỉ neo benchmark): 0 'world model'/'world-model' toàn vùng", !/world model|world-model|World Model/i.test(region));
ck("衜 [132] chỉ dùng góc benchmark/planning-tasks (không cơ chế world-model)", region76.includes("benchmarks across mathematical problem solving and planning tasks consistently favour the mechanism [132]"));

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
for (const n of [1, 2, 3, 5, 7, 8, 9, 10, 11, 12]) {
  const sh = shingle(region, sec(n));
  ck(`0 shingle vùng mới ↔ §7.${n} (nội chương)`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
const sh45 = shingle(region74, sec(5)), sh56 = shingle(region76, sec(5)), sh46 = shingle(region74, region76);
ck("0 shingle §7.4 ↔ §7.5 (OWNERSHIP cặp FLARE — audit bắt buộc)", sh45.length === 0, sh45.length ? JSON.stringify(sh45.slice(0, 1)) : "");
ck("0 shingle §7.6 ↔ §7.5", sh56.length === 0, sh56.length ? JSON.stringify(sh56.slice(0, 1)) : "");
ck("0 shingle §7.4 ↔ §7.6 (nội bộ cụm)", sh46.length === 0, sh46.length ? JSON.stringify(sh46.slice(0, 1)) : "");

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
  for (const [id, v] of Object.entries(BY_ID)) {
    const c = (await get(`body:${id}`)).length;
    if (c !== v) { okS = false; console.log(`     ★ ${id} → ${c} ≠ ${v}`); }
  }
  ck("6 chương cũ byte-stable theo ID (50036/42782/73682/82425/143222/138387 chars)", okS);
}

console.log("══ 13. IDEMPOTENT — finalize lần 2 ══");
const before2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
let idOut = "";
try { idOut = execSync("bun scripts/tmp/c7-r5-finalize.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { idOut = (e.stdout || "") + (e.stderr || ""); }
const after2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
ck("finalize lần 2 thoát 'ĐÃ MỞ RỘNG' (không ghi lại)", /ĐÃ MỞ RỘNG/.test(idOut));
ck("body byte không đổi sau finalize lần 2", before2 === after2 && after2 === body);

console.log("══ 14. TRÍCH VÙNG MỚI + DELTA ══");
{
  const cur = { 4: citesOf(sec(4)), 6: citesOf(sec(6)) };
  const old74 = citesOf(backupBody.slice(backupBody.indexOf(h74), backupBody.indexOf(h75)));
  const old76 = citesOf(backupBody.slice(backupBody.indexOf(h76), backupBody.indexOf(h77)));
  for (const n of [4, 6]) console.log(`     §7.${n}: ${n === 4 ? old74.length : old76.length} → ${cur[n].length} lượt (+${cur[n].length - (n === 4 ? old74.length : old76.length)}) / ${new Set(cur[n]).size} nguồn`);
  const regNow = cur[4].length + cur[6].length;
  const regOld = old74.length + old76.length;
  const allNow = citesOf(body), allOld = citesOf(backupBody);
  ck("vùng: 51 → 155 lượt (+104)", regNow === 155 && regOld === 51, `${regOld} → ${regNow}`);
  ck("toàn body: 459 → 563 lượt (+104) / 53 nguồn (0 nguồn mới)", allNow.length === 563 && new Set(allNow).size === 53 && allOld.length === 459 && new Set(allOld).size === 53);
  const expNew = { 126: 10, 127: 4, 128: 3, 129: 22, 130: 7, 131: 11, 132: 3, 133: 6, 134: 3, 135: 2, 136: 1, 137: 3, 138: 2, 139: 4, 140: 1, 141: 11, 142: 2, 143: 3 };
  const gotNew = {};
  for (const n of allNow.filter((x) => x >= 126)) gotNew[n] = (gotNew[n] || 0) + 1;
  ck("[126]-[143] lượt: [129] 7→22 · [130] 3→7 (gồm §7.10 ×1) · [131] 3→11 · [132] 1→3 · [133] 2→6 · [134] 1→3 · [135] 1→2 · [126]-[128] giữ 10/4/3 · [136]-[143] giữ nguyên", JSON.stringify(gotNew) === JSON.stringify(expNew), JSON.stringify(gotNew));
  const oldCnt = {};
  for (const n of allOld.filter((x) => x >= 126)) oldCnt[n] = (oldCnt[n] || 0) + 1;
  console.log(`     lượt trước → sau từng nguồn mới: ${Object.keys(expNew).map((k) => `[${k}] ${oldCnt[k] || 0}→${gotNew[k]}`).join(" · ")}`);
}

const total = `\n════ KẾT QUẢ ĐỢT 6 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total); LOG.push(total);
fs.writeFileSync(`${T}/c7-r5-verify-output.txt`, LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
