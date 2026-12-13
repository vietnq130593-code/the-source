// PHASE 2 CH1 (13/12/2026) — ROLLBACK: trả body:ch1 về backup trước ghi (cards-r2-body-backup.md).
// Khuôn cards-r1-restore.mjs. Chạy khi cần hoàn tác Phase 2.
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql:// — dừng"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH1 = "a558759c-d86b-44e0-88d2-3e1d21184537";
const TMP = "/home/z/my-project/the-source/scripts/tmp";

const backup = fs.readFileSync(`${TMP}/cards-r2-body-backup.md`, "utf-8");
const cur = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } } });
if (!cur) { console.error("KHÔNG TÌM THẤY body:ch1"); process.exit(1); }
if (cur.contentMd === backup) { console.log("Body đã bằng backup — không cần rollback."); await db.$disconnect(); process.exit(0); }
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } }, data: { contentMd: backup } });
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } } });
const wc = (s) => (s.match(/\S+/g) || []).length;
console.log(`ROLLBACK XONG: body:ch1 = ${wc(after.contentMd)} từ (bằng backup: ${after.contentMd === backup ? "ĐÚNG" : "LỆCH!"})`);
await db.$disconnect();
