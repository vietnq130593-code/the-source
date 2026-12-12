// ĐỢT 4 CH4 (11/12) — kiểm lại mọi con số trong body ch4 đối chiếu 9 bài gốc
// (dump c4-r4-articles.md), kèm rà ứng viên nguồn trong References sách.
import { createRequire } from "module";
import { writeFileSync, readFileSync } from "fs";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const SRC = readFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r4-articles.md", "utf8");

const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } })).contentMd;
const refs = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;

// 1) ứng viên nguồn trong References sách?
console.log("════ KIỂM NGUỒN ỨNG VIÊN TRONG REFERENCES SÁCH ════");
for (const pat of ["Bandit", "MemOnce", "TruthfulRAG", "SparseRead", "RAPTOR", "ColPali", "Late Chunking", "Contextual Retrieval"]) {
  const m = refs.match(new RegExp(`\\[[0-9]+\\][^\\n]*${pat.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^\\n]*`, "i"));
  console.log(`   ${pat.padEnd(20)} → ${m ? m[0].slice(0, 105) : "KHÔNG có trong sách"}`);
}

// 2) trích xuất mọi con số trong body (bỏ trích dẫn [n])
const stripped = body.replace(/\[\d+(?:,\s*\d+)*\]/g, "§");
const seen = new Map();
const re = /(\d[\d,]*(?:\.\d+)?)(%|K\b|\b(?:%|times|×))?/g;
let m;
while ((m = re.exec(stripped))) {
  const num = m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  const ctx = stripped.slice(Math.max(0, m.index - 70), m.index + 30).replace(/\s+/g, " ").trim();
  if (!seen.has(num)) seen.set(num, []);
  seen.get(num).push(ctx);
}
const rows = [];
console.log(`\n════ ${seen.size} CON SỐ KHÁC NHAU TRONG BODY (đối chiếu c4-r4-articles.md) ════`);
for (const [num, ctxs] of seen) {
  const bare = num.replace(/%|K/, "");
  const inSrc = SRC.includes(bare);
  console.log(`${num.padStart(7)} | ${inSrc ? "có trong nguồn" : "★ KHÔNG thấy"} | ${ctxs[0].slice(-72)}`);
  rows.push(`${num} | ${inSrc ? "co" : "KHONG"} | ${ctxs[0].slice(-72)}`);
}
writeFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r4-number-raw.txt", rows.join("\n"));
await db.$disconnect();
