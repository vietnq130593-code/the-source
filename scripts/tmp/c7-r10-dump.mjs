// ĐỢT 11 CH7 (19/12/2026) — DUMP MỘT LẦN TOÀN BỘ NHIÊU LIỆU CHO CỔNG SÀN + CARD-CHECK V2 +
// GAP-SCAN + RÀ LẶP CHÉO + PROBES (khuôn c5-r11-body-dump / c6-r10-dump + kỷ luật egress TB:
// mỗi body CHỈ đọc MỘT LẦN, cache cục bộ, mọi scan sau chạy local — KHÔNG đọc lại DB).
// Transport: SQL-qua-MGMT-API (api.supabase.com control plane — khuôn c7-r8-sql-db.mjs đợt 8/9/10;
// TCP 5432/6543 chặn + REST :443 402 exceed_egress_quota). Explicit column list mọi query —
// KHÔNG bao giờ SELECT * · KHÔNG đụng cột embed/GraphNode.
// Output (cache cục bộ — mọi script đợt 11 đọc từ đây, 0 egress):
//   c7-r10-body-dump.md          body:ch7 hiện tại (kỳ vọng 24.139 từ — baseline đợt 10)
//   c7-r10-dumps/ch0..ch5.md     6 chương cũ (byte-stable khoá verify đợt 10)
//   c7-r10-dumps/preface.md · references.md · appendix.md
//   c7-r10-dumps/meta.json       char/word counts + updatedAt — drift-probe cho verify cuối
// Egress đợt dump: ~760KB (MỘT LẦN — thay cho full verify read 763KB/lượt).
import { makeDb } from "./c7-r8-sql-db.mjs";
import fs from "node:fs";

const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = makeDb(env);
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp";
const D = `${T}/c7-r10-dumps`;
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map (match /\S+/)

fs.mkdirSync(D, { recursive: true });
const meta = { dumpedAt: new Date().toISOString(), sections: {} };
let bytes = 0;

const dump = async (key, file, expectChars, expectWords, label) => {
  const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } });
  if (!r) { console.error(`★ thiếu section ${key}`); process.exit(1); }
  const t = r.contentMd;
  fs.writeFileSync(`${D}/${file}`, t);
  bytes += t.length;
  meta.sections[key] = { file, chars: t.length, words: wc(t), updatedAt: r.updatedAt };
  const okC = expectChars == null || t.length === expectChars;
  const okW = expectWords == null || wc(t) === expectWords;
  console.log(`${okC && okW ? "✓" : "★LỆCH"} ${label}: ${t.length} chars · ${wc(t)} từ · updatedAt ${r.updatedAt}`);
  if (!okC || !okW) { console.error(`  kỳ vọng: ${expectChars} chars · ${expectWords} từ — DỪNG điều tra`); process.exit(1); }
  return t;
};

// body:ch7 → file khuôn c6-r10-body-dump.md + bản sao trong dumps/
const body = await dump(`body:${CH7}`, "ch6.md", 160780, 24139, "body:ch7 (order 6 — Routers)");
fs.writeFileSync(`${T}/c7-r10-body-dump.md`, body);

// 6 chương cũ — byte-stable khoá (đợt 10 verify: 50036/42782/73682/82425/143222/138387 chars)
const OLD = [
  ["e34477c1-4c33-474f-83f1-84854b8bf911", "ch0.md", 50036, 7184, "ch0 Evolution Map"],
  ["a558759c-d86b-44e0-88d2-3e1d21184537", "ch1.md", 42782, 6357, "ch1 Query Transformation"],
  ["da3926a2-b18c-4be0-938e-ad0a3c7010e0", "ch2.md", 73682, 11321, "ch2 Fusion & Rerank"],
  ["cfbc638f-4c75-4655-ac7c-aaf5c4bce555", "ch3.md", 82425, 12346, "ch3 Retrieval Units"],
  ["39d8dddf-f073-44fd-b44a-804384e22be1", "ch4.md", 143222, 21020, "ch4 Summary Trees & KG"],
  ["996c7448-a809-4365-b4aa-c0bce340a06a", "ch5.md", 138387, 20443, "ch5 Self-Reflection"],
];
for (const [id, f, c, w, label] of OLD) await dump(`body:${id}`, f, c, w, label);

await dump("preface", "preface.md", null, 929, "preface");
await dump("references", "references.md", 24103, null, "references");
await dump("appendix", "appendix.md", 83177, null, "appendix");

// chapter list (order/title — drift-probe + báo cáo)
const chs = await db.query(`SELECT "id","order","title" FROM "Chapter" WHERE "bookId"=$q$${BOOK}$q$ ORDER BY "order" ASC LIMIT 12`);
meta.chapters = chs;
fs.writeFileSync(`${D}/meta.json`, JSON.stringify(meta, null, 2));

console.log(`\ndump xong → c7-r10-body-dump.md + c7-r10-dumps/ (9 file + meta.json)`);
console.log(`egress lần dump: ~${(bytes / 1024).toFixed(0)}KB content (${bytes} chars — MỘT LẦN, mọi scan sau chạy local 0 egress)`);
const refN = [...fs.readFileSync(`${D}/references.md`, "utf-8").matchAll(/^\[(\d+)\]/gm)].length;
console.log(`refs: ${refN} mục (kỳ vọng 143 nguyên vẹn cấu trúc đợt 3)`);
await db.$disconnect();
