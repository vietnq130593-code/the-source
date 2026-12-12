// ĐỢT 4 CHƯƠNG 4 (11/12) — vá 3 chỗ rơi chữ "up to" trong body:cfbc638f (diễn đạt,
// giữ đúng giới hạn trên của nguồn). Căn cứ: c4-r4-restore-candidates.md §3 (rà 48 con số,
// không có lỗi số học — 3 điểm diễn đạt). Idempotent: bỏ qua nếu đã vá.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";

const FIXES = [
  {
    id: "clinical 22% (nguồn: up to)",
    old: "On clinical reasoning in healthcare the document advantage reaches about 22%",
    new: "On clinical reasoning in healthcare the document advantage reaches up to 22%",
  },
  {
    id: "procedural 30% (nguồn: up to)",
    old: "on procedural, step-based questions the gap reaches 30%, because sequences map naturally onto graph paths",
    new: "on procedural, step-based questions the gap reaches up to 30%, because sequences map naturally onto graph paths",
  },
  {
    id: "TCM 30% (nguồn: up to)",
    old: "graph-based units outperform document retrieval by about 30% [85]",
    new: "graph-based units outperform document retrieval by up to 30% [85]",
  },
];

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
let md = sec.contentMd;
const wc = (s) => (s || "").trim().split(/\s+/).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);

console.log(`TRƯỚC: ${wc(md)} từ | ${citeCount(md)} lần dẫn nguồn`);
let applied = 0;
for (const f of FIXES) {
  if (md.includes(f.new)) { console.log(`= đã vá sẵn: ${f.id}`); continue; }
  const n = md.split(f.old).length - 1;
  if (n !== 1) { console.error(`✗ "${f.id}": xuất hiện ${n} lần (cần đúng 1) — HỦY toàn bộ`); process.exit(1); }
  md = md.replace(f.old, f.new);
  applied++;
  console.log(`✓ vá: ${f.id}`);
}
if (applied > 0) {
  await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } }, data: { contentMd: md } });
  console.log(`SAU: ${wc(md)} từ | ${citeCount(md)} lần dẫn nguồn (số trích phải không đổi)`);
} else {
  console.log("Không có gì cần ghi DB.");
}
await db.$disconnect();
