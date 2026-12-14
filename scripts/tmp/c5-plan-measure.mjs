// KẾ HOẠCH CH5 "Summary Trees & Knowledge Graphs" (14/12/2026) — đo tỷ lệ giữ
// nguyên liệu toàn sách + liệt kê 11 bài gốc ch5 (tiêu đề, core/tổng từ, heading ##)
// để thiết kế kế hoạch chia đợt triển khai đầy đủ số lượng + chiều sâu.
// Khuôn: c4-plan-measure.mjs (đợt ch4) · connect theo cards-r7-verify.mjs (post-recycle).
import { createRequire } from "module";
import { writeFileSync } from "fs";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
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

const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;
const trunc = (s, n = 70) => (s || "").replace(/\s+/g, " ").trim().slice(0, n);

function splitSections(md) {
  const lines = (md || "").split("\n");
  const map = []; let cur = null, buf = [];
  for (const ln of lines) {
    const m = ln.match(/^##\s+(.*)$/);
    if (m) { if (cur) map.push({ h: cur, text: buf.join("\n") }); cur = m[1].trim(); buf = []; }
    else if (cur) buf.push(ln);
  }
  if (cur) map.push({ h: cur, text: buf.join("\n") });
  return map;
}
function coreWords(a) {
  const secs = splitSections(a.contentMd);
  const coreSecs = secs.filter(s => !/^references$/i.test(s.h) && !/research appendix|dataset/i.test(s.h));
  return coreSecs.reduce((t, s) => t + wc(s.h) + wc(s.text), 0);
}

// ══════ 1. BAND 4 CHƯƠNG ĐÃ BIÊN TẬP (thước so sánh) ══════
const chapters = await db.chapter.findMany({
  where: { bookId: BOOK },
  orderBy: { order: "asc" },
  select: { id: true, order: true, title: true },
});
console.log("════ DANH SÁCH CHƯƠNG SÁCH ════");
const CH = {};
for (const c of chapters) {
  CH[`ch${c.order}`] = c.id;
  console.log(`  #${c.order} ${trunc(c.title, 60)} — ${c.id}`);
}

console.log(`\n════ TỶ LỆ GIỮ NGUYÊN LIỆU — CÁC CHƯƠNG ĐÃ BIÊN TẬP ════`);
const edited = [0, 1, 2, 3].map((o) => `ch${o}`);
for (const k of edited) {
  const id = CH[k];
  const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  const bodyW = wc(bodySec?.contentMd);
  const arts = await db.article.findMany({
    where: { chapterId: id, parentArticleId: null, status: { not: "rejected" } },
    orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
  });
  const totalCore = arts.reduce((t, a) => t + coreWords(a), 0);
  const totalAll = arts.reduce((t, a) => t + wc(a.contentMd), 0);
  console.log(`${k.toUpperCase()}: body ${bodyW} | ${arts.length} bài | core ${totalCore} = ${(bodyW / totalCore * 100).toFixed(1)}% | toàn bộ ${totalAll} = ${(bodyW / totalAll * 100).toFixed(1)}%`);
}

// ══════ 2. PHÂN TÍCH CH5: 11 BÀI GỐC ══════
const ch5Id = CH.ch4;
const arts = await db.article.findMany({
  where: { chapterId: ch5Id, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
});
const detail = [];
console.log(`\n════ ${arts.length} BÀI GỐC CH5 (Summary Trees & Knowledge Graphs) ════`);
for (const a of arts) {
  const core = coreWords(a);
  const total = wc(a.contentMd);
  const secs = splitSections(a.contentMd).map(s => s.h);
  detail.push({ title: a.title, core, total, secs });
  console.log(`\n· ${trunc(a.title, 90)} [core ${core} / toàn ${total}]`);
  console.log(`  headings: ${secs.map(h => trunc(h, 30)).join(" | ")}`);
}
const sumCore = detail.reduce((t, d) => t + d.core, 0);
const sumAll = detail.reduce((t, d) => t + d.total, 0);
console.log(`\nTỔNG ${arts.length} bài: core ${sumCore} | toàn bộ ${sumAll}`);

// ══════ 3. BODY CH5 HIỆN TẠI + MỐC KHÔI PHỤC ══════
const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${ch5Id}` } } });
const b = wc(bodySec?.contentMd);
console.log(`\nBODY CH5 HIỆN TẠI: ${b} từ`);
if (b > 0) {
  const hs = [...bodySec.contentMd.matchAll(/^## .*$/gm)].map(m => m[0]);
  console.log(`  ${hs.length} mục; trích duy nhất: ${[...new Set([...bodySec.contentMd.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number)))].length}`);
}
for (const m of [0.34, 0.44, 0.46, 0.54]) {
  const target = Math.round(m * sumAll);
  console.log(`mốc ${(m * 100).toFixed(0)}% thước toàn bộ: body ≈ ${target} từ (cần +${target - b})`);
}
for (const m of [0.52, 0.57]) {
  const target = Math.round(m * sumCore);
  console.log(`mốc ${(m * 100).toFixed(0)}% thước core: body ≈ ${target} từ (cần +${target - b})`);
}

// ══════ 4. NHÂN DIỆN HỆ RAG trong 11 bài (đếm tên — thước "nhiều hệ") ══════
const SYSTEMS = [
  "RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG",
  "MemGPT", "Letta", "Mem0", "Zep", "Graphiti", "PageRank", "Personalized PageRank",
  "Graph Neural Network", "GNN", "Leiden", "community detection",
  "knowledge graph", "summary tree", "recursive summarization", "hierarchical",
  "Random Walk", "memory", "RAG-Star", "GRAG", "SiReRAG", "O1Replicant", "KARP",
];
console.log(`\n════ ĐẾM NHẮC TÊN HỆ/KHÁI NIỆM TRONG 11 BÀI (thước hệ RAG chương này) ════`);
const counts = {};
for (const s of SYSTEMS) counts[s] = 0;
const perArticle = detail.map((d) => ({ ...d, hits: {} }));
arts.forEach((a, i) => {
  const text = a.contentMd || "";
  for (const s of SYSTEMS) {
    const re = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    const n = (text.match(re) || []).length;
    if (n > 0) { counts[s] += n; perArticle[i].hits[s] = n; }
  }
});
const sorted = Object.entries(counts).filter(([, n]) => n > 0).sort((x, y) => y[1] - x[1]);
for (const [s, n] of sorted) console.log(`  ${s}: ${n}`);
console.log(`\n── Phân bổ theo bài ──`);
perArticle.forEach((d, i) => {
  const top = Object.entries(d.hits).sort((x, y) => y[1] - x[1]).slice(0, 6).map(([s, n]) => `${s}(${n})`).join(", ");
  console.log(`  bài ${String(i + 1).padStart(2, "0")} ${trunc(d.title, 52)} [${d.core}] → ${top || "(không nhắc hệ trong danh sách)"}`);
});

writeFileSync("/home/z/my-project/scripts/tmp/c5-plan-measure.txt",
  `${arts.length} bài ch5: core ${sumCore} / toàn bộ ${sumAll}\nbody hiện ${b} từ\n` +
  detail.map(d => `${d.title} [core ${d.core}/toàn ${d.total}]`).join("\n") + "\n");
await db.$disconnect();
