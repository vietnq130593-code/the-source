// ĐỢT 11 CH6 (18/12/2026) — ROLLBACK cho vá lặp shingle (c6-r10-patch.mjs).
// Chạy script này NẾU cần hoàn lại body trước vá: phục hồi từ
// c6-r10-backups/body-before-patch.md (20.438 từ). Khuôn c6-r9-finalize rollback.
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const TMP = "/home/z/my-project/scripts/tmp";
const backup = fs.readFileSync(`${TMP}/c6-r10-backups/body-before-patch.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } }, data: { contentMd: backup } });
const after = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } })).contentMd;
console.log(after === backup ? `✓ ROLLBACK XONG — body:ch6 về ${wc(after)} từ (pre-patch)` : "★ ROLLBACK LỆCH — soi tay");
fs.writeFileSync(`${TMP}/c6-r10-body-dump.md`, after);
await db.$disconnect();
