// PHASE 6 CH3B "Long units & Multimodal" (13/12/2026) — B1: dump body ch3 hiện tại từ DB +
// backup trước ghi (khuôn cards-r5-dump.mjs). Xuất: cards-r6-body-backup.md + thống kê +
// anchor check 5 mục worklist ch3b W1-W5 + ngữ cảnh −450/+750 quanh từng anchor.
// CH3B = Book Chapter 3 "Retrieval Units & Contextual Embeddings" (ch3 của card = Chương 4
// sách), key body:cfbc638f…, heading ## 4.x. Body đã gồm: 7H-3 (TriRAG/Talk2Doc/SkinMind/
// MemFolder) + PHASE 5 (W1-W5 ch3a +491 từ). Phase 6 chỉ chèn §4.7/§4.8/§4.2/§4.9 — KHÔNG
// đụng các mảng đã chèn.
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

fs.writeFileSync(`${TMP}/cards-r6-body-backup.md`, sec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log(`body:ch3 backup → cards-r6-body-backup.md`);
console.log(`body hiện tại: ${wc(sec.contentMd)} từ | trích ${citeCount(sec.contentMd)} lần dẫn`);
const heads = [...sec.contentMd.matchAll(/^## 4\.(\d) .+$/gm)].map((m) => ({ n: +m[1], idx: m.index }));
for (let i = 0; i < heads.length; i++) {
  const end = i + 1 < heads.length ? heads[i + 1].idx : sec.contentMd.length;
  console.log(`  §4.${heads[i].n}: ${wc(sec.contentMd.slice(heads[i].idx, end))} từ`);
}
console.log(`intro: ${wc(sec.contentMd.slice(0, heads[0].idx))} từ`);

// ── anchor check: 5 mảnh anchor worklist ch3b W1-W5 phải match đúng 1 lần ──
// W1: sau cụm dual-unit hierarchy (câu "small chunks serve as indices into longer 'lecture' units")
// W2: sau cụm memory-as-the-unit (câu "records kept as retrievable prompts rather than consolidated parameters")
// W3: sau cụm page-as-evidence §4.8
// W4: sau câu Document GraphRAG 22% §4.2 (nhắc thứ 2 ở §4.4 — review 13/12 đã vá: §4.9 KHÔNG có)
// W5: sau câu HiVe-Mem §4.9
const anchors = [
  ["W1 §4.7 dual-unit hierarchy", "small chunks serve as indices into longer 'lecture' units"],
  ["W2 §4.7 memory-as-the-unit", "records kept as retrievable prompts rather than consolidated parameters"],
  ["W3 §4.8 page-as-evidence", "page-as-evidence"],
  ["W4 §4.2 Document GraphRAG 22%", "lifted complex technical queries 22% over standard document retrieval [74]"],
  ["W5 §4.9 HiVe-Mem interleave", "And HiVe-Mem's interleave, horizontal expansion balanced against"],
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

// ── đếm nhắc đặc thù ch3B + hệ 7H-3/Phase 5 đã chèn (chống đè) ──
for (const [label, re] of [
  ["LongRAG", /LongRAG/g],
  ["MemoRAG", /MemoRAG/g],
  ["ColPali", /ColPali/g],
  ["ColQwen", /ColQwen/g],
  ["Document GraphRAG", /Document GraphRAG/g],
  ["HiVe-Mem", /HiVe-Mem/g],
  ["OCR", /OCR/g],
  ["late interaction", /late interaction/gi],
  ["lecture unit", /lecture unit/gi],
  ["memory", /memory/gi],
  ["SkinMind", /SkinMind/g],
  ["MemFolder", /MemFolder/g],
  ["TriRAG", /TriRAG/g],
  ["Talk2Doc", /Talk2Doc/g],
  ["PROPS", /PROPS/g],
  ["late chunking", /late chunking/gi],
  ["manufacturing", /manufacturing/gi],
]) {
  console.log(`nhắc ${label}: ${(sec.contentMd.match(re) || []).length}`);
}
await db.$disconnect();
