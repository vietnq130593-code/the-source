// ĐỢT 7H-1 CH1 (13/12/2026) — dump body ch1 Query Transformation + backup trước ghi,
// theo cards-7sys-plan.md mục 5.1 (TB duyệt "Duyệt, bạn có thể triển khai").
// Chỉ body:CH2 (chương #1 sách) — không đụng gì khác. Đọc-only.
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

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } } });
if (!sec) { console.error("KHÔNG TÌM THẤY body:CH2 (ch1 Query Transformation)"); process.exit(1); }
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h1-body.md", sec.contentMd);
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h1-body-backup.md", sec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log("body ch1 (backup đã ghi):", wc(sec.contentMd), "từ |", citeCount(sec.contentMd), "lần dẫn nguồn");
const heads = [...sec.contentMd.matchAll(/^## 2\.(\d) .+$/gm)].map((m) => ({ n: m[1], idx: m.index }));
for (let i = 0; i < heads.length; i++) {
  const end = i + 1 < heads.length ? heads[i + 1].idx : sec.contentMd.length;
  console.log(`  §2.${heads[i].n}: ${wc(sec.contentMd.slice(heads[i].idx, end))} từ`);
}
console.log("intro:", wc(sec.contentMd.slice(0, heads[0].idx)), "từ");
// kiểm tra 2 anchor H1/H2 hiện diện đúng 1 lần
for (const [id, a] of [["H1 PseudoAct", "drops exactly the technical nuance a specialist document would have matched on"], ["H2 KG-Anchored", "preserving domain terminology while connecting it to the wider principles it instantiates"]]) {
  console.log(`anchor ${id}: ${sec.contentMd.split(a).length - 1} lần (phải = 1)`);
}
await db.$disconnect();
