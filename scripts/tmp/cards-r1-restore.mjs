// PHASE 1 CH0 — ROLLBACK: ghi lại backup body ch0 vào DB (đường rollback nếu TB yêu cầu).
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
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-r1-body-backup.md", "utf-8");
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH0}` } }, data: { contentMd: backup } });
const wc = (s) => (s.match(/\S+/g) || []).length;
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH0}` } } });
console.log(`ROLLBACK XONG: body:ch0 = ${wc(after.contentMd)} từ (đúng bằng backup: ${after.contentMd === backup ? "KHỚP" : "LỆCH!"})`);
await db.$disconnect();
