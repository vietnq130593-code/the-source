// ĐỢT 12 CH5 (15/12/2026) — CHỐT CHƯƠNG: VERIFY TỔNG THỂ KHUÔN CHỐT 8 BƯỚC
// + ĐO TỶ LỆ CUỐI + BẢNG ĐÍCH/ĐẠT 12 MỤC (kế hoạch v2 c5-rounds-plan.md đợt 12,
// khuôn c4-r7-final-verify.mjs mở rộng cho 12 mục + khóa hồi quy đợt 11):
//   1. refs toàn sách liên tục [1]-[108] không trùng/thiếu
//   2. 0 trích treo MỌI CHƯƠNG đã biên tập + appendix
//   3. mọi chú giải appendix khớp mục references (chú giải mới [97]-[108] nguyên vẹn)
//   4. render marked sạch mọi phần đã biên tập (5 body + refs + appendix + preface)
//   5. 0 ký tự Việt/CJK (preface chỉ cho phép chữ ký tác giả)
//   6. 12 mục §5.1-§5.12 liền mạch + heading ## không trùng + 0 ### + outline toàn sách
//   7. số từ cuối: body ch5 + 12 mục đo lại + ch0-ch3 nguyên vẹn 7.184/6.357/11.321/12.346
//   8. preface/thương hiệu không đụng: 929 từ nguyên vẹn · sạch "The Source" mọi phần
//   9. placeholder/định dạng sót + format nhóm trích [n, n]
//  10. chuyển tiếp ch4→ch5→ch6 (Self-Reflection)
//  11. KHÓA HỒI QUY ĐỢT 11: CARD 38/38 + N-artifact 8/8 + P1-P6 + deferred + REG 13
//      + 12 hệ chính có tên (khóa card-check vòng 2 trước khi chốt)
//  12. ĐO TỶ LỆ CUỐI: % core (21.996) / % toàn bộ (30.054) · sàn 18.000 cứng ·
//      trần 21.000 mềm · băng đích 19.100-22.900 · bảng đích/đạt 12 mục đạt/hụt/vượt
//      + phân bổ trích từng mục + tổng từ đã biên tập toàn sách.
// CHỈ ĐỌC — không ghi DB. KHÔNG xuất bản thử PDF/EPUB.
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";
let pass = 0, fail = 0;
const ok = (name, cond, detail = "") => {
  if (cond) { pass++; console.log(`  PASS ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
};
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;

// ── đọc DB ──
const keys = [`body:${CH5}`, "references", "appendix", "preface"];
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: keys } } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const body = byKey[`body:${CH5}`];
const refs = byKey.references;
const appx = byKey.appendix;
const pre = byKey.preface;
const otherBodies = await db.bookSection.findMany({ where: { bookId: BOOK, key: { startsWith: "body:" } } });
const bodies = {}; // order → contentMd (hợp nhất 2 truy vấn)
for (const r of rows) if (r.key.startsWith("body:")) bodies[r.key.slice(5)] = r.contentMd;
for (const r of otherBodies) bodies[r.key.slice(5)] = r.contentMd;
const getBody = (order) => bodies[chId[order]] ?? "";
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true } });
const chId = Object.fromEntries(chapters.map((c) => [c.order, c.id]));
const chTitle = Object.fromEntries(chapters.map((c) => [c.order, c.title]));
const editedOrders = [0, 1, 2, 3, 4]; // ch0-ch3 cũ + ch5 mới (order 4 = Summary Trees, hiển thị §5.x)
const words = wc(body);
const headsB = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], idx: m.index }));
const secB = (i) => { let s = "intro"; for (const h of headsB) if (h.idx <= i) s = h.s; return s; };
const secW = (s) => { const h = headsB.find((x) => x.s === s); if (!h) return -1; const nx = headsB.find((x) => +x.s === +s + 1); return wc(body.slice(h.idx, nx ? nx.idx : body.length)); };
const introW = wc(body.slice(0, headsB[0] ? headsB[0].idx : body.length));

console.log("════ 1. REFS TOÀN SÁCH LIÊN TỤC (khuôn chốt bước 1) ════");
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ok("References 108 mục liên tục [1]-[108], không trùng/thiếu", rNums.length === 108 && new Set(rNums).size === 108 && Math.min(...rNums) === 1 && Math.max(...rNums) === 108, `${rNums.length} mục`);
const rSet = new Set(rNums);

console.log("════ 2. 0 TRÍCH TREO MỌI CHƯƠNG + APPENDIX (bước 2) ════");
let treoAll = 0; const perCh = [];
for (const o of editedOrders) {
  const b = getBody(o);
  const cites = [...b.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  const bad = [...new Set(cites)].filter((n) => !rSet.has(n) || n > 108);
  treoAll += bad.length;
  perCh.push(cites.length);
  if (bad.length) console.log(`    ✗ ch order ${o} TREO: ${bad.join(",")}`);
}
const aCites = [...appx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
const aBad = [...new Set(aCites)].filter((n) => !rSet.has(n));
treoAll += aBad.length;
ok(`0 trích treo toàn sách (5 body ${perCh.join(" · ")} lượt + appendix)`, treoAll === 0, treoAll ? "CÓ TREO" : "sạch");
const cites5 = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));

console.log("════ 3. CHÚ GIẢI APPENDIX KHỚP REFERENCES (bước 3) ════");
const annos = [...appx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mm = 0; const mmList = [];
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref) { mm++; mmList.push(`thiếu ref [${n}]`); continue; }
  if (!ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) { mm++; mmList.push(`léch [${n}]`); }
}
ok(`appendix ${annos.length} chú giải khớp References (${mm} lệch)`, annos.length === 108 && mm === 0, mmList.slice(0, 4).join(" · "));
const ch5Ann = [...appx.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]).filter((n) => n >= 97);
ok("12 chú giải mới [97]-[108] của ch5 nguyên vẹn đúng thứ tự", ch5Ann.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108", ch5Ann.join(","));

console.log("════ 4. RENDER MARKED SẠCH MỌI PHẦN (bước 4) ════");
const { marked } = require("marked");
let phc = 0;
for (const [k, txt] of [["ch0", getBody(0)], ["ch1", getBody(1)], ["ch2", getBody(2)], ["ch3", getBody(3)], ["ch5", body], ["refs", refs], ["appx", appx], ["preface", pre]]) {
  const html = marked.parse(txt, { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { phc++; console.log(`    ✗ render ${k} CÓ PLACEHOLDER`); }
}
ok("render marked sạch 8 section (5 body + refs + appendix + preface)", phc === 0);

console.log("════ 5. 0 KÝ TỰ VIỆT/CJK (bước 5) ════");
const BADCHAR = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g;
let nBad = 0;
for (const o of editedOrders) {
  const b = getBody(o);
  const n = (b.match(BADCHAR) || []).length;
  if (n) { nBad += n; console.log(`    ✗ ch order ${o}: ${n} ký tự lạ`); }
}
if ((refs.match(BADCHAR) || []).length) { nBad++; console.log("    ✗ refs"); }
if ((appx.match(BADCHAR) || []).length) { nBad++; console.log("    ✗ appendix"); }
const preBad = [...pre.matchAll(BADCHAR)];
const sigOk = preBad.length === 0 || (preBad.length > 0 && preBad.every((m) => m.index > pre.indexOf("has done its job")));
ok("0 ký tự Việt/CJK 5 body + refs + appendix; preface chỉ chữ ký tác giả", nBad === 0 && sigOk, `${nBad} lạ · preface ${preBad.length} (chữ ký)`);

console.log("════ 6. 12 MỤC §5.1–§5.12 NGUYÊN VẸN + OUTLINE TOÀN SÁCH (bước 6) ════");
const hs = [...body.matchAll(/^## (5\.\d+) /gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự liền mạch", hs.join(",") === "5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.9,5.10,5.11,5.12", hs.join(","));
const hsAll = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[0]);
ok("0 heading ## trùng + 0 heading ###", hsAll.length === new Set(hsAll).size && !/^###\s/m.test(body), `${hsAll.length} heading ##`);
const outlineOk = [
  [0, /^## 1\.(\d) /gm, "12345678"],
  [1, /^## 2\.(\d) /gm, "123456789"],
  [2, /^## 3\.(\d) /gm, "123456789"],
  [3, /^## 4\.(\d) /gm, "123456789"],
].every(([o, re, want]) => {
  const b = getBody(o);
  const s = [...b.matchAll(re)].map((m) => m[1]).join("");
  if (s !== want) console.log(`    ✗ ch order ${o} heading lệch: ${s}`);
  return s === want;
});
ok("outline chương cũ nguyên vẹn: ch0 §1.1-1.8 · ch1-ch3 §x.1-§x.9", outlineOk);

console.log("════ 7. SỐ TỪ CUỐI (bước 7) ════");
ok(`body ch5 = 21.020 từ (khớp đo đợt 11 — 0 ghi DB sau đợt 11)`, words === 21020, `thực ${words}`);
const secWants = { 1: 1930, 2: 1117, 3: 1743, 4: 1695, 5: 1519, 6: 1533, 7: 2945, 8: 1304, 9: 1579, 10: 1365, 11: 3514, 12: 540 };
const secGot = {};
let secMatch = true; const secDiff = [];
for (const [s, w] of Object.entries(secWants)) {
  const got = secW(s);
  secGot[s] = got;
  if (got !== w) { secMatch = false; secDiff.push(`§5.${s} ${got}≠${w}`); }
}
ok("12 mục đo lại khớp đợt 10/11 từng con (1.930·1.117·1.743·1.695·1.519·1.533·2.945·1.304·1.579·1.365·3.514·540)", secMatch, secDiff.join(" · ") || `intro ${introW} + 12 mục = ${words}`);
const WANT0 = { 0: 7184, 1: 6357, 2: 11321, 3: 12346 };
let oldOK = true; const oldDiff = [];
for (const [o, w] of Object.entries(WANT0)) {
  const got = wc(getBody(o));
  if (got !== w) { oldOK = false; oldDiff.push(`ch${o} ${got}≠${w}`); }
}
ok("ch0–ch3 nguyên vẹn 7.184 · 6.357 · 11.321 · 12.346 (0 đợt ch5 đụng chương cũ)", oldOK, oldDiff.join(" · ") || "4/4");

console.log("════ 8. PREFACE/THƯƠNG HIỆU KHÔNG ĐỤNG (bước 8) ════");
ok("preface nguyên vẹn 929 từ (0 đụng qua 11 đợt)", wc(pre) === 929, `thực ${wc(pre)}`);
ok("preface sạch thương hiệu The Source", !/The Source/.test(pre));
ok("body ch5 sạch thương hiệu The Source", !/The Source/.test(body));
let brandAll = true;
for (const o of editedOrders) { if (/The Source/.test(getBody(o))) { brandAll = false; console.log(`    ✗ ch order ${o} dính thương hiệu`); } }
ok("5 chương đã biên tập sạch The Source", brandAll);

console.log("════ 9. PLACEHOLDER/ĐỊNH DẠNG SÓT (bước khuôn bổ sung) ════");
const ph = (body.match(/\{\{[^}]+\}\}/g) || []).length;
const phx = (body.match(/\b(TODO|TBD|XXX)\b/g) || []).length;
const groups = [...body.matchAll(/\[\d+(?:, \d+)+\]/g)].length;
const badGroup = [...body.matchAll(/\[\d+,\d+\]/g)].length;
ok(`0 placeholder/TODO + nhóm gộp [n, n] đúng format`, ph === 0 && phx === 0 && badGroup === 0, `{{}}:${ph} · TODO:${phx} · nhóm gộp ${groups} (sai format ${badGroup})`);

console.log("════ 10. CHUYỂN TIẾP CH4→CH5→CH6 (Self-Reflection) ════");
ok("ch5 mở đầu nối ch4 (hồi quy)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
const ch4b = (otherBodies.find((b) => b.key === `body:${chId[3]}`) || {}).contentMd;
ok("ch4 (§4.x) kết thúc hứa ch5 'summary trees and knowledge graphs'", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test((ch4b || "").trimEnd()));
const tail5 = body.slice(body.lastIndexOf("## 5.12 "));
ok("§5.12 hứa ch6 self-reflection (transition Intervention Map)", /self-reflection/i.test(tail5) && /Chapter 1 promised/.test(tail5));
ok("§5.12 mầm ch6 self-correcting [2] còn nguyên", /a model that catches the graph contradicting itself during generation and triggers its own repair \[2\]/.test(tail5));

console.log("════ 11. KHÓA HỒI QUY ĐỢT 11 — CARD-CHECK VÒNG 2 CÒN NGUYÊN TRƯỚC CHỐT ════");
const CARD = [
  ["RAPTOR ô2 lineage", "The first structural family", 1],
  ["RAPTOR ô3 2-pha (build)", "the process repeats up to a top-level summary of the entire corpus", 1],
  ["RAPTOR ô3 2-pha (query)", "a query can enter the tree at whatever altitude matches its needs", 1],
  ["RAPTOR ô6 scoring F*", "how similar chunks must be to share a summary during grouping", 1],
  ["RAPTOR ô12 sweet spot", "keeps its advantage in understanding the narrative flow and organization of documents", 1],
  ["H1 ô2 lineage", "a neurobiologically inspired index modeled on the hippocampus", 1],
  ["H1 ô3 2-pha (build)", "The bill is equally specific, and it comes due at construction", 1],
  ["H1 ô3 2-pha (query)", "The current query or interaction context seeds a walk", 1],
  ["H1 ô4 trace", "Asked for the capital of the country where the Eiffel Tower stands", 1],
  ["H1 ô12 sweet spot", "the profile of a system built for complex multi-objective reasoning rather than single-answer lookup", 1],
  ["H2 ô2 lineage", "Non-parametric continual learning is the paradigm answer", 1],
  ["H2 ô4 trace (2 điều kiện)", "a passage must be supported by both question semantics and knowledge-graph relationships", 1],
  ["H2 ô5 indexing quality", "the graph must be built well before it can be searched well", 1],
  ["H2 ô12 sweet spot (đảo)", "the retrieval mechanism is built for navigating existing relationships rather than exploring new territory", 1],
  ["H2 ô15 golden (B2.5 deferred)", "in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time", 1],
  ["GR ô2 lineage", "a multi-stage pipeline that converts the corpus into structure before any query arrives", 1],
  ["GR ô3 2-pha", "the assembly happened at indexing time", 1],
  ["LR ô1 origin-context", "The first cost answer keeps the graph but shrinks the invoice", 1],
  ["LR ô2 lineage", "why the family exists", 0],
  ["LR ô3 2-pha", "The architecture is two tiers over one graph", 1],
  ["LR ô4 trace", "The local graph walks related entities and connections with high precision when a query concentrates on a particular topic", 1],
  ["LZ ô1 origin-context", "The second cost answer attacks timing", 1],
  ["LZ ô2 lineage", "GraphRAG family's convention", 0],
  ["LZ ô4 trace", "walks to the small focused substructure that actually relates them, and summarizes only that", 1],
  ["LZ ô12 sweet spot", "for stable graphs and focused queries the lazy design wins outright", 1],
  ["SR ô2 lineage", "a verdict on the one-dimensional family", 0],
  ["SR ô4 trace (build)", "The steps stack in that order", 1],
  ["SR ô4 trace (query)", "Global queries read high-level resolutions", 0],
  ["SR ô12 sweet spot", "the domains whose questions are structural before they are lexical", 1],
  ["GNN ô2 lineage", "The family splits three ways", 1],
  ["GNN ô3 2-pha (train/serve)", "trains a GNN to score nodes on real knowledge graphs using question-answer pairs, then lets the LLM extract paths", 1],
  ["GNN ô4 trace", "lets the LLM extract paths from the high-scoring regions", 1],
  ["GNN ô12 sweet spot", "learned precision inside its cost ceiling, walk-based breadth everywhere else", 1],
  ["GNN ô15 golden (corpora test)", "Wikidata holds over 100 million entities, biomedical graphs like BioKG millions of relationships", 1],
  ["MEM ô1 origin-context", "The evolution itself is a paradigm shift the memory literature traces end to end", 1],
  ["MEM ô2 lineage", "descended from the same evolution to non-parametric storage", 1],
  ["MEM ô3 2-pha (organize)", "splits storage into short-term, long-term and working layers", 1],
  ["MEM ô3 2-pha (read)", "hierarchical systems follow predictable paths through defined layers by recency and relevance", 1],
];
let cOK = 0; const cMiss = [];
for (const [name, s, once] of CARD) {
  const n = body.split(s).length - 1;
  const good = once ? n === 1 : n >= 1;
  if (good) cOK++; else cMiss.push(`${name} (${n})`);
}
ok(`card-check vòng 2 khóa chốt: probe đích ${cOK}/${CARD.length}`, cOK === CARD.length, cMiss.slice(0, 3).join(" ; "));
const NART = [
  ["RAPTOR ô14 N 'benchmark' định tính", "benchmark synthesis questions"],
  ["H2 ô8 N 'overhead' = chi phí ô9", "the overhead compounds as the knowledge graph grows"],
  ["GR ô7 N 'LLM prompting' = kỹ năng", "community detection and LLM prompting in one portfolio"],
  ["GR ô8 N 'second stage' = pipeline", "The second stage is community detection"],
  ["GR ô15 N 'datasets' = miêu tả", "reasoning over large unstructured datasets hallucinates"],
  ["MEM ô6 N 'semantic similarity' văn xuôi", "complex patterns of semantic similarity"],
  ["MEM ô8 N 'responsiveness' định tính", "responsiveness balanced against storage efficiency"],
  ["Zep ô9 N 'compute' giá HippoRAG", "flexibility paid for in compute"],
];
let nOK = 0;
for (const [note, s] of NART) { if (body.includes(s)) nOK++; else console.log(`    ★ N-artifact thiếu: ${note}`); }
ok(`N-artifact adjudication ${nOK}/${NART.length} (0 bịa — numcheck đợt 11 khóa)`, nOK === NART.length);
const checks = [
  ["P1", "and updates as documents arrive or change [3].", "5"],
  ["P2", "relationship-aware precision that pure vector search cannot match [3], while", "5"],
  ["P3", "incremental updates without graph rebuilds remain a practical edge [3].", "5"],
  ["P4", "and quality procedures update frequently instead of opportunistically [3],", "5"],
  ["P5", "stay queryable precisely because maintenance is affordable [3].", "5"],
  ["P6", "The static hierarchy compounds the loss by forcing one predetermined structure onto every query, mismatching broad questions and specific ones alike [105].", "7"],
];
for (const [n, want, sec] of checks) {
  const pos = body.indexOf(want);
  ok(`đợt 4 vá ${n} còn nguyên @§5.${sec}`, pos > 0 && secB(pos) === sec);
}
const scal = body.match(/may limit scalability for extremely large corpora/g) || [];
ok("deferred: Scal [88] 1 lần @§5.2", scal.length === 1 && secB(body.indexOf("may limit scalability for extremely large corpora")) === "2");
const b25 = body.indexOf("in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time");
ok("deferred: B2.5 empirical [87] @§5.9", b25 > 0 && secB(b25) === "9" && /\[87\]/.test(body.slice(b25, b25 + 300)));
const defi = body.indexOf("squarely in the 10,000–100,000 band where the design's advantages are most pronounced [74]");
ok("deferred: financial [74] @§5.5", defi > 0 && secB(defi) === "5");
ok("deferred: joint support @§5.1", body.includes("joint support — an answer candidate backed by both") && secB(body.indexOf("joint support — an answer candidate backed by both")) === "1");
const REG = [
  ["đợt 5: câu mở §5.7", "The summary tree's own measurement is its indictment.", "7"],
  ["đợt 8: §5.7 kết road [87]", "non-parametric continual learning layered onto the multi-resolution index [87].", "7"],
  ["đợt 7: bridge §5.6→§5.7", "which is exactly where the next system starts", "6"],
  ["đợt 8: câu mở §5.8", "Once the graph is built, retrieval must choose a piece of it", "8"],
  ["đợt 6: bridge §5.9→§5.10", "memory hierarchies of the next section", "9"],
  ["đợt 9: §5.10 mở", "The structural instinct reaches its largest market in agent memory", "10"],
  ["đợt 9: §5.10 kết", "every capability arrives with a bill attached", "10"],
  ["đợt 9: §5.8 kết hybrid", "the portfolio beats the bet", "8"],
  ["đợt 10: §5.11 mở", "Every system in this chapter assumes the graph is worth reading", "11"],
  ["đợt 10: §5.12 mở", "The chapter's ledger closes on structure itself", "12"],
  ["đợt 10: §5.12 kết", "The graph taught the system what it knows; reflection is what teaches it what it does not", "12"],
  ["đợt 10: §5.12 hứa ch6", "self-reflection, the intervention Chapter 1 promised as the book's next stop", "12"],
];
for (const [n, s, sec] of REG) {
  const pos = body.indexOf(s);
  ok(`${n} @§5.${sec}`, pos > 0 && secB(pos) === sec);
}
let sysOK = 0; const sysList = ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"];
for (const sys of sysList) if (body.includes(sys)) sysOK++;
ok(`12 hệ chính (11 card + 3 member GNN) có tên trong body`, sysOK === sysList.length, `${sysOK}/12`);

console.log("════ 12. ĐO TỶ LỆ CUỐI + BẢNG ĐÍCH/ĐẠT 12 MỤC (khoán TB 18.000–21.000) ════");
const CORE = 21996, FULL = 30054, FLOOR = 18000, CEIL = 21000;
const pCore = (100 * words / CORE).toFixed(1), pFull = (100 * words / FULL).toFixed(1);
console.log(`    body ch5: ${words} từ = ${pCore}% thước core (21.996) · ${pFull}% thước toàn bộ (30.054)`);
ok(`sàn khoán 18.000 CỨNG đạt (vượt +${words - FLOOR})`, words >= FLOOR, `+${words - FLOOR}`);
ok(`băng đích thiết kế 19.100–22.900 đạt`, words >= 19100 && words <= 22900, words > CEIL ? `trần mềm 21.000 vượt +${words - CEIL} (được phép)` : "trong trần");
const DEST = { 1: [1900, 2100, 1971], 2: [1100, 1300, 1173], 3: [1650, 1850, 1858], 4: [1650, 1850, 1919], 5: [1500, 1700, 1778], 6: [1500, 1700, 1780], 7: [2900, 3100, 3268], 8: [1200, 1400, 1369], 9: [1550, 1750, 1728], 10: [1250, 1450, 1421], 11: [3400, 3600, 3731], 12: [500, 700, 0] };
let inBand = 0; const bandRows = [];
console.log("    mục | thực | đích 2.3 | core | kết luận");
for (const s of Object.keys(DEST)) {
  const w = secGot[s]; const [lo, hi, core] = DEST[s];
  const verdict = w >= lo && w <= hi ? "ĐẠT" : (w < lo ? `HỤT ${lo - w}` : `VƯỢT +${w - hi}`);
  if (verdict === "ĐẠT") inBand++;
  const pct = core ? Math.round(100 * w / core) : 0;
  bandRows.push(`§5.${s} ${w}`);
  console.log(`    §5.${s} | ${w} | ${lo}–${hi} | ${core || "—"} | ${verdict} (${pct ? "~" + pct + "% core" : "chốt/transition"})`);
}
ok(`bảng đích/đạt 12 mục: ${inBand}/12 ĐẠT (0 hụt · 0 vượt)`, inBand === 12, bandRows.join(" · "));
const perSecCites = [];
for (const h of headsB) {
  const nx = headsB.find((x) => +x.s === +h.s + 1);
  const chunk = body.slice(h.idx, nx ? nx.idx : body.length);
  perSecCites.push([...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length);
}
ok(`phân bổ trích 12 mục khớp đợt 11 (58·42·39·24·25·24·69·26·29·49·108·1 — tổng ${cites5.length} lượt/${new Set(cites5).size} nguồn)`, perSecCites.join("·") === "58·42·39·24·25·24·69·26·29·49·108·1" && cites5.length === 494, perSecCites.join("·"));

console.log("════ OUTLINE TOÀN SÁCH + TỔNG TỪ ĐÃ BIÊN TẬP ════");
let total = 0;
for (const c of chapters) {
  const w = wc(bodies[c.id] ?? "");
  if (w) total += w;
  console.log(`    ${c.order === 4 ? "★" : "  "} "${(c.title || "").slice(0, 48)}" → ${w ? w + " từ" : "chờ biên tập"}`);
}
console.log(`    TỔNG body 5 chương đã biên tập: ${total} từ · + preface ${wc(pre)} · refs ${wc(refs)} · appendix ${wc(appx)} = ${total + wc(pre) + wc(refs) + wc(appx)} từ toàn bản thảo`);

console.log(`\n════ ĐỢT 12 VERIFY CHỐT CHƯƠNG: ${pass} PASS / ${fail} FAIL ════`);
console.log(fail === 0 ? "=== CHƯƠNG 5 SẴN SÀNG CHỐT — ĐỦ ĐIỀU KIỆN COMMIT + PUSH + BÁO CÁO TB ===" : `=== ${fail} LỖI — KHÔNG ĐƯỢC CHỐT ===`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
