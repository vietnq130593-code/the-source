// PHASE 1 CH0 "The RAG Evolution Map" (13/12/2026) — B1: dump body ch0 hiện tại từ DB
// + backup trước ghi (khuôn cards-r0-dump-articles.mjs / c4-r6-finalize.mjs).
// Xuất: cards-r1-body-backup.md (body hiện tại) + in thống kê + anchor check 12 mục worklist.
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
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const TMP = "/home/z/my-project/the-source/scripts/tmp";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH0}` } } });
if (!sec || !sec.contentMd) { console.error("KHÔNG TÌM THẤY body:ch0 — dừng"); process.exit(1); }

fs.writeFileSync(`${TMP}/cards-r1-body-backup.md`, sec.contentMd);
const words = (sec.contentMd.match(/\S+/g) || []).length;
const cites = (sec.contentMd.match(/\[\d+(?:,\s*\d+)*\]/g) || []).length;
const heads = [...sec.contentMd.matchAll(/^## 1\.(\d) /gm)].map((m) => +m[1]);
console.log(`body:ch0 backup → cards-r1-body-backup.md`);
console.log(`body hiện tại: ${words} từ | trích ${cites} | mục §1.${heads.join(".")}`);

// ── anchor check: 12 mảnh anchor worklist phải match đúng 1 lần ──
const anchors = [
  ["W1a", "REALM and FiD then demonstrated that retrieval augmentation"],
  ["W2", "RETRO introduced the concept of retrieving and incorporating"],
  ["W3", "Consider GraphRAG with Leiden community detection"],
  ["W4", "STAR-RAG coordinates semantic and topological information"],
  ["W5", "CommunityKG-RAG demonstrated that community structures"],
  ["W6", "TagRAG attacks the fragment-level problem from the opposite"],
  ["W7", "Think-on-Graph 2.0 goes further and lets the knowledge graph"],
  ["W8", "TruthfulRAG exists for the problem the others assume away"],
  ["W9", "StructuGraphRAG builds knowledge graphs directly informed by the"],
  ["W10", "LazyGraphRAG and StructRAG, which select their knowledge representation according to the task at hand"],
  ["W11", "mKG-RAG, integrating multimodal knowledge graphs"],
  ["W12", "MemOnce, which maintain reusable memory states"],
];
let ok = 0;
for (const [id, a] of anchors) {
  const n = sec.contentMd.split(a).length - 1;
  if (n === 1) { ok++; console.log(`anchor ${id}: 1 lần — OK`); }
  else console.log(`anchor ${id}: ${n} lần — LỆCH, kiểm tra tay`);
}
console.log(`anchor tổng: ${ok}/${anchors.length} đúng 1 lần`);
await db.$disconnect();
