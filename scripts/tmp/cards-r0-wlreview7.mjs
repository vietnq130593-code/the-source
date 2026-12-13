// PHASE 0 REVIEW (lớp 9) — ctx LongRAG/MemoRAG §4.7 + kiểm duyệt mảnh cuối.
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
const CH = { ch2: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch3: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555" };
const body = {};
for (const [k, id] of Object.entries(CH)) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  body[k] = sec.contentMd;
}
await db.$disconnect();
const uniq = (t, s) => `${t.split(s).length - 1}x`;
const ctx = (t, s, pre = 120, post = 300) => {
  const i = t.indexOf(s);
  return i === -1 ? "KHÔNG TÌM THẤY" : t.slice(Math.max(0, i - pre), i + s.length + post).replace(/\n+/g, " ⏎ ");
};
console.log("== LongRAG trong §4.7 ==");
let i = -1;
while ((i = body.ch3.indexOf("LongRAG", i + 1)) !== -1) console.log(`@${i}: ${body.ch3.slice(Math.max(0, i - 100), i + 200).replace(/\n+/g, " ⏎ ")}`);
console.log("\n== MemoRAG trong §4.7 ==");
i = -1;
while ((i = body.ch3.indexOf("MemoRAG", i + 1)) !== -1) console.log(`@${i}: ${body.ch3.slice(Math.max(0, i - 100), i + 200).replace(/\n+/g, " ⏎ ")}`);
console.log("\n== kiểm duyệt mảnh cuối ==");
for (const [ch, s] of [
  ["ch3", "The repair adds three axes to the vector"],
  ["ch2", "Everything above assumed the streams were all text"],
  ["ch2", "hybrid systems inherit and can amplify the biases of both streams"],
  ["ch3", "long-context architectures that retrieve lectures rather than fragments"],
  ["ch3", "the memory layer"],
  ["ch3", "hierarchical reading"],
]) console.log(`${ch} "${s.slice(0, 58)}" → ${uniq(body[ch], s)}`);
