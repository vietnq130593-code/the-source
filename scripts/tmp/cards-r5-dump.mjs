// PHASE 5 CH3A "Retrieval Units" (13/12/2026) — B1: dump body ch3 hiện tại từ DB + backup
// trước ghi (khuôn cards-r4-dump.mjs). Xuất: cards-r5-body-backup.md + thống kê + anchor
// check 5 mục worklist ch3a W1-W5 + ngữ cảnh ±450/+700 quanh từng anchor.
// CH3A = Book Chapter 4 "Retrieval Units & Contextual Embeddings", key body:cfbc638f…,
// heading ## 4.x. Body đã gồm đợt 7H-3 (TriRAG §4.2 + Talk2Doc §4.5 + SkinMind §4.8 +
// MemFolder §4.9 — +479 từ) — anchor W1 nằm CÙNG khối fine-end §4.2 với card TriRAG,
// phải xác nhận 2 mảng KHÔNG đè nhau.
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
const CH3 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const TMP = "/home/z/my-project/scripts/tmp";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH3}` } } });
if (!sec || !sec.contentMd) { console.error("KHÔNG TÌM THẤY body:ch3 — dừng"); process.exit(1); }

fs.writeFileSync(`${TMP}/cards-r5-body-backup.md`, sec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log(`body:ch3 backup → cards-r5-body-backup.md`);
console.log(`body hiện tại: ${wc(sec.contentMd)} từ | trích ${citeCount(sec.contentMd)} lần dẫn`);
const heads = [...sec.contentMd.matchAll(/^## 4\.(\d) .+$/gm)].map((m) => ({ n: +m[1], idx: m.index }));
for (let i = 0; i < heads.length; i++) {
  const end = i + 1 < heads.length ? heads[i + 1].idx : sec.contentMd.length;
  console.log(`  §4.${heads[i].n}: ${wc(sec.contentMd.slice(heads[i].idx, end))} từ`);
}
console.log(`intro: ${wc(sec.contentMd.slice(0, heads[0].idx))} từ`);

// ── anchor check: 5 mảnh anchor worklist ch3a W1-W5 phải match đúng 1 lần ──
const anchors = [
  ["W1 §4.2 cụm proposition", "the paradigm's cleanest expression"],
  ["W2 §4.2 document-level mở cụm", "At the coarse end, document-level retrieval preserves complete semantic relationships"],
  ["W3 §4.4 late chunking cơ chế", "embed the whole document first, then choose the boundaries"],
  ["W4 §4.5 contextual retrieval 49-67%", "fall by 49-67%, measured on benchmark tests"],
  ["W5 §4.6 ba trục context-augmented", "The repair adds three axes to the vector: domain, time and venue"],
];
let ok = 0;
for (const [id, a] of anchors) {
  const n = sec.contentMd.split(a).length - 1;
  if (n === 1) { ok++; console.log(`anchor ${id}: 1 lần — OK`); }
  else console.log(`anchor ${id}: ${n} lần — LỆCH, kiểm tra tay`);
}
console.log(`anchor tổng: ${ok}/${anchors.length} đúng 1 lần`);

// ── ngữ cảnh ± quanh mỗi anchor để soạn đúng thể đoạn ──
for (const [id, a] of anchors) {
  const i = sec.contentMd.indexOf(a);
  if (i < 0) { console.log(`\n=== ngữ cảnh ${id}: KHÔNG THẤY ===`); continue; }
  console.log(`\n=== ngữ cảnh ${id} (−450 / +750) ===`);
  console.log(sec.contentMd.slice(Math.max(0, i - 450), i + a.length + 750).replace(/\n+/g, " ¶ "));
}

// ── đếm nhắc đặc thù ch3A + hệ 7H-3 đã chèn (chống đè) ──
for (const [label, re] of [
  ["Dense X", /Dense X/g],
  ["PROPS", /PROPS/g],
  ["proposition", /proposition/gi],
  ["document-level", /document-level/gi],
  ["late chunking", /late chunking/gi],
  ["contextual retrieval", /contextual retrieval/gi],
  ["context-augmented", /context-augmented/gi],
  ["venue", /venue/gi],
  ["TriRAG", /TriRAG/g],
  ["Talk2Doc", /Talk2Doc/g],
  ["SkinMind", /SkinMind/g],
  ["MemFolder", /MemFolder/g],
  ["BM25", /BM25/g],
  ["hybrid", /hybrid/gi],
]) {
  console.log(`nhắc ${label}: ${(sec.contentMd.match(re) || []).length}`);
}
await db.$disconnect();
