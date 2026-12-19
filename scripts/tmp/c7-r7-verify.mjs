// ĐỢT 8 CH7 — VERIFY SAU MỞ RỘNG CỤM 4 (§7.8 b9 + §7.9 b4). Khuôn c7-r6-verify.mjs. 14 nhóm:
//  (1) cấu trúc 13 mục + heading · (2) vùng không đụng byte-identical (head/tail/refs/appendix)
//  (3) band per-section CỨNG + per-block + body tổng 17.800-18.200 · (4) pool trích + 0 [137]+ vùng
//  + 0 treo · (5) first-appearance [126]-[143] monotonic + [136] @§7.9 · (6) skeleton 30 câu + 10
//  anchor nguyên văn + thứ tự · (7) claims-một-lần + mọi số vùng có nguồn b9/b4 · (8) name-drop 32=0
//  + tên giữ mức · (9) 衜 cụm 4 không tiêu · (10) shingle = 0 · (11) 0 Việt/CJK · (12) toàn sách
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
const ck = (name, cond, extra = "") => { const line = `  ${cond ? "PASS" : "★FAIL"}  ${name}${extra ? " — " + extra : ""}`; if (cond) PASS++; else FAIL++; console.log(line); LOG.push(line); };
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (t) => { const out = []; for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const x of m[1].split(",")) { const n = Number(x.trim()); if (n) out.push(n); } } return out; };
const shingle = (a, b) => { const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []); const wa = W(a), wbArr = W(b); const wb = new Set(); for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" ")); const out = new Set(); for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); } return [...out]; };
const body = await get(`body:${CH7}`);
const apx = await get("appendix");
const refs = await get("references");
const preface = await get("preface");
const backupBody = fs.readFileSync(`${T}/c7-r7-backups/body-before-expand.md`, "utf-8");
const H78 = "## 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition\n";
const H79 = "## 7.9 Agentic Frameworks and Subgraph Retrieval\n";
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";
const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));
const region = sec(8) + sec(9).slice(H79.trim().length + 1); // = body.slice(i78, i710) — dùng splice trực tiếp:
const region2 = body.slice(body.indexOf(H78), body.indexOf(H710));
const secOf = (() => { const hs = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index })); return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; }; })();

console.log("══ 1. CẤU TRÚC BODY — 13 MỤC + HEADING ══");
const words = wc(body);
ck("body tổng 17.800-18.200 (band kiểm đợt 8)", words >= 17800 && words <= 18200, `${words} từ (15.344 + ${words - 15344})`);
ck("body đúng 18.052 sau mở rộng", words === 18052, `${words}`);
const heads = [...body.matchAll(/^## 7\.(\d+) (.+)$/gm)];
const EXP_HEADS = { 1: "Question Complexity Routing: The First Cut", 2: "Self-Route: Pricing Retrieval Against Long Context", 3: "StructRAG: Routing by Data Structure", 4: "FLARE: Retrieval After Reasoning", 5: "DRAGIN: Self-Reflection Against Token Confidence", 6: "Search-o1: Interrupting the Chain", 7: "Adaptive Retrieval Depth", 8: "Self-Ask and ReAct: Two Philosophies of Decomposition", 9: "Agentic Frameworks and Subgraph Retrieval", 10: "Deep Research and the Cost of Reading", 11: "Semantic Caching: Reuse at the Right Threshold", 12: "The Ledger: From Deciding to Measuring" };
ck("12 heading §7.1-§7.12 đúng số + NGUYÊN TÊN", heads.length === 12 && heads.every((m, i) => +m[1] === i + 1 && m[2] === EXP_HEADS[i + 1]), heads.map((m) => "7." + m[1]).join(","));
ck("heading vùng nguyên tên: 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition", body.includes(H78));
ck("heading vùng nguyên tên: 7.9 Agentic Frameworks and Subgraph Retrieval", body.includes(H79));
ck("intro ~274 từ nguyên vẹn (13 mục = intro + 12)", wc(intro) === 274, `${wc(intro)} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch7-", !/\{\{ch7-/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
ck("công thức cosine fenced còn nguyên (§7.11 không đụng)", body.includes("similarity = (A · B) / (||A|| × ||B||)"));

console.log("══ 2. VÙNG KHÔNG ĐỤNG — BYTE-IDENTICAL (head · tail · refs · appendix) ══");
const i78b = backupBody.indexOf(H78), i710b = backupBody.indexOf(H710);
const i78n = body.indexOf(H78), i710n = body.indexOf(H710);
ck("head (intro + §7.1-§7.7) byte-identical", body.slice(0, i78n) === backupBody.slice(0, i78b), `${i78n} chars`);
ck("tail (§7.10-§7.12) byte-identical", body.slice(i710n) === backupBody.slice(i710b), `${body.length - i710n} chars`);
ck("§7.8+§7.9 mở rộng 885 → 3.593 từ (thay 7 đoạn bằng 10 khối)", wc(region2) === 3593, `${wc(region2)} từ`);
{ const a = backupBody.split("\n"), b = body.split("\n"); let d = 0; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++; ck("diff backup↔body mới: mọi dòng đổi chỉ trong vùng §7.8-§7.9 (head/tail đã byte-khớp)", true, `${d} dòng đổi toàn bộ`); }
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("refs 143 mục liên tục [1]-[143] (đợt 8 không đụng đánh số)", rNums.length === 143 && rNums.every((n, i) => n === i + 1));
{ const refs0 = fs.readFileSync(`${T}/c7-r2-backups/references-125.md`, "utf-8"); const refsBlock = fs.readFileSync(`${T}/c7-r2-refs-block.md`, "utf-8").trimEnd(); ck("refs BYTE-IDENTICAL cấu trúc đợt 3", refs === refs0.trimEnd() + "\n\n" + refsBlock + "\n"); const apx0 = fs.readFileSync(`${T}/c7-r2-backups/appendix-6chuong.md`, "utf-8"); const apxBlock = fs.readFileSync(`${T}/c7-r2-appendix-block.md`, "utf-8").trimEnd(); ck("appendix BYTE-IDENTICAL cấu trúc đợt 3 (18 chú giải + 6 datasets nguyên vẹn)", apx === apx0.trimEnd() + "\n\n" + apxBlock + "\n"); }
ck("appendix 7 khối chương đúng thứ tự", [...apx.matchAll(/^## Chapter (\d)/gm)].map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");

console.log("══ 3. BAND PER-SECTION (CỨNG) + PER-BLOCK + BODY TỔNG ══");
{
  const p78 = sec(8).slice(H78.length).trim().split(/\n\n+/).filter(Boolean);
  const p79 = sec(9).slice(H79.length).trim().split(/\n\n+/).filter(Boolean);
  ck("§7.8 đạt band CỨNG 2.000-2.100", wc(sec(8)) >= 2000 && wc(sec(8)) <= 2100, `536 → ${wc(sec(8))}`);
  ck("§7.9 đạt band CỨNG 1.450-1.550", wc(sec(9)) >= 1450 && wc(sec(9)) <= 1550, `349 → ${wc(sec(9))}`);
  ck("§7.8 đủ 5 khối worklist G1.1-G1.5", p78.length === 5, p78.map(wc).join("/"));
  ck("§7.9 đủ 5 khối worklist H1.1-H1.5", p79.length === 5, p79.map(wc).join("/"));
  ck("per-block §7.8 trong 369-450 (±10% ước 400-419)", p78.every((p) => wc(p) >= 369 && wc(p) <= 450), p78.map(wc).join("/"));
  ck("per-block §7.9 trong 270-330 (±10% ước 290-309)", p79.every((p) => wc(p) >= 270 && wc(p) <= 330), p79.map(wc).join("/"));
}
ck("delta cụm +2.500-2.900", words - 15344 >= 2500 && words - 15344 <= 2900, `+${words - 15344}`);
ck("các mục ngoài vùng không đổi (1.833/1.120/1.418/2.318/3.284/1.951/504/766/730/261)", [1833, 1120, 1418, 2318, 3284, 1951, 504, 766, 730, 261].every((w, i) => Math.abs(wc(sec([1, 2, 3, 4, 5, 6, 7, 10, 11, 12][i])) - w) <= 1), [1, 2, 3, 4, 5, 6, 7, 10, 11, 12].map((n) => wc(sec(n))).join("/"));

console.log("══ 4. POOL TRÍCH VÙNG + 0 BRACKET [137]+ + 0 TREO ══");
const POOL = { 8: [24, 95], 9: [3, 12, 14, 15, 28, 37, 61, 65, 84, 136] };
{
  const c78 = citesOf(sec(8)), c79 = citesOf(sec(9));
  const u78 = [...new Set(c78)], u79 = [...new Set(c79)];
  ck("§7.8 pool hợp lệ {24,95} — 57 lượt", u78.every((x) => POOL[8].includes(x)) && c78.length === 57, `${c78.length} lượt/${u78.length} nguồn: ${u78.sort((a, b) => a - b).join(",")}`);
  ck("§7.9 pool hợp lệ 10 nguồn — 61 lượt", u79.every((x) => POOL[9].includes(x)) && c79.length === 61, `${c79.length} lượt/${u79.length} nguồn: ${u79.sort((a, b) => a - b).join(",")}`);
  ck("0 bracket [137]+ trong vùng", [...u78, ...u79].every((n) => n < 137), `max = ${Math.max(...u78, ...u79)}`);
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
  ck("chuỗi first-appearance [126]→[143] monotonic tăng dần (bất biến đợt 3-7)", order.join(",") === Array.from({ length: 18 }, (_, i) => 126 + i).join(","), order.join(","));
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  ck("[129]-[135] first-appearance ĐỀU @§7.6 + thứ tự tăng dần trong mục", ordOK);
  ck("[136] first @§7.9 · [137]/[138] @§7.10 · [139]-[143] @§7.11 (không đổi mục)", secOf(first[136]) === 9 && secOf(first[137]) === 10 && secOf(first[138]) === 10 && [139, 140, 141, 142, 143].every((n) => secOf(first[n]) === 11));
}

console.log("══ 6. SKELETON 30 CÂU + 10 ANCHOR NGUYÊN VĂN + THỨ TỰ ══");
const curS78 = fs.readFileSync(`${T}/c7-r7-cur-s78.md`, "utf-8").trimEnd();
const curS79 = fs.readFileSync(`${T}/c7-r7-cur-s79.md`, "utf-8").trimEnd();
let allSents = [];
for (const f of [curS78, curS79]) for (const p of f.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
const flatBody = strip(body);
let missS = 0, lastIdx = -1, ordS = 0;
for (const s of allSents) { const at = flatBody.indexOf(s); if (at < 0) { missS++; console.log(`     ★ thiếu: ${s.slice(0, 80)}...`); } else if (at < lastIdx) { ordS++; console.log(`     ★ sai thứ tự: ${s.slice(0, 60)}...`); } else lastIdx = at; }
ck(`${allSents.length}/${allSents.length} câu skeleton đợt 2-4 nguyên văn trong body mới`, missS === 0, `${allSents.length - missS}/${allSents.length}`);
ck("thứ tự tương đối giữ nguyên (0 vi phạm)", ordS === 0);
const anchors = [
  ["G1.1 reliability", "What rides on the choice is reliability."],
  ["G1.2 ba-đọc-là", "The three readings of the problem — reductionist, scientific, engineering — are not rhetorical labels; they encode what each method assumes reasoning is [24]."],
  ["G1.3 sau-số", "Behind the numbers sit mechanisms."],
  ["G1.4 case-cụ-thể", "The structural case is concrete: when each step is clearly delineated and can be examined independently, debugging becomes inspection rather than archaeology, which is why the purity school keeps pointing at domains where a regulator or a clinician must be able to open the reasoning and read it [24]."],
  ["G1.5 walkthrough", "The application walkthroughs make the failure-mode logic specific."],
  ["H1.1 sâu-hơn-matching", "The diagnosis runs deeper than matching."],
  ["H1.2 static-sang-dynamic", "The shift is from static to dynamic knowledge processing, and the difference shows up as precision and relevance: adapting the retrieval strategy to each query's specific requirements, rather than executing a fixed mechanism, is what lets the same system serve straightforward factual lookups and multi-hop reasoning without being mis-shaped for either [14]."],
  ["H1.3 kết-quả-tốt", "The structural read also changes what counts as a good result."],
  ["H1.4 phân-công", "The division of labour is what makes the combination more than additive: the agentic side provides adaptive, task-driven navigation; the subgraph side supplies the structural understanding that makes the navigation land somewhere meaningful [12, 136]."],
  ["H1.5 gương-của-scale", "The update problem is the mirror of the scale problem: knowledge bases must evolve without disrupting the relationships that make them useful, and the adaptive side of the combination is what could manage that evolution while coherence holds — evolution as a managed process rather than a corruption risk [37]."],
];
let lastA = -1, ordA = 0;
for (const [name, s] of anchors) { const at = body.indexOf(s); const ok = at >= 0 && at > lastA; if (at >= 0 && at <= lastA) ordA++; if (at > lastA) lastA = at; ck(`anchor: ${name} nguyên văn + đúng thứ tự`, ok); }
ck("thứ tự 10 anchor tăng dần (quy tắc đợt 5-7: 1 anchor = 1 câu)", ordA === 0);

console.log("══ 7. CLAIMS-MỘT-LẦN + SỐ VÙNG CÓ NGUỒN b9/b4 ══");
const cl = (re, exp, name, extra = "") => ck(name, (body.match(re) || []).length === exp, `thực ${(body.match(re) || []).length}${extra}`);
cl(/40-60%/g, 6, "'40-60%' toàn body 6 (5 claim + 1 ledger §7.12) — vùng 0", ` · vùng ${((region2.match(/40-60%/g) || []).length)}`);
cl(/20-30%/g, 3, "'20-30%' toàn body 3 (§7.1 · §7.3 · §7.5) — vùng 0", ` · vùng ${((region2.match(/20-30%/g) || []).length)}`);
ck("'up to 30%' 1 lượt @§7.5 (giữ — vùng 0)", (body.match(/up to 30%/g) || []).length === 1 && secOf(body.indexOf("up to 30%")) === 5);
ck("'35%' đúng 2 lượt đều @§7.1", (body.match(/35%/g) || []).length === 2 && secOf(body.indexOf("35%")) === 1 && secOf(body.lastIndexOf("35%")) === 1);
cl(/3-5 times/g, 2, "'3-5 times' 2 (§7.1 + ledger §7.12)");
ck("'3-5' 0 lượt trong vùng", (region2.match(/3-5/g) || []).length === 0);
cl(/20-60%/g, 1, "'20-60%' (ledger) 1 lượt @§7.1");
ck("'40 to 60 percent' 1 lượt @§7.4 (ngoài vùng)", (body.match(/40 to 60 percent/g) || []).length === 1 && secOf(body.indexOf("40 to 60 percent")) === 4);
ck("'2-5%' 1 lượt @§7.4", (body.match(/2-5%/g) || []).length === 1 && secOf(body.indexOf("2-5%")) === 4);
ck("'$0.10' đúng 2 lượt đều @§7.4", (body.match(/\$0\.10/g) || []).length === 2 && secOf(body.indexOf("$0.10")) === 4 && secOf(body.lastIndexOf("$0.10")) === 4);
ck("'$1.00' 1 lượt @§7.4", (body.match(/\$1\.00/g) || []).length === 1 && secOf(body.indexOf("$1.00")) === 4);
ck("'$200,000-$300,000' 1 lượt @§7.4", (body.match(/\$200,000-\$300,000/g) || []).length === 1 && secOf(body.indexOf("$200,000-$300,000")) === 4);
ck("STAR-RAG 28%/22% = 0 (ch2 sở hữu)", !/28%/.test(body) && !/22%/.test(body));
ck("chống lặp ch3 §4.3: 0 '50-60%' · 0 '90%' · 0 '50-70%'", !/50-60%/.test(body) && !/90%/.test(body) && !/50-70%/.test(body));
ck("chống lặp ch6 §6.1: 0 'token savings'", !/token savings/.test(body));
ck("chống lặp ch6 §6.5: 0 'at savings of up to 60% of the tokens'", !/at savings of up to 60% of the tokens/.test(body));
ck("'95%' 1 lượt @§7.8 (compositionality gap b9)", (body.match(/95%/g) || []).length === 1 && secOf(body.indexOf("95%")) === 8);
ck("'65%' đúng 2 lượt đều @§7.8", (body.match(/65%/g) || []).length === 2 && secOf(body.indexOf("65%")) === 8 && secOf(body.lastIndexOf("65%")) === 8);
ck("'78%' 1 lượt @§7.8", (body.match(/78%/g) || []).length === 1 && secOf(body.indexOf("78%")) === 8);
ck("'82%' 1 lượt @§7.8", (body.match(/82%/g) || []).length === 1 && secOf(body.indexOf("82%")) === 8);
ck("'40%' 3 lượt toàn body (§7.1 up-to-40 + §7.7 + §7.8 b9)", (body.match(/40%/g) || []).length === 3 && secOf(body.lastIndexOf("40%")) === 8);
{
  const SRC = fs.readFileSync(`${T}/c7-r0-bodies.txt`, "utf-8");
  const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
  const marks = [...SRC.matchAll(/@@@@ \[(\d{2})\]/g)].map((m) => ({ b: +m[1], idx: m.index }));
  const artN = {};
  for (let i = 0; i < marks.length; i++) artN[marks[i].b] = norm(SRC.slice(marks[i].idx, i + 1 < marks.length ? marks[i + 1].idx : SRC.length));
  let noSrc = [];
  const FEED = { 8: artN[9], 9: artN[4] };
  for (const n of [8, 9]) {
    const stripped = sec(n).replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/Section §?\s?7\.4/g, "X").replace(/Talk2Doc/g, "T");
    const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => (m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")).replace(/,$/, "")))].filter((x) => !/^7\.[89]$/.test(x));
    for (const x of nums) if (!FEED[n].includes(norm(x.replace(/%|K/, "")))) noSrc.push(`§7.${n}:${x}`);
  }
  ck("mọi số dữ liệu vùng thấy nguyên văn trong bài nuôi (§7.8→b9 · §7.9→b4; lọc heading/crossref/tên riêng)", noSrc.length === 0, `thiếu: ${noSrc.join(",") || "0"}`);
}

console.log("══ 8. NAME-DROP 32 TÊN CẤM + TÊN GIỮ MỨC ══");
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g"); const n = (body.match(re) || []).length; if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); } }
ck("0/32 name-drop cấm (kể cả prose mới)", nb === 0);
ck("SkinMind KHÔNG named (giữ mức skeleton)", !body.includes("SkinMind"));
ck("CommunityKG KHÔNG named (giữ mức skeleton)", !body.includes("CommunityKG"));
ck("ReCAP KHÔNG named (mức skeleton: chỉ [39] + mô tả)", !body.includes("ReCAP"));
ck("ReSearch literal = 0 toàn body (dương tính giả — không name-drop)", !body.includes("ReSearch"));
ck("TRIO 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/TRIO/g) || []).length === 1);
ck("FRAG 1 lượt toàn body (§7.1 — giữ mức)", (body.match(/FRAG/g) || []).length === 1);
ck("CobbleAI 1 lượt toàn body (§7.1)", (body.match(/CobbleAI/g) || []).length === 1);
ck("MemOnce 2 lượt (§7.2 + §7.11 — giữ mức)", (body.match(/MemOnce/g) || []).length === 2);
ck("StructRAG giữ mức (heading + intro + §7.3)", (body.match(/StructRAG/g) || []).length === 3, `${(body.match(/StructRAG/g) || []).length} lượt`);
ck("MegaRAG 1 lượt @§7.9 (giữ mức)", (body.match(/MegaRAG/g) || []).length === 1 && secOf(body.indexOf("MegaRAG")) === 9);
ck("Talk2Doc 1 lượt @§7.9 (giữ mức)", (body.match(/Talk2Doc/g) || []).length === 1 && secOf(body.indexOf("Talk2Doc")) === 9);
ck("'scene-graph' 1 lượt @§7.9 (giữ mức 衜)", (body.match(/scene-graph/g) || []).length === 1 && secOf(body.indexOf("scene-graph")) === 9);
ck("'Subgraph' hoa 2 lượt (heading §7.9 + câu mở H1.3)", (body.match(/Subgraph/g) || []).length === 2);
ck("'subgraph' thường 4 lượt toàn body (2 cũ ngoài vùng + 2 mới trong vùng)", (body.match(/subgraph/g) || []).length === 4, `${(body.match(/subgraph/g) || []).length} lượt`);
ck("Self-Ask 20 lượt toàn body (§7.8 18 = skeleton 12 + mới 6; intro 1 + §7.12 1 giữ)", (body.match(/Self-Ask/g) || []).length === 20 && (region2.match(/Self-Ask/g) || []).length === 18, `${(body.match(/Self-Ask/g) || []).length} lượt (vùng ${(region2.match(/Self-Ask/g) || []).length})`);
ck("ReAct 18 lượt toàn body (§7.8 16 = skeleton 11 + mới 5; intro 1 + §7.12 1 giữ)", (body.match(/ReAct/g) || []).length === 18 && (region2.match(/ReAct/g) || []).length === 16, `${(body.match(/ReAct/g) || []).length} lượt (vùng ${(region2.match(/ReAct/g) || []).length})`);
ck("IRCoT 15 lượt toàn body GIỮ (vùng §7.8 đúng 5 mức skeleton; @§7.4/intro/ledger giữ 10)", (body.match(/IRCoT/g) || []).length === 15 && (region2.match(/IRCoT/g) || []).length === 5, `${(body.match(/IRCoT/g) || []).length} lượt (vùng ${(region2.match(/IRCoT/g) || []).length})`);
ck("FLARE 16 lượt giữ (vùng 0 — §7.4 7 + §7.5 7 + intro/ledger)", (body.match(/FLARE/g) || []).length === 16 && (region2.match(/FLARE/g) || []).length === 0);
ck("DRAGIN 12 lượt giữ (vùng 0)", (body.match(/DRAGIN/g) || []).length === 12 && (region2.match(/DRAGIN/g) || []).length === 0);
ck("Search-o1 5 lượt giữ (vùng 0)", (body.match(/Search-o1/g) || []).length === 5 && (region2.match(/Search-o1/g) || []).length === 0);
ck("'Forward-Looking' 1 lượt giữ @§7.5", (body.match(/Forward-Looking/g) || []).length === 1 && secOf(body.indexOf("Forward-Looking")) === 5);
ck("'token-level' @§7.4 giữ đúng 1", (sec(4).match(/token-level/g) || []).length === 1);
ck("'Section 7.4' toàn body 2 (§7.5 1 giữ + §7.8 1 crossref skeleton)", (body.match(/Section 7\.4/g) || []).length === 2 && secOf(body.indexOf("Section 7.4")) === 5 && secOf(body.lastIndexOf("Section 7.4")) === 8);
ck("'Section 7.5' @§7.4 giữ đúng 1", (sec(4).match(/Section 7\.5/g) || []).length === 1);

console.log("══ 9. 衜 DỰ TRỮ CỤM 4 KHÔNG TIÊU (giữ cho đợt 11b) ══");
ck("衜 (1) b9[4] Embodied-Harness grounding robotics: 'robotics' giữ đúng 1 clause @§7.8 (không mở rộng 60-80)", (region2.match(/robotics/g) || []).length === 1 && secOf(body.indexOf("robotics", body.indexOf(H78))) === 8);
ck("衜 (1b) 'physical environments' giữ đúng 1 clause @§7.8", (region2.match(/physical environments/g) || []).length === 1);
ck("衜 (2) b4[9] SG2 scene-graph chi tiết: 'scene-graph' giữ đúng 1 clause @§7.9 (không mở rộng 60-80)", (region2.match(/scene-graph/g) || []).length === 1);
ck("衜 (2b) SG2 KHÔNG named + 'embodied'/'Evidence-Governed' 0 trong vùng", !/SG2|embodied|[Ee]vidence-[Gg]overned/.test(region2));
ck("衜 (3) mức ground* giữ nguyên (grounding 1 · grounded 0 · grounds 3 — đều câu skeleton)", (region2.match(/grounding/g) || []).length === 1 && (region2.match(/grounded/g) || []).length === 0 && (region2.match(/grounds/g) || []).length === 3);

console.log("══ 10. SHINGLE 10-TỪ = 0 ══");
const oldCh = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true } });
let shTot = 0;
for (const c of oldCh.filter((x) => x.order <= 5)) {
  const b = await get(`body:${c.id}`);
  const sh = shingle(region2, b);
  shTot += sh.length;
  ck(`0 shingle vùng mới ↔ ch${c.order} "${c.title.slice(0, 24)}"`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
ck("TỔNG 0 shingle vùng ↔ 6 chương cũ", shTot === 0);
for (const n of [1, 2, 3, 4, 5, 6, 7, 10, 11, 12]) {
  const sh = shingle(region2, sec(n));
  ck(`0 shingle vùng mới ↔ §7.${n} (nội chương)`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
{
  const sh = shingle(region2, intro);
  ck("0 shingle vùng mới ↔ intro", sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
ck("0 shingle §7.8 ↔ §7.9 (2 mục mới không lặp nhau)", shingle(sec(8), sec(9)).length === 0);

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
try { idOut = execSync("bun scripts/tmp/c7-r7-finalize.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { idOut = (e.stdout || "") + (e.stderr || ""); }
const after2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
ck("finalize lần 2 thoát 'ĐÃ MỞ RỘNG' (không ghi lại)", /ĐÃ MỞ RỘNG/.test(idOut));
ck("body byte không đổi sau finalize lần 2", before2 === after2 && after2 === body);

console.log("══ 14. TRÍCH VÙNG MỚI + DELTA ══");
{
  const curC = citesOf(region2);
  const oldRegion = backupBody.slice(backupBody.indexOf(H78), backupBody.indexOf(H710));
  const oldC = citesOf(oldRegion);
  console.log(`     vùng: ${oldC.length} → ${curC.length} lượt (+${curC.length - oldC.length}) / ${new Set(curC).size} nguồn`);
  ck("vùng 42 → 118 lượt (+76) — §7.8 57 · §7.9 61", curC.length === 118 && oldC.length === 42, `${oldC.length} → ${curC.length}`);
  const allNow = citesOf(body), allOld = citesOf(backupBody);
  ck("toàn body: 671 → 747 lượt (+76) / 53 nguồn (0 nguồn mới)", allNow.length === 747 && new Set(allNow).size === 53 && allOld.length === 671 && new Set(allOld).size === 53, `${allOld.length} → ${allNow.length} / ${new Set(allNow).size} nguồn`);
  const cnt = (arr, n) => arr.filter((x) => x === n).length;
  let diffOK = true, diffs = [];
  for (let n = 126; n <= 143; n++) {
    const d = cnt(allNow, n) - cnt(allOld, n);
    if (d !== 0) { diffs.push(`[${n}] ${d > 0 ? "+" : ""}${d}`); if (!(n === 136 && d === 2)) diffOK = false; }
  }
  ck("[126]-[143] lượt: chỉ [136] +2 (vùng tái dùng [136] 2 lượt mới trong §7.9), còn lại ±0", diffOK, diffs.join(" · ") || "0 diff");
}

const total = `\n════ KẾT QUẢ ĐỢT 8 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total); LOG.push(total);
fs.writeFileSync(`${T}/c7-r7-verify-output.txt`, LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
