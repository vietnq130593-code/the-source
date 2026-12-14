// PHASE 5 CH3A — đọc appendix chú giải + refs khối Chapter 4 của sách (ch3).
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
const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
// khối Chapter 4 trong refs
const ch4Block = (refs.split("## Chapter 4 —")[1] ?? "").split("## Chapter 5")[0];
console.log("=== REFS KHỐI CHAPTER 4 (ch3) ===");
console.log(ch4Block.trim());
// chú giải appendix cho các số trích ch3 body dùng
const want = new Set([3, 5, 12, 13, 15, 20, 21, 22, 37, 39, 74, 79, 83, 84, 85, 86, 88, 89, 90]);
console.log("\n=== APPENDIX CHÚ GIẢI (số ch3 dùng) ===");
for (const m of appx.matchAll(/\*\*\[(\d+)\] (.+?)\n/g)) {
  const n = +m[1];
  if (want.has(n)) console.log(m[0].trim() + "\n");
}
await db.$disconnect();
