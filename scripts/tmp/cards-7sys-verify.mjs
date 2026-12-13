// VERIFY sau nạp 7 paper — độc lập với script nạp: đọc lại DB + đếm + đối chiếu.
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
const SLUGS = [
  "kg-anchored-rag-precision-anchored-retrieval-for-power-system-documents",
  "pseudoact-pseudocode-synthesis-for-planning-and-action-control-in-llm-agents",
  "talk2doc-weighted-knowledge-graphs-for-patient-question-answering-systems",
  "trirag-triple-based-knowledge-graph-retrieval-for-question-answering",
  "skinmind-agentic-graph-probing-for-reliable-multimodal-dermatology-ai",
  "infrarsi-recursive-self-improvement-for-llm-training-infrastructure",
  "memfolder-structure-guided-memory-folding-for-efficient-agent-memory",
];
let fail = 0;
const ck = (name, ok, detail = "") => { console.log(`${ok ? "PASS" : "FAIL"} · ${name}${detail ? " · " + detail : ""}`); if (!ok) fail++; };

// 1) 7 bài tồn tại + đúng trường
const arts = await db.article.findMany({ where: { slug: { in: SLUGS } } });
ck("7 bài tồn tại", arts.length === 7, `${arts.length}/7`);
const CHS = { a558759c: "ch1", da3926a2: "ch2", cfbc638f: "ch3" };
for (const a of arts) {
  const ch = CHS[a.chapterId.slice(0, 8)] || `?(${a.chapterId.slice(0, 8)})`;
  const words = (a.contentMd.match(/\S+/g) || []).length;
  const h1 = (a.contentMd.match(/^# /gm) || []).length;
  const h2 = (a.contentMd.match(/^## /gm) || []).length;
  const badChar = [...a.contentMd].filter(c => c.charCodeAt(0) > 0x24ff && !"—–…‘’“”×→±≤≥·".includes(c)).length;
  const brand = (/The Source|THE SOURCE/.test(a.contentMd)) ? 1 : 0; // chỉ dạng thương hiệu; danh từ chung "the source" được giữ
  ck(`${a.slug.slice(0, 40)}`, a.status === "approved" && a.tier === "quick" && a.lang === "en" && a.wordCount === words && h1 === 1 && h2 >= 7 && badChar === 0 && brand === 0 && !a.projectId,
    `${ch} ord=${a.chapterOrder} w=${words} h2=${h2} status=${a.status} badChar=${badChar} brand=${brand}`);
  // cover tồn tại
  const cover = `/home/z/my-project/the-source/public/images/articles/${a.slug}/cover.png`;
  ck(`  cover.png`, fs.existsSync(cover) && fs.statSync(cover).size > 5000, `${fs.existsSync(cover) ? fs.statSync(cover).size : 0} bytes`);
}

// 2) ArticleSource: mỗi bài có ≥1 link tới đúng Source paper
for (const a of arts) {
  const srcs = await db.articleSource.findMany({ where: { articleId: a.id }, select: { citationNo: true, sourceId: true } });
  const names = [];
  for (const s of srcs) {
    const src = await db.source.findUnique({ where: { id: s.sourceId }, select: { title: true } });
    names.push(`[${s.citationNo}] ${src?.title?.slice(0, 50)}`);
  }
  const cites = [...new Set((a.contentMd.match(/\[\d+\]/g) || []).map(x => x))];
  ck(`ArticleSource ${a.slug.slice(0, 30)}`, srcs.length >= 1 && cites.every(c => parseInt(c.slice(1, -1)) <= srcs.length), `${names.join(" | ")} · cites trong body: ${cites.join("")}`);
}

// 3) chương đếm mới
for (const [id, name, want] of [["a558759c-d86b-44e0-88d2-3e1d21184537", "ch1 Query Transformation", 7], ["da3926a2-b18c-4be0-938e-ad0a3c7010e0", "ch2 Fusion & Rerank", 11], ["cfbc638f-4c75-4655-ac7c-aaf5c4bce555", "ch3 Retrieval Units", 10]]) {
  const n = await db.article.count({ where: { chapterId: id } });
  ck(`${name} có ${want} bài`, n === want, `${n}/${want}`);
}
// 4) tổng DB
const total = await db.article.count();
ck("Tổng bài DB = 163", total === 163, `${total}`);
console.log(fail === 0 ? "\nVERIFY TẤT CẢ PASS" : `\nCÓ ${fail} FAIL`);
await db.$disconnect();
