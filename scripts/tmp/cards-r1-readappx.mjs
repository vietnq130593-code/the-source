// PHASE 1 — đọc Appendix chú giải các refs liên quan worklist ch0 (W3-W12)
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const app = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "appendix" } } });
const refs = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
if (!app || !refs) { console.error("Thiếu appendix/references"); process.exit(1); }
console.log("===== APPENDIX (chú giải) — lọc refs [4]-[16], [23] =====");
const lines = app.contentMd.split(/\r?\n/);
let show = false;
for (const l of lines) {
  const m = l.match(/^\[(\d+)\]/);
  if (m) show = +m[1] >= 4 && +m[1] <= 16 || +m[1] === 23;
  if (show && l.trim()) console.log(l.length > 600 ? l.slice(0, 600) + "…" : l);
}
console.log("\n===== REFERENCES — lọc [4]-[16], [23] =====");
for (const l of refs.contentMd.split(/\r?\n/)) {
  const m = l.match(/^\[(\d+)\]/);
  if (m && ((+m[1] >= 4 && +m[1] <= 16) || +m[1] === 23) && l.trim()) console.log(l.length > 300 ? l.slice(0, 300) + "…" : l);
}
// body: con số STAR-RAG 28/22
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const body = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH0}` } } });
console.log("\n===== BODY: đoạn có STAR-RAG / 28 / 22 =====");
for (const seg of body.contentMd.split(/\n\n/)) {
  if (/STAR-RAG|28 percent|22 percent|28%|22%/.test(seg)) console.log("---\n" + seg.slice(0, 1500));
}
await db.$disconnect();
