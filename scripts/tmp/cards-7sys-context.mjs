// Quét ngữ cảnh ±450 ký tự quanh mỗi trích [41]/[49]/[61]/[63]/[65]/[77]/[80] trong body 4 chương
// + định vị mục § (heading) chứa trích đó. Đọc-only, phục vụ lập kế hoạch đợt 7 hệ.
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

// map section key -> chương theo số từ đã biết
const SECS = [
  { key: "body:a558759c-d86b-44e0-88d2-3e1d21184537", ch: "ch1 (Query Transformation)" },
  { key: "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch: "ch2 (Fusion & Rerank)" },
  { key: "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch: "ch3 (Retrieval Units)" },
  { key: "body:e34477c1-4c33-474f-83f1-84854b8bf911", ch: "ch0 (Evolution Map)" },
];
const REFS = ["41", "49", "61", "63", "65", "77", "80"];
const NAMES = { "41": "KG-Anchored", "49": "PseudoAct", "61": "Talk2Doc", "63": "TriRAG", "65": "SkinMind", "77": "MemFolder", "80": "InfraRSI" };

for (const s of SECS) {
  const row = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: s.key } } });
  const md = row?.contentMd || "";
  if (!md) continue;
  console.log(`\n================ ${s.ch} ================`);
  // tìm mọi heading ## để định vị mục chứa trích
  const heads = [];
  const lines = md.split("\n");
  let pos = 0;
  for (let i = 0; i < lines.length; i++) {
    const L = lines[i];
    if (/^#{2,3}\s/.test(L)) heads.push({ text: L.replace(/^#+\s*/, "").slice(0, 80), at: pos });
    pos += L.length + 1;
  }
  for (const r of REFS) {
    const re = new RegExp(`\\[${r}\\]`, "g");
    let m;
    while ((m = re.exec(md)) !== null) {
      const at = m.index;
      const before = md.slice(Math.max(0, at - 400), at).replace(/\n+/g, " ¶ ");
      const after = md.slice(at, Math.min(md.length, at + 300)).replace(/\n+/g, " ¶ ");
      // heading gần nhất trước trích
      let h = "(top)";
      for (const hd of heads) if (hd.at <= at) h = hd.text;
      console.log(`\n--- [${r}] ${NAMES[r]} · mục chứa: ${h}`);
      console.log(`TRƯỚC: …${before.slice(-380)}`);
      console.log(`TẠI+SAU: ${after.slice(0, 290)}…`);
    }
  }
}
await db.$disconnect();
