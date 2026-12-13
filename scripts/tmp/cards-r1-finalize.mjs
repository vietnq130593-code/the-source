// PHASE 1 CH0 "The RAG Evolution Map" (13/12/2026) — FINALIZE: áp 11 đoạn chèn (W1-W9, W11,
// W12; W10 LazyGraphRAG bỏ — 0 hỗ trợ nguồn) vào body ch0 theo anchor 1-lần, ghi DB.
// Khuôn c4-r6-finalize.mjs. Guard idempotent + backup sẵn (cards-r1-body-backup.md từ
// cards-r1-dump.mjs) + đường rollback cards-r1-restore.mjs. KHÔNG đụng đánh số — tái dùng
// nguồn sẵn [1][4][5][6][7,8][10][12][13][15][23].
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/the-source/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql:// — dừng"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const TMP = "/home/z/my-project/the-source/scripts/tmp";

// ── 11 đoạn chèn (W1–W9, W11, W12) — text nguyên văn từ cards-r1-draft.md ──
const INSERTIONS = [
  {
    w: "W1", after: "while FiD explored the use of multiple retrieved passages to improve performance on complex questions.",
    text: "What separates these designs from the pipelines later in this book is where retrieval lives: inside the inference step itself, part of the model's computation rather than a stage bolted around it. Walk one open-domain question through them: the question is encoded, passages are pulled from the external collection as part of answering, and the answer is conditioned on what comes back. The cost side follows from the placement: because retrieval runs at inference time, every answer pays it, and the era's systems struggled to efficiently identify and use the most relevant passages from the large repositories they consulted. Their evaluation world was correspondingly narrow — open-domain question-answering benchmarks and knowledge-intensive tasks, the datasets on which Lewis's RAG, REALM, and FiD were validated [1].",
  },
  {
    w: "W2", after: "setting the stage for the field that followed [1].",
    text: "The unit underneath that mid-generation retrieval is the passage — text cut from the corpus into self-contained chunks — and the cost rides the writing process: retrieval is paid continuously across generation rather than once per query [1].",
  },
  {
    w: "W3", after: "Consider GraphRAG with Leiden community detection.",
    text: "The pipeline splits cleanly in two beneath it: at index time the Leiden communities are settled, built into the knowledge base before any traffic arrives, so the graph's organisation is a preparation cost rather than a charge on each query; at query time the only live decision is placement — where the community structure enters — and what the query pays, and gets back, follows from that choice [7, 8].",
  },
  {
    w: "W4", after: "derails naive traversal [6].",
    text: "The sweet spot is narrow and specific: noisy multi-hop expansion, where weakly relevant relations pile up faster than naive traversal can filter them — precisely the queries where structure-aware scoring earns its keep. The dual scoring runs at query time on every candidate, a standing cost the design works to repay: its reported accuracy gains come paired with a cut in computational overhead [6].",
  },
  {
    w: "W5", after: "directly repairing the pre-modern era's blindness to them [5].",
    text: "The community layer is also the indexing structure: retrieval addresses a neighbourhood of related entities rather than isolated pairs, the graph's own clusters doing the pre-grouping that pairwise matching would otherwise have to do at query time. That structure is what lets the framework run zero-shot — the context comes from the graph, not from training [5].",
  },
  {
    w: "W6", after: "the level of detail the query actually needs [10].",
    text: "The tag tree is likewise an asset of the index rather than the query path: its levels of abstraction are organised ahead of traffic, so a query spends its budget walking the level it needs, not building one on the spot [10].",
  },
  {
    w: "W7", after: "cause-and-effect relationships and hierarchical dependencies [12].",
    text: "In lineage terms it marks the crossing from retrieval about a graph to reasoning along one — the step on the spectrum that resolves, later in this chapter, into the agentic position, where the graph is walked by decision rather than by lookup [12].",
  },
  {
    w: "W8", after: "TruthfulRAG exists for the problem the others assume away: sources conflict.",
    text: "The sweet spot is the workload where the evidence quarrels with itself and with the model. The failure mode it exists to intercept is specific: a conflict between retrieved evidence and the model's own parametric knowledge goes unadjudicated, generation proceeds anyway, and the result is a confident answer on contested ground — symptom and root cause in one [13].",
  },
  {
    w: "W9", after: "alongside the structured relationships of graphs.",
    text: "The construction itself is the two-phase story: the graph is built offline, directly from the source documents before any query arrives — structure assembled out of the corpus rather than imposed on it — so the trail from any answer back to the text that produced it stays open by design. Provenance is not an afterthought bolted on for audit but a property of how the index was made [4].",
  },
  {
    w: "W11", after: "listing features rather than understanding architectural implications [15].",
    text: "The structure it indexes over is itself the point: a knowledge graph whose entities carry their modalities with them — text and image held together in one structure, the relations that survive the fusion — so retrieval works over structural relations rather than any single modality's view. Its sweet spot is knowledge-intensive visual question answering, where the answer depends on reading and seeing together [15].",
  },
  {
    w: "W12", after: "only justified for workloads that actually span that horizon [23].",
    text: "The economics are the tier's signature: memory states are written once and read many times, so the maintenance overhead amortises across every future interaction that reuses them — a memory-centric lineage rather than a retrieval-per-query one. The sweet spot is the workload that returns: repeated questions over the same knowledge, where the second visit is cheaper than the first [23].",
  },
];

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH0}` } } });
if (!sec || !sec.contentMd) { console.error("KHÔNG TÌM THẤY body:ch0 — dừng"); process.exit(1); }
const cur = sec.contentMd;

// ── guard 1: idempotent — đã ghi Phase 1 chưa? ──
if (cur.includes("The unit underneath that mid-generation retrieval is the passage")) {
  console.log("ĐÃ GHI Phase 1 rồi (body chứa câu W2) — thoát, không ghi lại.");
  await db.$disconnect();
  process.exit(0);
}

// ── guard 2: body hiện tại == backup (không ai đụng body từ lúc dump) ──
const backup = fs.readFileSync(`${TMP}/cards-r1-body-backup.md`, "utf-8");
if (cur !== backup) { console.error("GUARD LỆCH: body DB != backup — dừng, kiểm tra tay trước khi ghi."); process.exit(1); }

// ── áp từng chèn: anchor phải đúng 1 lần ──
let nb = cur;
const log = [];
for (const ins of INSERTIONS) {
  const n = nb.split(ins.after).length - 1;
  if (n !== 1) { console.error(`ANCHOR ${ins.w} match ${n} lần (phải 1) — dừng, KHÔNG ghi.`); process.exit(1); }
  nb = nb.replace(ins.after, ins.after + " " + ins.text);
  log.push(`${ins.w} +${(ins.text.match(/\S+/g) || []).length} từ`);
}

// ── kiểm tra hợp lệ trước khi ghi ──
const secs = [...nb.matchAll(/^## 1\.(\d) /gm)].map((m) => +m[1]);
if (secs.join("") !== "12345678") throw new Error("Cấu trúc 8 mục §1.1-§1.8 sai: " + secs.join(""));
if (/\{\{|\}\}|TODO|XXX|undefined|NaN/.test(nb)) throw new Error("Body còn placeholder");
const badChars = nb.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Có ký tự Việt/CJK: " + badChars.join(""));
const cites = [...nb.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const uniq = [...new Set(cites)];
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: "references" } });
const refNums = [...rows[0].contentMd.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
const dangling = uniq.filter((n) => !refSet.has(n));
const over = uniq.filter((n) => n > 96);
if (dangling.length) throw new Error("Trích treo: " + dangling.join(","));
if (over.length) throw new Error("Vượt [96]: " + over.join(","));

const wc = (s) => (s.match(/\S+/g) || []).length;
console.log(log.join(" · "));
console.log(`body ch0: ${wc(cur)} → ${wc(nb)} từ (+${wc(nb) - wc(cur)}) | trích ${cites.length} (nhóm gộp kể) | nguồn duy nhất ${uniq.length}`);
console.log(`refs: ${refNums.length} mục liên tục 1-96: ${refNums.length === 96 && refSet.size === 96 ? "ĐẠT" : "LỆCH"}`);

// ── ghi DB + xuất body sau để đối chiếu ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH0}` } }, data: { contentMd: nb } });
fs.writeFileSync(`${TMP}/cards-r1-body-after.md`, nb);
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH0}` } } });
console.log(`ĐÃ GHI DB body:ch0 = ${wc(after.contentMd)} từ (trước ${wc(cur)}). Body sau lưu cards-r1-body-after.md`);
console.log("Rollback nếu cần: node scripts/tmp/cards-r1-restore.mjs");
await db.$disconnect();
