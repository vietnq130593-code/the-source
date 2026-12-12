// ĐỢT 5 CH4 (12/12/2026) — dump body ch4 hiện tại (sau vá đợt 4) + tách 3 bài gốc cụm A
// (bài 1 Retrieval Units 6.846 · bài 8 Chunk vs Source-Level 3.095 · bài 6 Proposition 1.491)
// ra tệp riêng để soạn bản giãn nở §4.1–§4.3.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
// tự parse .env — sandbox có DATABASE_URL=file:... đè sẵn, --env-file không ghi đè được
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
writeFileSyncTxt("/home/z/my-project/the-source/scripts/tmp/c4-r5-body.md", bodySec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log("body hiện tại:", wc(bodySec.contentMd), "từ |", citeCount(bodySec.contentMd), "lần dẫn nguồn");

const arts = await db.article.findMany({
  where: { chapterId: CH4, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
});
const pick = [
  { re: /Retrieval Units in RAG Systems/i, out: "c4-r5-a1-retrieval-units.md" },
  { re: /Chunk-Based vs\.? Source-Level/i, out: "c4-r5-a8-chunk-source.md" },
  { re: /Proposition-Level/i, out: "c4-r5-a6-proposition.md" },
];
for (const a of arts) {
  console.log(`BÀI ${a.chapterOrder} · ${wc(a.contentMd)} từ · ${a.title.slice(0, 70)}`);
  for (const p of pick) {
    if (p.re.test(a.title)) {
      writeFileSyncTxt(`/home/z/my-project/the-source/scripts/tmp/${p.out}`, a.contentMd);
      console.log(`   → tách ra ${p.out}`);
    }
  }
}
await db.$disconnect();

function writeFileSyncTxt(path, txt) {
  const fs = require("node:fs");
  fs.writeFileSync(path, txt);
}
