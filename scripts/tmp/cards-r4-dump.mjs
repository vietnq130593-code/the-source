// PHASE 4 CH2B "Rerank" (13/12/2026) — B1: dump body ch2 hiện tại từ DB + backup trước ghi
// (khuôn cards-r2-dump.mjs / cards-7h2-dump.mjs). Xuất: cards-r4-body-backup.md + thống kê
// + anchor check 6 mục worklist ch2b W1-W6 + ngữ cảnh ±650 quanh từng anchor.
// CH2B = chương #2 sách "Fusion & Rerank", key body:da3926a2…, heading ## 3.x.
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
const CH2 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";
const TMP = "/home/z/my-project/scripts/tmp";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH2}` } } });
if (!sec || !sec.contentMd) { console.error("KHÔNG TÌM THẤY body:ch2 — dừng"); process.exit(1); }

fs.writeFileSync(`${TMP}/cards-r4-body-backup.md`, sec.contentMd);
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
console.log(`body:ch2 backup → cards-r4-body-backup.md`);
console.log(`body hiện tại: ${wc(sec.contentMd)} từ | trích ${citeCount(sec.contentMd)} lần dẫn`);
const heads = [...sec.contentMd.matchAll(/^## 3\.(\d) .+$/gm)].map((m) => ({ n: +m[1], idx: m.index }));
for (let i = 0; i < heads.length; i++) {
  const end = i + 1 < heads.length ? heads[i + 1].idx : sec.contentMd.length;
  console.log(`  §3.${heads[i].n}: ${wc(sec.contentMd.slice(heads[i].idx, end))} từ`);
}
console.log(`intro: ${wc(sec.contentMd.slice(0, heads[0].idx))} từ`);

// ── anchor check: 6 mảnh anchor worklist ch2b W1-W6 phải match đúng 1 lần ──
const anchors = [
  ["W1 §3.7 gloss bi-/cross-encoder", "one vector per document, precomputed, instant"],
  ["W2 §3.7 maxsim", "defer the interaction to query time via a maxsim operation"],
  ["W3 §3.8 specialists' reply", "cutting the per-query inference the generalist pays"],
  ["W4 §3.6 TagRAG hierarchy", "so retrieval can travel through the hierarchy instead of over free-floating fragments"],
  ["W5 §3.8 schema matching", "Schema matching is the cleanest illustration"],
  ["W6 §3.8 MiniMax 128K", "MiniMax-Text-01 reaches 128K tokens"],
];
let ok = 0;
for (const [id, a] of anchors) {
  const n = sec.contentMd.split(a).length - 1;
  if (n === 1) { ok++; console.log(`anchor ${id}: 1 lần — OK`); }
  else console.log(`anchor ${id}: ${n} lần — LỆCH, kiểm tra tay`);
}
console.log(`anchor tổng: ${ok}/${anchors.length} đúng 1 lần`);

// ── ngữ cảnh ±650 quanh mỗi anchor để soạn đúng thể đoạn ──
for (const [id, a] of anchors) {
  const i = sec.contentMd.indexOf(a);
  if (i < 0) { console.log(`\n=== ngữ cảnh ${id}: KHÔNG THẤY ===`); continue; }
  console.log(`\n=== ngữ cảnh ${id} (−450 / +700) ===`);
  console.log(sec.contentMd.slice(Math.max(0, i - 450), i + 700).replace(/\n+/g, " ¶ "));
}

// ── đếm nhắc đặc thù ch2B ──
for (const [label, re] of [
  ["bi-encoder", /bi-encoder/gi],
  ["cross-encoder", /cross-encoder/gi],
  ["ColBERT", /ColBERT/g],
  ["PLAID", /PLAID/g],
  ["maxsim", /maxsim/gi],
  ["RankGPT", /RankGPT/g],
  ["RankZephyr", /RankZephyr/g],
  ["RankLLaMA", /RankLLaMA/g],
  ["TagRAG", /TagRAG/g],
  ["schema matching", /schema matching/gi],
  ["MiniMax", /MiniMax/g],
  ["lightning attention", /lightning attention/gi],
  ["InfraRSI", /InfraRSI/g],
]) {
  console.log(`nhắc ${label}: ${(sec.contentMd.match(re) || []).length}`);
}
await db.$disconnect();
