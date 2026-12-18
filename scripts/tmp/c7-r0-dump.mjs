// ĐỢT 1 (R0-1) — DUMP TOÀN VĂN 12 BÀI CHƯƠNG 7 "Routers, Active Retrieval & Agentic RAG" (18/12/2026)
// Khuôn: c6-r0-dump.mjs (đợt 1 ch6 — DB connection + query pattern) · c5-r0-dump.mjs;
// cách tính core copy nguyên vẹn từ c7-plan-measure.mjs (splitSections + coreWords).
// CHỈ ĐỌC — đợt 1 KHÔNG ghi DB nào (nguyên tắc c7-rounds-plan.md đợt 1; body:ch7 giữ 0 từ).
// TỰ ĐỐI CHIẾU: core/toàn bộ từng bài với c7-plan-measure.txt — sai lệch thì FAIL ngay (exit 1).
// Kết quả:
//   c7-r0-bodies.txt           toàn văn 12 bài gốc (b1–b12, kèm title + toàn bộ heading + refs/appendix của chính bài)
//   c7-r0-structure.txt        cấu trúc heading ##/### 12 bài + số từ từng khối (ration worklist)
//   c7-r0-refs.txt             References hiện tại của SÁCH [1]–[125] (phục vụ đợt 3)
//   c7-r0-edited-chapters.txt  toàn văn body 6 chương đã biên tập (order 0–5) — phục vụ quét cross-chapter
import { createRequire } from "module";
import { writeFileSync } from "fs";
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
const chId = "420a037e-a2aa-433f-832a-42148f6a4a69"; // Routers, Active Retrieval & Agentic RAG (order 6 — display Chapter 7)

const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;

// ── cách tính core: copy nguyên vẹn c7-plan-measure.mjs ──
function splitSections(md) {
  const lines = (md || "").split("\n");
  const map = []; let cur = null, buf = [];
  for (const ln of lines) {
    const m = ln.match(/^##\s+(.*)$/);
    if (m) { if (cur) map.push({ h: cur, text: buf.join("\n") }); cur = m[1].trim(); buf = []; }
    else if (cur) buf.push(ln);
  }
  if (cur) map.push({ h: cur, text: buf.join("\n") });
  return map;
}
function coreWords(a) {
  const secs = splitSections(a.contentMd);
  const coreSecs = secs.filter(s => !/^references$/i.test(s.h) && !/research appendix|dataset/i.test(s.h));
  return coreSecs.reduce((t, s) => t + wc(s.h) + wc(s.text), 0);
}

// chốt body = phần trước "## References" và "## Research Appendix" (khuôn c6-r0-dump.mjs)
function splitArticle(md) {
  const mApx = md.match(/^##\s*Research Appendix\s*$/im);
  const mRef = md.match(/^##\s*References\s*$/im);
  const cutApx = mApx ? mApx.index : md.length;
  const cutRef = mRef && mRef.index < cutApx ? mRef.index : cutApx;
  return {
    body: md.slice(0, cutRef).trim(),
    refs: mRef && mRef.index < cutApx ? md.slice(mRef.index, cutApx).trim() : "",
    appx: mApx ? md.slice(mApx.index).trim() : "",
  };
}

// cấu trúc heading ## / ### + số từ từng khối (ration cho worklist đích từ từng khối)
function structure(md) {
  const lines = md.split("\n");
  const out = [];
  let cur = null, buf = [];
  const flush = () => { if (cur) out.push({ h: cur, words: wc(buf.join("\n")) }); };
  for (const ln of lines) {
    const m = ln.match(/^(#{2,3})\s+(.*)$/);
    if (m) { flush(); cur = `${m[1].length === 2 ? "##" : "###"} ${m[2].trim()}`; buf = []; }
    else if (cur) buf.push(ln);
  }
  flush();
  return out;
}

// ── số liệu chốt từ c7-plan-measure.txt + kế hoạch §2.3 (tự đối chiếu ±0) ──
// [tiêu đề, core, toàn bộ, kỳ vọng heading con (##/### của core, đã loại References/Appendix)]
const EXPECT = [
  ["Sparse Reading: Optimizing the Retrieval Phase in Deep Research Systems", 3330, 4153, 11],
  ["Optimizing Retrieval-Augmented Generation: Question Complexity Routing and the Efficiency-Accuracy Trade-off", 1895, 2680, 9],
  ["The Cost-Effectiveness of FLARE: Selective Retrieval in Multi-Step Reasoning", 2391, 2810, 8],
  ["Beyond Flat Text Retrieval: How Agentic Frameworks and Subgraph Strategies Are Revolutionizing Knowledge Access", 1557, 2115, 6],
  ["The Self-Route Mechanism: Optimizing Cost-Quality Trade-offs in Long-Context LLMs", 1210, 1916, 6],
  ["StructRAG's Structural Routing: How Selecting the Right Data Structure Transforms Retrieval Performance", 1497, 2105, 7],
  ["Self-Reflection in Retrieval-Augmented Generation: DRAGIN vs. FLARE in Dynamic Knowledge Acquisition", 3403, 4075, 8],
  ["The Pause-Reason-Search-Resume Mechanism: Evaluating Search-o1's Mid-Chain Intervention in Reasoning Models", 2027, 2663, 6],
  ["Self-Ask vs. ReAct: Divergent Paths in Reasoning Decomposition and Vulnerability to Misdirection", 2150, 2413, 6],
  ["Semantic Caching in LLM Systems: Quantifying Efficiency Through Similarity Thresholds", 1650, 2066, 7],
  ["Adaptive Retrieval Depth in Large-Scale RAG Systems: Balancing Efficiency and Complexity", 1900, 2539, 6],
  ["Semantic Caching for LLMs: Balancing Efficiency and Precision in Query Matching", 1354, 1985, 7],
];
const EXPECT_CORE_SUM = 24364, EXPECT_ALL_SUM = 31520;

const arts = await db.article.findMany({
  where: { chapterId: chId, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
  select: { id: true, title: true, slug: true, contentMd: true, wordCount: true, status: true },
});
console.log(`════ ${arts.length} BÀI GỐC CH7 (kỳ vọng 12) ════`);
if (arts.length !== 12) { console.log(`FAIL: kỳ vọng 12 bài, thực tế ${arts.length}`); process.exit(1); }

let bodies = "", struct = "", nFail = 0;
const refCount = {};
let sumCore = 0, sumAll = 0, sumUniq = 0, sumCites = 0, sumUniqAll = 0;
const headActual = [];
arts.forEach((a, i) => {
  const md = a.contentMd ?? "";
  const parts = splitArticle(md);
  const core = coreWords(a);
  const total = wc(md);
  const cites = [...parts.body.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number));
  const uniq = [...new Set(cites)];
  refCount[i + 1] = { total: cites.length, uniq: uniq.length };
  // thước kế hoạch "108 lượt trích duy nhất chưa gộp" (c7-plan-measure.mjs): unique [n] trên TOÀN BỘ contentMd
  // (gồm cả nhãn [n] trong danh mục References của chính bài) — tái hiện đúng thước đo kế hoạch
  const uniqAll = [...new Set([...md.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number)))].length;
  refCount[i + 1].uniqAll = uniqAll;
  const heads = structure(parts.body);
  headActual.push(heads.length);
  const ex = EXPECT[i];
  // ── TỰ ĐỐI CHIẾU ±0 (tiêu đề + core + toàn bộ) ──
  const tOk = a.title === ex[0], cOk = core === ex[1], aOk = total === ex[2];
  if (!tOk || !cOk || !aOk) {
    nFail++;
    console.log(`FAIL b${i + 1}: title=${tOk} core ${core} (kỳ vọng ${ex[1]}) toàn ${total} (kỳ vọng ${ex[2]})`);
  }
  const hNote = heads.length === ex[3] ? `heading ${heads.length} khớp` : `heading ${heads.length} (kỳ vọng kế hoạch ${ex[3]})`;
  const tag = `@@@@ [${String(i + 1).padStart(2, "0")}] ${a.title}\n@@@@ SLUG: ${a.slug}\n@@@@ DB-ID: ${a.id}\n@@@@ STATUS: ${a.status} · wordCount ${a.wordCount ?? "?"} · CORE ${core} (đối chiếu ${cOk ? "±0" : "LỆCH"}) · TOÀN BỘ ${total} (đối chiếu ${aOk ? "±0" : "LỆCH"}) · body-trước-refs ${wc(parts.body)} từ · refs ${wc(parts.refs)} từ · appx ${parts.appx ? wc(parts.appx) + " từ" : "(không)"} · trích body ${cites.length} lượt / ${uniq.length} duy nhất · duy nhất toàn bài (thước kế hoạch) ${uniqAll} · ${hNote}`;
  // toàn văn = toàn bộ contentMd (kèm title + toàn bộ heading + References/Appendix của chính bài)
  bodies += `\n\n${tag}\n@@@@ TOÀN VĂN b${i + 1}:\n${md.trim()}\n`;
  struct += `\n@@@@ [${String(i + 1).padStart(2, "0")}] ${a.title} — body ${wc(parts.body)} từ · ${uniq.length} nguồn duy nhất (${cites.length} lượt) · ${heads.length} heading con (core, đã loại References/Appendix)\n`;
  for (const s of heads) struct += `  ${s.h} — ${s.words} từ\n`;
  sumCore += core; sumAll += total; sumCites += cites.length; sumUniq += uniq.length; sumUniqAll += uniqAll;
  console.log(`· [${String(i + 1).padStart(2, "0")}] ${a.title.slice(0, 66)} | core ${core} (${cOk ? "±0" : "LỆCH " + ex[1]}) | toàn ${total} (${aOk ? "±0" : "LỆCH " + ex[2]}) | trích body ${cites.length} lượt/${uniq.length} duy nhất | duy nhất toàn bài ${uniqAll} | ${hNote}`);
});

console.log(`\nTỔNG 12 bài: core ${sumCore} (kỳ vọng ${EXPECT_CORE_SUM}${sumCore === EXPECT_CORE_SUM ? " ±0" : " LỆCH"}) · toàn bộ ${sumAll} (kỳ vọng ${EXPECT_ALL_SUM}${sumAll === EXPECT_ALL_SUM ? " ±0" : " LỆCH"})`);
console.log(`trích body ${sumCites} lượt / ${sumUniq} duy nhất-từng-bài; DU NHẤT TOÀN BÀI (thước kế hoạch, gồm nhãn [n] trong danh mục refs của chính bài): ${sumUniqAll} (kỳ vọng 108${sumUniqAll === 108 ? " ±0" : " LỆCH"}) — đợt 3 gộp trùng chéo → ước 15–25 nguồn mới [126]+`);
console.log(`heading con thực tế (core ## + ###, đã loại References/Research Appendix/Datasets): ${headActual.join(" · ")} = ${headActual.reduce((t, x) => t + x, 0)}`);
console.log(`kỳ vọng kế hoạch §2.3: 11 · 9 · 8 · 6 · 6 · 7 · 8 · 6 · 6 · 7 · 6 · 7 (tổng 87, ghi "~85") — lệch vì kế hoạch đếm dư heading Research Appendix/Datasets ở 10/12 bài; worklist dùng số đo thực`);
if (sumCore !== EXPECT_CORE_SUM || sumAll !== EXPECT_ALL_SUM || sumUniqAll !== 108 || nFail > 0) {
  console.log(`\nFAIL: ${nFail} bài lệch số đo — DỪNG, không sinh sản phẩm.`);
  await db.$disconnect();
  process.exit(1);
}

// ── References hiện tại của sách [1]–[125] ──
const refSec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
const nRefs = refSec ? [...refSec.contentMd.matchAll(/^\[(\d+)\]/gm)].length : 0;
console.log(`\nReferences sách: ${nRefs} mục (kỳ vọng 125 — [1]–[125] đã dùng hết; nguồn mới [126]+ chốt đợt 3)`);
if (nRefs !== 125) { console.log("FAIL: References không đúng 125 mục"); await db.$disconnect(); process.exit(1); }
const refsOut = `@@@@ KEY: references (${refSec.contentMd.length} chars) — ${nRefs} mục [1]–[125] (dump phục vụ đợt 3 chốt [126]+)\n${refSec.contentMd}`;

// ── body 6 chương đã biên tập (order 0–5) — phục vụ quét cross-chapter ──
const chapters = await db.chapter.findMany({
  where: { bookId: BOOK },
  orderBy: { order: "asc" },
  select: { id: true, order: true, title: true },
});
let edited = "";
const editedStats = [];
for (const c of chapters.filter(c => c.order >= 0 && c.order <= 5)) {
  const s = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${c.id}` } } });
  const w = wc(s?.contentMd);
  editedStats.push(`ch${c.order} ${w}`);
  edited += `\n\n@@@@ CH${c.order} [order ${c.order}] ${c.title} — body ${w} từ\n${(s?.contentMd ?? "").trim()}\n`;
  console.log(`· CH${c.order} (order ${c.order}) ${c.title.slice(0, 52)} — body ${w} từ`);
}
const bodyCh7 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${chId}` } } });
const w7 = wc(bodyCh7?.contentMd);
console.log(`\nBODY CH7 hiện tại: ${w7} từ (đợt 1 KHÔNG ghi DB — phải giữ 0)`);

writeFileSync("/home/z/my-project/scripts/tmp/c7-r0-bodies.txt", bodies);
writeFileSync("/home/z/my-project/scripts/tmp/c7-r0-structure.txt", struct + `\nTỔNG 12 bài: core ${sumCore} · toàn bộ ${sumAll} · trích body ${sumCites} lượt / ${sumUniq} duy nhất-từng-bài · duy nhất toàn bài (thước kế hoạch) ${sumUniqAll} (kỳ vọng 108 ±0) · heading con core: ${headActual.join("+")} = ${headActual.reduce((t, x) => t + x, 0)} (kế hoạch ghi "~85" — đếm dư heading Appendix/Datasets 10/12 bài)\nBODY CH7: ${w7} từ (0 — chưa ghi)\n`);
writeFileSync("/home/z/my-project/scripts/tmp/c7-r0-refs.txt", refsOut);
writeFileSync("/home/z/my-project/scripts/tmp/c7-r0-edited-chapters.txt", edited);
console.log(`\nĐÃ GHI 4 FILE: c7-r0-bodies.txt (${bodies.length} chars) · c7-r0-structure.txt (${struct.length}) · c7-r0-refs.txt (${refsOut.length}) · c7-r0-edited-chapters.txt (${edited.length})`);
console.log(`edited body 6 chương (nguyên vẹn cho verify đợt này): ${editedStats.join(" · ")}`);
await db.$disconnect();
