// PHASE 7 VÁ LẶP — ROLLBACK (chỉ dùng khi verify sau vá fail):
// ghi lại cards-r7-ch2-before-vaplap.md (snapshot ngay trước vá) vào body ch2.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const TMP = "/home/z/my-project/scripts/tmp";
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
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true } });
const ch2Id = chapters.find((c) => c.order === 2).id;
const backup = fs.readFileSync(`${TMP}/cards-r7-ch2-before-vaplap.md`, "utf-8");
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${ch2Id}` } }, data: { contentMd: backup } });
const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${ch2Id}` } } });
console.log(sec.contentMd === backup ? "ROLLBACK XONG — body ch2 == snapshot trước vá." : "ROLLBACK LỆCH — kiểm tra tay!");
await db.$disconnect();
