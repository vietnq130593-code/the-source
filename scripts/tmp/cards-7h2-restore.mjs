// ĐỢT 7H-2 CH2 — rollback: ghi lại backup cards-7h2-body-backup.md vào body:CH3 (ch2).
// Chạy chỉ khi cần thu hồi: node scripts/tmp/cards-7h2-restore.mjs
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
const CH2 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h2-body-backup.md", "utf-8");
const wc = (s) => (s.match(/\S+/g) || []).length;
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH2}` } }, data: { contentMd: backup } });
console.log(`✓ ĐÃ ROLLBACK body:CH3 (ch2) về backup ${wc(backup)} từ.`);
await db.$disconnect();
