// Tìm vị trí trích [41]/[49]/[61]/[63]/[65]/[77]/[80] trong body ch1/ch2 hiện tại (BookSection).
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
const secs = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, updatedAt: true } });
console.log("BookSection keys:", secs.map(s => `${s.key}(${String(s.updatedAt).slice(0, 10)})`).join(" · "));

const REFS = ["41", "49", "61", "63", "65", "77", "80"];
const NAMES = { "41": "KG-Anchored", "49": "PseudoAct", "61": "Talk2Doc", "63": "TriRAG", "65": "SkinMind", "77": "MemFolder", "80": "InfraRSI" };
// body các chương: key chapter:<chapterId>? load:<chapterId>? — dò mọi key có chứa "lead:"/"chapter:"
for (const s of secs) {
  const row = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: s.key } } });
  const md = row?.contentMd || "";
  if (!md) continue;
  const words = (md.match(/\S+/g) || []).length;
  const hits = [];
  for (const r of REFS) {
    const re = new RegExp(`\\[${r}\\]`, "g");
    const n = (md.match(re) || []).length;
    if (n) hits.push(`${NAMES[r]}[${r}]×${n}`);
  }
  console.log(`${s.key}: ${words} từ ${hits.length ? " · " + hits.join(" · ") : ""}`);
}
await db.$disconnect();
