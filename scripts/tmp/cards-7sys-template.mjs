// Xác định khuôn ghi Article nguyên liệu sách: bài "Proposition-Level Retrieval" (approved).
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

// a) bài Proposition-Level làm khuôn
const a = await db.article.findFirst({ where: { title: { contains: "Proposition-Level" } } });
if (a) {
  console.log("KHUÔN Proposition-Level:");
  const { id, projectId, title, slug, summary, tier, lang, status, githubPath, wordCount, chapterId, chapterOrder, categories, publishedAt, createdAt, settings, appendix, contentVi, titleVi, parentArticleId, writtenById } = a;
  console.log({ id, projectId, title, slug, summary, tier, lang, status, githubPath, wordCount, chapterId, chapterOrder, categories, publishedAt, createdAt, hasSettings: !!settings, hasAppendix: !!appendix, hasVi: !!contentVi, titleVi, parentArticleId, writtenById });
  console.log("contentMd 600 đầu:", (a.contentMd || "").slice(0, 600));
  console.log("contentMd 400 cuối:", (a.contentMd || "").slice(-400));
  const srcs = await db.articleSource.findMany({ where: { articleId: a.id }, select: { citationNo: true, sourceId: true } });
  console.log("articleSources:", srcs.length, "citationNos:", srcs.map(s => s.citationNo).join(","));
}

// b) số bài KHÔNG có projectId toàn DB + status đếm
const noProj = await db.article.count({ where: { projectId: null } });
console.log(`\nBài projectId=null toàn DB: ${noProj}`);
const byStatus = await db.article.groupBy({ by: ["status"], _count: true });
console.log("Theo status:", byStatus.map(s => `${s.status}:${s._count}`).join(" · "));

// c) chapterOrder max từng chương liên quan
for (const [name, cid] of [["ch1-query", "a558759c-d86b-44e0-88d2-3e1d21184537"], ["ch2-fusion", "da3926a2-b18c-4be0-938e-ad0a3c7010e0"]]) {
  const arts = await db.article.findMany({ where: { chapterId: cid }, select: { chapterOrder: true, title: true }, orderBy: { chapterOrder: "asc" } });
  const max = Math.max(...arts.map(x => x.chapterOrder ?? -1));
  console.log(`${name}: ${arts.length} bài · chapterOrder max=${max}`);
}
await db.$disconnect();
