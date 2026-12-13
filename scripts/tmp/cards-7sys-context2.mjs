// Ngữ cảnh đầy đủ quanh MỌI vị trí trích 7 hệ (kể cả trong nhóm [a,b,c]) — body ch1/ch2/ch3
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
};
const REFS = ["41", "49", "61", "63", "65", "77", "80"];
const NAMES = { "41": "KG-Anchored", "49": "PseudoAct", "61": "Talk2Doc", "63": "TriRAG", "65": "SkinMind", "77": "MemFolder", "80": "InfraRSI" };
for (const [key, ch] of Object.entries(SECS)) {
  const row = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } });
  const md = row?.contentMd || "";
  // headings để định vị mục
  const heads = [];
  let pos = 0;
  for (const L of md.split("\n")) {
    if (/^#{2,3}\s/.test(L)) heads.push({ text: L.replace(/^#+\s*/, "").slice(0, 70), at: pos });
    pos += L.length + 1;
  }
  console.log(`\n================ ${ch} ================`);
  const re = /\[[0-9,\s]+\]/g;
  let m;
  while ((m = re.exec(md)) !== null) {
    const nums = m[0].slice(1, -1).split(",").map(s => s.trim()).filter(Boolean);
    const hit = nums.find(n => REFS.includes(n));
    if (!hit) continue;
    let h = "(top)";
    for (const hd of heads) if (hd.at <= m.index) h = hd.text;
    const before = md.slice(Math.max(0, m.index - 300), m.index).replace(/\n+/g, " ¶ ");
    const after = md.slice(m.index + m[0].length, m.index + m[0].length + 240).replace(/\n+/g, " ¶ ");
    console.log(`\n--- ${NAMES[hit]} trong ${m[0]} · muc: ${h}`);
    console.log(`TRUOC: …${before.slice(-280)}`);
    console.log(`SAU: ${after.slice(0, 230)}…`);
  }
}
await db.$disconnect();
