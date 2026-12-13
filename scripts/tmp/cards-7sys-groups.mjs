// Quét lại 7 hệ kể cả trích trong nhóm [a, b, c] + vị trí TriRAG trong body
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
const SECS = {
  "body:a558759c-d86b-44e0-88d2-3e1d21184537": "ch1",
  "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0": "ch2",
  "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555": "ch3",
  "body:e34477c1-4c33-474f-83f1-84854b8bf911": "ch0",
};
const REFS = ["41", "49", "61", "63", "65", "77", "80"];
const NAMES = { "41": "KG-Anchored", "49": "PseudoAct", "61": "Talk2Doc", "63": "TriRAG", "65": "SkinMind", "77": "MemFolder", "80": "InfraRSI" };
for (const [key, ch] of Object.entries(SECS)) {
  const row = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } });
  const md = row?.contentMd || "";
  const groups = md.match(/\[[0-9,\s]+\]/g) || [];
  const counts = {};
  const spots = {};
  for (const g of groups) {
    const nums = g.slice(1, -1).split(",").map(s => s.trim()).filter(Boolean);
    for (const n of nums) {
      if (REFS.includes(n)) {
        counts[n] = (counts[n] || 0) + 1;
        (spots[n] = spots[n] || []).push(g);
      }
    }
  }
  const out = Object.entries(counts).map(([n, c]) => `${NAMES[n]}[${n}]x${c}`).join(" · ");
  console.log(`${ch}: ${out || "(khong)"}`);
  for (const n of REFS) {
    if (spots[n] && new Set(spots[n]).size > 0) {
      const uniq = [...new Set(spots[n])];
      console.log(`   ${NAMES[n]}[${n}] trong cac nhom: ${uniq.join(" ; ")}`);
    }
  }
}
await db.$disconnect();
