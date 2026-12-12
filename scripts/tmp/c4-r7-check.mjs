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
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const body4 = byKey[`body:${CH4}`] ?? "";
const wc = (body4.match(/\S+/g) || []).length;
const secs = [...body4.matchAll(/^## 4\.(\d) /gm)].map((m) => +m[1]);
console.log("body ch4 trong DB:", wc, "từ |", "mục:", secs.join(","));
const refs = byKey["references"] ?? "";
const nums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log("refs tổng:", nums.length, "mục, min", Math.min(...nums), "max", Math.max(...nums));
const draft = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r6-draft.md", "utf-8");
console.log("c4-r6-draft.md:", (draft.match(/\S+/g) || []).length, "từ | DB khớp draft:", body4 === draft);
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r6-body-backup.md", "utf-8");
console.log("DB khớp backup(7289):", body4 === backup);
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true } });
for (const ch of chapters) {
  const b = byKey[`body:${ch.id}`] ?? "";
  console.log(`ch "${ch.title.slice(0, 40)}" → ${b ? (b.match(/\S+/g) || []).length + " từ" : "CHƯA BIÊN TẬP"}`);
}
await db.$disconnect();
