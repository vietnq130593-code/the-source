// PHASE 4 CH2B (13/12/2026) — ROLLBACK: trả body:ch2 về backup trước ghi (cards-r4-body-backup.md).
// Khuôn cards-r2-restore.mjs. Chạy khi cần hoàn tác Phase 4.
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql:// — dừng"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH2 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";
const TMP = "/home/z/my-project/scripts/tmp";

const backup = fs.readFileSync(`${TMP}/cards-r4-body-backup.md`, "utf-8");
const cur = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH2}` } } });
if (!cur) { console.error("KHÔNG TÌM THẤY body:ch2"); process.exit(1); }
if (cur.contentMd === backup) { console.log("Body đã bằng backup — không cần rollback."); await db.$disconnect(); process.exit(0); }
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH2}` } }, data: { contentMd: backup } });
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH2}` } } });
const wc = (s) => (s.match(/\S+/g) || []).length;
console.log(`ROLLBACK XONG: body:ch2 = ${wc(after.contentMd)} từ (bằng backup: ${after.contentMd === backup ? "ĐÚNG" : "LỆCH!"})`);
await db.$disconnect();
