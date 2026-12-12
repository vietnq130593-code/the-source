// PHASE 0 — VỆ SINH THƯƠNG HIỆU (TB chỉ thị 12/12): bỏ tên app "The Source" khỏi preface
// (2 câu) + Book.description metadata (khuôn "hiện thực trong THE SOURCE") — viết theo
// khung kinh nghiệm cá nhân, không tên. Guard idempotent + backup + verify sau ghi.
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
const TMP = "/home/z/my-project/the-source/scripts/tmp";

const pre = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "preface" } } });
const book = await db.book.findUnique({ where: { id: BOOK } });
if (!pre || !book) { console.error("KHÔNG TÌM THẤY preface/book — dừng"); process.exit(1); }

const R1_OLD = "a working research system called **The Source** — an autonomous pipeline";
const R1_NEW = "a working research system of my own — an autonomous pipeline";
const R2_OLD = "The Source's agent workforce researched and drafted;";
const R2_NEW = "The system's agent workforce researched and drafted;";
const R3_OLD = "trong THE SOURCE";
const R3_NEW = "từ kinh nghiệm vận hành";

const c1 = pre.contentMd.split(R1_OLD).length - 1;
const c2 = pre.contentMd.split(R2_OLD).length - 1;
const c3 = (book.description || "").split(R3_OLD).length - 1;
console.log(`guard: R1=${c1} R2=${c2} R3=${c3} (mỗi cái phải = 1; đã vá thì = 0)`);

if (c1 === 0 && c2 === 0 && c3 === 0) {
  console.log("ĐÃ VÁ TRƯỚC ĐÓ — idempotent, không ghi lại.");
  const brand = pre.contentMd.match(/The Source/g) || [];
  console.log(`verify preface: 'The Source' còn ${brand.length} (phải 0)`);
  process.exit(0);
}
if (!((c1 === 1 && c2 === 1) || (c1 === 0 && c2 === 0)) || c3 > 1) {
  console.error("GUARD LỆCH — câu không khớp đúng 1 lần, dừng, kiểm tra tay.");
  process.exit(1);
}

// backup trước ghi
fs.writeFileSync(`${TMP}/cards-r0-preface-backup.md`, pre.contentMd);
fs.writeFileSync(`${TMP}/cards-r0-desc-backup.txt`, book.description || "");

let newPre = pre.contentMd;
if (c1 === 1) newPre = newPre.replace(R1_OLD, R1_NEW);
if (c2 === 1) newPre = newPre.replace(R2_OLD, R2_NEW);
let newDesc = book.description || "";
if (c3 === 1) newDesc = newDesc.replace(R3_OLD, R3_NEW);

await db.bookSection.update({ where: { id: pre.id }, data: { contentMd: newPre } });
await db.book.update({ where: { id: BOOK }, data: { description: newDesc } });
console.log("ĐÃ GHI: preface (2 câu) + Book.description.");

// verify
const pre2 = await db.bookSection.findUnique({ where: { id: pre.id } });
const book2 = await db.book.findUnique({ where: { id: BOOK } });
const brandHits = pre2.contentMd.match(/The Source/g) || [];
const descHits = (book2.description || "").match(/THE SOURCE/gi) || [];
const wc = (s) => (s.match(/\S+/g) || []).length;
console.log(`verify: preface 'The Source' = ${brandHits.length} (phải 0) · 'THE SOURCE' desc = ${descHits.length} (phải 0)`);
console.log(`verify: preface ${wc(pre.contentMd)} → ${wc(pre2.contentMd)} từ (± nhỏ)`);
console.log(`verify câu mới 1: ${newPre.includes(R1_NEW) ? "CÓ" : "THẤT"} — "…of my own — an autonomous pipeline…"`);
console.log(`verify câu mới 2: ${newPre.includes(R2_NEW) ? "CÓ" : "THẤT"} — "The system's agent workforce…"`);
// danh từ chung giữ nguyên
const common = pre2.contentMd.match(/its cited source|against its cited source/g) || [];
console.log(`verify danh từ chung giữ: ${common.length} chỗ 'cited source' nguyên vẹn`);
await db.$disconnect();
