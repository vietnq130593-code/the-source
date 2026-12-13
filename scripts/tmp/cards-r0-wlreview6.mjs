// PHASE 0 REVIEW (lớp 8 — chốt) — venue trong §4.6, kiểm duyệt 3 mảnh anchor cuối.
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
const CH = { ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch3: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555" };
const body = {};
for (const [k, id] of Object.entries(CH)) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  body[k] = sec.contentMd;
}
await db.$disconnect();
const uniq = (t, s) => `${t.split(s).length - 1}x`;
console.log("== venue trong §4.6 (từng lần) ==");
let i = -1, n = 0;
while ((i = body.ch3.indexOf("venue", i + 1)) !== -1) {
  n++;
  const sec = [...body.ch3.slice(0, i).matchAll(/^## (4\.\d+)/gm)].pop();
  if (sec && sec[1] === "4.6") console.log(`--- lần ${n} @${i}: ${body.ch3.slice(Math.max(0, i - 140), i + 220).replace(/\n+/g, " ⏎ ")}`);
}
console.log("\n== kiểm duyệt mảnh ==");
for (const [ch, s] of [
  ["ch3", "Late chunking inverts the order"],
  ["ch1", "The effect aligns query representations with knowledge structures"],
  ["ch1", "abstraction-aligned retrieval navigates the clusters"],
  ["ch3", "fold domain, time and venue into the vector"],
]) console.log(`${ch} "${s}" → ${uniq(body[ch], s)}`);
