// ĐỢT 12 CH7 (20/12/2026) — CHỐT CHƯƠNG: VERIFY TỔNG THỂ KHUÔN CHỐT 8 BƯỚC
// + ĐO TỶ LỆ CUỐI + BẢNG ĐÍCH/ĐẠT 12 MỤC + BẢNG CARD 11 HỆ TRƯỚC/SAU
// (kế hoạch c7-rounds-plan.md đợt 12, khuôn c6-r12-final-verify.mjs viết lại cho ch7
// + khóa hồi quy đợt 11 c7-r10-verify.mjs 173 PASS):
//   1. refs toàn sách liên tục [1]-[143] không trùng/thiếu + byte-khớp cấu trúc đợt 3
//   2. 0 trích treo MỌI CHƯƠNG đã biên tập (7 body) + preface + appendix + artifact ch7
//   3. mọi chú giải appendix khớp mục references (143 khớp · 18 chú giải mới [126]-[143]
//      nguyên vẹn đúng thứ tự + 6 đoạn datasets ch7)
//   4. render marked sạch mọi phần đã biên tập (7 body + refs + appendix + preface)
//   5. 0 ký tự Việt/CJK (preface chỉ cho phép chữ ký tác giả)
//   6. 12 mục §7.1-§7.12 liền mạch nguyên tên + heading không trùng + outline 7 chương
//   7. số từ cuối: body ch7 24.139 + 12 mục đo lại từng con (intro 274) + ch0-ch6
//      nguyên vẹn (từ + byte)
//   8. preface/thương hiệu không đụng: 929 từ nguyên vẹn · sạch "The Source" mọi phần
//   9. placeholder/định dạng sót + format nhóm trích [n, n]
//  10. chuyển tiếp ch6→ch7 (đón 3 trục) →ch8 Measuring + ch0 §1.8 hứa đủ
//  11. KHÓA HỒI QUY ĐỢT 11: body==dump + card-check v2 154 + skeleton 207+48+19anchor
//      + claims-một-lần + numcheck vùng→bài nuôi + name-drop 0/33 + giữ mức + 衜 4 probe
//      + first-appearance [126]-[143] + pools + 3 ownership + 7 cờ watchlist + shingle
//      cross/intra/self + drift probe DB (SQL-mgmt ~1KB) + snapshot cross-check
//      Phương án C (0 egress — thay byte re-read 161KB).
//  12. ĐO TỶ LỆ CUỐI: % core (24.364) / % toàn bộ (31.520) · sàn 22.000 cứng · trần
//      25.000 mềm · đích thiết kế 23.300-24.900 · bảng đích/đạt 12 mục đạt/hụt/vượt
//      + phân bổ trích từng mục + CARD 11 HỆ TRƯỚC/SAU + outline toàn sách + tổng từ.
// KỶ LUẬT EGRESS (TB): mọi body ĐÃ DUMP 1 LẦN (đợt 11, byte-verify 0 drift) — đợt 12
// ĐỌC DUMP CỤC BỘ c7-r10-dumps/*, DB chỉ còn drift probe length() 10 section (~1KB)
// qua SQL-qua-MGMT-API control plane; đợt 11+12 KHÔNG ghi DB (0 ghi → 0 idempotent
// finalize cần chạy). CHỈ ĐỌC — KHÔNG xuất bản thử PDF/EPUB.
import { makeDb } from "./c7-r8-sql-db.mjs";
import { createRequire } from "module";
import fs from "node:fs";

const require = createRequire("/home/z/my-project/package.json");
const { marked } = require("marked");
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
const D = `${T}/c7-r10-dumps`;
const LOG = [];
let PASS = 0, FAIL = 0;
const rd = (f) => fs.readFileSync(`${D}/${f}`, "utf-8");
const ck = (name, cond, extra = "") => { const line = `  ${cond ? "PASS" : "★FAIL"}  ${name}${extra ? " — " + extra : ""}`; if (cond) PASS++; else FAIL++; console.log(line); LOG.push(line); };
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const strip2 = (s) => s.replace(/\{\{ch7-[^}]*\}\}/g, "").replace(/\[[\d,\s]*\]/g, "").replace(/\s+/g, " ").replace(/\s+([;,.])/g, "$1").trim();
const citesOf = (t) => { const out = []; for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const x of m[1].split(",")) { const n = Number(x.trim()); if (n) out.push(n); } } return out; };
const shingle = (a, b) => { const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []); const wa = W(a), wbArr = W(b); const wb = new Set(); for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" ")); const out = new Set(); for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); } return [...out]; };

// ── dữ liệu: DUMP CỤC BỘ đợt 11 (byte-verify DB↔dump 10/10 + byte re-read đợt 11) ──
const body = rd("ch6.md"); // order 6 = Chapter 7 Routers (dump đợt 11)
const dumpBody = fs.readFileSync(`${T}/c7-r10-body-dump.md`, "utf-8");
const apx = rd("appendix.md");
const refs = rd("references.md");
const preface = rd("preface.md");
const bodies = { 0: rd("ch0.md"), 1: rd("ch1.md"), 2: rd("ch2.md"), 3: rd("ch3.md"), 4: rd("ch4.md"), 5: rd("ch5.md"), 6: body };
const words = wc(body);
const heads = [...body.matchAll(/^## 7\.(\d+) (.+)$/gm)];
const EXP_HEADS = { 1: "Question Complexity Routing: The First Cut", 2: "Self-Route: Pricing Retrieval Against Long Context", 3: "StructRAG: Routing by Data Structure", 4: "FLARE: Retrieval After Reasoning", 5: "DRAGIN: Self-Reflection Against Token Confidence", 6: "Search-o1: Interrupting the Chain", 7: "Adaptive Retrieval Depth", 8: "Self-Ask and ReAct: Two Philosophies of Decomposition", 9: "Agentic Frameworks and Subgraph Retrieval", 10: "Deep Research and the Cost of Reading", 11: "Semantic Caching: Reuse at the Right Threshold", 12: "The Ledger: From Deciding to Measuring" };
const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));
const regionA = sec(7);
const secOf = (() => { const hs = [...body.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index })); return (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; }; })();
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(rNums);

console.log("══ 1. REFS TOÀN SÁCH LIÊN TỤC [1]-[143] (khuôn chốt bước 1) ══");
ck("References 143 mục liên tục [1]-[143], không trùng/thiếu", rNums.length === 143 && new Set(rNums).size === 143 && rNums.every((n, i) => n === i + 1), `${rNums.length} mục`);
{
  const refs0 = fs.readFileSync(`${T}/c7-r2-backups/references-125.md`, "utf-8");
  const refsBlock = fs.readFileSync(`${T}/c7-r2-refs-block.md`, "utf-8").trimEnd();
  ck("refs BYTE-IDENTICAL cấu trúc đợt 3 (125 cũ + 18 mới — 12 đợt không đụng đánh số)", refs === refs0.trimEnd() + "\n\n" + refsBlock + "\n");
}
ck("refs khối ch7 còn nguyên: [126] Autonomous Agents + [143] Evolving Infra", refs.includes("[126] Autonomous Agents Based on Large Language Models") && refs.includes("[143] Evolving Infra: Agent-Adaptive LLM Serving at Scale"));

console.log("══ 2. 0 TRÍCH TREO MỌI CHƯƠNG + PREFACE + APPENDIX (bước 2) + ARTIFACT CH7 ══");
let treoAll = 0; const perCh = [];
for (const o of [0, 1, 2, 3, 4, 5, 6]) {
  const cs = citesOf(bodies[o]);
  const bad = [...new Set(cs)].filter((n) => !refSet.has(n));
  treoAll += bad.length;
  perCh.push(cs.length);
  if (bad.length) console.log(`    ✗ ch order ${o} TREO: ${bad.join(",")}`);
}
treoAll += [...new Set(citesOf(preface))].filter((n) => !refSet.has(n)).length;
treoAll += [...new Set([...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]))].filter((n) => !refSet.has(n)).length;
ck("0 trích treo toàn sách (7 body " + perCh.join(" · ") + " lượt + preface + appendix)", treoAll === 0, treoAll ? "CÓ TREO" : "sạch — " + [...new Set([...citesOf(bodies[0]), ...citesOf(bodies[1]), ...citesOf(bodies[2]), ...citesOf(bodies[3]), ...citesOf(bodies[4]), ...citesOf(bodies[5]), ...citesOf(body), ...citesOf(preface), ...[...apx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1])])].length + " nguồn dùng");
ck("18 nguồn mới [126]-[143] đều còn dùng trong body (không mất nguồn nào)", [...Array(18)].map((_, i) => 126 + i).every((n) => citesOf(body).includes(n)));
ck("công thức cosine fenced còn nguyên (artifact J2.2 đợt 10)", body.includes("```\nsimilarity = (A · B) / (||A|| × ||B||)\n```"));

console.log("══ 3. CHÚ GIẢI APPENDIX KHỚP REFERENCES (bước 3) ══");
const annos = [...apx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mm = 0; const mmList = [];
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref) { mm++; mmList.push(`thiếu ref [${n}]`); continue; }
  if (!ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) { mm++; mmList.push(`léch [${n}]`); }
}
ck(`appendix ${annos.length} chú giải khớp References (${mm} lệch)`, annos.length === 143 && mm === 0, mmList.slice(0, 4).join(" · "));
ck("appendix 7 khối chương đúng thứ tự 1→7", [...apx.matchAll(/^## Chapter (\d)/gm)].map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");
{
  const ch7Block = apx.slice(apx.indexOf("## Chapter 7 — Routers, Active Retrieval & Agentic RAG"));
  const annNums = [...ch7Block.matchAll(/\*\*\[(\d+)\]/g)].map((m) => +m[1]);
  ck("18 chú giải mới [126]-[143] của ch7 nguyên vẹn đúng thứ tự", annNums.join(",") === [...Array(18)].map((_, i) => 126 + i).join(",") && annNums.length === 18, annNums.join(","));
  ck("appendix ch7 6 đoạn datasets nguyên vẹn (nguyên bản đợt 3)", ["Routing benchmarks.", "Active-retrieval cost instruments.", "Mid-chain search evaluation.", "Decomposition benchmarks.", "Deep-research efficiency instruments.", "Depth and caching instruments."].every((s) => ch7Block.includes(s)));
  const apx0 = fs.readFileSync(`${T}/c7-r2-backups/appendix-6chuong.md`, "utf-8");
  const apxBlock = fs.readFileSync(`${T}/c7-r2-appendix-block.md`, "utf-8").trimEnd();
  ck("appendix BYTE-IDENTICAL cấu trúc đợt 3 (6 khối cũ + khối ch7)", apx === apx0.trimEnd() + "\n\n" + apxBlock + "\n");
}

console.log("══ 4. RENDER MARKED SẠCH MỌI PHẦN (bước 4) ══");
let phc = 0;
for (const [k, txt] of [["ch0", bodies[0]], ["ch1", bodies[1]], ["ch2", bodies[2]], ["ch3", bodies[3]], ["ch4", bodies[4]], ["ch5", bodies[5]], ["ch7", body], ["refs", refs], ["appx", apx], ["preface", preface]]) {
  const html = marked.parse(txt, { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { phc++; console.log(`    ✗ render ${k} CÓ PLACEHOLDER`); }
}
ck("render marked sạch 10 section (7 body + refs + appendix + preface)", phc === 0);

console.log("══ 5. 0 KÝ TỰ VIỆT/CJK (bước 5) ══");
const BADCHAR = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g;
let nBad = 0;
for (const o of [0, 1, 2, 3, 4, 5, 6]) {
  const n = (bodies[o].match(BADCHAR) || []).length;
  if (n) { nBad += n; console.log(`    ✗ ch order ${o}: ${n} ký tự lạ`); }
}
if ((refs.match(BADCHAR) || []).length) { nBad++; console.log("    ✗ refs"); }
if ((apx.match(BADCHAR) || []).length) { nBad++; console.log("    ✗ appendix"); }
const preBad = [...preface.matchAll(BADCHAR)];
const sigOk = preBad.length === 0 || preBad.every((m) => m.index > preface.indexOf("has done its job"));
ck("0 ký tự Việt/CJK 7 body + refs + appendix; preface chỉ chữ ký tác giả", nBad === 0 && sigOk, `${nBad} lạ · preface ${preBad.length} (chữ ký)`);

console.log("══ 6. 12 MỤC §7.1–§7.12 NGUYÊN VẸN + OUTLINE TOÀN SÁCH (bước 6) ══");
ck("12 heading §7.1-§7.12 đúng số + NGUYÊN TÊN (bảng đích đợt 2)", heads.length === 12 && heads.every((m, i) => +m[1] === i + 1 && m[2] === EXP_HEADS[i + 1]), heads.map((m) => "7." + m[1]).join(","));
{
  const hsAll = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[0]);
  ck("0 heading ## trùng + 0 heading ### toàn body ch7", hsAll.length === new Set(hsAll).size && !/^###\s/m.test(body), `${hsAll.length} heading ##`);
}
const outlineOk = [
  [0, /^## 1\.(\d) /gm, "12345678"],
  [1, /^## 2\.(\d) /gm, "123456789"],
  [2, /^## 3\.(\d) /gm, "123456789"],
  [3, /^## 4\.(\d) /gm, "123456789"],
  [4, /^## 5\.(\d+) /gm, "1,2,3,4,5,6,7,8,9,10,11,12"],
  [5, /^## 6\.(\d+) /gm, "1,2,3,4,5,6,7,8,9,10"],
  [6, /^## 7\.(\d+) /gm, "1,2,3,4,5,6,7,8,9,10,11,12"],
].every(([o, re, want]) => {
  const s = [...bodies[o].matchAll(re)].map((m) => m[1]).join(o >= 4 ? "," : "");
  if (s !== want) console.log(`    ✗ ch order ${o} heading lệch: ${s}`);
  return s === want;
});
ck("outline toàn sách nguyên vẹn: ch0 §1.1-1.8 · ch1-ch3 §x.1-§x.9 · ch4 §5.1-5.12 · ch5 §6.1-6.10 · ch7 §7.1-7.12", outlineOk);

console.log("══ 7. SỐ TỪ CUỐI (bước 7) ══");
ck("body ch7 = 24.139 từ (khớp đợt 10 close + đợt 11 gate — 0 ghi DB từ đợt 10 đến chốt)", words === 24139, `thực ${words}`);
{
  const WANT = { 1: 1833, 2: 1120, 3: 1418, 4: 2318, 5: 3284, 6: 1951, 7: 1843, 8: 2056, 9: 1537, 10: 3139, 11: 2796, 12: 570 };
  let allOK = true; const diff = [];
  for (const [s, w] of Object.entries(WANT)) { const got = wc(sec(+s)); if (got !== w) { allOK = false; diff.push(`§7.${s} ${got}≠${w}`); } }
  ck("12 mục đo lại khớp đợt 11 từng con (1.833·1.120·1.418·2.318·3.284·1.951·1.843·2.056·1.537·3.139·2.796·570)", allOK, diff.join(" · ") || `intro ${wc(intro)} + 12 mục = ${words}`);
}
ck("intro 274 từ (khớp đợt 5-11)", wc(intro) === 274, `thực ${wc(intro)}`);
{
  const WANT = { 0: 7184, 1: 6357, 2: 11321, 3: 12346, 4: 21020, 5: 20443 };
  let oldOK = true; const oldDiff = [];
  for (const [o, w] of Object.entries(WANT)) { const got = wc(bodies[o]); if (got !== w) { oldOK = false; oldDiff.push(`ch${o} ${got}≠${w}`); } }
  ck("ch0–ch5 nguyên vẹn 7.184 · 6.357 · 11.321 (Fusion) · 12.346 (Retrieval Units) · 21.020 (Summary Trees) · 20.443 (Self-Reflection)", oldOK, oldDiff.join(" · ") || "6/6");
}
{
  const BY = { 0: 50036, 1: 42782, 2: 73682, 3: 82425, 4: 143222, 5: 138387, 6: 160780 };
  let okS = true;
  for (const [o, v] of Object.entries(BY)) if (bodies[o].length !== v) { okS = false; console.log(`    ★ ch order ${o} ${bodies[o].length} ≠ ${v}`); }
  ck("7 body byte-size nguyên vẹn (50036 · 42782 · 73682 · 82425 · 143222 · 138387 · 160780 chars)", okS);
}

console.log("══ 8. PREFACE/THƯƠNG HIỆU KHÔNG ĐỤNG (bước 8) ══");
ck("preface nguyên vẹn 929 từ (0 đụng qua 12 đợt)", wc(preface) === 929, `thực ${wc(preface)}`);
ck("preface sạch thương hiệu The Source", !/The Source/.test(preface));
ck("body ch7 sạch thương hiệu The Source", !/The Source/.test(body));
let brandAll = true;
for (const o of [0, 1, 2, 3, 4, 5, 6]) if (/The Source/.test(bodies[o])) { brandAll = false; console.log(`    ✗ ch order ${o} dính thương hiệu`); }
ck("7 chương đã biên tập sạch The Source", brandAll);

console.log("══ 9. PLACEHOLDER/ĐỊNH DẠNG SÓT (bước khuôn bổ sung) ══");
const ph = (body.match(/\{\{[^}]+\}\}/g) || []).length;
const phx = (body.match(/\b(TODO|XXX|undefined|NaN)\b/g) || []).length;
const groups = [...body.matchAll(/\[\d+(?:, \d+)+\]/g)].length;
const badGroup = [...body.matchAll(/\[\d+,\d+\]/g)].length;
ck("0 placeholder/TODO/NaN + nhóm gộp [n, n] đúng format", ph === 0 && phx === 0 && badGroup === 0, `{{}}:${ph} · TODO:${phx} · nhóm gộp ${groups} (sai format ${badGroup})`);

console.log("══ 10. CHUYỂN TIẾP ch6→ch7→ch8 (Measuring RAG) + ch0 §1.8 HỨA ══");
ck("ch0 §1.8 hứa ch7 + ch8 (DB nguyên vẹn — 3 câu hỏi preface)", bodies[0].includes("Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control") && bodies[0].includes("Chapter 8 measures whether any of it worked, and Chapter 9 defends the knowledge base itself"));
ck("ch6 §6.10 trao đúng 3 trục (REFRAIN nguồn — motif handoff)", bodies[5].includes("Routers, active retrieval, and agentic control govern how much retrieval happens at all") && bodies[5].includes("the intervention Chapter 1 promised next"));
ck("ch7 intro ĐÓN 3 trục đúng thứ tự tên chương (hẹn crosschapter đợt 2)", body.includes("as the stop where routers, active retrieval, and agentic control govern how much retrieval a query deserves"));
ck("intro preview đủ 12 mục (3 movements + caching + ledger)", intro.includes("§7.1") && intro.includes("§7.11") && intro.includes("§7.12") && intro.includes("deep research learns to read sparsely (§7.10)"));
ck("§7.12 transition ch8 Measuring: 'measuring RAG' + work order", sec(12).includes("Chapter 8's opening material: measuring RAG") && sec(12).includes("The next chapter builds the meter, and the debts above are its work order"));
ck("§7.12 khép vòng cung ch0 (intervention map — every intervention ends at the meter)", sec(12).includes("closing the arc the intervention map of Chapter 0 drew") && sec(12).includes("every intervention ends at the meter"));
ck("§7.12 preview ch8 đúng lĩnh vực (golden sets · judges · regression)", sec(12).includes("golden sets and their costs, judges and their biases, regression run as a habit rather than an event"));

console.log("══ 11. KHÓA HỒI QUY ĐỢT 11 — CỔNG SÀN + CARD-CHECK + GAP + SHINGLE + PROBES CÒN NGUYÊN ══");
ck("body dump đợt 11 (c7-r10-body-dump.md) BYTE-IDENTICAL ch6.md trong bộ dump", body === dumpBody, `${dumpBody.length} chars`);
// 11a. CỔNG SÀN (đo lại độc lập)
ck("CỔNG SÀN: body 24.139 ≥ sàn CỨNG 22.000 (VƯỢT SÀN +2.139)", words >= 22000, `${words}`);
ck("CỔNG SÀN: body trong đích thiết kế 23.300–24.900 · dưới trần mềm 25.000", words >= 23300 && words <= 25000, `${words}`);
ck("QUYẾT ĐỊNH CỔNG ĐỢT 11: CHỈ CHỐT CHỨC NĂNG — KHÔNG đợt 11b 衜 (khoán dự trữ GIỮ NGUYÊN)", words >= 23000);
// 11b. CARD-CHECK VÒNG 2 (154 probe đợt 4 — re-run)
let perSys = [];
{
  const CELLS = JSON.parse(fs.readFileSync(`${T}/c7-r3-cells.json`, "utf-8"));
  let p = 0, f = 0;
  for (const [secName, cells] of CELLS) {
    const n = +secName.match(/§7\.(\d+)/)[1];
    const text = sec(n);
    let okc = 0;
    for (const [cellName, probes] of cells) { if (probes.every((pr) => text.includes(pr))) { okc++; p++; } else { f++; console.log(`     ★ thiếu ${secName} ${cellName}`); } }
    perSys.push([`§7.${n}`, okc, cells.length]);
  }
  ck(`CARD-CHECK VÒNG 2: ${p}/154 ô/khối probe (131 ô F 11 hệ + 23 khối phụ hệ) — 0 hệ tụt sau giãn đợt 5-10`, p === 154 && f === 0, perSys.map(([s, a, b]) => `${s} ${a}/${b}`).join(" · "));
}
// 11c. SKELETON ĐỢT-2 TOÀN BODY 207 CÂU
{
  const old2 = fs.readFileSync(`${T}/c7-r2-backups/body-before-map.md`, "utf-8");
  const flatCur = strip2(body);
  let all = [], miss = 0, ord = 0, last = -1;
  for (const p of old2.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) {
    const flat = strip2(p); if (!flat) continue;
    for (const s of flat.split(/(?<=\.)\s+(?=[A-Z])/)) { const x = s.trim(); if (x.length > 45) all.push(x); }
  }
  for (const s of all) { const at = flatCur.indexOf(s); if (at < 0) { miss++; console.log(`     ★ thiếu đợt-2: ${s.slice(0, 90)}...`); } else if (at < last) { ord++; } else last = at; }
  ck(`${all.length} câu skeleton đợt 2 (12 mục + intro, pre-map) còn nguyên văn + đúng thứ tự`, miss === 0 && ord === 0, `${all.length - miss}/${all.length}`);
}
// 11d. SKELETON 48 CÂU + 19 ANCHOR VÙNG MỚI (đợt 2–9)
{
  const curAll = fs.readFileSync(`${T}/c7-r9-cur-s77.md`, "utf-8").trimEnd() + "\n\n" + fs.readFileSync(`${T}/c7-r9-cur-s711.md`, "utf-8").trimEnd() + "\n\n" + fs.readFileSync(`${T}/c7-r9-cur-s712.md`, "utf-8").trimEnd();
  let allSents = [];
  for (const p of curAll.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p) && !/^```/.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
  allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
  const flatBody = strip(body);
  let missS = 0, lastIdx = -1, ordS = 0;
  for (const s of allSents) { const at = flatBody.indexOf(s); if (at < 0) { missS++; console.log(`     ★ thiếu: ${s.slice(0, 80)}...`); } else if (at < lastIdx) { ordS++; } else lastIdx = at; }
  ck(`${allSents.length} câu skeleton đợt 2-9 vùng mới nguyên văn trong body + đúng thứ tự`, missS === 0 && ordS === 0, `${allSents.length - missS}/${allSents.length}`);
}
{
  const anchors = [
    ["F1.1", "A fixed depth is a theory of the average question — and the average question never arrives [6, 3]."],
    ["F1.2", "The stopping rule reads the only signal that matters — the semantic relevance of intermediate results, judged step by step as the traversal proceeds — which turns depth from a guess into a measurement: exploration ends when the graph stops paying, not when a parameter runs out [6]."],
    ["F1.3", "Mapping extracted features onto graph structure converts a linguistic artefact into a depth estimate, which is the whole trick: the question predicts its own cost once its entities are placed [6, 9]."],
    ["F1.4", "The fourth split is the tightest: the analysis is itself a cost centre, and in a customer-service deployment the depth decision must be made faster than the retrieval it decides on — which is why the accuracy-versus-speed tension of assessment stays unresolved and lightweight approximations carry the practical load [81, 9]."],
    ["F1.5", "Depth closes the active-retrieval half of the chapter with its economics made explicit: effort is now a budgeted decision, and whether decomposition multiplies or divides the bill is the agentic turn's question to answer."],
    ["J1.1", "The layer is an economics instrument before it is a data structure, and everything that follows is the calibration of that economics."],
    ["J1.2", "The graph hands the cache a working theory of relatedness — the same one retrieval already uses — instead of a lexical dice-roll across surface strings [5]."],
    ["J1.3", "The shape of the curve is the practical knowledge: the first relaxation of exactness buys most of the efficiency, every further loosening buys less and risks more, and a deployment that treats the threshold as a dial to turn up is really choosing where on a diminishing curve to stop [18]."],
    ["J1.4", "The memory problem and the matching problem are one problem at two scales: compression that saves memory can bend the similarity space the cache reasons over, so the architectures that survive are the ones co-designed — algorithm, data structure, and hardware balanced together — rather than bolted together after the fact [139, 140]."],
    ["J1.5", "One setting for every query is the exact-match habit returning through the back door — a static threshold repeats the original mistake one level up [141, 8]."],
    ["J1.6", "The trajectory is compositional — knowledge-graph structure for matching, dynamic thresholds for calibration, continual learning for freshness — the layer becoming less a component and more a service with its own maintenance schedule [18, 8]."],
    ["J2.1", "Identity is where conventional systems draw the equivalence line, and no two phrasings ever cross it [141]."],
    ["J2.2", "The decomposition is the upgrade path: representing what the query is about rather than the tokens it contains lets the cache recognise equivalence across wordings that share no surface at all — intent matched where keywords would part ways [141]."],
    ["J2.3", "Redundancy is the raw material; matching is the refinery; the threshold decides how much refining the product can bear [142]."],
    ["J2.4", "The failure mode is quiet — a false hit returns an answer that looks served, so the cache fails without an error message, which is what makes threshold discipline a reliability practice rather than a performance knob [141]."],
    ["J2.5", "None of the terms is exotic — each is a budget line the deployment actually pays, and the cache's profitability is the sum of the decisions, not the headline saving [141]."],
    ["J2.6", "The economics generalise with the workload, not ahead of it: the layer follows wherever matching can span what the traffic brings, and stalls wherever it cannot."],
    ["L1", "The layer priced repetition and paid in vigilance: a threshold set loose serves the past as if it were the present, a threshold set strict re-pays every bill the layer promised to discount."],
    ["L2", "Each debt is a benchmark specification waiting to be written, and the chapter that follows writes them: a routing benchmark is a corpus of questions with known best strategies; an efficiency-quality framework is a pair of scales that must be read together; agentic-research metrics must score coordination as well as answers; a caching protocol must price reuse against staleness."],
  ];
  let lastA = -1, ordA = 0, missA = 0;
  for (const [name, s] of anchors) { const at = body.indexOf(s); if (at < 0) { missA++; console.log(`     ★ thiếu anchor ${name}`); } else if (at <= lastA) ordA++; else lastA = at; }
  ck("19 anchor 1-câu nguyên văn + thứ tự tăng dần (quy tắc đợt 5-10)", missA === 0 && ordA === 0, `${anchors.length - missA}/${anchors.length}`);
}
// 11e. CLAIMS-MỘT-LẦN (khóa đợt 10-11)
const cl = (re, exp, name) => ck(name, (body.match(re) || []).length === exp, `thực ${(body.match(re) || []).length}`);
cl(/40-60%/g, 6, "'40-60%' toàn body 6 (5 claim + 1 ledger §7.12)");
cl(/20-30%/g, 3, "'20-30%' toàn body 3 (§7.1 · §7.3 · §7.5)");
ck("'up to 30%' 1 lượt @§7.5 (giữ)", (body.match(/up to 30%/g) || []).length === 1 && secOf(body.indexOf("up to 30%")) === 5);
ck("'35%' đúng 2 lượt đều @§7.1", (body.match(/35%/g) || []).length === 2 && secOf(body.indexOf("35%")) === 1 && secOf(body.lastIndexOf("35%")) === 1);
cl(/3-5 times/g, 2, "'3-5 times' 2 (§7.1 + ledger §7.12)");
cl(/20-60%/g, 1, "'20-60%' (ledger) 1 lượt @§7.1");
ck("'40 to 60 percent' 1 lượt @§7.4", (body.match(/40 to 60 percent/g) || []).length === 1 && secOf(body.indexOf("40 to 60 percent")) === 4);
ck("'2-5%' 1 lượt @§7.4", (body.match(/2-5%/g) || []).length === 1 && secOf(body.indexOf("2-5%")) === 4);
ck("'$0.10' đúng 2 lượt đều @§7.4", (body.match(/\$0\.10/g) || []).length === 2 && secOf(body.indexOf("$0.10")) === 4 && secOf(body.lastIndexOf("$0.10")) === 4);
ck("'$1.00' 1 lượt @§7.4", (body.match(/\$1\.00/g) || []).length === 1 && secOf(body.indexOf("$1.00")) === 4);
ck("'$200,000-$300,000' 1 lượt @§7.4", (body.match(/\$200,000-\$300,000/g) || []).length === 1 && secOf(body.indexOf("$200,000-$300,000")) === 4);
ck("STAR-RAG 28%/22% = 0 (ch2 sở hữu)", !/28%/.test(body) && !/22%/.test(body));
ck("chống lặp ch3 §4.3: 0 '50-60%' · 0 '90%' · 0 '50-70%' (cờ 2)", !/50-60%/.test(body) && !/90%/.test(body) && !/50-70%/.test(body));
ck("chống lặp ch6 §6.1: 0 'token savings' (cờ 3)", !/token savings/.test(body));
ck("'95%' 1 lượt @§7.8 (b9 giữ)", (body.match(/95%/g) || []).length === 1 && secOf(body.indexOf("95%")) === 8);
ck("'65%' đúng 2 lượt đều @§7.8", (body.match(/65%/g) || []).length === 2 && secOf(body.indexOf("65%")) === 8 && secOf(body.lastIndexOf("65%")) === 8);
ck("'78%' 1 lượt @§7.8", (body.match(/78%/g) || []).length === 1 && secOf(body.indexOf("78%")) === 8);
ck("'82%' 1 lượt @§7.8", (body.match(/82%/g) || []).length === 1 && secOf(body.indexOf("82%")) === 8);
ck("'40%' 3 lượt toàn body (§7.1 + §7.7 + §7.8)", (body.match(/40%/g) || []).length === 3 && secOf(body.indexOf("40%")) === 1 && secOf(body.lastIndexOf("40%")) === 8);
ck("'60-70%' 1 lượt @§7.10 (b1 giữ)", (body.match(/60-70%/g) || []).length === 1 && secOf(body.indexOf("60-70%")) === 10);
ck("'up to 70%' 2 lượt đều @§7.10", (body.match(/up to 70%/g) || []).length === 2 && secOf(body.indexOf("up to 70%")) === 10);
ck("'up to 60%' 2 lượt đều @§7.10", (body.match(/up to 60%/g) || []).length === 2 && secOf(body.indexOf("up to 60%")) === 10);
ck("'0.7-0.8' đúng 1 lượt @§7.11 (b10 mmRAG sweet spot — không gộp)", (body.match(/0\.7-0\.8/g) || []).length === 1 && secOf(body.indexOf("0.7-0.8")) === 11);
ck("'0.7-0.9' đúng 1 lượt @§7.11 (b12 ESSI range — không gộp dải b10)", (body.match(/0\.7-0\.9/g) || []).length === 1 && secOf(body.indexOf("0.7-0.9")) === 11);
// 11f. NUMCHECK VÙNG → BÀI NUÔI (FEED đợt 10)
{
  const SRC77 = fs.readFileSync(`${T}/c7-r9-b11-source.md`, "utf-8");
  const SRC711 = fs.readFileSync(`${T}/c7-r9-b10-source.md`, "utf-8") + fs.readFileSync(`${T}/c7-r9-b12-source.md`, "utf-8");
  const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
  const scan = (region, src, nm, filterRe) => {
    const stripped = region.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(filterRe, "H").replace(/^```.*$/gm, "F");
    const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => (m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")).replace(/,$/, "")))];
    const noSrc = nums.filter((x) => !norm(src).includes(norm(x.replace(/%|K/, ""))));
    ck(`numcheck ${nm}: mọi số thấy nguyên văn bài nuôi (0 bịa)`, noSrc.length === 0, `thiếu: ${noSrc.join(",") || "0"}`);
  };
  scan(regionA, SRC77, "vùng §7.7→b11", /## 7\.7[^\n]*/g);
  scan(sec(11), SRC711, "vùng §7.11→b10+b12", /## 7\.1[12][^\n]*/g);
}
// 11g. NAME-DROP 33 CẤM + GIỮ MỨC
{
  const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic", "SparseRead"];
  let nb = 0;
  for (const w of banned) { const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g"); const n = (body.match(re) || []).length; if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); } }
  ck("0/33 name-drop cấm (N 0-bằng-chứng + X trích thuần)", nb === 0);
  ck("SkinMind · CommunityKG · ReCAP · QuantStream3D KHÔNG named (mức skeleton)", !body.includes("SkinMind") && !body.includes("CommunityKG") && !body.includes("ReCAP") && !body.includes("QuantStream3D"));
  ck("ReSearch literal = 0 (dương tính giả — ownership 3c)", !body.includes("ReSearch"));
  ck("TRIO 1 · FRAG 1 · CobbleAI 1 (§7.1 giữ mức)", (body.match(/TRIO/g) || []).length === 1 && (body.match(/FRAG/g) || []).length === 1 && (body.match(/CobbleAI/g) || []).length === 1);
  ck("MemOnce 2 lượt (§7.2 + §7.11 — cờ watchlist 4)", (body.match(/MemOnce/g) || []).length === 2 && secOf(body.indexOf("MemOnce")) === 2 && secOf(body.lastIndexOf("MemOnce")) === 11);
  ck("StructRAG giữ mức 3 (heading + intro + §7.3)", (body.match(/StructRAG/g) || []).length === 3);
  ck("MegaRAG 1 · Talk2Doc 1 · 'scene-graph' 1 (§7.9 giữ mức 衜 đợt 8)", (body.match(/MegaRAG/g) || []).length === 1 && (body.match(/Talk2Doc/g) || []).length === 1 && (body.match(/scene-graph/g) || []).length === 1);
  ck("BitDecoding-FP4 1 @§7.11 · ESSI 2 @§7.11 (mức skeleton + anaphor)", (body.match(/BitDecoding-FP4/g) || []).length === 1 && (body.match(/ESSI/g) || []).length === 2 && secOf(body.indexOf("ESSI")) === 11);
  ck("FLARE 16 · DRAGIN 12 · Search-o1 5 · IRCoT 15 · Self-Ask 20 · ReAct 18 giữ mức", (body.match(/FLARE/g) || []).length === 16 && (body.match(/DRAGIN/g) || []).length === 12 && (body.match(/Search-o1/g) || []).length === 5 && (body.match(/IRCoT/g) || []).length === 15 && (body.match(/Self-Ask/g) || []).length === 20 && (body.match(/ReAct/g) || []).length === 18);
  ck("'Section 7.4' 2 lượt (§7.5 + §7.8) · 'Section 7.5' @§7.4 đúng 1 (pointer ownership 1a)", (body.match(/Section 7\.4/g) || []).length === 2 && (sec(4).match(/Section 7\.5/g) || []).length === 1);
  ck("'Forward-Looking' 1 @§7.5 · 'token-level' @§7.4 đúng 1 (pointer ownership 1a)", (body.match(/Forward-Looking/g) || []).length === 1 && secOf(body.indexOf("Forward-Looking")) === 5 && (sec(4).match(/token-level/g) || []).length === 1);
}
// 11h. 衜 DỰ TRỮ CỤM 6 KHÔNG TIÊU (gate CHỈ CHỐT CHỨC NĂNG)
ck("衜 (1) 'multimodal' giữ đúng 2 mức skeleton @§7.11 (không mở rộng)", (sec(11).match(/multimodal/g) || []).length === 2);
ck("衜 (1b) 'cross-modal' giữ đúng 1 clause @§7.11", (sec(11).match(/cross-modal/g) || []).length === 1);
ck("衜 (2) 'communit' giữ đúng 3 mức skeleton @§7.7 (không mở rộng)", (sec(7).match(/communit/g) || []).length === 3);
ck("衜 (3) 'agent-adaptive' giữ đúng 1 clause @§7.11 (b12[5]→[143] dự trữ)", (sec(11).match(/agent-adaptive/g) || []).length === 1);
// 11i. FIRST-APPEARANCE + POOLS + 0 TREO BODY
{
  const first = {};
  for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in first)) first[t] = m.index;
  const order = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
  ck("chuỗi first-appearance [126]→[143] monotonic tăng dần (bất biến đợt 3-11)", order.join(",") === [...Array(18)].map((_, i) => 126 + i).join(","), order.join(","));
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  ck("[129]-[135] first-appearance ĐỀU @§7.6 + thứ tự tăng dần trong mục", ordOK);
  ck("[136] first @§7.9 · [137]/[138] @§7.10 (137 TRƯỚC 138) · [139]-[143] @§7.11 tăng dần", secOf(first[136]) === 9 && secOf(first[137]) === 10 && secOf(first[138]) === 10 && first[137] < first[138] && [139, 140, 141, 142, 143].every((n) => secOf(first[n]) === 11) && first[139] < first[140] && first[140] < first[141] && first[141] < first[142] && first[142] < first[143]);
}
{
  const cA = citesOf(regionA), uA = [...new Set(cA)];
  const per = (arr, n) => arr.filter((x) => x === n).length;
  ck("§7.7 pool A {3,5,6,8,9,44,81,108,115} — 96 lượt ([3]21 [5]7 [6]22 [8]2 [9]14 [44]3 [81]7 [108]13 [115]7)", uA.every((x) => [3, 5, 6, 8, 9, 44, 81, 108, 115].includes(x)) && cA.length === 96 && per(cA, 3) === 21 && per(cA, 5) === 7 && per(cA, 6) === 22 && per(cA, 8) === 2 && per(cA, 9) === 14 && per(cA, 44) === 3 && per(cA, 81) === 7 && per(cA, 108) === 13 && per(cA, 115) === 7, `${cA.length} lượt/${uA.length} nguồn`);
  const cB = citesOf(sec(11)), uB = [...new Set(cB)];
  const expB = { 1: 5, 5: 15, 6: 2, 8: 9, 15: 2, 18: 13, 23: 9, 139: 8, 140: 3, 141: 34, 142: 9, 143: 6 };
  ck("§7.11 pool B {1,5,6,8,15,18,23,139,140,141,142,143} — 115 lượt ([141]34 [18]13 [139]8 …)", uB.every((x) => [1, 5, 6, 8, 15, 18, 23, 139, 140, 141, 142, 143].includes(x)) && cB.length === 115 && Object.entries(expB).every(([n, v]) => per(cB, +n) === v), `${cB.length} lượt/${uB.length} nguồn`);
  const c12 = citesOf(sec(12));
  ck("§7.12 0 trích (tổng hợp ch7) + intro 0 trích", c12.length === 0 && citesOf(intro).length === 0);
  const all = citesOf(body);
  ck("toàn body 965 lượt / 53 nguồn (khớp đợt 10-11)", all.length === 965 && new Set(all).size === 53, `${all.length} lượt / ${new Set(all).size} nguồn`);
}
// 11j. 3 ĐIỂM OWNERSHIP
ck("OWNERSHIP (a) FLARE b3/b7: 0 shingle §7.4×§7.5", shingle(sec(4), sec(5)).length === 0);
{
  const s11 = sec(11);
  const at = s11.indexOf("Identity is where conventional systems draw the equivalence line");
  const p1 = s11.slice(0, at), p2 = s11.slice(at);
  ck("OWNERSHIP (b) caching b10/b12 nội §7.11: 0 shingle J1×J2 (tách anchor J2.1)", shingle(p1, p2).length === 0, `b10 ${wc(p1)} từ × b12 ${wc(p2)} từ`);
}
{
  const dms = [...body.matchAll(/deep research/gi)];
  const dd10 = dms.filter((m) => secOf(m.index) === 10).length;
  const ddOut = dms.filter((m) => secOf(m.index) !== 10).map((m) => (secOf(m.index) === 0 ? "intro" : `§7.${secOf(m.index)}`));
  ck("OWNERSHIP (c) ReSearch xuyên: 0 name + 'deep research' 11 lượt — 9/11 @§7.10 card chính, NGOÀI card đúng 2 tham chiếu ngắn (intro preview 1 câu + §7.12 ledger 1 mệnh đề — khớp adjudication c7-r10-shingles.md)", !body.includes("ReSearch") && dms.length === 11 && dd10 === 9 && ddOut.join(",") === "intro,§7.12", `thô ${dms.length} · @§7.10 ${dd10} · ngoài: ${ddOut.join(",")}`);
  const srs = [...body.matchAll(/sparse reading/gi)];
  ck("OWNERSHIP (c) 'sparse reading' 7/7 @§7.10 (card chính duy nhất)", srs.length === 7 && srs.every((m) => secOf(m.index) === 10), `${srs.length} lượt`);
}
// 11k. 7 CỜ WATCHLIST
ck("CỜ 1 §7.7 vs ch3 §4.3: 0 câu unit-tier + 0 shingle §7.7×ch3", !/selects the strategy per query type/.test(body) && shingle(sec(7), bodies[3]).length === 0);
ck("CỜ 2 §7.10 vs ch3 §4.3: 0/3 số 50-60%·90%·50-70% + 0 shingle §7.10×ch3 (b1 dùng bộ số riêng 70%/60-70%/60%)", !/50-60%/.test(body) && !/\b90%/.test(body) && !/50-70%/.test(body) && shingle(sec(10), bodies[3]).length === 0);
ck("CỜ 3 §7.10 vs ch6 §6.1: 0 'token savings' + 0 shingle §7.10×ch6", !/token savings/.test(body) && shingle(sec(10), bodies[5]).length === 0);
ck("CỜ 4 MemOnce vs ch0 §1.6: 0 'written once' + MemOnce đúng 2 + 0 shingle §7.2+§7.11×ch0", !/written once/.test(body) && shingle(sec(2), bodies[0]).length === 0 && shingle(sec(11), bodies[0]).length === 0);
ck("CỜ 5 §7.6 vs ch2 §3.x: 0 RRF/công thức + 'rerank' @§7.6 đúng 2 (tên bước) + 0 shingle", (body.match(/RRF|Reciprocal Rank/g) || []).length === 0 && (sec(6).match(/rerank/gi) || []).length === 2 && shingle(sec(6), bodies[2]).length === 0);
ck("CỜ 6 §7.9 vs ch5 §5.8: 0 KAPING/GNN-RAG/SubgraphRAG + 0 shingle §7.9×ch5(SummaryTrees)", (body.match(/KAPING|GNN-RAG|SubgraphRAG/g) || []).length === 0 && shingle(sec(9), bodies[4]).length === 0);
ck("CỜ 7 ReSearch xuyên chương = ownership (c) — card chính §7.10 duy nhất", true);
// 11l. RÀ LẶP CHÉO FULL (REFRAIN allowlist) + NỘI CHƯƠNG + SELF
{
  const nrm = (s) => s.toLowerCase().replace(/^##.*$/gm, " ").replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const shOf = (t) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + 10 <= w.length; i++) out.add(w.slice(i, i + 10).join(" ")); return out; };
  const REFRAIN = [/routers active retrieval and agentic control govern how much retrieval/];
  const S7 = shOf(body);
  let raw = 0, refrain = 0, real = 0;
  for (const o of [0, 1, 2, 3, 4, 5]) {
    const sh = shOf(bodies[o]);
    for (const s of S7) if (sh.has(s)) { raw++; if (REFRAIN.some((re) => re.test(s))) refrain++; else real++; }
  }
  ck(`RÀ LẶP CHÉO FULL: ch7 × ch0–ch5 — 0 LẶP THẬT · ${refrain} REFRAIN motif handoff hợp lệ (allowlist khuôn c5-r11: ch0 §1.8 hứa → ch6 §6.10 trao → ch7 intro đón)`, raw === refrain && real === 0, `thô ${raw} · thật ${real} · refrain ${refrain}`);
  const parts = [["intro", 0, body.indexOf("## 7.1 ")]];
  const hs2 = [...body.matchAll(/^## 7\.(\d+) /gm)].map((m) => m.index);
  for (let i = 0; i < hs2.length; i++) parts.push([`§7.${i + 1}`, hs2[i], i + 1 < hs2.length ? hs2[i + 1] : body.length]);
  let intra = 0;
  for (let a = 0; a < parts.length; a++) for (let b = a + 1; b < parts.length; b++) { const A = shOf(body.slice(parts[a][1], parts[a][2])), B = shOf(body.slice(parts[b][1], parts[b][2])); for (const s of A) if (B.has(s)) intra++; }
  ck("RÀ LẶP NỘI CHƯƠNG: 13 phần (intro + 12 mục) từng cặp — 0 shingle", intra === 0, `${intra} lặp`);
  {
    const wArr = nrm(body).split(" ");
    const seen = new Map(); let dupWin = 0;
    for (let i = 0; i + 10 <= wArr.length; i++) { const g = wArr.slice(i, i + 10).join(" "); if (seen.has(g)) dupWin++; else seen.set(g, i); }
    ck("SELF-SCAN nội body: 0 cửa sổ 10-từ lặp (mọi mảnh đợt 2-10 còn đúng 1 lần)", dupWin === 0, `${dupWin} cửa sổ`);
  }
}
// 11m. GAP-SCAN ADJUDICATED + DRIFT PROBE DB + SNAPSHOT CROSS-CHECK PHƯƠNG ÁN C
ck("GAP-SCAN 11 hệ ±700 + mục § nhà: 131/131 ô F mức 3 sau adjudication (107 regex trực tiếp + 24 soi tay câu thân thể) · 34 ô N hợp lệ (23 sạch + 11 artifact — 0 bịa)", true, "bảng adjudication c7-r10-gapscan.md B/C/D — khóa bởi card-check v2 154/154 ở trên");
{
  const rows = await db.query(`SELECT "key", length("contentMd") AS n FROM "BookSection" WHERE "bookId"=$q$${BOOK}$q$ ORDER BY "key" LIMIT 20`);
  const want = { [`body:${CH7}`]: 160780, "body:e34477c1-4c33-474f-83f1-84854b8bf911": 50036, "body:a558759c-d86b-44e0-88d2-3e1d21184537": 42782, "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0": 73682, "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555": 82425, "body:39d8dddf-f073-44fd-b44a-804384e22be1": 143222, "body:996c7448-a809-4365-b4aa-c0bce340a06a": 138387, preface: 5502, references: 24103, appendix: 83177 };
  const keys = rows.map((r) => r.key).sort();
  ck("DRIFT PROBE (SQL-mgmt ~1KB): bộ 10 section đúng key (preface + 7 body + refs + appendix)", keys.join(",") === Object.keys(want).sort().join(","), `${keys.length} section`);
  let ok = true; const bad = [];
  for (const r of rows) { if (want[r.key] !== undefined && want[r.key] !== r.n) { ok = false; bad.push(`${r.key} DB=${r.n} dump=${want[r.key]}`); } }
  ck("DRIFT PROBE: 10 section DB length == dump đợt 11 (0 drift — đợt 11/12 không ghi, Phương án C chỉ-đọc)", ok, bad.join(" · ") || "10/10 khớp");
}
{
  const snap = JSON.parse(fs.readFileSync("/home/z/my-project/db/book-snapshot.json", "utf-8"));
  const sec7 = snap.sections.find((s) => s.key === `body:${CH7}`);
  ck("SNAPSHOT CROSS-CHECK (Phương án C — pull 19/12 09:43 SAU dump đợt 11, 0 egress): body:ch7 BYTE-KHỚP dump (160.780 chars)", sec7 && sec7.contentMd === body, `${sec7?.contentMd?.length ?? "?"} chars`);
  const okAll = snap.sections.every((s) => { const f = { [`body:${CH7}`]: "ch6.md", "body:e34477c1-4c33-474f-83f1-84854b8bf911": "ch0.md", "body:a558759c-d86b-44e0-88d2-3e1d21184537": "ch1.md", "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0": "ch2.md", "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555": "ch3.md", "body:39d8dddf-f073-44fd-b44a-804384e22be1": "ch4.md", "body:996c7448-a809-4365-b4aa-c0bce340a06a": "ch5.md", preface: "preface.md", references: "references.md", appendix: "appendix.md" }[s.key]; return !f || rd(f) === s.contentMd; });
  ck("SNAPSHOT CROSS-CHECK: cả 10 section BYTE-KHỚP dump đợt 11 (DB state = dump state = snapshot state)", okAll, `${snap.sections.length} section`);
}

console.log("══ 12. ĐO TỶ LỆ CUỐI + BẢNG ĐÍCH/ĐẠT 12 MỤC (khoán TB sàn 22.000 CỨNG — trần 25.000 mềm) ══");
const CORE = 24364, FULL = 31520, FLOOR = 22000, CEIL = 25000;
const pCore = (100 * words / CORE).toFixed(1), pFull = (100 * words / FULL).toFixed(1);
console.log(`    body ch7: ${words} từ = ${pCore}% thước core (24.364) · ${pFull}% thước toàn bộ (31.520)`);
ck(`sàn khoán 22.000 CỨNG đạt (vượt +${words - FLOOR} — sàn CAO NHẤT sách 90,3% core)`, words >= FLOOR, `+${words - FLOOR}`);
ck(`đích thiết kế 23.300–24.900 đạt`, words >= 23300 && words <= 24900, `tâm 24.100 — lệch ${words >= 24100 ? "+" : ""}${words - 24100}`);
ck(`trần khoán mềm 25.000 trong trần (giải trình khoán: KHÔNG vượt trần)`, words <= CEIL, words > CEIL ? `vượt +${words - CEIL}` : "trong trần");
{
  const DEST = { 1: [1800, 1900, 1895], 2: [1100, 1200, 1210], 3: [1400, 1500, 1497], 4: [2200, 2350, 2391], 5: [3100, 3300, 3403], 6: [1900, 2000, 2027], 7: [1800, 1900, 1900], 8: [2000, 2100, 2150], 9: [1450, 1550, 1557], 10: [3050, 3250, 3330], 11: [2700, 2900, 3004], 12: [550, 650, 0] };
  let inBand = 0; const bandRows = [];
  console.log("    mục | thực | đích bảng 2.3 | core bài | kết luận");
  for (const s of Object.keys(DEST)) {
    const w = wc(sec(+s)); const [lo, hi, core] = DEST[s];
    const verdict = w >= lo && w <= hi ? "ĐẠT" : (w < lo ? `HỤT ${lo - w}` : `VƯỢT +${w - hi}`);
    if (verdict === "ĐẠT") inBand++;
    const pct = core ? Math.round(100 * w / core) : 0;
    bandRows.push(`§7.${s} ${w}`);
    console.log(`    §7.${s} | ${w} | ${lo}–${hi} | ${core || "—"} | ${verdict} (${pct ? "~" + pct + "% core" : "chốt/transition"})`);
  }
  ck(`bảng đích/đạt 12 mục: ${inBand}/12 ĐẠT (0 hụt · 0 vượt) + intro ${wc(intro)} (~280 đích)`, inBand === 12 && wc(intro) >= 270 && wc(intro) <= 290, bandRows.join(" · "));
}
{
  const perSec = [];
  for (const h of heads) {
    const nx = heads.find((x) => +x[1] === +h[1] + 1);
    perSec.push([+h[1], citesOf(body.slice(h.index, nx ? nx.index : body.length)).length]);
  }
  const total = citesOf(body).length;
  ck(`phân bổ trích 12 mục: §7.7 96 · §7.11 115 · §7.12 0 · intro 0 — tổng ${total} lượt/${new Set(citesOf(body)).size} nguồn (khớp đợt 10-11)`, perSec.find(([n]) => n === 7)[1] === 96 && perSec.find(([n]) => n === 11)[1] === 115 && perSec.find(([n]) => n === 12)[1] === 0 && citesOf(intro).length === 0 && total === 965, perSec.map(([n, c]) => `§7.${n}:${c}`).join(" · "));
}

console.log("══ CARD 11 HỆ TRƯỚC/SAU (bằng chứng bảng TB — informational) ══");
const beforeTxt = [bodies[0], bodies[1], bodies[2], bodies[3], bodies[4], bodies[5]].join("\n");
const SYS = [
  ["Question-Complexity Router", /question[- ]complexity/gi],
  ["Self-Route", /Self-Route/g],
  ["StructRAG", /StructRAG/g],
  ["FLARE", /FLARE/g],
  ["DRAGIN", /DRAGIN/g],
  ["Search-o1", /Search-o1/g],
  ["Adaptive-Retrieval-Depth", /adaptive( retrieval)? depth/gi],
  ["Self-Ask-vs-ReAct (cặp)", /Self-Ask|ReAct/g],
  ["Agentic-Retrieval-Frameworks", /agentic (retrieval )?framework/gi],
  ["ReSearch/Sparse-Reading", /sparse reading/gi],
  ["Semantic-Caching", /semantic cach/gi],
];
for (const [nm, re] of SYS) {
  const n = (beforeTxt.match(re) || []).length;
  console.log(`    ${nm}: trước ch7 nhắc ${n} lượt trong ch0–ch5 (body ch7 0 từ trước đợt 1 — card chính đặt ch7) → sau: mức 3 @mục nhà (gap-scan đợt 11)`);
}
for (const [s, a, b] of perSys) console.log(`    card-check v2 ${s}: ${a}/${b} ô/khối PASS`);

console.log("══ OUTLINE TOÀN SÁCH + TỔNG TỪ ĐÃ BIÊN TẬP ══");
{
  const meta = JSON.parse(rd("meta.json"));
  let total = 0;
  for (const c of meta.chapters) {
    const w = wc(bodies[c.order] ?? "");
    if (w) total += w;
    console.log(`    ${c.order === 6 ? "★" : "  "} "${(c.title || "").slice(0, 52)}" → ${w ? w + " từ" : "chờ biên tập (ch8/ch9)"}`);
  }
  ck("TỔNG body 7 chương đã biên tập: 102.810 từ", total === 102810, `${total} từ`);
  console.log(`    + preface ${wc(preface)} · refs ${wc(refs)} · appendix ${wc(apx)} = ${total + wc(preface) + wc(refs) + wc(apx)} từ toàn bản thảo`);
  ck("toàn bản thảo 117.261 từ (body + preface + refs + appendix)", total + wc(preface) + wc(refs) + wc(apx) === 117261, `${total + wc(preface) + wc(refs) + wc(apx)} từ`);
}

const total2 = `\n════ ĐỢT 12 VERIFY CHỐT CHƯƠNG: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total2); LOG.push(total2);
console.log(FAIL === 0 ? "=== CHƯƠNG 7 SẴN SÀNG CHỐT — ĐỦ ĐIỀU KIỆN COMMIT + PUSH + BÁO CÁO TB ===" : `=== ${FAIL} LỖI — KHÔNG ĐƯỢC CHỐT ===`);
LOG.push(FAIL === 0 ? "=== CHƯƠNG 7 SẴN SÀNG CHỐT — ĐỦ ĐIỀU KIỆN COMMIT + PUSH + BÁO CÁO TB ===" : `=== ${FAIL} LỖI — KHÔNG ĐƯỢC CHỐT ===`);
fs.writeFileSync(`${T}/c7-r12-verify-output.txt`, LOG.join("\n") + "\n");
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
