// Dump 2 mảnh body: ch2 §3.3 quanh "34%" + ch3 §4.2 quanh "proposition" — chốt anchor cho đợt 7H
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

const r2 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0" } } });
const md2 = r2?.contentMd || "";
const i34 = md2.indexOf("The gains from weighting are not decorative");
console.log("=== ch2 §3.3 quanh 34% (±700) ===");
console.log(md2.slice(Math.max(0, i34 - 350), i34 + 1050));

const r3 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555" } } });
const md3 = r3?.contentMd || "";
const ip = md3.indexOf("proposition");
// tìm cụm proposition trong §4.2 — quét quanh chỗ thứ 2-3
console.log("\n=== ch3 quanh 'proposition' (các vị trí) ===");
let from = 0, n = 0;
while (n < 6) {
  const j = md3.indexOf("proposition", from);
  if (j < 0) break;
  console.log(`--- vị trí ${j}: …${md3.slice(Math.max(0, j - 160), j + 200).replace(/\n+/g, " | ")}…`);
  from = j + 1; n++;
}
await db.$disconnect();
