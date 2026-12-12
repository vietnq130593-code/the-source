// ĐỢT 8 CH3 (12/12/2026) — dump body ch3 hiện tại + backup trước ghi, theo kế hoạch
// c3-term-plan.md (TB duyệt). Chỉ body:CH3 — References/Appendix KHÔNG đụng đợt này.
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
const CH3 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH3}` } } });
if (!sec) { console.error("KHÔNG TÌM THẤY body:CH3"); process.exit(1); }
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/c3-r8-body.md", sec.contentMd);
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/c3-r8-body-backup.md", sec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log("body ch3 (backup đã ghi):", wc(sec.contentMd), "từ |", citeCount(sec.contentMd), "lần dẫn nguồn");
const heads = [...sec.contentMd.matchAll(/^## 3\.(\d) .+$/gm)].map((m) => ({ n: m[1], idx: m.index }));
for (let i = 0; i < heads.length; i++) {
  const end = i + 1 < heads.length ? heads[i + 1].idx : sec.contentMd.length;
  console.log(`  §3.${heads[i].n}: ${wc(sec.contentMd.slice(heads[i].idx, end))} từ`);
}
console.log("intro:", wc(sec.contentMd.slice(0, heads[0].idx)), "từ");
await db.$disconnect();
