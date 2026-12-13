// PHASE 0 REVIEW (lớp 4) — soi ngữ cảnh các điểm nghi vấn + verify mapping bài gốc trong dump.
// CHỈ ĐỌC file dump + DB. Không ghi gì.
import fs from "node:fs";
const TMP = "/home/z/my-project/the-source/scripts/tmp";
const { createRequire } = await import("module");
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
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
const CH = { ch2: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch3: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch1: "a558759c-d86b-44e0-88d2-3e1d21184537" };
const body = {};
for (const [k, id] of Object.entries(CH)) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  body[k] = sec.contentMd;
}
await db.$disconnect();

function ctx(txt, s, span = 260, nth = 0) {
  const i = txt.indexOf(s, nth);
  if (i === -1) return "KHÔNG TÌM THẤY";
  return txt.slice(Math.max(0, i - span), i + s.length + span).replace(/\n+/g, " ⏎ ");
}

console.log("======== 4.1 — gloss bi-/cross-encoder (ch2b W1 khai §3.6, thực rơi §3.7?) ========");
console.log(ctx(body.ch2, "one vector per document"));

console.log("\n======== 4.2 — cụm bandit (ch2a W5 khai §3.2) ========");
let i = body.ch2.indexOf("bandit");
while (i !== -1) {
  console.log(`--- bandit @${i}:`);
  console.log(body.ch2.slice(Math.max(0, i - 200), i + 350).replace(/\n+/g, " ⏎ "));
  i = body.ch2.indexOf("bandit", i + 1);
}

console.log("\n======== 4.3 — Document GraphRAG 2 nhắc (ch3b W4 khai §4.2/§4.9) ========");
i = body.ch3.indexOf("Document GraphRAG");
while (i !== -1) {
  console.log(`--- @${i}:`);
  console.log(body.ch3.slice(Math.max(0, i - 200), i + 300).replace(/\n+/g, " ⏎ "));
  i = body.ch3.indexOf("Document GraphRAG", i + 1);
}

console.log("\n======== 4.4 — nhóm trích [3, 78] quanh RankGPT (ch2b W3) ========");
for (const m of body.ch2.matchAll(/\[(3, 78|78)\]/g)) {
  console.log(`--- @${m.index}:`);
  console.log(body.ch2.slice(Math.max(0, m.index - 300), m.index + 200).replace(/\n+/g, " ⏎ "));
}

console.log("\n======== 4.5 — heading + câu mở §2.4/§2.5/§2.6 (ch1) để hoá cụm mờ W2/W3/W4 ========");
for (const h of ["2.4", "2.5", "2.6"]) {
  const re = new RegExp(`^## ${h} .*\\n\\n[^#]{0,200}`, "m");
  const m = body.ch1.match(re);
  console.log(`§2.${h.slice(-1)} →`, m ? m[0].replace(/\n+/g, " ⏎ ").slice(0, 300) : "???");
}

console.log("\n======== 4.6 — cụm mmRAG ch2 (2a-W7) + cụm step-back (ch1 §2.5) + cụm PROPS/LateChunking/Contextual (ch3) đang ở đúng mục? ========");
console.log("--- mmRAG lần đầu ch2:", ctx(body.ch2, "mmRAG", 150));
console.log("--- 'step-back' lần đầu ch1:", ctx(body.ch1, "step-back", 150));
console.log("--- PROPS lần đầu ch3:", ctx(body.ch3, "PROPS", 150));
console.log("--- 'late chunking' lần đầu ch3:", ctx(body.ch3, "late chunking", 150));
console.log("--- 'contextual retrieval' lần đầu ch3:", ctx(body.ch3, "contextual retrieval", 150));

// ========= 4.7 — verify mapping bài gốc trong dump (A# ↔ title, đếm nhắc hệ) ==========
console.log("\n======== 4.7 — MAPPING BÀI GỐC + đếm nhắc (worklist viện 'chX#An full (N nhắc)') ========");
function loadDump(file, marker) {
  const txt = fs.readFileSync(`${TMP}/${file}`, "utf-8");
  const parts = txt.split(marker).slice(1);
  return parts.map((p) => {
    const title = (p.match(/::\s*(.+?)\s*=====/) || p.match(/^ TITLE: (.+)$/m) || [])[1] || "?";
    return { title: title.trim(), body: p };
  });
}
const dumps = {
  ch0: loadDump("cards-ch0-articles.txt", /===== ARTICLE \d+\/\d+ ::/),
  ch1: loadDump("cards-ch1-articles.txt", /===== ARTICLE \d+\/\d+ ::/),
  ch2: loadDump("c3-bodies.txt", /@@@@ ARTICLE: /),
  ch3: loadDump("c4-bodies.txt", /@@@@ ARTICLE: /),
};
const cites = [
  // [ch, A#, từ khoá đếm, ghi chú worklist]
  ["ch0", 1, "GraphRAG", "A1 = Evolution of Pipeline RAG?"],
  ["ch0", 2, "REALM", "A2 = Foundations & Superseded Pre-Modern RAG"],
  ["ch0", 4, "MemOnce", "A4"],
  ["ch0", 5, "TruthfulRAG", "A5"],
  ["ch1", 1, "HyDE", "A1 (4 nhắc HyDE/hypothetical)"],
  ["ch1", 2, "hypothetical document", "A2 full"],
  ["ch1", 3, "rewriting", "A3 full (61 nhắc)"],
  ["ch1", 4, "step", "A4 full (25 nhắc)"],
  ["ch1", 5, "decomposition", "A5 full (54 nhắc)"],
  ["ch2", 1, "Reciprocal Rank Fusion", "A1 full RRF"],
  ["ch2", 2, "weight", "A2 full weighted"],
  ["ch2", 3, "cross-modal", "A3 full (39 nhắc)"],
  ["ch2", 5, "hybrid", "A5 full (34 nhắc)"],
  ["ch2", 6, "ColBERT", "A6 full (20 nhắc)"],
  ["ch2", 7, "RankGPT", "A7 full"],
  ["ch3", 1, "context-augmented", "A1 full (26 nhắc)"],
  ["ch3", 2, "document-level", "A2 full"],
  ["ch3", 3, "late chunking", "A3 full (27 nhắc)"],
  ["ch3", 4, "ColPali", "A4 full (9 nhắc, TITLE)"],
  ["ch3", 5, "contextual", "A5 full (23 nhắc)"],
  ["ch3", 6, "LongRAG", "A6 full (37 nhắc LongRAG / 29 MemoRAG)"],
  ["ch3", 7, "proposition", "A7 full (23 nhắc)"],
];
for (const [ch, n, kw, note] of cites) {
  const a = dumps[ch][n - 1];
  if (!a) { console.log(`${ch}#A${n}: KHÔNG CÓ BÀI — ${note}`); continue; }
  const c = (a.body.match(new RegExp(kw.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&"), "gi")) || []).length;
  console.log(`${ch}#A${n} (${c}x "${kw}") :: ${a.title.slice(0, 70)} — ${note}`);
}
