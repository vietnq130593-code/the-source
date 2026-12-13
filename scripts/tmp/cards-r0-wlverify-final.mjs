// PHASE 0 REVIEW — VERIFY FINAL sau khi vá 6 worklist (13/12/2026).
// Mọi anchor được liệt kê trong worklist (cũ + mới hoá) phải match đúng 1 lần trong body
// chương tương ứng. CHỈ ĐỌC — không ghi DB, không đụng body.
import fs from "node:fs";
const { createRequire } = await import("module");
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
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
function sectionAt(txt, off) {
  const hs = [...txt.slice(0, off).matchAll(/^## (\d+\.\d+)[^\n]*$/gm)];
  return hs.length ? hs[hs.length - 1][1] : "intro";
}

// Danh sách đầy đủ anchor sau vá — [ch, W, mảnh, § khai]
const A = [
  // ===== Phase 1 ch0 (12) =====
  ["ch0", "W1", "REALM and FiD then demonstrated that retrieval augmentation", "1.2"],
  ["ch0", "W2", "RETRO introduced the concept of retrieving and incorporating", "1.2"],
  ["ch0", "W3", "Consider GraphRAG with Leiden community detection", "1.5"],
  ["ch0", "W4", "STAR-RAG coordinates semantic and topological information", "1.3"],
  ["ch0", "W5", "CommunityKG-RAG demonstrated that community structures", "1.3"],
  ["ch0", "W6", "TagRAG attacks the fragment-level problem from the opposite", "1.4"],
  ["ch0", "W7", "Think-on-Graph 2.0 goes further and lets the knowledge graph", "1.4"],
  ["ch0", "W8", "TruthfulRAG exists for the problem the others assume away", "1.4"],
  ["ch0", "W9", "StructuGraphRAG builds knowledge graphs directly informed by the", "1.4"],
  ["ch0", "W10", "select their knowledge representation according to the task at hand", "1.5"],
  ["ch0", "W11", "integrating multimodal knowledge graphs", "1.5"],
  ["ch0", "W12", "maintain reusable memory states for future", "1.6"],
  // ===== Phase 2 ch1 (6) =====
  ["ch1", "W1", "ask the language model to hallucinate a document", "2.2"],
  ["ch1", "W1b", "generates a hypothetical document for a query", "2.2"],
  ["ch1", "W2", "The second move repairs a different defect", "2.4"],
  ["ch1", "W3", "The effect aligns query representations with knowledge structures", "2.5"],
  ["ch1", "W4", "Decomposition breaks the compound question into sub-questions", "2.6"],
  ["ch1", "W5", "combining knowledge-graph and vector", "2.6"],
  ["ch1", "W6", "decompose learning queries into components", "2.6"],
  // ===== Phase 3 ch2a (7) =====
  ["ch2", "W1", "its entire mechanism fits in one line", "3.2"],
  ["ch2", "W2", "multiplier of trust", "3.3"],
  ["ch2", "W3", "Everything above assumed the streams were all text", "3.4"],
  ["ch2", "W4", "hybrid systems inherit and can amplify the biases of both streams", "3.5"],
  ["ch2", "W5", "treats the choice of where to draw evidence as an exploration problem", "3.2"],
  ["ch2", "W6", "the De-TarDis database fuses off-target", "3.2"],
  ["ch2", "W7", "score retrieval per modality and per source type", "3.3"],
  // ===== Phase 4 ch2b (6) =====
  ["ch2", "W1", "one vector per document", "3.7"],
  ["ch2", "W2", "defer the interaction to query time via a maxsim operation", "3.7"],
  ["ch2", "W3", "cutting the per-query inference the generalist pays", "3.8"],
  ["ch2", "W4", "so retrieval can travel through the hierarchy", "3.6"],
  ["ch2", "W5", "Schema matching is the cleanest illustration", "3.8"],
  ["ch2", "W6", "MiniMax-Text-01 reaches 128K", "3.8"],
  // ===== Phase 5 ch3a (5) =====
  ["ch3", "W1", "the paradigm's cleanest expression", "4.2"],
  ["ch3", "W2", "At the coarse end, document-level retrieval preserves", "4.2"],
  ["ch3", "W3", "Late chunking inverts the order", "4.4"],
  ["ch3", "W4", "fall by 49-67%, measured on benchmark tests", "4.5"],
  ["ch3", "W5", "The repair adds three axes to the vector", "4.6"],
  // ===== Phase 6 ch3b (5) =====
  ["ch3", "W1", "small chunks serve as indices into longer", "4.7"],
  ["ch3", "W2", "records kept as retrievable prompts", "4.7"],
  ["ch3", "W3", "page-as-evidence", "4.8"],
  ["ch3", "W4", "lifted complex technical queries 22% over standard document retrieval", "4.2"],
  ["ch3", "W5", "horizontal expansion balanced against", "4.9"],
];

let ok = 0, bad = 0, secMismatch = 0;
for (const [ch, w, s, secDecl] of A) {
  const t = body[ch];
  const idxs = [];
  let i = t.indexOf(s);
  while (i !== -1) { idxs.push(i); i = t.indexOf(s, i + 1); }
  const sec = idxs.length ? sectionAt(t, idxs[0]) : "-";
  let flag = "OK ";
  if (idxs.length !== 1) { flag = idxs.length === 0 ? "FAIL" : `AMBIG(${idxs.length})`; bad++; }
  else {
    ok++;
    if (secDecl && sec !== secDecl) { flag = "SECMISMATCH"; secMismatch++; }
  }
  console.log(`${flag}  ${ch} ${w.padEnd(4)} §${sec}(khai ${secDecl})  "${s.slice(0, 44)}${s.length > 44 ? "…" : ""}"`);
}
console.log(`\n→ VERIFY FINAL: ${ok}/${A.length} anchor duy nhất · ${bad} lỗi match · ${secMismatch} lệch khai §`);

// BM25 trong §3.5 (con số bị xóa ở ch2a-W4 — kiểm tra cụm preprocessing vẫn còn ngữ cảnh BM25)
const b35 = [...body.ch2.matchAll(/BM25/g)].filter((m) => sectionAt(body.ch2, m.index) === "3.5").length;
console.log(`BM25 trong §3.5 (ngữ cảnh hybrid determinants): ${b35} nhắc`);
