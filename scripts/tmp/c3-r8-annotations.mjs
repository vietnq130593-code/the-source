// ĐỢT 8 CH3 — trích chú giải Appendix các nguồn sẽ dùng cho 20 mục worklist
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
const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const appx = byKey["appendix"];
// chú giải theo format **[n] Title.**
for (const n of [3, 5, 6, 10, 12, 17, 18, 44, 68, 73, 75, 78, 79, 80]) {
  const m = [...appx.matchAll(new RegExp(`\\*\\*\\[${n}\\] (.+?)\\*\\*\\s*([\\s\\S]*?)(?=\\*\\*\\[\\d+\\]|$)`, "g"))][0];
  if (m) console.log(`\n[${n}] ${m[1].slice(0, 110)}\n   ${m[2].trim().replace(/\s+/g, " ").slice(0, 500)}`);
  else console.log(`\n[${n}] KHÔNG THẤY chú giải`);
}
await db.$disconnect();
