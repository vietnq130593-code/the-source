// TB PHẢN HỒI CH3 (12/12/2026) — rà 25 thuật ngữ "được nhắc nhưng không/khó giải thích":
// 1) đếm lần nhắc trong body ch3 (DB) + trích câu chứa thuật ngữ
// 2) đếm lần nhắc + ngữ cảnh trong 7 BÀI GỐC (c3-bodies.txt) — xem chất liệu gốc còn gì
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH3 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";

const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH3}` } } });
const body = bodySec.contentMd;
const arts = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c3-bodies.txt", "utf-8");

const TERMS = [
  ["STAR-RAG", /star-?\s?rag/gi],
  ["mmRAG", /mmrag/gi],
  ["sparse retrieval", /sparse retriev\w*/gi],
  ["dense retrieval", /dense retriev\w*/gi],
  ["fusion weights", /fusion weight\w*/gi],
  ["dense stream", /dense stream/gi],
  ["exact matching", /exact match\w*/gi],
  ["sparse stream", /sparse stream/gi],
  ["bi-encoder", /bi-?encoder\w*/gi],
  ["hierarchical (variant)", /hierarchical/gi],
  ["cross-document (variant)", /cross-?document/gi],
  ["attention mechanism", /attention\w*/gi],
  ["TagRAG", /tagrag/gi],
  ["ToR-RAG", /tor-?\s?rag/gi],
  ["cross-encoder", /cross-?encoder\w*/gi],
  ["MSMARCO", /ms ?marco/gi],
  ["Natural Questions", /natural questions/gi],
  ["CommunityKG-RAG", /community ?kg-?\s?rag/gi],
  ["RankGPT", /rankgpt/gi],
  ["RankZephyr", /rankzephyr/gi],
  ["RankLLaMA", /rank ?llama/gi],
  ["schema-matching", /schema[- ]?match\w*/gi],
  ["temporal weighting", /temporal weight\w*/gi],
  ["active probing", /active probing/gi],
  ["self-improvement", /self-?improv\w*/gi],
  ["standardised evaluation", /standardi[sz]ed evaluation/gi],
];

function sentences(text) {
  // tách thô theo câu, giữ chỉ mục gốc để tìm câu chứa match
  const out = [];
  const re = /[^.\n]+[.]/g;
  let m;
  while ((m = re.exec(text))) out.push({ s: m[0].trim(), i: m.index });
  return out;
}
const bodySents = sentences(body);

console.log("===================================================================");
console.log("A. RÀ TRONG BODY CHƯƠNG 3 (đã biên tập, 8.133 từ)");
console.log("===================================================================");
for (const [name, re] of TERMS) {
  const count = (body.match(re) || []).length;
  const artsCount = (arts.match(re) || []).length;
  re.lastIndex = 0;
  const marks = [];
  let m;
  while ((m = re.exec(body))) marks.push(m.index);
  console.log(`\n■ ${name} — body: ${count} lần | bài gốc: ${artsCount} lần`);
  if (count > 0) {
    // in tối đa 3 câu chứa thuật ngữ (mỗi câu cắt 220 ký tự quanh vị trí)
    const shown = new Set();
    for (const pos of marks) {
      const sent = bodySents.find((x) => pos >= x.i && pos < x.i + x.s.length + 5);
      if (!sent || shown.has(sent.i)) continue;
      shown.add(sent.i);
      if (shown.size > 3) break;
      console.log(`   … ${sent.s.slice(0, 300).replace(/\s+/g, " ")}`);
    }
    if (shown.size === 0) console.log("   (trong cùng 1 câu gộp nhóm — xem语境)");
  }
}
await db.$disconnect();
