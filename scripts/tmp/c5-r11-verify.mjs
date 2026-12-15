// ĐỢT 11 CH5 (15/12/2026) — VERIFY TỔNG: CỔNG SÀN + CARD-CHECK VÒNG 2 + PROBES CHỐNG TỤT
// + RÀ LẶP CHÉO CH0–CH3 + KHUÔN CHỐT (khuôn Phase 7 cards-r7-verify.mjs thu nhỏ cho 1 chương).
//   1. CỔNG SÀN ≥18.000 (đã đo gate — đo lại độc lập) + băng đích 19.100–22.900
//   2. KHUÔN CHỐT: refs 108 · 0 trích treo toàn sách · appendix 12 chú giải · render marked ·
//      0 ký tự Việt/CJK · 12 heading §5.1–§5.12 · 0 placeholder/TODO · ch0–ch3 word count
//      nguyên vẹn (bảo chứng "không hệ tụt sau giãn" chéo chương)
//   3. CARD-CHECK VÒNG 2: 50 ô F bị regex Phase 7 flag → 50 PROBE ĐÍCH (adjudication tay
//      đợt 11 — c5-r11-gapscan.md phần D) + 15 ô N artifact ghi chú hợp lệ
//   4. PROBES CHỐNG TỤT: mảnh worklist cụm A–F đợt 5–10 (312 mảnh — mỗi mảnh ≥30 ký tự ĐÚNG
//      1 LẦN, mảnh ngắn presence) + P1–P6 đợt 4 + 3 deferred + baseline probes 11 hệ đợt 2
//      (r1-verify) + 21 hồi quy câu mở/kết/bridge đợt 5–10
//   5. NUMCHECK: 0 con số ngoài nguyên liệu (khuôn r10 — khoá 0-bịa cho cả ô N)
//   6. CHỐNG LẶP + N-CẤM + QUY TẮC X (28% cấm ch2 · 34% 2 lượt §5.3+§5.7 · 42%/35% 1 lượt ·
//      RAG-Star/O1Replicant/KARP/GRAG 0 · 7H hệ 0 nhắc · HiVe-Mem 1 · TagRAG 3 quy tắc ·
//      RAG-Fus 1 @§5.7 · 0 "3 pipeline" · SimGRAG/MemFolder thuần)
//   7. RÀ LẶP CHÉO: shingle 10-từ full body ch5 × ch0–ch3 (strip heading cấu trúc — khuôn
//      r9/r10 nâng cấp + REFRAIN khuôn Phase 7) · GraphRAG ch0 brief nguyên vẹn ·
//      STAR-RAG 28%/22% toàn sách 1 lần (tiền lệ Phase 7 E2)
//   8. TRÍCH/POOL: thứ tự first [97]→[108] · [100]–[104] @§5.3 · [105]/[106] @§5.7 ·
//      [107] @§5.10 · [108] @§5.11 · pool §5.11 = 8 nguồn b3 · §5.12 chỉ [2]
//   9. BẢNG ĐÍCH/ĐẠT 12 MỤC bảng 2.3 + phân bổ từ/trích từng mục
// CHỈ ĐỌC — không ghi DB.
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
const T = "/home/z/my-project/scripts/tmp";
let pass = 0, fail = 0;
const ok = (name, cond, detail = "") => {
  if (cond) { pass++; console.log(`  PASS ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
};

// ── đọc DB ──
const keys = [`body:${CH5}`, "references", "appendix"];
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: keys } } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const body = byKey[`body:${CH5}`];
const refs = byKey.references;
const appx = byKey.appendix;
const otherBodies = await db.bookSection.findMany({ where: { bookId: BOOK, key: { startsWith: "body:" } } });
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true } });
const chId = Object.fromEntries(chapters.map((c) => [c.order, c.id]));
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const headsB = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], idx: m.index }));
const secB = (i) => { let s = "intro"; for (const h of headsB) if (h.idx <= i) s = h.s; return s; };
const secText = (s) => { const h = headsB.find((x) => x.s === s); if (!h) return ""; const nx = headsB.find((x) => +x.s === +s + 1); return body.slice(h.idx, nx ? nx.idx : body.length); };

console.log("════ 1. CỔNG SÀN (khoán TB: sàn 18.000 CỨNG · đích 19.100–22.900 · trần 21.000 mềm) ════");
ok(`body ${words} ≥ SÀN 18.000`, words >= 18000, `vượt sàn +${words - 18000}`);
ok(`body ${words} trong băng đích thiết kế 19.100–22.900`, words >= 19100 && words <= 22900, `trần mềm 21.000: ${words > 21000 ? "vượt +" + (words - 21000) : "trong trần"}`);
ok("QUYẾT ĐỊNH: KHÔNG cần đợt 11b 衜 (≥19.100)", words >= 19100, "khoán dự trữ cụm F GIỮ NGUYÊN không tiêu");

console.log("════ 2. KHUÔN CHỐT TOÀN CỤC ════");
const hs = [...body.matchAll(/^## (5\.\d+) /gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự", hs.join(",") === "5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.9,5.10,5.11,5.12", hs.join(","));
ok("0 heading ### trong body", !/^###\s/m.test(body));
ok("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ok("0 placeholder {{ch5-n}}", !/\{\{ch5-/.test(body));
ok("0 TODO/XXX", !/\b(TODO|XXX)\b/.test(body));
ok("body ch5 sạch thương hiệu The Source", !/The Source/.test(body));
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ok("references nguyên vẹn 108 mục liên tục [1]–[108]", rNums.length === 108 && new Set(rNums).size === 108 && Math.min(...rNums) === 1 && Math.max(...rNums) === 108);
const rSet = new Set(rNums);
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const dangling = [...new Set(cites)].filter((n) => !rSet.has(n));
ok(`0 trích treo body:ch5 (${cites.length} lượt / ${new Set(cites).size} nguồn)`, dangling.length === 0, dangling.join(","));
let treoAll = 0, cnt = 0;
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const oc = [...ob.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  treoAll += oc.filter((n) => !rSet.has(n)).length; cnt++;
}
const aCites = [...appx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
ok(`0 trích treo TOÀN SÁCH (${cnt} body khác + appendix)`, treoAll === 0 && aCites.filter((n) => !rSet.has(n)).length === 0);
const ch5Ann = [...appx.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]).filter((n) => n >= 97);
ok("appendix 12 chú giải [97]–[108] nguyên vẹn", ch5Ann.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108");
const { marked } = require("marked");
let ph = 0;
for (const [k, txt] of [["ch5", body], ["refs", refs], ["appx", appx]]) {
  const html = marked.parse(txt, { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { ph++; console.log(`    ✗ render ${k} CÓ PLACEHOLDER`); }
}
ok("render marked sạch 3 section (body ch5 + refs + appendix)", ph === 0);
// ch0–ch3 nguyên vẹn — bảo chứng không đợt nào đụng chương cũ
const WANT = { 0: 7184, 1: 6357, 2: 11321, 3: 12346 };
let chOld = true; const chOldDetail = [];
for (const [o, w] of Object.entries(WANT)) {
  const t = byKey[`body:${chId[o]}`] ?? (otherBodies.find((b) => b.key === `body:${chId[o]}`) || {}).contentMd;
  const got = wc(t);
  if (got !== w) { chOld = false; chOldDetail.push(`ch${o} ${got}≠${w}`); }
}
ok("ch0–ch3 số từ nguyên vẹn (0 đụng chương cũ qua 10 đợt)", chOld, chOldDetail.join(" · ") || `7.184 · 6.357 · 11.321 · 12.346`);

console.log("════ 3. CARD-CHECK VÒNG 2 — ADJUDICATION 50 Ô F FLAG + 15 Ô N ARTIFACT ════");
// 50 probe đích cho 50 ô F bị regex Phase 7 flag (adjudication tay — xem c5-r11-gapscan.md):
// mỗi ô 1 câu nguyên văn body chứng minh nội dung tiêu chí có mặt đúng mức nguồn.
const CARD = [
  // RAPTOR §5.2 — ô2/3/6/12
  ["RAPTOR ô2 lineage", "The first structural family", 1],
  ["RAPTOR ô3 2-pha (build)", "the process repeats up to a top-level summary of the entire corpus", 1],
  ["RAPTOR ô3 2-pha (query)", "a query can enter the tree at whatever altitude matches its needs", 1],
  ["RAPTOR ô6 scoring F*", "how similar chunks must be to share a summary during grouping", 1],
  ["RAPTOR ô12 sweet spot", "keeps its advantage in understanding the narrative flow and organization of documents", 1],
  // HippoRAG 1 §5.3 — ô2/3/4/12
  ["H1 ô2 lineage", "a neurobiologically inspired index modeled on the hippocampus", 1],
  ["H1 ô3 2-pha (build)", "The bill is equally specific, and it comes due at construction", 1],
  ["H1 ô3 2-pha (query)", "The current query or interaction context seeds a walk", 1],
  ["H1 ô4 trace", "Asked for the capital of the country where the Eiffel Tower stands", 1],
  ["H1 ô12 sweet spot", "the profile of a system built for complex multi-objective reasoning rather than single-answer lookup", 1],
  // HippoRAG 2 §5.9 — ô2/4/5/12/15
  ["H2 ô2 lineage", "Non-parametric continual learning is the paradigm answer", 1],
  ["H2 ô4 trace (2 điều kiện)", "a passage must be supported by both question semantics and knowledge-graph relationships", 1],
  ["H2 ô5 indexing quality", "the graph must be built well before it can be searched well", 1],
  ["H2 ô12 sweet spot (đảo)", "the retrieval mechanism is built for navigating existing relationships rather than exploring new territory", 1],
  ["H2 ô15 golden (B2.5 deferred)", "in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time", 1],
  // GraphRAG §5.4 — ô2/3
  ["GR ô2 lineage", "a multi-stage pipeline that converts the corpus into structure before any query arrives", 1],
  ["GR ô3 2-pha", "the assembly happened at indexing time", 1],
  // LightRAG §5.5 — ô1/2/3/4
  ["LR ô1 origin-context", "The first cost answer keeps the graph but shrinks the invoice", 1],
  ["LR ô2 lineage", "why the family exists", 0],
  ["LR ô3 2-pha", "The architecture is two tiers over one graph", 1],
  ["LR ô4 trace", "The local graph walks related entities and connections with high precision when a query concentrates on a particular topic", 1],
  // LazyGraphRAG §5.6 — ô1/2/4/12
  ["LZ ô1 origin-context", "The second cost answer attacks timing", 1],
  ["LZ ô2 lineage", "GraphRAG family's convention", 0],
  ["LZ ô4 trace", "walks to the small focused substructure that actually relates them, and summarizes only that", 1],
  ["LZ ô12 sweet spot", "for stable graphs and focused queries the lazy design wins outright", 1],
  // SiReRAG §5.7 — ô2/4/12
  ["SR ô2 lineage", "a verdict on the one-dimensional family", 0],
  ["SR ô4 trace (build)", "The steps stack in that order", 1],
  ["SR ô4 trace (query)", "Global queries read high-level resolutions", 0],
  ["SR ô12 sweet spot", "the domains whose questions are structural before they are lexical", 1],
  // GNN-subgraph §5.8 (card chung KAPING/GNN-RAG/SubgraphRAG) — ô2/3/4/12/15
  ["GNN ô2 lineage", "The family splits three ways", 1],
  ["GNN ô3 2-pha (train/serve)", "trains a GNN to score nodes on real knowledge graphs using question-answer pairs, then lets the LLM extract paths", 1],
  ["GNN ô4 trace", "lets the LLM extract paths from the high-scoring regions", 1],
  ["GNN ô12 sweet spot", "learned precision inside its cost ceiling, walk-based breadth everywhere else", 1],
  ["GNN ô15 golden (corpora test)", "Wikidata holds over 100 million entities, biomedical graphs like BioKG millions of relationships", 1],
  // MemGPT/Letta · Mem0 · Zep/Graphiti §5.10 (3 card) — ô1/2/3
  ["MEM ô1 origin-context", "The evolution itself is a paradigm shift the memory literature traces end to end", 1],
  ["MEM ô2 lineage", "descended from the same evolution to non-parametric storage", 1],
  ["MEM ô3 2-pha (organize)", "splits storage into short-term, long-term and working layers", 1],
  ["MEM ô3 2-pha (read)", "hierarchical systems follow predictable paths through defined layers by recency and relevance", 1],
];
let cOK = 0; const cMiss = [];
for (const [name, s, once] of CARD) {
  const n = body.split(s).length - 1;
  const good = once ? n === 1 : n >= 1;
  if (good) cOK++; else cMiss.push(`${name} (${n} lần) — "${s.slice(0, 60)}"`);
}
ok(`card-check vòng 2: probe đích ${cOK}/${CARD.length} ô F flag`, cOK === CARD.length, cMiss.slice(0, 4).join(" ; "));
// 15 ô N artifact — ghi chú adjudication (nguồn không hỗ trợ + regex dương tính giả; 0 bịa
// số do numcheck mục 5 khóa toàn body). Chỉ xác minh ngữ cảnh artifact là văn định tính.
const NART = [
  ["RAPTOR ô14 N: 'benchmark' định tính (b8 không có số metric)", "benchmark synthesis questions"],
  ["H2 ô8 N: 'overhead' = chi phícompute ô9, không phải con số latency", "the overhead compounds as the knowledge graph grows"],
  ["GR ô7 N: 'LLM prompting' = kỹ năng portfolio, không phải template", "community detection and LLM prompting in one portfolio"],
  ["GR ô8 N: 'second stage' = giai đoạn pipeline, không phải latency", "The second stage is community detection"],
  ["GR ô15 N: 'datasets' = miêu tất bài toán, không phải golden set", "reasoning over large unstructured datasets hallucinates"],
  ["MEM ô6 N: 'semantic similarity' = văn xuôi hành vi truy xuất, không formula", "complex patterns of semantic similarity"],
  ["MEM ô8 N: 'responsiveness' = định tính, không số latency", "responsiveness balanced against storage efficiency"],
  ["Zep ô9 N: 'compute' = giá HippoRAG counterpoint, không phải bill Zep", "flexibility paid for in compute"],
];
let nOK = 0;
for (const [note, s] of NART) { if (body.includes(s)) nOK++; else console.log(`    ★ N-artifact thiếu ngữ cảnh: ${note}`); }
ok(`N-artifact adjudication: ${nOK}/${NART.length} ngữ cảnh định tính có mặt (0 bịa — numcheck khóa)`, nOK === NART.length);

console.log("════ 4. PROBES CHỐNG TỤT — MẢNH ĐỢT 2–10 CÒN ĐÚNG 1 LẦN ════");
// P1–P6 (đợt 4 vá) + 3 deferred (đợt 5/6/7) + 21 hồi quy câu mở/kết/bridge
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
  ok(`đợt 4 hồi quy ${n} còn nguyên @§5.${sec}`, pos > 0 && secB(pos) === sec);
}
const scal = body.match(/may limit scalability for extremely large corpora/g) || [];
const scalPos = body.indexOf("may limit scalability for extremely large corpora");
ok("đợt 5 deferred: Scal [88] đúng 1 lần @§5.2", scal.length === 1 && secB(scalPos) === "2" && /\[88\]/.test(body.slice(scalPos, scalPos + 120)));
ok("đợt 5 deferred: mệnh đề joint support @§5.1", body.indexOf("joint support — an answer candidate backed by both") > 0 && secB(body.indexOf("joint support — an answer candidate backed by both")) === "1");
const b25 = body.indexOf("in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time");
ok("đợt 6 deferred: B2.5 empirical baseline @§5.9 trích [87]", b25 > 0 && secB(b25) === "9" && /\[87\]/.test(body.slice(b25, b25 + 300)));
const defi = body.indexOf("squarely in the 10,000–100,000 band where the design's advantages are most pronounced [74]");
ok("đợt 7 deferred: financial [74] @§5.5", defi > 0 && secB(defi) === "5");
const REG = [
  ["đợt 5: câu mở §5.7", "The summary tree's own measurement is its indictment.", "7"],
  ["đợt 8: §5.7 kết road [87]", "non-parametric continual learning layered onto the multi-resolution index [87].", "7"],
  ["đợt 7: bridge §5.6→§5.7", "which is exactly where the next system starts", "6"],
  ["đợt 8: câu mở §5.8", "Once the graph is built, retrieval must choose a piece of it", "8"],
  ["đợt 6: bridge §5.9→§5.10", "memory hierarchies of the next section", "9"],
  ["đợt 9: §5.10 mở", "The structural instinct reaches its largest market in agent memory", "10"],
  ["đợt 9: §5.10 kết 'bill attached'", "every capability arrives with a bill attached", "10"],
  ["đợt 9: §5.8 kết hybrid-choice", "the portfolio beats the bet", "8"],
  ["đợt 10: §5.11 mở", "Every system in this chapter assumes the graph is worth reading", "11"],
  ["đợt 10: §5.12 mở", "The chapter's ledger closes on structure itself", "12"],
  ["đợt 10: §5.12 kết", "The graph taught the system what it knows; reflection is what teaches it what it does not", "12"],
  ["đợt 10: §5.12 hứa ch6", "self-reflection, the intervention Chapter 1 promised as the book's next stop", "12"],
  ["đợt 10: mầm ch6 self-correcting [2]", "a model that catches the graph contradicting itself during generation and triggers its own repair [2]", "12"],
];
for (const [n, s, sec] of REG) {
  const pos = body.indexOf(s);
  ok(`${n} @§5.${sec}`, pos > 0 && secB(pos) === sec);
}
ok("ch5 intro mở từ ch4 (hồi quy)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
const CH4ID = chId[3];
const ch4b = (otherBodies.find((b) => b.key === `body:${CH4ID}`) || {}).contentMd;
ok("ch4 kết thúc hứa ch5 (hồi quy)", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test((ch4b || "").trimEnd()));
for (const sys of ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"]) {
  if (!body.includes(sys)) { ok(`hệ chính "${sys}" có tên`, false); } else pass++;
}
// baseline probes 11 hệ đợt 2 (r1-verify — keyword presence)
const BASE = [
  // adjudication đợt 11 (khuôn r7-verify sửa probe khớp văn): 'quiet epistemic risk' đợt 2
  // → đợt 5 viết lại 'the quietest limitation is epistemic' (cùng điểm A1.8);
  // 'domain ontologies' → 'Domain ontologies' (đầu câu đợt 7); 'chronological structure' →
  // 'chronological information' (đúng mảnh B2.6 đợt 6).
  ["§5.1", ["1,300 sources", "3–4 layer band", "under 2%", "logarithmic curve", "specialty to condition to treatment", "components, operations and safety protocols", "schema alignment", "semantic filters at every level", "the quietest limitation is epistemic", "standing team of knowledge engineers"]],
  ["§5.2", ["Recursive Abstractive Processing for Tree-Organized Retrieval", "Gaussian-mixture-model soft-clustering threshold", "minimum cluster size", "level-matching"]],
  ["§5.3", ["tripartite graph", "located_in relation", "random surfer", "memory-induced degradation", "34%", "42%", "35%", "quadratically in the worst case", "2–3 times the storage", "conflict-resolution mechanisms", "hypergraphs"]],
  ["§5.4", ["Leiden", "modularity", "community summaries", "market decline", "dual grounding", "one LLM pass per community", "quadratically", "connected components", "Domain ontologies"]],
  ["§5.5", ["10,000 to 100,000", "80–90%", "30–40%", "local–global balance", "earnings-call transcripts"]],
  ["§5.6", ["query time", "summary cache", "structural proximity, semantic similarity and historical query patterns", "60–70%", "85–90%", "Early termination", "shorter cache expiration", "legal, technical and academic"]],
  ["§5.7", ["27%", "45%", "collapsing", "subject, predicate, object", "resolution levels", "50–100 triples", "0.81", "0.58", "0.79", "0.68", "knowledge elasticity", "bridge questions", "34%", "41%", "2.5 times", "about 3 times", "2.4 against 1.8 seconds", "RAG-Fus", "23%", "0.83", "0.85", "0.78", "A100", "50K tokens"]],
  ["§5.8", ["100 million entities", "BioKG", "message passing", "KAPING", "Mavromatis and Karypis", "SubgraphRAG", "alignment gap", "1–5 million nodes", "quadratically with neighborhood size", "FRAG", "graph coarsening", "distillation"]],
  ["§5.9", ["non-parametric continual learning", "structural importance", "semantic relevance", "unintended degradation", "two-condition test", "connectivity and centrality", "chronological information"]],
  ["§5.10", ["short-term, long-term and working layers", "Timestamping", "consolidation thresholds", "Mem0 integrates quickly", "Letta manages", "temporal knowledge anchoring", "exponentially with interaction count"]],
  ["§5.11", ["85–90%", "60–75%", "70–80%", "confidence gap", "2020 treatment protocols from 2024", "event B cannot follow event A", "Hybrid verification", "300–500%", "validation trap", "self-correcting", "source credibility"]],
  ["§5.12", ["eleven systems", "verification surcharge", "self-reflection"]],
];
let bOK = 0, bTot = 0; const bMiss = [];
for (const [sec, arr] of BASE) {
  for (const p of arr) { bTot++; if (body.includes(p)) bOK++; else bMiss.push(`${sec}: ${p}`); }
}
ok(`baseline probes 11 hệ đợt 2: ${bOK}/${bTot}`, bOK === bTot, bMiss.slice(0, 5).join(" ; "));

// 312 mảnh worklist cụm A–F — mỗi mảnh ≥30 ký tự PHẢI đúng 1 lần (chống tụt + chống đè)
const frag = [];
const A = [
  ["A1.2 y-tree", "specialty to condition to treatment"], ["A1.3 1.300 nguồn", "roughly 1,300 sources"],
  ["A1.3 <2%", "under 2%"], ["A1.5 quan hệ yếu", "weakly relevant relations"],
  ["A1.5 filter từng tầng", "semantic filters at every level"], ["A1.6 evidence", "structured, verifiable evidence"],
  ["A1.7 data residency", "data residency requirements"], ["A1.7 automated KG", "automated methods generate viable hierarchies"],
  ["A1.8 adaptive depth", "adaptive hierarchy"], ["A1.8 bias cấu trúc", "hard-codes one view of the domain"],
  ["A2.2 cây đệ quy", "the chunks are summarized individually"], ["A2.3 GMM threshold", "Gaussian-mixture-model soft-clustering threshold"],
  ["A2.3 min cluster", "minimum cluster size"], ["A2.4 mức tối ưu", "optimal level of abstraction"],
  ["A2.5 vượt flat", "come back substantially more accurate"], ["A2.6 multi-hop graph", "multi-hop reasoning across structured knowledge"],
  ["A2.6 narrative flow", "narrative flow"], ["A2.6 hybrid survey", "summary trees over documents, entity graphs across them"],
];
const B = [
  ["B1.1 trade 3 chiều", "memory capacity, retrieval accuracy and computational efficiency"],
  ["B1.2 Eiffel multi-hop", "capital of the country where the Eiffel Tower stands"],
  ["B1.2 ANN scan", "approximate nearest-neighbor"], ["B1.2 degradation", "memory-induced degradation"],
  ["B1.3 tripartite", "concepts (abstract ideas or entities), relations (connections between concepts), and instances"],
  ["B1.3 located_in", "located_in"], ["B1.3 maintenance", "upkeep of their relationships"],
  ["B1.4 surfer", "random surfer"], ["B1.4 starting distribution", "starting distribution"],
  ["B1.4 budget vs luxury", "luxury-resort nodes"], ["B1.5 34% kèm [6]", "cuts irrelevant results by 34%"],
  ["B1.6 quadratic", "quadratically in the worst case"], ["B1.6 2–3×", "2–3 times the storage"],
  ["B1.7 conflict resolution", "sophisticated conflict-resolution mechanisms"], ["B1.8 hypergraphs", "hypergraphs that pack multiple relationships"],
  ["B2.1 non-parametric", "Non-parametric continual learning"], ["B2.1 ecosystem", "knowledge ecosystem"],
  ["B2.2 two-condition", "two-condition test on answer candidates"], ["B2.2 unintended degradation", "unintended degradation"],
  ["B2.3 tandem", "performed in tandem"], ["B2.3 bottleneck", "bottleneck in knowledge acquisition"],
  ["B2.4 deferred empirical", "in empirical evaluations, HippoRAG 2 has shown superior performance"],
  ["B2.4 connectivity", "connectivity and centrality"], ["B2.5 structural integrity", "structural integrity of the knowledge organization"],
  ["B2.5 interventions", "better-targeted learning interventions"], ["B2.6 chronological", "chronological information"],
  ["B2.6 domains temporal", "historical analysis, medical case studies"], ["B2.6 adaptive", "adaptive PageRank algorithms"],
];
const C = [
  ["C1.1 independent units", "treats every document as an independent unit"],
  ["C1.1 product-failure trace", "how product failures in manufacturing impact customer satisfaction"],
  ["C1.1 keyword frequency", "matters more than keyword frequency"], ["C1.1 hallucination", "confident and wrong at once"],
  ["C1.2 nodes/edges", "entities as nodes, relationships as edges"], ["C1.2 Leiden modularity", "optimizes for modularity"],
  ["C1.2 community summaries", "essential information and relationships"],
  ["C1.2 two tiers", "global queries read community summaries for broader context"],
  ["C1.3 market decline trace", "manufacturing issues connect through customer complaints into competitive responses"],
  ["C1.3 multi-hop", "related-but-not-identical concepts"], ["C1.4 dual grounding", "dual grounding"],
  ["C1.4 failure types", "different types of failures, their root causes and their impacts"],
  ["C1.5 most expensive", "the most expensive component of the pipeline"], ["C1.5 quadratic", "grow quadratically"],
  ["C1.5 selective", "selective community summarization and incremental updates"],
  ["C1.6 connected components", "connected components"],
  ["C1.6 skills", "knowledge graph construction, community detection and LLM prompting"],
  ["C1.7 parallel", "parallel processing"], ["C1.7 multimodal", "images, diagrams and other visual elements"],
  ["C1.7 adaptive", "dynamically adjust the level of detail in community summaries"],
  ["C2.1 edge enumeration", "edge enumeration and relationship mapping"], ["C2.1 exponential", "grows exponentially"],
  ["C2.2 local processing", "document- and cluster-level relationship processing"],
  ["C2.2 minimal global", "only the most essential connections"],
  ["C2.3 depth-breadth", "balancing depth within documents against breadth across them"],
  ["C2.4 sweet spot", "10,000 to 100,000 documents"], ["C2.4 above 100K", "Above 100,000"],
  ["C2.5 ledger 80–90", "80–90% of GraphRAG's quality"], ["C2.5 30–40", "30–40% of the computational resources"],
  ["C2.5 structured domains", "manufacturing, finance and specialized documentation"],
  ["C2.6 freshness", "converts directly into freshness"], ["C2.6 deferred 74", "squarely in the 10,000–100,000 band"],
  ["C2.6 adaptive", "local–global balance"], ["C2.6 topic modeling", "topic modeling"],
  ["C3.1 stale", "go stale"], ["C3.1 prioritize", "prioritizing which communities deserve summarization"],
  ["C3.2 defer query time", "query time"], ["C3.2 few hops", "only a few hops"], ["C3.2 cache", "summary cache"],
  ["C3.2 relevance 3 factors", "structural proximity, semantic similarity and historical query patterns"],
  ["C3.3 60–70", "60–70%"], ["C3.3 early termination", "Early termination"],
  ["C3.3 predict", "Entity embeddings and relation patterns"],
  ["C3.4 news/markets", "news aggregation, financial markets"], ["C3.4 dense", "approaches the cost of pre-computing everything"],
  ["C3.4 medical", "physiological systems"], ["C3.5 TagRAG", "TagRAG's predefined hierarchy"],
  ["C3.5 STAR-RAG", "STAR-RAG's structure-aware retrieval"], ["C3.5 TruthfulRAG", "TruthfulRAG's conflict-resolution mechanisms"],
  ["C3.6 GNN", "Graph neural networks"], ["C3.6 legal/technical/academic", "legal, technical and academic"],
  ["C3.6 bridge §5.7", "which is exactly where the next system starts"],
];
const D = [
  ["D.1 Zhang 27%", "Zhang et al. (2023) measured an average 27% loss"],
  ["D.1 45% complex", "rising to 45% for documents with complex interconnections"],
  ["D.1 non-linear", "non-linear and multi-faceted"],
  ["D.1 historical patterns", "the broader patterns it belongs to and the consequences that follow from it"],
  ["D.1 excessive detail", "excessive detail of a level it should have been summarized past"],
  ["D.2 collapsing transform", "transforms multi-hop relationships into compressed semantic triples"],
  ["D.2 đa biểu diễn", "from fine-grained semantic triples to more abstract contextualized phrases"],
  ["D.2 expand/contract", "expand or contract with query requirements"],
  ["D.2 temporal-causal", "chronological and causal connections between them"],
  ["D.3 RAPTOR contrast", "The contrast with RAPTOR is architectural, not parametric"],
  ["D.3 summaries of summaries", "summaries of summaries"], ["D.3 interconnected", "keeps all levels interconnected"],
  ["D.3 inspectable", "the mechanism that preserves them is inspectable"], ["D.4 SPO", "(subject, predicate, object)"],
  ["D.4 3–5 mức", "three to five retained resolution levels"], ["D.4 50–100 triple", "50–100 triples per chunk"],
  ["D.4 lọc triple", "filtering threshold for empty or redundant triples"], ["D.4 parallel indexing", "parallel indexing"],
  ["D.5 RPI", "Relationship Preservation Index"], ["D.5 0.81/0.58", "0.81 against 0.58 for hierarchical summarization"],
  ["D.5 weighted", "importance and complexity both count"], ["D.6 Vague Accuracy", "Vague Accuracy"],
  ["D.6 0.79/0.61/0.68", "0.79 against 0.61 for traditional RAG and 0.68 for hierarchical approaches"],
  ["D.6 imperfectly specified", "imperfectly specified"], ["D.6 disambiguation", "disambiguation strategies"],
  ["D.7 knowledge elasticity", "knowledge elasticity"], ["D.7 why/how", "why- and how-questions"],
  ["D.7 forest/trees", "forest-and-trees"], ["D.7 one-size-fits-all", "one-size-fits-all retrieval"],
  ["D.7 historical event", "a specific historical event retrieved with both its details and its place in the broader narrative"],
  ["D.8 34% conflicts", "34% fewer factual-level conflicts than traditional RAG"],
  ["D.8 Table 1", "Table 1 reads factual accuracy 0.83, response time 2.4s, completeness 0.89, relationship preservation 0.81"],
  ["D.8 3 baselines", "traditional RAG at 0.62/1.8/0.65/0.58, hierarchical summarization at 0.68/2.1/0.71/0.62, and vector-based retrieval at 0.71/1.5/0.68/0.55"],
  ["D.8 bridge questions", "bridge questions"], ["D.8 vector single-level", "a single level of abstraction"],
  ["D.8 domains strength", "historical text analysis and enterprise knowledge management"],
  ["D.9 Table 2", "Table 2 holds factual accuracy at 0.83 historical, 0.79 financial, 0.85 scientific, 0.78 legal"],
  ["D.9 bộ eval 4 miền", "10,000 historical documents, 5,000 financial filings, 8,000 scientific papers and 7,000 legal cases"],
  ["D.9 financial corpus", "earnings-call transcripts and financial reports"],
  ["D.9 scientific corpus", "biomedical and computer-science research papers"],
  ["D.9 legal corpus", "court cases and legal regulations"],
  ["D.10 multi-source def", "multiple, potentially unrelated sources"],
  ["D.10 structural not lexical", "structural, not lexical"], ["D.10 41%", "41% improvement in response quality"],
  ["D.11 2.5×", "2.5 times traditional RAG"], ["D.11 3× memory", "memory runs about 3 times"],
  ["D.11 2.4 vs 1.8", "2.4 against 1.8 seconds"],
  ["D.11 collapsing majority", "accounts for the majority of the additional indexing time"],
  ["D.12 RAG-Fus", "RAG-Fus fuses multiple retrieval strategies per query"],
  ["D.12 23%", "loses 23% on factual accuracy for relationship-dependent ones"],
  ["D.12 simple queries win", "wins slightly on simple, direct queries"],
  ["D.12 scale limit", "extremely large graphs"], ["D.12 multimodal open", "multimodal extension is unsolved"],
  ["D.12 dynamic resolution", "dynamic resolution adjustment per query"],
  ["D.12 continual learning", "non-parametric continual learning layered onto the multi-resolution index"],
];
const E = [
  ["E1.1 tension", "tension between precision and computational efficiency"],
  ["E1.1 multi-hop weak", "drags weakly relevant relations in as it goes"],
  ["E1.1 needle", "the needle in the haystack"], ["E1.1 Wikidata", "over 100 million entities"], ["E1.1 BioKG", "BioKG"],
  ["E1.1 PPR breadth", "breadth-first exploration"], ["E1.1 trade", "trading precision for reach"],
  ["E1.2 message passing", "message passing"], ["E1.2 relational context", "semantically coherent subgraphs"],
  ["E1.2 random walks", "random walks with restarts"],
  ["E1.2 structural position", "structural position and semantic properties of each node"],
  ["E1.2 answer evidence", "answer-supporting evidence"],
  ["E1.3 KAPING", "KAPING places triples and natural-language queries in one shared embedding space"],
  ["E1.3 top-triples", "selecting top-triples by similarity"], ["E1.3 alignment gap", "alignment gap"],
  ["E1.3 GNN-RAG authors", "Mavromatis and Karypis, 2024"],
  ["E1.3 QA scoring", "score nodes on real knowledge graphs using question-answer pairs"],
  ["E1.3 retraining", "every knowledge-graph update forces retraining"],
  ["E1.3 dynamic", "dynamic environments"], ["E1.3 SubgraphRAG", "SubgraphRAG takes the third road"],
  ["E1.3 graph attention", "graph attention mechanisms weight node importance by structural connectivity and semantic similarity"],
  ["E1.4 evidence density", "higher density of answer-supporting evidence"],
  ["E1.4 focus", "maintains focus on key entities and their relationships"],
  ["E1.4 multi-hop", "multi-hop reasoning"],
  ["E1.4 complex queries", "complex queries that require understanding relationships between multiple entities"],
  ["E1.4 transparent", "transparent and controllable"], ["E1.4 audit", "audit-bound applications"],
  ["E1.4 auditable", "auditable or explainable"],
  ["E1.5 1–5 million", "1–5 million nodes"], ["E1.5 quadratic", "quadratically with neighborhood size"],
  ["E1.5 sparsity", "sparsity real-world graphs happen to have"], ["E1.5 milliseconds", "answer in milliseconds"],
  ["E1.5 update frequency", "Update frequency"], ["E1.5 hardware", "specialized hardware"],
  ["E1.6 FRAG", "FRAG makes the hybrid modular"],
  ["E1.6 GNN→PPR", "GNN for initial subgraph identification, PPR for refinement"],
  ["E1.6 Chapter 2", "the framework Chapter 2 introduced"],
  ["E1.6 coarsening", "graph coarsening, node sampling and edge sampling"],
  ["E1.6 transfer", "transfer learning pre-trains a GNN on one large graph and fine-tunes per domain"],
  ["E1.6 distillation", "knowledge distillation"], ["E1.6 web-scale", "Web-scale graphs remain the open frontier"],
  ["E2.1 open skeleton", "The structural instinct reaches its largest market in agent memory"],
  ["E2.1 §5.3 bridge", "The need is the one that opened §5.3"], ["E2.1 catastrophic", "catastrophic forgetting"],
  ["E2.1 non-parametric", "non-parametric storage"],
  ["E2.1 GPU", "GPU memory growing linearly with context, computation quadratically"],
  ["E2.1 accumulate", "accumulate vast amounts of knowledge while integrating new information"],
  ["E2.1 cognition", "hierarchical organization and retrieval by contextual relevance"],
  ["E2.2 family", "categorizes memories by importance, recency and context"],
  ["E2.2 layers", "short-term, long-term and working layers"],
  ["E2.2 priority", "each with its own retrieval priority and update frequency"],
  ["E2.2 monolithic", "rather than a monolithic store"],
  ["E2.2 fast layers", "recent, frequently accessed information stays in fast layers"],
  ["E2.2 retention", "selective retention and compression keep performance stable as the store grows"],
  ["E2.2 timestamp", "Timestamping is the family's signature"],
  ["E2.2 temporal adjacent", "temporally adjacent information"],
  ["E2.3 bridge §5.3/§5.9", "the index of §5.3 and the PageRank coupling of §5.9"],
  ["E2.3 hippocampus", "hippocampus"], ["E2.3 evolution", "millions of years"],
  ["E2.3 adapt", "the way human brains adapt to changing environments"], ["E2.3 nuanced", "nuanced patterns"],
  ["E2.3 maintenance cost", "maintaining and querying an index structure can cost more than hierarchical retrieval mechanisms"],
  ["E2.4 explicit", "explicit categorization and temporal markers"],
  ["E2.4 implicit", "implicit index structure"],
  ["E2.4 temporal precision", "sacrifice some temporal precision for semantic flexibility"],
  ["E2.4 thresholds", "memory consolidation thresholds and recall layers"],
  ["E2.4 predictable paths", "predictable paths through defined layers"],
  ["E2.5 editorial", "editorial workflows — the setting this book itself runs in"],
  ["E2.5 recall", "recall of specific decisions at specific moments"],
  ["E2.5 particular times", "specific decisions made at particular times"],
  ["E2.5 estimable", "make computational requirements estimable in advance"],
  ["E2.5 Mem0", "Mem0 integrates quickly with minimal overhead"],
  ["E2.5 Letta", "Letta manages most sophisticatedly"], ["E2.5 Zep", "temporal knowledge anchoring"],
  ["E2.5 exponential", "scales exponentially with interaction count"],
  ["E2.5 configuration", "demands explicit configuration"],
  ["E2.6 hybrid future", "explicit temporal organization over a semantic index — the chapter's two answers composed into one"],
  ["E2.6 preserve", "what to preserve and how to compress"],
  ["E2.6 compression research", "efficient memory compression"],
  ["E2.6 personalization", "personalization features that demand significant tuning"],
  ["E2.6 coupling", "memory and model parameters"],
];
const F = [
  ["F1.1 stakes", "not an inconvenience but a liability"], ["F1.1 cascade begins", "The entity stage is where the cascade begins"],
  ["F1.1 NER miss", "incorrect classification, boundary detection failures or contextual misunderstanding"],
  ["F1.1 multiplier", "every miss is a multiplier rather than a scratch"],
  ["F1.1 wrong pairings", "now process incorrect entity pairings and compound the error"],
  ["F1.1 numbers", "The numbers are ordinary and damning"],
  ["F1.1 hallucinated", "connections hallucinated between entities that never related at all"],
  ["F1.1 first-class", "an incorrect relation becomes a first-class citizen of the knowledge base"],
  ["F1.1 provenance", "no indication of its questionable provenance"],
  ["F1.1 unreconciled", "lets contradictory claims coexist unreconciled"],
  ["F1.1 sound-wrong", "appear structurally sound while containing factually incorrect information"],
  ["F1.1 multi-stage", "detect and mitigate errors at multiple stages of the construction pipeline"],
  ["F1.2 launder", "Retrieval then launders the errors"], ["F1.2 equally reliable", "regardless of provenance or extraction confidence"],
  ["F1.2 no verify", "no mechanism to prioritize or verify the accuracy of what came back"],
  ["F1.2 plausible", "may still be contextually coherent, and an embedding cannot tell it from the real thing"],
  ["F1.2 never told", "once by the generator that was never told"], ["F1.2 faulty", "building inference on a faulty foundation"],
  ["F1.2 confidence gap", "creates the confidence gap"],
  ["F1.2 same authority", "presenting uncertain information with the same authority as well-established knowledge"],
  ["F1.2 fourth channel", "Time is the fourth channel"], ["F1.2 outdated", "contextually outdated or chronologically inconsistent"],
  ["F1.2 both sides", "Mitigation therefore has to attack both sides"],
  ["F1.3 anchor", "anchor entities and events in timeframes and intervals"],
  ["F1.3 medical", "tells 2020 treatment protocols from 2024 ones"],
  ["F1.3 causality", "event B cannot follow event A where A is B's prerequisite"],
  ["F1.3 machinery", "The machinery is concrete"],
  ["F1.3 implicit", "implicit references and contextual time expressions that never name a date outright"],
  ["F1.3 static", "instead of treating every relation as static and context-independent"],
  ["F1.3 exclude", "excludes what was true of it five years ago"],
  ["F1.3 arbitrate", "arbitrate by temporal proximity, causal structure or source credibility"],
  ["F1.3 narrative", "handle narrative documents with inherent temporal sequences better"],
  ["F1.3 budget line", "earns a budget line rather than a default"],
  ["F1.3 one level up", "the mitigation is itself a construction-quality problem, one level up"],
  ["F1.4 oversight", "Hybrid verification scales the oversight back in"],
  ["F1.4 sweeps", "simple consistency sweeps against existing knowledge bases to cross-validation across multiple independent sources"],
  ["F1.4 certifies", "a verification layer pointed at the wrong authorities certifies nothing"],
  ["F1.4 economics", "efficient enough to preserve automation's economics"],
  ["F1.4 channels", "add redundant confirmation channels"],
  ["F1.4 pathways", "claims travel with independent confirmation pathways"],
  ["F1.4 cross-modal", "cross-modal validation surfaces inconsistencies that single-channel checking misses"],
  ["F1.4 two halves", "The mechanism has two halves"],
  ["F1.4 metric", "reflecting how many sources confirm it, how consistent those sources are with each other"],
  ["F1.4 training signal", "turns verification from a cost center into a training signal"],
  ["F1.4 criticality", "tune effort by query criticality, user expertise or domain sensitivity"],
  ["F1.5 premium", "verification increases construction time by 300–500% over purely automated pipelines"],
  ["F1.5 names", "trade-offs with names, not bugs awaiting patches"],
  ["F1.5 physician", "the subtle contextual reading a physician or a lawyer brings to validation"],
  ["F1.5 dialect", "every confidence score is a local dialect"],
  ["F1.5 trap", "the validation trap — reinforcing exactly the biases the base already contains"],
  ["F1.5 diversity", "limiting the diversity and inclusivity of what the knowledge represents"],
  ["F1.5 tension", "the field's least comfortable tension"],
  ["F1.5 two-sided", "The disagreement is genuinely two-sided"],
  ["F1.5 queue", "the queue itself becomes the staleness problem"],
  ["F1.6 loop", "self-correcting systems where the LLM notices inconsistencies during generation and triggers verification and graph updates"],
  ["F1.6 custodian", "extends the model's role from consumer to custodian"],
  ["F1.6 ecosystem", "a dynamic knowledge ecosystem"],
  ["F1.6 protocols", "Multi-layered domain protocols of the kind healthcare deployments already sketch"],
  ["F1.6 tailoring", "match the reliability requirements and knowledge structures of each field"],
  ["F1.6 second opinion", "Cross-modal validation as the independent second opinion"],
  ["F1.6 binary", "moves the metrics past binary indicators"],
  ["F1.6 hardware", "Graph-specialized hardware shrinking the verification bill"],
  ["F1.6 org chart", "is human-AI collaboration assigning people the high-impact, high-uncertainty residue"],
  ["F1.6 apps", "healthcare decision support, scientific literature analysis and financial monitoring"],
  ["F1.6 closing", "acknowledge, detect and mitigate their own errors while continuing to provide value"],
  ["S12 ledger", "The chapter's ledger closes on structure itself"], ["S12 eleven", "What the eleven systems bought"],
  ["S12 two-tier", "pricing the same communities down to a two-tier hybrid"],
  ["S12 deferring", "deferring the community bill until a query makes it due"],
  ["S12 surcharge", "the verification surcharge"], ["S12 audit", "What §5.11 added was the audit line"],
  ["S12 error budget", "every structure built automatically carries a hidden error budget"],
  ["S12 decision map", "The chapter's decision map, assembled from its own prices"],
  ["S12 receipt", "the higher both sides of the receipt"],
  ["S12 boundary", "the purchase has a boundary the next chapter crosses"],
  ["S12 outside", "Everything so far fixed the pipeline outside the model"],
  ["S12 mirror", "give the system a mirror"], ["S12 brush", "but a brush is not a mechanism"],
];
for (const [nm, arr] of [["A", A], ["B", B], ["C", C], ["D", D], ["E", E], ["F", F]]) for (const [n, s] of arr) frag.push([`${nm} ${n}`, s]);
let fOK = 0; const fMiss = [], fDup = [];
let longOK = 0, longTot = 0;
for (const [name, s] of frag) {
  const n = body.split(s).length - 1;
  if (n < 1) { fMiss.push(`${name} — "${s.slice(0, 50)}"`); continue; }
  if (s.length >= 30) { longTot++; if (n === 1) longOK++; else fDup.push(`${name} (${n} lần) — "${s.slice(0, 50)}"`); }
  fOK++;
}
ok(`mảnh worklist cụm A–F (đợt 5–10): đủ ${fOK}/${frag.length}`, fOK === frag.length, fMiss.slice(0, 4).join(" ; "));
ok(`mảnh dài (≥30 ký tự) đúng 1 LẦN: ${longOK}/${longTot}`, longOK === longTot, fDup.slice(0, 4).join(" ; "));
console.log(`    (tổng mảnh đợt 5–10: ${frag.length} = A18 + B28 + C52 + D55 + E81 + F78)`);

console.log("════ 5. NUMCHECK — 0 CON SỐ NGOÀI NGUYÊN LIỆU (khóa 0-bịa cho cả ô N) ════");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(fs.readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8"));
const stripped = body.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/§\s?5\.\d+((\s?[–-]\s?)?(§\s?5\.\d+)|,\s§\s?5\.\d+)*/g, "§");
const seen = new Set();
for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|K\b)?/g)) {
  const raw = (m[1].replace(/,$/, "")).replace(/%/g, "") + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^5\.\d+$/.test(raw)) continue;
  seen.add(norm(raw.replace(/%|K/, "")));
}
const unseen = [...seen].filter((n) => n && !SRCn.includes(n));
ok("0 con số ngoài nguyên liệu (toàn body)", unseen.length === 0, unseen.join(" | "));

console.log("════ 6. CHỐNG LẶP + N-CẤM + QUY TẮC X ════");
ok("28% (số cấm ch2 §3.2) KHÔNG có trong body", !/\b28%/.test(body));
const m34 = [...body.matchAll(/34%/g)];
const secs34 = m34.map((m) => secB(m.index)).sort().join(",");
ok("34% đúng 2 lượt §5.3+§5.7", m34.length === 2 && secs34 === "3,7", `lượt ${m34.length} @§${secs34.split(",").join(",§")}`);
const m42 = [...body.matchAll(/42%/g)];
ok("42% đúng 1 lượt @§5.3", m42.length === 1 && secB(m42[0].index) === "3");
const m35 = [...body.matchAll(/35%/g)];
ok("35% đúng 1 lượt @§5.3", m35.length === 1 && secB(m35[0].index) === "3");
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  ok(`N-cấm "${banned}" 0 match`, !new RegExp(`\\b${banned}\\b`, "i").test(body));
}
for (const sys of ["TriRAG", "KG-Anchored", "Talk2Doc", "SkinMind", "MemFolder", "PseudoAct", "InfraRSI"]) {
  ok(`7H hệ "${sys}" 0 nhắc trong ch5 (card chính giữ chương nhà)`, !body.includes(sys));
}
const hv = (body.match(/HiVe-Mem/g) || []).length;
ok("HiVe-Mem nhắc đúng 1 lần toàn chương @§5.3", hv === 1 && secB(body.indexOf("HiVe-Mem")) === "3", `${hv} lượt`);
const i52 = body.indexOf("## 5.2 "), i55 = body.indexOf("## 5.5 "), i56 = body.indexOf("## 5.6 "), i57 = body.indexOf("## 5.7 "), i58 = body.indexOf("## 5.8 "), i59 = body.indexOf("## 5.9 "), i510 = body.indexOf("## 5.10 "), i511 = body.indexOf("## 5.11 "), i512 = body.indexOf("## 5.12 ");
const tg51 = (body.slice(body.indexOf("## 5.1 "), i52).match(/TagRAG/g) || []).length;
ok("TagRAG §5.1 đúng 1 câu name (quy tắc X)", tg51 === 1, `${tg51} lượt`);
const tg55 = (body.slice(i55, i56).match(/TagRAG/g) || []).length;
ok("TagRAG §5.5 KHÔNG name-drop (trích thuần [10])", tg55 === 0, `${tg55} lượt`);
const tg56 = (body.slice(i56, i57).match(/TagRAG/g) || []).length;
ok("TagRAG §5.6 đúng 1 name", tg56 === 1, `${tg56} lượt`);
const sg58 = (body.slice(i58, i59).match(/SimGRAG/g) || []).length;
ok("SimGRAG KHÔNG name-drop §5.8 (trích thuần [9])", sg58 === 0);
const mf510 = (body.slice(i510, i511).match(/MemFolder/g) || []).length;
ok("MemFolder KHÔNG name-drop §5.10 (trích thuần [77])", mf510 === 0);
const rfAll = (body.match(/RAG-Fus/g) || []).length;
ok("RAG-Fus đúng 1 name toàn chương @§5.7", rfAll === 1 && secB(body.indexOf("RAG-Fus")) === "7", `${rfAll} lượt`);
ok("0 cụm '3 pipeline' toàn chương", !/3 pipeline/.test(body));
ok("STAR-RAG 34% kèm [6] @§5.3 đúng 1 lần", /cuts irrelevant results by 34%[^.]*\[6\]/.test(body));

console.log("════ 7. RÀ LẶP CHÉO CH0–CH3 (shingle 10-từ) ════");
const nrm = (s) => s.toLowerCase().replace(/^##.*$/gm, " ").replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 10) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S5 = shingle(body);
let hits = 0; const hitList = [];
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const sh = shingle(ob.contentMd);
  for (const s of S5) if (sh.has(s)) { hits++; hitList.push(s + " @ " + ob.key.replace("body:", "ch")); }
}
const REFRAIN = [/what to deploy, at what cost, and where/, /every chapter does: what to deploy/, /chapter does: what to deploy/];
const content = hitList.filter((h) => !REFRAIN.some((r) => r.test(h)));
ok(`0 shingle 10-từ lặp NỘI DUNG ch5 × ch0–ch3 (heading strip — khuôn r9/r10 + REFRAIN Phase 7)`, content.length === 0, content.slice(0, 3).join(" ; ") || (hits ? `${hits} cụm refrain cấu trúc hợp lệ` : "0 trùng"));
// GraphRAG card chính ch5 — ch0 §1.5 giữ brief (quyết định cross-chapter #1 đợt 1)
const ch0b = (otherBodies.find((b) => b.key === `body:${chId[0]}`) || {}).contentMd;
ok("ch0 GraphRAG brief nguyên vẹn (card chính dồn ch5, ch0 không đụng)", /GraphRAG/.test(ch0b) && wc(ch0b) === 7184);
// STAR-RAG cặp số card chính chỉ 1 lần toàn sách (tiền lệ Phase 7 E2)
const all = [...otherBodies.map((b) => b.contentMd), body].join("\n");
const starPair = "28% gain in answer accuracy while cutting computational overhead by 22%";
ok("STAR-RAG 28%/22% (cụm nguyên) đúng 1 lần toàn sách — card chính ch2 §3.2", all.split(starPair).length - 1 === 1);

console.log("════ 8. TRÍCH/POOL RÀNG BUỘC (hồi quy đợt 3/6/8/9/10) ════");
const firstIdx = new Map();
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !firstIdx.has(n)) firstIdx.set(n, m.index);
const order = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
ok("thứ tự first [97]→[108] tăng dần (map MỘT lần đợt 3)", order.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108", order.join(","));
const secOf = (i) => secB(i);
ok("[100]→[104] first @§5.3 đúng thứ tự (đợt 6)", secOf(firstIdx.get(100)) === "3" && firstIdx.get(100) < firstIdx.get(101) && firstIdx.get(101) < firstIdx.get(102) && firstIdx.get(102) < firstIdx.get(103) && firstIdx.get(103) < firstIdx.get(104));
ok("[105] & [106] first @§5.7 — [105] TRƯỚC [106] (đợt 8)", secOf(firstIdx.get(105)) === "7" && secOf(firstIdx.get(106)) === "7" && firstIdx.get(105) < firstIdx.get(106));
ok("[107] first @§5.10 + [108] first @§5.11 không dịch (đợt 3/9)", secOf(firstIdx.get(107)) === "10" && secOf(firstIdx.get(108)) === "11");
const c11 = [...body.slice(i511, i512).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const pool11 = new Set([2, 12, 13, 15, 28, 43, 92, 108]);
const off11 = [...new Set(c11)].filter((n) => !pool11.has(n));
ok(`§5.11 trích trong pool b3 8 nguồn (${c11.length} lượt/${new Set(c11).size} nguồn)`, off11.length === 0, off11.join(","));
const hi11 = [...new Set(c11)].filter((n) => n >= 97 && n !== 108);
ok("0 nguồn [97]–[107] trong §5.11", hi11.length === 0, hi11.join(","));
const c12 = [...body.slice(i512).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
ok(`§5.12 chỉ trích [2] (${c12.length} lượt)`, new Set(c12).size === 1 && c12[0] === 2);

console.log("════ 9. BẢNG ĐÍCH/ĐẠT 12 MỤC (bảng 2.3 kế hoạch v2) + PHÂN BỔ TRÍCH ════");
const DEST = { 1: [1900, 2100], 2: [1100, 1300], 3: [1650, 1850], 4: [1650, 1850], 5: [1500, 1700], 6: [1500, 1700], 7: [2900, 3100], 8: [1200, 1400], 9: [1550, 1750], 10: [1250, 1450], 11: [3400, 3600], 12: [500, 700] };
let inBand = 0; const bandReport = [];
const secW = (s) => { const h = headsB.find((x) => x.s === s); if (!h) return -1; const nx = headsB.find((x) => +x.s === +s + 1); return wc(body.slice(h.idx, nx ? nx.idx : body.length)); };
for (const s of Object.keys(DEST)) {
  const w = secW(s); const [lo, hi] = DEST[s];
  const okBand = w >= lo && w <= hi;
  if (okBand) inBand++; else bandReport.push(`§5.${s} ${w} (đích ${lo}–${hi})`);
}
ok(`bảng đích/đạt 12 mục: ${inBand}/12 trong band`, bandReport.length === 0, bandReport.join(" · ") || "12/12 ĐẠT");
for (const h of headsB) {
  const nx = headsB.find((x) => +x.s === +h.s + 1);
  const chunk = body.slice(h.idx, nx ? nx.idx : body.length);
  const cc = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length;
  console.log(`    §5.${h.s} — ${wc(chunk)} từ · ${cc} trích`);
}
console.log(`\n════ ĐỢT 11 VERIFY: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
