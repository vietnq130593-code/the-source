// KHẢO SÁT ĐỌC-ONLY trước khi nạp 7 paper — khuôn cards-r0 (chỉ đọc, không ghi).
// 1) Liệt kê chương của sách RAG + bài gốc từng chương (title/slug/status/tier/words).
// 2) Đối chiếu 7 tiêu đề paper (Talk2Doc, TriRAG, SkinMind, MemFolder, PseudoAct,
//    KG-Anchored, InfraRSI) chưa có trong DB (tránh trùng).
// 3) Dump 1 bài gốc làm mẫu cấu trúc (title + 1.200 ký tự đầu + trường metadata).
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql:// — dừng"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";

// 1) chương + bài
const chs = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true, title: true, description: true } });
console.log(`SÁCH có ${chs.length} chương:`);
for (const c of chs) {
  const arts = await db.article.findMany({
    where: { chapterId: c.id },
    select: { title: true, slug: true, status: true, tier: true, lang: true, chapterOrder: true, wordCount: true, projectId: true, categories: true },
    orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
  });
  console.log(`\n#order ${c.order} :: ${c.title} :: id=${c.id} :: ${arts.length} bài`);
  arts.forEach((a, i) => console.log(`  ${i + 1}. [${a.status}/${a.tier}/${a.lang}] w=${a.wordCount} ord=${a.chapterOrder} proj=${a.projectId ? "CÓ" : "-"} :: ${a.title}`));
}

// 2) đối chiếu 7 paper — tìm theo từ khoá tiêu đề trong title/slug
const keys = ["Talk2Doc", "TriRAG", "SkinMind", "MemFolder", "PseudoAct", "KG-Anchored", "InfraRSI", "Patient Q&A", "Triple-based Knowledge", "Graph Probing", "Memory Folding", "Pseudocode Synthesis", "Power System Professional", "Recursive Self-Improvement"];
console.log("\n\nĐỐI CHIẾU 7 paper trong DB (tránh trùng):");
for (const k of keys) {
  const hit = await db.article.findMany({
    where: { OR: [{ title: { contains: k, mode: "insensitive" } }, { slug: { contains: k.toLowerCase().replace(/[^a-z0-9]+/g, "-") } }] },
    select: { title: true, slug: true, status: true, chapterId: true },
  });
  console.log(`  "${k}": ${hit.length ? hit.map(h => `${h.title} [${h.status}]`).join(" | ") : "KHÔNG có"}`);
}
// cả bảng Source (DOI/title)
const doiKeys = ["10.3390/electronics15112362", "Talk2Doc", "TriRAG", "SkinMind", "MemFolder", "PseudoAct", "InfraRSI"];
console.log("\nBảng Source:");
for (const k of doiKeys) {
  const s = await db.source.findMany({ where: { OR: [{ doi: { contains: k } }, { title: { contains: k, mode: "insensitive" } }] }, select: { title: true, doi: true, venue: true, sourceKind: true } });
  console.log(`  Source "${k}": ${s.length ? s.map(x => `${x.title} doi=${x.doi} kind=${x.sourceKind}`).join(" | ") : "KHÔNG có"}`);
}

// 3) mẫu cấu trúc 1 bài gốc (ch2 Fusion, bài đầu)
const ch2 = chs.find(c => c.order === 2);
if (ch2) {
  const a = await db.article.findFirst({ where: { chapterId: ch2.id }, orderBy: { chapterOrder: "asc" }, select: { title: true, slug: true, summary: true, status: true, tier: true, categories: true, settings: true, appendix: true, contentMd: true } });
  if (a) {
    console.log(`\n\nMẪU BÀI GỐC (ch2 đầu tiên): "${a.title}"`);
    console.log(`  slug=${a.slug} · status=${a.status} · tier=${a.tier} · categories=${JSON.stringify(a.categories)}`);
    console.log(`  summary=${a.summary}`);
    console.log(`  settings=${JSON.stringify(a.settings)?.slice(0, 300)}`);
    console.log(`  appendix keys=${a.appendix ? Object.keys(a.appendix).join(",") : "null"} · appendix len=${a.appendix ? JSON.stringify(a.appendix).length : 0}`);
    const words = (a.contentMd || "").match(/\S+/g) || [];
    console.log(`  contentMd: ${words.length} từ · 1.200 ký tự đầu:\n${(a.contentMd || "").slice(0, 1200)}`);
  }
}
// tổng số bài toàn DB
const total = await db.article.count();
console.log(`\nTỔNG bài toàn DB: ${total}`);
await db.$disconnect();
