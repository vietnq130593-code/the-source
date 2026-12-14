// PHASE 6 CH3B — ROLLBACK: khôi phục body ch3 từ cards-r6-body-backup.md (nếu cần).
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
const CH3 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const TMP = "/home/z/my-project/scripts/tmp";
const backup = fs.readFileSync(`${TMP}/cards-r6-body-backup.md`, "utf-8");
const wc = (s) => (s.match(/\S+/g) || []).length;
const cur = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH3}` } } });
if (cur && cur.contentMd === backup) {
  console.log(`Body đã = backup (${wc(cur.contentMd)} từ) — không cần rollback.`);
} else {
  await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH3}` } }, data: { contentMd: backup } });
  console.log(`ĐÃ ROLLBACK body:ch3 về backup = ${wc(backup)} từ.`);
}
await db.$disconnect();
