// B. RÀ TRONG 7 BÀI GỐC — trích ngữ cảnh thuật ngữ trong bài gốc (chất liệu khôi phục)
// + C. kiểm STAR-RAG/mmRAG có được giải thích ở chương khác không (ch1/ch2/ch4 body)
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
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";

const arts = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c3-bodies.txt", "utf-8");

// B — ngữ cảnh bài gốc cho các thuật ngữ mỏng
const terms = [
  ["RankGPT", /rankgpt/gi],
  ["RankZephyr", /rankzephyr/gi],
  ["RankLLaMA", /rank ?llama/gi],
  ["mmRAG", /mmrag/gi],
  ["TagRAG", /tagrag/gi],
  ["ToR-RAG", /tor-?\s?rag/gi],
  ["CommunityKG-RAG", /community ?kg-?\s?rag/gi],
  ["MSMARCO", /ms ?marco/gi],
  ["Natural Questions", /natural questions/gi],
  ["hierarchical", /hierarchical/gi],
  ["cross-document", /cross-?document/gi],
  ["attention", /attention\w*/gi],
  ["bi-encoder", /bi-?encoder\w*/gi],
  ["sparse retrieval", /sparse retriev\w*/gi],
  ["dense retrieval", /dense retriev\w*/gi],
  ["self-improvement", /self-?improv\w*/gi],
  ["standardised evaluation", /standardi[sz]ed evaluation/gi],
  ["schema", /schema\w*/gi],
];
console.log("===================================================================");
console.log("B. NGỮ CẢNH TRONG 7 BÀI GỐC (chất liệu khôi phục)");
console.log("===================================================================");
function sentencesOf(text) {
  const out = [];
  const re = /[^.\n]+[.]/g;
  let m;
  while ((m = re.exec(text))) out.push({ s: m[0].trim().replace(/\s+/g, " "), i: m.index });
  return out;
}
const artSents = sentencesOf(arts);
for (const [name, re] of terms) {
  const marks = [];
  let m;
  while ((m = re.exec(arts))) marks.push(m.index);
  console.log(`\n■ ${name} — ${marks.length} lần trong bài gốc:`);
  const shown = new Set();
  for (const pos of marks) {
    const sent = artSents.find((x) => pos >= x.i && pos < x.i + x.s.length + 5);
    if (!sent || shown.has(sent.i)) continue;
    shown.add(sent.i);
    if (shown.size > 4) break;
    console.log(`   … ${sent.s.slice(0, 280)}`);
  }
}

// C — STAR-RAG + các thuật ngữ có mặt ở chương khác?
console.log("\n===================================================================");
console.log("C. STAR-RAG / KG-Anchored / ToR-RAG Ở CHƯƠNG KHÁC (ch1, ch2, ch4)");
console.log("===================================================================");
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true } });
const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
for (const probe of [/star-?\s?rag/gi, /kg-anchored/gi, /tor-?\s?rag/gi, /tagrag/gi, /mmrag/gi]) {
  probe.lastIndex = 0;
  console.log(`\n■ /${probe.source}/i:`);
  for (const ch of chapters) {
    const b = byKey[`body:${ch.id}`] ?? "";
    const n = (b.match(probe) || []).length;
    if (n) {
      probe.lastIndex = 0;
      const pos = b.search(probe);
      probe.lastIndex = 0;
      const ctx = b.slice(Math.max(0, pos - 60), pos + 200).replace(/\s+/g, " ");
      console.log(`   ch"${ch.title.slice(0, 30)}": ${n} lần → … ${ctx}…`);
    }
  }
}
await db.$disconnect();
