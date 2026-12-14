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
const CH = { ch0: "e34477c1-4c33-474f-83f1-84854b8bf911", ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch3: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch5: "39d8dddf-f073-44fd-b44a-804384e22be1" };

// 1. heading body 4 chương cũ (chuẩn giọng tên mục)
console.log("════ HEADING BODY CÁC CHƯƠNG CŨ ════");
for (const [k, id] of Object.entries(CH)) {
  if (k === "ch5") continue;
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  const hs = [...(sec?.contentMd || "").matchAll(/^## .*$/gm)].map((m) => m[0].replace(/^## /, ""));
  console.log(`\n${k.toUpperCase()} (${hs.length} mục):`);
  for (const h of hs) console.log("  " + h);
}

// 2. đếm mục References mỗi bài ch5 + đếm trích dẫn trong body cũ trỏ [n] ch5-sẽ-dùng
console.log("\n════ SỐ MỤC REFERENCES TRONG 11 BÀI GỐC CH5 ════");
const arts = await db.article.findMany({
  where: { chapterId: CH.ch5, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
});
let totalRefs = 0;
for (const a of arts) {
  const md = a.contentMd || "";
  const m = md.match(/^## References\s*$(.*)$/ms);
  const refText = m ? m[1] : "";
  const items = refText.split(/\n(?=\[?\d+[.\]]|\- )/).filter((x) => x.trim().length > 30).length;
  totalRefs += items;
  console.log(`  ${a.title.slice(0, 58)}: ${items} mục refs`);
}
console.log(`  TỔNG: ${totalRefs} lượt trích — trùng lặp sẽ gộp khi dồn số`);
await db.$disconnect();
