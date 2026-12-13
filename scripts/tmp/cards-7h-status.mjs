// Kiểm tra trạng thái 7H: tên hệ trong body + đếm từ các chương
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
  "body:a558759c-d86b-44e0-88d2-3e1d21184537": "ch1 (Query Transformation)",
  "body:da3926a2-b18c-4be0-938e-ad0a3c7010e0": "ch2 (Fusion & Rerank)",
  "body:cfbc638f-4c75-4655-ac7c-aaf5c4bce555": "ch3 (Retrieval Units)",
  "body:e34477c1-4c33-474f-83f1-84854b8bf911": "ch0 (Evolution Map)",
};
const NAMES = ["Talk2Doc", "TriRAG", "SkinMind", "MemFolder", "PseudoAct", "KG-Anchored", "InfraRSI"];
for (const [key, ch] of Object.entries(SECS)) {
  const row = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } });
  const md = row?.contentMd || "";
  const words = md.replace(/[#*`\[\]\(\)]/g, " ").split(/\s+/).filter(w => /[a-zA-Z0-9]/.test(w)).length;
  const found = NAMES.filter(n => md.includes(n));
  const counts = {};
  for (const n of found) counts[n] = (md.match(new RegExp(n, "g")) || []).length;
  console.log(`${ch}: ${words} tu · ten he trong body: ${found.length ? found.map(n => `${n}×${counts[n]}`).join(" · ") : "(CHUA CO)"}`);
  // lưu body ra file để đối chiếu
  const fn = `scripts/tmp/cards-7h-${ch.slice(0,3).trim()}-body-dump.md`;
  fs.writeFileSync(fn, md);
}
// References + Appendix cũng kiểm tra
for (const key of ["references", "appendix"]) {
  const row = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } });
  const md = row?.contentMd || "";
  const found = NAMES.filter(n => md.includes(n));
  console.log(`${key}: ten he: ${found.length ? found.join(" · ") : "(khong)"}`);
}
await db.$disconnect();
