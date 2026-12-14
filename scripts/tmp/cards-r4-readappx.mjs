// PHASE 4 — đọc Appendix chú giải + References refs liên quan worklist ch2b:
// W3 [3]/[78] · W4 [10] · W5 [79] · W6 [78] (+ [49]/[29] ngữ cảnh InfraRSI §3.8 sẵn có).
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const app = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "appendix" } } });
const refs = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
if (!app || !refs) { console.error("Thiếu appendix/references"); process.exit(1); }
const WANT = new Set([3, 10, 49, 78, 79, 29]);
console.log("===== APPENDIX (chú giải) — refs [3] [10] [29] [49] [78] [79] =====");
let show = false;
for (const l of app.contentMd.split(/\r?\n/)) {
  const m = l.match(/^\[(\d+)\]/);
  if (m) show = WANT.has(+m[1]);
  if (show && l.trim()) console.log(l.length > 700 ? l.slice(0, 700) + "…" : l);
}
console.log("\n===== REFERENCES — các mục trên =====");
for (const l of refs.contentMd.split(/\r?\n/)) {
  const m = l.match(/^\[(\d+)\]/);
  if (m && WANT.has(+m[1]) && l.trim()) console.log(l.length > 400 ? l.slice(0, 400) + "…" : l);
}
await db.$disconnect();
