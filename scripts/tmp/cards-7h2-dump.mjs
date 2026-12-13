// ĐỢT 7H-2 CH2 (13/12/2026) — dump body ch2 Fusion & Rerank + backup trước ghi,
// theo cards-7sys-plan.md mục 5.2 (TB duyệt "Duyệt, bạn có thể triển khai" — 7H-1 xong).
// Chỉ body:CH3 (chương #2 sách) — không đụng gì khác. Đọc-only.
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
const CH2 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH2}` } } });
if (!sec) { console.error("KHÔNG TÌM THẤY body:CH3 (ch2 Fusion & Rerank)"); process.exit(1); }
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h2-body.md", sec.contentMd);
fs.writeFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h2-body-backup.md", sec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log("body ch2 (backup đã ghi):", wc(sec.contentMd), "từ |", citeCount(sec.contentMd), "lần dẫn nguồn");
const heads = [...sec.contentMd.matchAll(/^## 3\.(\d) .+$/gm)].map((m) => ({ n: m[1], idx: m.index }));
for (let i = 0; i < heads.length; i++) {
  const end = i + 1 < heads.length ? heads[i + 1].idx : sec.contentMd.length;
  console.log(`  §3.${heads[i].n}: ${wc(sec.contentMd.slice(heads[i].idx, end))} từ`);
}
console.log("intro:", wc(sec.contentMd.slice(0, heads[0].idx)), "từ");
// kiểm 5 anchor H1-H4 (ch2a) + H1 (ch2b) hiện diện đúng 1 lần
const anchors = [
  ["H1 KG-Anchored §3.2", "the structured stream carries domain-specific trustworthiness the flat one cannot certify"],
  ["H2 Talk2Doc §3.3", "the weighting was rewarding an actual quality difference"],
  ["H3 TriRAG §3.3", "domains where the reliable source is structured and the noisy one is flat"],
  ["H4 SkinMind §3.4", "is the application the harmony research is for"],
  ["H1 InfraRSI §3.8", "when to rerank, how deeply, with which scorer"],
];
for (const [id, a] of anchors) {
  console.log(`anchor ${id}: ${sec.contentMd.split(a).length - 1} lần (phải = 1)`);
}
// in ngữ cảnh quanh mỗi anchor để soạn câu chèn đúng thể đoạn
for (const [id, a] of anchors) {
  const i = sec.contentMd.indexOf(a);
  console.log(`\n=== ngữ cảnh ${id} (±650) ===`);
  console.log(sec.contentMd.slice(Math.max(0, i - 400), i + 650).replace(/\n+/g, " ¶ "));
}
await db.$disconnect();
