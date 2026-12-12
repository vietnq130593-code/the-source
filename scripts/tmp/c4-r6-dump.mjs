// ĐỢT 6 CH4 (12/12/2026) — dump body ch4 hiện tại (sau đợt 5, 7.289 từ) + tách 6 bài gốc cụm B
// (bài 0 Context-Augmented Embeddings 1.768 · bài 2 Late Chunking 1.188 · bài 3 ColPali/ColQwen 1.696
//  · bài 4 Contextual Retrieval 1.573 · bài 5 LongRAG/MemoRAG 1.948 · bài 7 Segmentation 1.829)
// ra tệp riêng để soạn bản giãn nở §4.4–§4.9.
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) {
  console.error("DATABASE_URL trong .env không phải postgresql:// — dừng");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";

const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r6-body.md", bodySec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log("body hiện tại:", wc(bodySec.contentMd), "từ |", citeCount(bodySec.contentMd), "lần dẫn nguồn");

// đo từng mục body
const headRe = /^## 4\.(\d) .+$/gm;
const heads = [...bodySec.contentMd.matchAll(/^## 4\.(\d) .+$/gm)].map((m) => ({ n: m[1], idx: m.index }));
for (let i = 0; i < heads.length; i++) {
  const end = i + 1 < heads.length ? heads[i + 1].idx : bodySec.contentMd.length;
  const seg = bodySec.contentMd.slice(heads[i].idx, end);
  console.log(`  §4.${heads[i].n}: ${wc(seg)} từ`);
}
const intro = bodySec.contentMd.slice(0, heads[0].idx);
console.log(`  intro: ${wc(intro)} từ`);

const arts = await db.article.findMany({
  where: { chapterId: CH4, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
});
const pick = [
  { re: /Context-Augmented Embeddings/i, out: "c4-r6-b0-context-augmented.md" },
  { re: /Late Chunking/i, out: "c4-r6-b2-late-chunking.md" },
  { re: /ColPali|ColQwen/i, out: "c4-r6-b3-colpali.md" },
  { re: /Contextual Retrieval/i, out: "c4-r6-b4-contextual-retrieval.md" },
  { re: /LongRAG|MemoRAG/i, out: "c4-r6-b5-longrag-memorag.md" },
  { re: /Document Segmentation|Segmentation Strateg/i, out: "c4-r6-b7-segmentation.md" },
];
for (const a of arts) {
  console.log(`BÀI order=${a.chapterOrder} · ${wc(a.contentMd)} từ · ${a.title.slice(0, 70)}`);
  for (const p of pick) {
    if (p.re.test(a.title)) {
      fs.writeFileSync(`/home/z/my-project/the-source/scripts/tmp/${p.out}`, a.contentMd);
      console.log(`   → tách ra ${p.out}`);
    }
  }
}
await db.$disconnect();
