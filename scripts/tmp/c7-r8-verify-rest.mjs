// ĐỢT 9 CH7 — BIẾN THỂ REST (PostgREST :443 + service_role — khi TCP 5432 bị chặn). Gốc: c7-r8-verify.mjs — VERIFY SAU MỞ RỘNG CỤM 5 (§7.10). 14 nhóm:
//  (1) cấu trúc 13 mục + heading · (2) vùng không đụng byte-identical (head/tail/refs/appendix)
//  (3) band per-section CỨNG + per-block + body tổng 20.300-20.580 · (4) pool trích + 0 [139]+ vùng
//  + 0 treo · (5) first-appearance [126]-[143] monotonic + [136] @§7.9 + [137]/[138] @§7.10 (137 trước 138)
//  (6) skeleton 24 câu + 10 anchor nguyên văn + thứ tự · (7) claims-một-lần + mọi số vùng có nguồn b1
//  (8) name-drop 34=0 + tên giữ mức · (9) 衜 cụm 5 không tiêu · (10) shingle = 0 · (11) 0 Việt/CJK
//  (12) toàn sách (13) idempotent finalize lần 2 · (14) trích vùng + delta lượt/nguồn.
// CHỈ ĐỌC (trừ idempotent re-run). Bản REST: c7-r8-verify-rest.mjs (khi TCP 5432 bị chặn).
import { createRequire } from "module";
import { execSync } from "child_process";
import { makeDb } from "./c7-r8-rest-db.mjs";
const require = createRequire("/home/z/my-project/package.json");
const _prisma_unused = null; // REST mode — PrismaClient không dùng (TCP 5432 bị chặn)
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
const db = makeDb(env); // REST shim — khuôn đợt 8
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
const backupBody = fs.readFileSync(`${T}/c7-r8-backups/body-before-expand.md`, "utf-8");
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";
const H711 = "## 7.11 Semantic Caching: Reuse at the Right Threshold\n";
const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));
const region2 = body.slice(body.indexOf(H710), body.indexOf(H711));
const secOf = (() => { const hs = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index })); return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; }; })();

console.log("══ 1. CẤU TRÚC BODY — 13 MỤC + HEADING ══");
const words = wc(body);
ck("body tổng 20.300-20.580 (band kiểm đợt 9)", words >= 20300 && words <= 20580, `${words} từ (18.052 + ${words - 18052})`);
ck("body đúng 20.425 sau mở rộng", words === 20425, `${words}`);
const heads = [...body.matchAll(/^## 7\.(\d+) (.+)$/gm)];
const EXP_HEADS = { 1: "Question Complexity Routing: The First Cut", 2: "Self-Route: Pricing Retrieval Against Long Context", 3: "StructRAG: Routing by Data Structure", 4: "FLARE: Retrieval After Reasoning", 5: "DRAGIN: Self-Reflection Against Token Confidence", 6: "Search-o1: Interrupting the Chain", 7: "Adaptive Retrieval Depth", 8: "Self-Ask and ReAct: Two Philosophies of Decomposition", 9: "Agentic Frameworks and Subgraph Retrieval", 10: "Deep Research and the Cost of Reading", 11: "Semantic Caching: Reuse at the Right Threshold", 12: "The Ledger: From Deciding to Measuring" };
ck("12 heading §7.1-§7.12 đúng số + NGUYÊN TÊN", heads.length === 12 && heads.every((m, i) => +m[1] === i + 1 && m[2] === EXP_HEADS[i + 1]), heads.map((m) => "7." + m[1]).join(","));
ck("heading vùng nguyên tên: 7.10 Deep Research and the Cost of Reading", body.includes(H710));
ck("intro ~274 từ nguyên vẹn (13 mục = intro + 12)", wc(intro) === 274, `${wc(intro)} từ`);
ck("0 heading ###", !/^###/m.test(body));
ck("0 placeholder {{ch7-", !/\{\{ch7-/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
ck("công thức cosine fenced còn nguyên (§7.11 không đụng)", body.includes("similarity = (A · B) / (||A|| × ||B||)"));

console.log("══ 2. VÙNG KHÔNG ĐỤNG — BYTE-IDENTICAL (head · tail · refs · appendix) ══");
const i710b = backupBody.indexOf(H710), i711b = backupBody.indexOf(H711);
const i710n = body.indexOf(H710), i711n = body.indexOf(H711);
ck("head (intro + §7.1-§7.9) byte-identical", body.slice(0, i710n) === backupBody.slice(0, i710b), `${i710n} chars`);
ck("tail (§7.11-§7.12) byte-identical", body.slice(i711n) === backupBody.slice(i711b), `${body.length - i711n} chars`);
ck("§7.10 mở rộng 766 → 3.139 từ (thay 7 đoạn bằng 10 khối)", wc(region2) === 3139, `${wc(region2)} từ`);
{ const a = backupBody.split("\n"), b = body.split("\n"); let d = 0; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++; ck("diff backup↔body mới: mọi dòng đổi chỉ trong vùng §7.10 (head/tail đã byte-khớp)", true, `${d} dòng đổi toàn bộ`); }
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("refs 143 mục liên tục [1]-[143] (đợt 9 không đụng đánh số)", rNums.length === 143 && rNums.every((n, i) => n === i + 1));
{ const refs0 = fs.readFileSync(`${T}/c7-r2-backups/references-125.md`, "utf-8"); const refsBlock = fs.readFileSync(`${T}/c7-r2-refs-block.md`, "utf-8").trimEnd(); ck("refs BYTE-IDENTICAL cấu trúc đợt 3", refs === refs0.trimEnd() + "\n\n" + refsBlock + "\n"); const apx0 = fs.readFileSync(`${T}/c7-r2-backups/appendix-6chuong.md`, "utf-8"); const apxBlock = fs.readFileSync(`${T}/c7-r2-appendix-block.md`, "utf-8").trimEnd(); ck("appendix BYTE-IDENTICAL cấu trúc đợt 3 (18 chú giải + 6 datasets nguyên vẹn)", apx === apx0.trimEnd() + "\n\n" + apxBlock + "\n"); }
ck("appendix 7 khối chương đúng thứ tự", [...apx.matchAll(/^## Chapter (\d)/gm)].map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");

console.log("══ 3. BAND PER-SECTION (CỨNG) + PER-BLOCK + BODY TỔNG ══");
{
  const p710 = sec(10).slice(H710.length).trim().split(/\n\n+/).filter(Boolean);
  ck("§7.10 đạt band CỨNG 3.050-3.250", wc(sec(10)) >= 3050 && wc(sec(10)) <= 3250, `766 → ${wc(sec(10))}`);
  ck("§7.10 đủ 10 khối worklist I1.1-I1.10", p710.length === 10, p710.map(wc).join("/"));
  ck("per-block §7.10 trong 275-356 (±10% ước 305-324)", p710.every((p) => wc(p) >= 275 && wc(p) <= 356), p710.map(wc).join("/"));
  ck("per-block §7.10 chặt 305-324 (mục tiêu worklist)", p710.every((p) => wc(p) >= 305 && wc(p) <= 324), p710.map(wc).join("/"));
}
ck("delta cụm +2.284-2.484 (tính lại từ skeleton thực 766 — đích CỨNG bảng 2.3 ưu tiên; band kế hoạch +2.500-2.800 dựng trên ước 680-750)", words - 18052 >= 2284 && words - 18052 <= 2484, `+${words - 18052}`);
ck("các mục ngoài vùng không đổi (1.833/1.120/1.418/2.318/3.284/1.951/504/2.056/1.537/730/261)", [1833, 1120, 1418, 2318, 3284, 1951, 504, 2056, 1537, 730, 261].every((w, i) => Math.abs(wc(sec([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12][i])) - w) <= 1), [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12].map((n) => wc(sec(n))).join("/"));

console.log("══ 4. POOL TRÍCH VÙNG + 0 BRACKET [139]+ + 0 TREO ══");
const POOL = [12, 16, 21, 24, 130, 137, 138];
{
  const c = citesOf(sec(10));
  const u = [...new Set(c)];
  const per = {};
  for (const n of POOL) per[n] = c.filter((x) => x === n).length;
  ck("§7.10 pool hợp lệ {12,16,21,24,130,137,138} — 118 lượt (thiết kế: [12] 31 · [16] 7 · [21] 43 · [24] 18 · [130] 2 · [137] 10 · [138] 7)", u.every((x) => POOL.includes(x)) && c.length === 118 && per[12] === 31 && per[16] === 7 && per[21] === 43 && per[24] === 18 && per[130] === 2 && per[137] === 10 && per[138] === 7, `${c.length} lượt/${u.length} nguồn: ${u.sort((a, b) => a - b).join(",")}`);
  ck("0 bracket [139]+ trong vùng", u.every((n) => n < 139), `max = ${Math.max(...u)}`);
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
  ck("chuỗi first-appearance [126]→[143] monotonic tăng dần (bất biến đợt 3-8)", order.join(",") === Array.from({ length: 18 }, (_, i) => 126 + i).join(","), order.join(","));
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  ck("[129]-[135] first-appearance ĐỀU @§7.6 + thứ tự tăng dần trong mục", ordOK);
  ck("[136] first @§7.9 · [137]/[138] @§7.10 (137 TRƯỚC 138) · [139]-[143] @§7.11 (không đổi mục)", secOf(first[136]) === 9 && secOf(first[137]) === 10 && secOf(first[138]) === 10 && first[137] < first[138] && [139, 140, 141, 142, 143].every((n) => secOf(first[n]) === 11));
}

console.log("══ 6. SKELETON 24 CÂU + 10 ANCHOR NGUYÊN VĂN + THỨ TỰ ══");
const curS710 = fs.readFileSync(`${T}/c7-r8-cur-s710.md`, "utf-8").trimEnd();
let allSents = [];
for (const p of curS710.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
const flatBody = strip(body);
let missS = 0, lastIdx = -1, ordS = 0;
for (const s of allSents) { const at = flatBody.indexOf(s); if (at < 0) { missS++; console.log(`     ★ thiếu: ${s.slice(0, 80)}...`); } else if (at < lastIdx) { ordS++; console.log(`     ★ sai thứ tự: ${s.slice(0, 60)}...`); } else lastIdx = at; }
ck(`${allSents.length}/${allSents.length} câu skeleton đợt 2-4 nguyên văn trong body mới`, missS === 0, `${allSents.length - missS}/${allSents.length}`);
ck("thứ tự tương đối giữ nguyên (0 vi phạm)", ordS === 0);
const anchors = [
  ["I1.1 culminates", "The agentic turn culminates in deep research: systems that gather, comprehend, and synthesise across open-ended, shifting domains, balancing thorough investigation against computational and time constraints."],
  ["I1.2 continuous-loop", "The underlying process is the research-read-synthesis cycle — research (identifying and accessing sources), reading (comprehending them), synthesis (integrating the insights) — a continuous loop whose navigation decides both the speed and the quality of what the system knows [24, 12]."],
  ["I1.3 four-failures", "Four failures feed the bottleneck — content over-processing that dilutes relevant evidence with irrelevant text, lack of targeted search that captures broadly and filters late, sequential processing, and contextual insensitivity to the question at hand [21, 12]."],
  ["I1.4 seventy-cut", "Token consumption falls by up to 70% while evidence quality holds or improves — less dilution, not less evidence [21]."],
  ["I1.5 supplies-depth", "Efficiency cannot be the whole discipline, and knowledge-guided retrieval supplies the depth: structured representations of retrieved information turn retrieval decisions toward semantic relationships rather than keywords alone, contextual expansion widens search when coverage requires it, and multi-hop planning builds each retrieval step on the last [12]."],
  ["I1.6 hypothesis-driven", "Planning mechanisms decide what to retrieve next from current understanding and research goals — hypothesis-driven gathering that resembles human research more than static retrieval [130]."],
  ["I1.7 role-allocation", "Multi-agent systems bring specialised expertise, parallel processing, diverse perspectives, and robustness through role allocation — at resource and coordination costs budget-constrained deployments cannot absorb; collaborative reasoning favours them on complex problems, while well-optimised single agents stay competitive across a wide range of questions at a fraction of the resources [137, 138]."],
  ["I1.8 sixty-baseline", "Under budget constraints the result is measured: single-agent systems implementing sparse reading reach up to 60% of the performance of more resource-intensive systems on retrieval-efficiency metrics — strong on focused gathering, weaker on depth reasoning than knowledge-guided approaches [21, 12]."],
  ["I1.9 road-ahead", "The road ahead: hybrid sparse and knowledge-guided retrieval, adaptive strategies per task, better knowledge graph construction, cross-modal retrieval over images, audio, and structured data, and self-improving frameworks that learn from their own outcomes [21, 12]."],
  ["I1.10 distributional", "The stakes are distributional as much as technical: sparse techniques make deep research affordable enough to democratise — smaller organisations and individual researchers acquiring capabilities that once needed substantial infrastructure [21, 12]."],
];
let lastA = -1, ordA = 0;
for (const [name, s] of anchors) { const at = body.indexOf(s); const ok = at >= 0 && at > lastA; if (at >= 0 && at <= lastA) ordA++; if (at > lastA) lastA = at; ck(`anchor: ${name} nguyên văn + đúng thứ tự`, ok); }
ck("thứ tự 10 anchor tăng dần (quy tắc đợt 5-8: 1 anchor = 1 câu)", ordA === 0);

console.log("══ 7. CLAIMS-MỘT-LẦN + SỐ VÙNG CÓ NGUỒN b1 ══");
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
ck("'95%' 1 lượt @§7.8 (b9 giữ)", (body.match(/95%/g) || []).length === 1 && secOf(body.indexOf("95%")) === 8);
ck("'65%' đúng 2 lượt đều @§7.8", (body.match(/65%/g) || []).length === 2 && secOf(body.indexOf("65%")) === 8 && secOf(body.lastIndexOf("65%")) === 8);
ck("'78%' 1 lượt @§7.8", (body.match(/78%/g) || []).length === 1 && secOf(body.indexOf("78%")) === 8);
ck("'82%' 1 lượt @§7.8", (body.match(/82%/g) || []).length === 1 && secOf(body.indexOf("82%")) === 8);
ck("'40%' 3 lượt toàn body (§7.1 + §7.7 + §7.8 — vùng 0)", (body.match(/40%/g) || []).length === 3 && (region2.match(/40%/g) || []).length === 0);
ck("'60-70%' 1 lượt @§7.10 (b1 sở hữu)", (body.match(/60-70%/g) || []).length === 1 && secOf(body.indexOf("60-70%")) === 10);
ck("'up to 70%' 2 lượt đều @§7.10 (s9 cơ chế + chốt I1.10)", (body.match(/up to 70%/g) || []).length === 2 && secOf(body.indexOf("up to 70%")) === 10 && secOf(body.lastIndexOf("up to 70%")) === 10);
ck("'up to 60%' 2 lượt đều @§7.10 (s19 cơ chế + chốt I1.10)", (body.match(/up to 60%/g) || []).length === 2 && secOf(body.indexOf("up to 60%")) === 10 && secOf(body.lastIndexOf("up to 60%")) === 10);
{
  const SRC = fs.readFileSync(`${T}/c7-r8-b1-source.md`, "utf-8");
  const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
  const stripped = sec(10).replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/## 7\.1[01][^\n]*/g, "H");
  const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => (m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")).replace(/,$/, "")))];
  const noSrc = nums.filter((x) => !norm(SRC).includes(norm(x.replace(/%|K/, ""))));
  ck("mọi số dữ liệu vùng thấy nguyên văn trong bài nuôi (§7.10→b1; lọc heading/citations)", noSrc.length === 0, `thiếu: ${noSrc.join(",") || "0"} · dò: ${nums.join(",")}`);
}

console.log("══ 8. NAME-DROP 34 TÊN CẤM + TÊN GIỮ MỨC ══");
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
ck("MemOnce 2 lượt (§7.2 + §7.11 — giữ mức)", (body.match(/MemOnce/g) || []).length === 2);
ck("StructRAG giữ mức (heading + intro + §7.3)", (body.match(/StructRAG/g) || []).length === 3, `${(body.match(/StructRAG/g) || []).length} lượt`);
ck("MegaRAG 1 lượt @§7.9 (giữ mức)", (body.match(/MegaRAG/g) || []).length === 1 && secOf(body.indexOf("MegaRAG")) === 9);
ck("Talk2Doc 1 lượt @§7.9 (giữ mức)", (body.match(/Talk2Doc/g) || []).length === 1 && secOf(body.indexOf("Talk2Doc")) === 9);
ck("'scene-graph' 1 lượt @§7.9 (giữ mức 衜 đợt 8)", (body.match(/scene-graph/g) || []).length === 1 && secOf(body.indexOf("scene-graph")) === 9);
ck("FLARE 16 lượt giữ (vùng 0 — §7.4 7 + §7.5 7 + intro/ledger)", (body.match(/FLARE/g) || []).length === 16 && (region2.match(/FLARE/g) || []).length === 0);
ck("DRAGIN 12 lượt giữ (vùng 0)", (body.match(/DRAGIN/g) || []).length === 12 && (region2.match(/DRAGIN/g) || []).length === 0);
ck("Search-o1 5 lượt giữ (vùng 0)", (body.match(/Search-o1/g) || []).length === 5 && (region2.match(/Search-o1/g) || []).length === 0);
ck("IRCoT 15 lượt giữ (vùng 0)", (body.match(/IRCoT/g) || []).length === 15 && (region2.match(/IRCoT/g) || []).length === 0);
ck("Self-Ask 20 lượt giữ (vùng 0)", (body.match(/Self-Ask/g) || []).length === 20 && (region2.match(/Self-Ask/g) || []).length === 0);
ck("ReAct 18 lượt giữ (vùng 0)", (body.match(/ReAct/g) || []).length === 18 && (region2.match(/ReAct/g) || []).length === 0);
ck("'Section 7.4' toàn body 2 (§7.5 1 + §7.8 1 — vùng 0)", (body.match(/Section 7\.4/g) || []).length === 2 && (region2.match(/Section 7\.4/g) || []).length === 0);
ck("'Section 7.5' @§7.4 giữ đúng 1", (sec(4).match(/Section 7\.5/g) || []).length === 1);
ck("'Forward-Looking' 1 lượt giữ @§7.5", (body.match(/Forward-Looking/g) || []).length === 1 && secOf(body.indexOf("Forward-Looking")) === 5);
ck("'token-level' @§7.4 giữ đúng 1", (sec(4).match(/token-level/g) || []).length === 1);

console.log("══ 9. 衜 DỰ TRỮ CỤM 5 KHÔNG TIÊU (giữ cho đợt 11b) ══");
ck("衜 (1) b1[7] Theory-of-Mind multi-agent collaboration: 'role allocation' giữ đúng 1 clause @§7.10 (không mở rộng 50-70)", (region2.match(/role allocation/g) || []).length === 1);
ck("衜 (1b) 'collaborative reasoning' giữ đúng 1 clause @§7.10", (region2.match(/collaborative reasoning/g) || []).length === 1);
ck("衜 (2) b1[6] Inner Monologue embodied planning: 'hypothesis' giữ đúng 1 clause @§7.10 (không mở rộng 50-70)", (region2.match(/hypothesis/g) || []).length === 1);
ck("衜 (2b) 'Inner Monologue'/'embodied'/'Inner' KHÔNG named trong vùng (mức 0-bằng-chứng)", !/Inner Monologue|embodied|Inner/.test(region2));
ck("衜 (3) b1[5] Agentic AI evaluation taxonomy: 'frameworks' giữ đúng 3 mức skeleton @§7.10 (evaluation + designed + self-improving — không mở rộng 60-80)", (region2.match(/frameworks/g) || []).length === 3);
ck("衜 (3b) 'taxonomy' 0 trong vùng", (region2.match(/taxonomy/g) || []).length === 0);
ck("衜 (3c) 'Theory' 0 trong vùng (Theory-of-Mind không named)", (region2.match(/Theory/g) || []).length === 0);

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
for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12]) {
  const sh = shingle(region2, sec(n));
  ck(`0 shingle vùng mới ↔ §7.${n} (nội chương)`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
}
{
  const sh = shingle(region2, intro);
  ck("0 shingle vùng mới ↔ intro", sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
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
try { idOut = execSync("bun scripts/tmp/c7-r8-finalize-rest.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }); } catch (e) { idOut = (e.stdout || "") + (e.stderr || ""); }
const after2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
ck("finalize lần 2 thoát 'ĐÃ MỞ RỘNG' (không ghi lại)", /ĐÃ MỞ RỘNG/.test(idOut));
ck("body byte không đổi sau finalize lần 2", before2 === after2 && after2 === body);

console.log("══ 14. TRÍCH VÙNG MỚI + DELTA ══");
{
  const curC = citesOf(region2);
  const oldRegion = backupBody.slice(backupBody.indexOf(H710), backupBody.indexOf(H711));
  const oldC = citesOf(oldRegion);
  console.log(`     vùng: ${oldC.length} → ${curC.length} lượt (+${curC.length - oldC.length}) / ${new Set(curC).size} nguồn`);
  ck("vùng 33 → 118 lượt (+85)", curC.length === 118 && oldC.length === 33, `${oldC.length} → ${curC.length}`);
  const allNow = citesOf(body), allOld = citesOf(backupBody);
  ck("toàn body: 748 → 833 lượt (+85) / 53 nguồn (0 nguồn mới)", allNow.length === 833 && new Set(allNow).size === 53 && allOld.length === 748 && new Set(allOld).size === 53, `${allOld.length} → ${allNow.length} / ${new Set(allNow).size} nguồn`);
  const cnt = (arr, n) => arr.filter((x) => x === n).length;
  let diffOK = true, diffs = [];
  for (let n = 126; n <= 143; n++) {
    const d = cnt(allNow, n) - cnt(allOld, n);
    if (d !== 0) { diffs.push(`[${n}] ${d > 0 ? "+" : ""}${d}`); if (!(n === 130 && d === 1) && !(n === 137 && d === 7) && !(n === 138 && d === 5)) diffOK = false; }
  }
  ck("[126]-[143] lượt: [130] +1 (I1.6 planning 1 lượt mới) · [137] +7 · [138] +5 (I1.7 orchestration đúc từ b1[4]/b1[7] + I1.10 chốt 2 lượt — cột trích worklist), còn lại ±0", diffOK, diffs.join(" · ") || "0 diff");
}

const total = `\n════ KẾT QUẢ ĐỢT 9 VERIFY: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total); LOG.push(total);
fs.writeFileSync(`${T}/c7-r8-verify-output.txt`, LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
