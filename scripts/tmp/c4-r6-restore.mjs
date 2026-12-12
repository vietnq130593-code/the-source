// ĐỢT 6 CH4 — ROLLBACK: ghi lại body cũ từ c4-r6-body-backup.md (chỉ chạy khi cần)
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
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r6-body-backup.md", "utf-8");
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } },
  data: { contentMd: backup },
});
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
console.log("ROLLBACK xong — body:", (after.contentMd.match(/\S+/g) || []).length, "từ");
await db.$disconnect();
