// PHASE 0 REVIEW (13/12/2026) — review 6 worklist TRƯỚC khi chạy Phase 1-6 (TB chỉ thị).
// Kiểm chứng 3 lớp, CHỈ ĐỌC DB — không ghi gì:
//   L1: anchor câu mốc nguyên văn có trong body chương? (match phải = 1, duy nhất)
//   L2: cụm "anchor mờ" (worklist chỉ ghi "tại cụm N nhắc") — đếm nhắc + heading gần nhất
//       để đối chiếu § khai trong worklist
//   L3: refs cited ([n]) có nằm gần tên hệ trong body (±400 ký tự)?
// Kèm: cộng ước từ từng worklist so band khai trong cards-phase0-report.md.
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
const CH = {
  ch0: "e34477c1-4c33-474f-83f1-84854b8bf911",
  ch1: "a558759c-d86b-44e0-88d2-3e1d21184537",
  ch2: "da3926a2-b18c-4be0-938e-ad0a3c7010e0",
  ch3: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555",
};
const body = {};
for (const [k, id] of Object.entries(CH)) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  if (!sec) { console.error(`KHÔNG TÌM THẤY body ${k}`); process.exit(1); }
  body[k] = sec.contentMd;
}
await db.$disconnect();

// heading gần TRƯỚC offset — để đối chiếu § khai trong worklist
function sectionAt(txt, off) {
  const hs = [...txt.slice(0, off).matchAll(/^## (\d+\.\d+)[^\n]*$/gm)];
  return hs.length ? hs[hs.length - 1][1] : "intro";
}
function anchors(txt, s) {
  const idxs = [];
  let i = txt.indexOf(s);
  while (i !== -1) { idxs.push(i); i = txt.indexOf(s, i + 1); }
  return idxs;
}
const fmt = (n) => n.toLocaleString("en-US");

// ============ L1: anchor nguyên văn ============
console.log("======== L1 — ANCHOR NGUYÊN VĂN (trích từ worklist, mảnh dài nhất an toàn) ========");
const A = [
  // [ch, W, mảnh anchor]
  ["ch0", "W1", "REALM and FiD then demonstrated that retrieval augmentation"],
  ["ch0", "W2", "RETRO introduced the concept of retrieving and incorporating"],
  ["ch0", "W3", "Consider GraphRAG with Leiden community detection"],
  ["ch0", "W4", "STAR-RAG coordinates semantic and topological information"],
  ["ch0", "W5", "CommunityKG-RAG demonstrated that community structures"],
  ["ch0", "W6", "TagRAG attacks the fragment-level problem from the opposite"],
  ["ch0", "W7", "Think-on-Graph 2.0 goes further and lets the knowledge graph"],
  ["ch0", "W8", "TruthfulRAG exists for the problem the others assume away"],
  ["ch0", "W9", "StructuGraphRAG builds knowledge graphs directly informed by the"],
  ["ch0", "W10", "select their knowledge representation according to the task at hand"],
  ["ch0", "W11", "integrating multimodal knowledge graphs"],
  ["ch0", "W12", "maintain reusable memory states for future"],
  ["ch1", "W1a", "ask the language model to hallucinate a document"],
  ["ch1", "W1b", "generates a hypothetical document for a query"],
  ["ch1", "W5", "combining knowledge-graph and vector"],
  ["ch1", "W6", "decompose learning queries into components"],
  ["ch2", "2a-W1", "its entire mechanism fits in one line"],
  ["ch2", "2a-W6", "the De-TarDis database fuses off-target"],
  ["ch2", "2b-W1", "one vector per document"],
  ["ch2", "2b-W6", "MiniMax-Text-01 reaches 128K"],
  ["ch3", "3b-W5", "horizontal expansion balanced against"],
];
let pass1 = 0, fail1 = 0;
for (const [ch, w, s] of A) {
  const idxs = anchors(body[ch], s);
  const tag = idxs.length === 1 ? "PASS" : idxs.length === 0 ? "FAIL" : `AMBIG(${idxs.length}x)`;
  if (idxs.length === 1) pass1++; else fail1++;
  const sec = idxs.length ? idxs.map((i) => sectionAt(body[ch], i)).join("/") : "-";
  console.log(`${tag === "PASS" ? "OK " : tag}  ${ch} ${w.padEnd(7)} §${sec}  "${s.slice(0, 48)}${s.length > 48 ? "…" : ""}"`);
}
console.log(`→ L1: ${pass1}/${A.length} anchor duy nhất · ${fail1} lỗi`);

// ============ L2: cụm "anchor mờ" — đếm nhắc hệ + heading chứa ============
console.log("\n======== L2 — CỤM MỜ (worklist ghi 'tại cụm N nhắc'): đếm + heading để đối chiếu § ========");
const C = [
  // [ch, W, § khai trong worklist, từ khoá tìm]
  ["ch1", "W2", "2.4", ["rewriting", "rewrite", "knowledge-graph rewriting"]],
  ["ch1", "W3", "2.5", ["step-back", "step back", "abstraction"]],
  ["ch1", "W4", "2.6", ["decomposition", "sub-question", "sub-question"]],
  ["ch2", "2a-W2", "3.3", ["weighted", "fusion weights", "multiplier of trust"]],
  ["ch2", "2a-W3", "3.4", ["cross-modal", "modality"]],
  ["ch2", "2a-W4", "3.5", ["hybrid search determinants", "determinants"]],
  ["ch2", "2a-W5", "3.2", ["bandit", "non-stationary"]],
  ["ch2", "2a-W7", "3.3", ["mmRAG", "modality"]],
  ["ch2", "2b-W2", "3.7", ["late interaction", "maxsim", "ColBERT"]],
  ["ch2", "2b-W3", "3.8", ["RankGPT", "RankZephyr", "permutation"]],
  ["ch2", "2b-W4", "3.6", ["tag hierarchy", "TagRAG"]],
  ["ch2", "2b-W5", "3.8", ["schema-matching", "schema matching"]],
  ["ch3", "3a-W1", "4.2", ["PROPS", "Dense X", "proposition"]],
  ["ch3", "3a-W2", "4.2", ["document-level", "whole-document", "document level"]],
  ["ch3", "3a-W3", "4.4", ["late chunking", "embed-first"]],
  ["ch3", "3a-W4", "4.5", ["contextual retrieval", "contextual embedding", "49-67%"]],
  ["ch3", "3a-W5", "4.6", ["context-augmented", "venue"]],
  ["ch3", "3b-W1", "4.7", ["LongRAG", "hierarchical"]],
  ["ch3", "3b-W2", "4.7", ["MemoRAG"]],
  ["ch3", "3b-W3", "4.8", ["ColPali", "ColQwen", "page-as-evidence"]],
  ["ch3", "3b-W4", "4.2/4.9", ["manufacturing", "Document GraphRAG"]],
];
for (const [ch, w, secDecl, kws] of C) {
  const parts = [];
  for (const kw of kws) {
    const idxs = anchors(body[ch], kw);
    if (idxs.length) parts.push(`${kw}:${idxs.length}§${[...new Set(idxs.map((i) => sectionAt(body[ch], i)))].join("/")}`);
  }
  console.log(`${ch} ${w.padEnd(7)} khai §${secDecl}  ${parts.length ? parts.join(" · ") : "KHÔNG TÌM THẤY TỪ KHOÁ NÀO"}`);
}

// ============ L3: refs cited có thật + gần tên hệ? ============
console.log("\n======== L3 — REFS CITED ([n] gần tên hệ ±400) ========");
const R = [
  ["ch0", "CommunityKG-RAG", [5]],
  ["ch0", "STAR-RAG", [6]],
  ["ch0", "TagRAG", [10]],
  ["ch0", "TruthfulRAG", [13]],
  ["ch0", "mKG-RAG", [15]],
  ["ch0", "MemOnce", [23]],
  ["ch1", "HybridRAG", [43]],
  ["ch1", "CobbleAI", [22]],
  ["ch2", "RRF/TREC", [56]],
  ["ch2", "clinical sparse-dense", [57]],
  ["ch2", "De-TarDis", [59]],
  ["ch2", "bandit", [81]],
  ["ch2", "mmRAG", [18]],
  ["ch2", "RankGPT", [3, 78]],
  ["ch2", "schema-matching", [79]],
  ["ch3", "Document GraphRAG", [74]],
  ["ch3", "HiVe-Mem", [76]],
];
for (const [ch, sys, nums] of R) {
  const out = [];
  for (const n of nums) {
    const re = new RegExp(`\\[${n}(?:, \\d+)*\\]|(?:\\d+, )?${n}(?:, \\d+)*`.replace(String(n), String(n)), "");
    // đơn giản: tìm mọi nhóm trích chứa n
    const groups = [...body[ch].matchAll(/\[(\d+(?:, \d+)+|\d+)\]/g)]
      .filter((m) => m[1].split(", ").map(Number).includes(n));
    if (!groups.length) { out.push(`[${n}] KHÔNG có trong body ${ch}`); continue; }
    const nearName = groups.some((m) => {
      const off = m.index;
      const around = body[ch].slice(Math.max(0, off - 400), off + 400);
      return around.toLowerCase().includes(sys.toLowerCase().split("/")[0].split(" ")[0].toLowerCase());
    });
    out.push(`[${n}] ${groups.length} lần ${nearName ? "gần tên" : "xa tên"}`);
  }
  console.log(`${ch} ${sys.padEnd(20)} ${out.join(" · ")}`);
}

// ============ ước từ: cộng theo worklist vs band report ============
console.log("\n======== ƯỚC TỪ — tổng mid từng worklist vs band khai ========");
const B = [
  ["ch0", "530-610", [150, 45, 60, 40, 40, 30, 25, 55, 50, 40, 35, 35]],
  ["ch1", "545-645", [230, 90, 130, 140, 25, 30]],
  ["ch2a", "540-660", [180, 120, 80, 70, 40, 25, 25]],
  ["ch2b", "490-620", [120, 150, 130, 35, 25, 30]],
  ["ch3a", "405-465", [140, 60, 70, 90, 45]],
  ["ch3b", "330-375", [90, 70, 120, 25, 25]],
];
let totMid = 0, totMin = 0, totMax = 0;
for (const [name, band, ws] of B) {
  const mid = ws.reduce((a, b) => a + b, 0);
  const [mn, mx] = band.split("-").map(Number);
  totMid += mid; totMin += mn; totMax += mx;
  const inb = mid >= mn && mid <= mx;
  console.log(`${name}: ước mid ${mid} (band khai ${band}) ${inb ? "trong band" : " NGOÀI band"}`);
}
console.log(`TỔNG: ước mid ${fmt(totMid)} · band cộng dồn ${fmt(totMin)}-${fmt(totMax)} · report ghi 2.860-3.875`);
