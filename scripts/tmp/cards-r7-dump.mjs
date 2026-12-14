// PHASE 7 BƯỚC 1 — DUMP TOÀN BỘ TRẠNG THÁI DB HIỆN TẠI (13/12/2026, CHỈ ĐỌC):
// - 4 body chương đã biên tập (ch0-ch3) → cards-r7-body-ch{n}.md (so sánh gap-scan trước/sau)
// - references + appendix + preface → cards-r7-{references,appendix,preface}.md
// - outline chương + số từ + heading mục từng chương (bằng chứng "không hệ nào tụt")
// KHÔNG ghi DB. Sau này nếu cần vá (7-3/7-4) sẽ dùng script riêng có guard + backup.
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
const TMP = "/home/z/my-project/scripts/tmp";
const wc = (s) => (s.match(/\S+/g) || []).length;

const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true, order: true } });
console.log("OUTLINE TOÀN SÁCH:");
const edited = [];
for (const ch of chapters) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${ch.id}` } } });
  const has = !!sec?.contentMd;
  console.log(`  #${ch.order} ${ch.title} → ${has ? wc(sec.contentMd) + " từ" : "CHƯA BIÊN TẬP"}`);
  if (has) edited.push({ n: ch.order, id: ch.id, title: ch.title, body: sec.contentMd });
}

// 4 chương biên tập = order 0..3
for (const ch of edited.filter((c) => c.n <= 3)) {
  fs.writeFileSync(`${TMP}/cards-r7-body-ch${ch.n}.md`, ch.body);
  const heads = [...ch.body.matchAll(/^## .+$/gm)].map((m) => m[0]);
  console.log(`\nch${ch.n} "${ch.title}": ${wc(ch.body)} từ, ${heads.length} mục — dump cards-r7-body-ch${ch.n}.md`);
  for (const h of heads) console.log(`   ${h}`);
}

for (const key of ["references", "appendix", "preface"]) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } });
  if (sec?.contentMd) {
    fs.writeFileSync(`${TMP}/cards-r7-${key}.md`, sec.contentMd);
    console.log(`${key}: ${wc(sec.contentMd)} từ — dump cards-r7-${key}.md`);
  }
}
await db.$disconnect();
console.log("\nDUMP XONG (chỉ đọc — DB không đụng).");
