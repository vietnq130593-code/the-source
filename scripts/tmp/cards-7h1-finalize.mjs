// ĐỢT 7H-1 CH1 (13/12/2026) — ghi body ch1 (2 chèn H1/H2) vào DB theo cards-7h1-draft.md.
// Guard idempotent: chỉ ghi khi body hiện tại == backup cards-7h1-body-backup.md;
// nếu đã ghi (draft == hiện tại) thì bỏ qua. Chỉ body:CH2 — không đụng gì khác.
// Rollback: cards-7h1-restore.mjs (đọc backup ghi lại).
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
const KEY = `body:${CH1}`;

const draft = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h1-draft.md", "utf-8");
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h1-body-backup.md", "utf-8");
const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: KEY } } });
if (!sec) { console.error("KHÔNG TÌM THẤY section body:CH2 (ch1)"); process.exit(1); }

const wc = (s) => (s.match(/\S+/g) || []).length;
if (sec.contentMd === draft) {
  console.log(`= ĐÃ GHI SẴN (idempotent) — body ch1 hiện ${wc(sec.contentMd)} từ. Không ghi lại.`);
} else if (sec.contentMd !== backup) {
  console.error("✗ BODY HIỆN TẠI KHÁC BACKUP — có ai đụng body ch1 từ lúc dump. DỪNG, kiểm tra thủ công.");
  console.error(`  hiện tại: ${wc(sec.contentMd)} từ | backup: ${wc(backup)} từ | draft: ${wc(draft)} từ`);
  process.exit(1);
} else {
  // guard format: 9 mục 2.1-2.9 + trích không vượt [96] + không ký tự Việt/CJK
  const secs = [...draft.matchAll(/^## 2\.(\d) /gm)].map((m) => +m[1]);
  if (secs.join("") !== "123456789") { console.error("✗ draft thiếu 9 mục 2.1-2.9:", secs.join(",")); process.exit(1); }
  const cites = [...draft.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
  const over = [...new Set(cites)].filter((n) => n > 96);
  if (over.length) { console.error("✗ draft trích vượt [96]:", over.join(",")); process.exit(1); }
  const bad = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/);
  if (bad) { console.error("✗ draft có ký tự Việt/CJK:", bad[0]); process.exit(1); }
  await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: KEY } }, data: { contentMd: draft } });
  console.log(`✓ ĐÃ GHI DB body:CH2 (ch1) — ${wc(backup)} → ${wc(draft)} từ (+${wc(draft) - wc(backup)})`);
  console.log(`  trích dẫn draft: ${cites.length} lần dẫn, ${new Set(cites).size} nguồn duy nhất (không vượt [96])`);
}
await db.$disconnect();
