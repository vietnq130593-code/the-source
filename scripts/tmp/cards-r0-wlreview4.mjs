// PHASE 0 REVIEW (lớp 6 — cuối) — ngữ cảnh các cụm còn mờ + kiểm duyệt anchor ứng viên mới.
import fs from "node:fs";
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
const CH = { ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch3: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555" };
const body = {};
for (const [k, id] of Object.entries(CH)) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  body[k] = sec.contentMd;
}
await db.$disconnect();
function uniq(txt, s) {
  const n = txt.split(s).length - 1;
  return `${n}x`;
}
function ctxAt(txt, s, pre = 180, post = 320) {
  const i = txt.indexOf(s);
  if (i === -1) return "KHÔNG TÌM THẤY";
  return txt.slice(Math.max(0, i - pre), i + s.length + post).replace(/\n+/g, " ⏎ ");
}

console.log("======== 6.1 — ch3 §4.6 cụm domain/time/venue (ch3a-W5) ========");
for (const kw of ["FY2025", "investor meeting", "annual plan", "venue-aware", "the venue"]) {
  console.log(`"${kw}" ${uniq(body.ch3, kw)} — ${ctxAt(body.ch3, kw, 80, 160)}`);
}
console.log("\n======== 6.2 — ch3 §4.4 cụm late chunking cơ chế (ch3a-W3) ========");
console.log(ctxAt(body.ch3, "Late chunking reverses", 150, 400) !== "KHÔNG TÌM THẤY" ? ctxAt(body.ch3, "Late chunking reverses", 150, 400) : "(tìm mẫu khác)");
for (const kw of ["chunk boundaries are", "passes the whole", "embed the full", "long-context embedder"]) {
  console.log(`"${kw}" ${uniq(body.ch3, kw)}`);
}
console.log("\n======== 6.3 — ch3 §4.2 cụm document-level (ch3a-W2) ========");
for (const kw of ["whole-document", "document-level retrieval", "The unit spectrum", "flat document"]) {
  console.log(`"${kw}" ${uniq(body.ch3, kw)} — ${ctxAt(body.ch3, kw, 100, 220)}`);
}
console.log("\n======== 6.4 — ch3 §4.5 cụm 49-67% (ch3a-W4) ========");
for (const kw of ["49-67%", "BM25 hybrid", "failure rates by 49"]) {
  console.log(`"${kw}" ${uniq(body.ch3, kw)}`);
}
console.log(ctxAt(body.ch3, "49-67%", 300, 200));
console.log("\n======== 6.5 — ch1 §2.5 cơ chế step-back (ch1-W3) ========");
console.log(ctxAt(body.ch1, "2.5 Step-Back Prompting", 0, 700));
console.log("\n======== 6.6 — ch2 §3.7 cụm maxsim (ch2b-W2) ========");
console.log(ctxAt(body.ch2, "maxsim", 200, 300));
console.log("\n======== 6.7 — KIỂM DUYỆT anchor mới (phải 1x) ========");
const TEST = [
  ["ch2", "so retrieval can travel through the hierarchy"],
  ["ch2", "Schema matching is the cleanest illustration"],
  ["ch1", "Decomposition breaks the compound question into sub-questions"],
  ["ch1", "Levels of abstraction are purchased"],
  ["ch3", "preserving cross-chunk relationships while cutting update costs"],
  ["ch2", "The bi-encoder"],
  ["ch3", "retrieval failure rates by 49-67%"],
];
for (const [ch, s] of TEST) console.log(`${ch} "${s.slice(0, 60)}" → ${uniq(body[ch], s)}`);
