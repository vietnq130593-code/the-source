// PHASE 2 CH1 "Query Transformation" (13/12/2026) — B1: dump body ch1 hiện tại từ DB
// + backup trước ghi (khuôn cards-r1-dump.mjs / cards-7h1-dump.mjs).
// Xuất: cards-r2-body-backup.md (body hiện tại) + in thống kê + anchor check 6 mục worklist W1-W6.
// CH1 ở đây = chương #1 sách (BookSection key body:a558759c…), heading ## 2.x.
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
const TMP = "/home/z/my-project/the-source/scripts/tmp";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } } });
if (!sec || !sec.contentMd) { console.error("KHÔNG TÌM THẤY body:ch1 — dừng"); process.exit(1); }

fs.writeFileSync(`${TMP}/cards-r2-body-backup.md`, sec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const cites = (sec.contentMd.match(/\[\d+(?:,\s*\d+)*\]/g) || []).length;
const heads = [...sec.contentMd.matchAll(/^## 2\.(\d) /gm)].map((m) => +m[1]);
console.log(`body:ch1 backup → cards-r2-body-backup.md`);
console.log(`body hiện tại: ${wc(sec.contentMd)} từ | trích ${cites} | mục §2.${heads.join(".")}`);

// ── anchor check: 6 mảnh anchor worklist W1-W6 phải match đúng 1 lần ──
const anchors = [
  ["W1", "The counterintuitive fix"],
  ["W2", "The second move repairs a different defect"],
  ["W3", "aligns query representations with knowledge structures at an appropriate abstraction level"],
  ["W4", "Decomposition breaks the compound question into sub-questions that each name one retrievable thing"],
  ["W5", "combining knowledge-graph and vector"],
  ["W6", "decompose learning queries into components"],
];
let ok = 0;
for (const [id, a] of anchors) {
  const n = sec.contentMd.split(a).length - 1;
  if (n === 1) { ok++; console.log(`anchor ${id}: 1 lần — OK`); }
  else console.log(`anchor ${id}: ${n} lần — LỆCH, kiểm tra tay`);
}
console.log(`anchor tổng: ${ok}/${anchors.length} đúng 1 lần`);

// ── đếm nhắc đặc thù (số đo worklist dựa) ──
for (const [label, re] of [
  ["HyDE/hypothetical", /HyDE|hypothetical/gi],
  ["rewriting", /rewrit/gi],
  ["step-back/step back", /step-?\s?back/gi],
  ["decomposition/sub-question", /decomposition|sub-question/gi],
  ["HybridRAG", /HybridRAG/g],
  ["CobbleAI", /CobbleAI/g],
]) {
  console.log(`nhắc ${label}: ${(sec.contentMd.match(re) || []).length}`);
}
await db.$disconnect();
