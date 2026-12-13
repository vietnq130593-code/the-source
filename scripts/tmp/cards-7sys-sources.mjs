// Dump full Source record 7 paper — xem abstract/authors/venue/raw còn thiếu gì.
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
const titles = ["Talk2Doc", "TriRAG", "SkinMind", "MemFolder", "PseudoAct", "KG-Anchored", "InfraRSI"];
for (const t of titles) {
  const rows = await db.source.findMany({ where: { title: { contains: t, mode: "insensitive" } } });
  for (const s of rows) {
    console.log(`\n===== SOURCE :: ${s.title}`);
    console.log(`  doi=${s.doi} · arxiv=${s.arxivId} · openalex=${s.openalexId} · s2=${s.s2Id}`);
    console.log(`  venue=${s.venue} · pubDate=${s.pubDate} · kind=${s.sourceKind} · from=${s.ingestedFrom} · trust=${s.trustScore}`);
    console.log(`  authors=${JSON.stringify(s.authors)}`);
    console.log(`  abstract(${(s.abstract || "").length} ký tự): ${(s.abstract || "(RỖNG)").slice(0, 1500)}`);
    const raw = s.raw ? JSON.stringify(s.raw) : null;
    console.log(`  raw(${raw ? raw.length : 0} ký tự): ${raw ? raw.slice(0, 500) : "(RỖNG)"}`);
    // bài nào đang cite source này?
    const cites = await db.articleSource.findMany({ where: { sourceId: s.id }, select: { articleId: true, citationNo: true } });
    console.log(`  cited bởi ${cites.length} articleSource`);
  }
}
await db.$disconnect();
