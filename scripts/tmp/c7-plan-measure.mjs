// KẾ HOẠCH CH7 "Routers, Active Retrieval & Agentic RAG" (theo yêu cầu TB) — đo tỷ lệ
// giữ nguyên liệu toàn sách + liệt kê 12 bài gốc ch7 (tiêu đề, core/tổng từ, heading ##)
// để thiết kế kế hoạch chia đợt triển khai đầy đủ số lượng + chiều sâu (sàn KHÔNG DƯỚI 22.000).
// Khuôn: c6-plan-measure.mjs (đợt ch6) · c5-plan-measure.mjs (đợt ch5).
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

// ══════ 1. DANH SÁCH CHƯƠNG + SỐ BÀI MỖI CHƯƠNG ══════
const chapters = await db.chapter.findMany({
  where: { bookId: BOOK },
  orderBy: { order: "asc" },
  select: { id: true, order: true, title: true },
});
console.log("════ DANH SÁCH CHƯƠNG SÁCH ════");
const CH = {};
for (const c of chapters) {
  CH[`ch${c.order}`] = c.id;
  const n = await db.article.count({
    where: { chapterId: c.id, parentArticleId: null, status: { not: "rejected" } },
  });
  console.log(`  #${c.order} ${trunc(c.title, 60)} — ${n} bài — ${c.id}`);
}

console.log(`\n════ TỶ LỆ GIỮ NGUYÊN LIỆU — CÁC CHƯƠNG ĐÃ BIÊN TẬP (ch0–ch6) ════`);
const edited = [0, 1, 2, 3, 4, 5, 6].map((o) => `ch${o}`);
for (const k of edited) {
  const id = CH[k];
  if (!id) { console.log(`${k.toUpperCase()}: không tìm thấy order này — bỏ qua`); continue; }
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

// ══════ 2. PHÂN TÍCH CH7: 12 BÀI GỐC ══════
// ch7 hiển thị = order 6 (khuôn: ch5 hiển thị = order 4 · ch6 hiển thị = order 5)
const ch7Id = CH.ch6;
console.log(`\n════ CH7 (chapterId ${ch7Id}) ════`);
const arts = await db.article.findMany({
  where: { chapterId: ch7Id, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
});
const detail = [];
console.log(`\n════ ${arts.length} BÀI GỐC CH7 (Routers, Active Retrieval & Agentic RAG) ════`);
for (const a of arts) {
  const core = coreWords(a);
  const total = wc(a.contentMd);
  const secs = splitSections(a.contentMd).map(s => s.h);
  const nRefs = [...new Set([...(a.contentMd || "").matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number)))].length;
  detail.push({ title: a.title, core, total, secs, nRefs });
  console.log(`\n· ${trunc(a.title, 90)} [core ${core} / toàn ${total} / ${nRefs} trích duy nhất]`);
  console.log(`  headings: ${secs.map(h => trunc(h, 34)).join(" | ")}`);
}
const sumCore = detail.reduce((t, d) => t + d.core, 0);
const sumAll = detail.reduce((t, d) => t + d.total, 0);
console.log(`\nTỔNG ${arts.length} bài: core ${sumCore} | toàn bộ ${sumAll}`);
const sumRefCites = detail.reduce((t, d) => t + d.nRefs, 0);
console.log(`tổng lượt trích duy nhất (chưa gộp trùng chéo): ${sumRefCites}`);

// ══════ 3. BODY CH7 HIỆN TẠI ══════
const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${ch7Id}` } } });
const b = wc(bodySec?.contentMd);
console.log(`\nBODY CH7 HIỆN TẠI: ${b} từ`);
if (b > 0) {
  const hs = [...bodySec.contentMd.matchAll(/^## .*$/gm)].map(m => m[0]);
  console.log(`  ${hs.length} mục; trích duy nhất: ${[...new Set([...bodySec.contentMd.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number)))].length}`);
}
// Sàn khoán 22.000 (TB: "tổng số từ của chương này không được dưới 22.000 từ") đối chiếu
console.log(`\n── SÀN KHOÁN 22.000 đối chiếu nguyên liệu ──`);
for (const t of [22000, 23000, 24000, 25000]) {
  console.log(`mốc ${t}: = ${(t / sumCore * 100).toFixed(1)}% core | = ${(t / sumAll * 100).toFixed(1)}% toàn bộ`);
}

// ══════ 4. NHÂN DIỆN HỆ/ KHÁI NIỆM trong 12 bài ══════
const SYSTEMS = [
  "router", "routing", "route", "Self-Route", "RouteLLM", "Router",
  "adaptive retrieval", "active retrieval", "agentic", "agent", "ReAct",
  "tool calling", "function calling", "planner", "plan-and-act", "plan and act",
  "FLARE", "Search-o1", "Search\\s*R1", "DeepResearcher", "iterative retrieval",
  "dynamic retrieval", "decide", "when to retrieve", "retrieval decision",
  "multi-hop", "multi hop", "self-correction", "reflection", "Reflexion",
  "LangGraph", "LangChain", "LLM-as-a-judge", "judge", "confidence",
  "uncertainty", "probing", "verifier", "critic", "rewriting", "query decomposition",
  "sub-query", "task decomposition", "orchestration", "workflow", "state machine",
  "graph of agents", "multi-agent", "autonomous", "Search-R1", "ReSearch",
  "RQ-Refine", "UoT", "plan\\s*RAG", "Adaptive-RAG", "Self-Ask", "Self-Reflective",
];
console.log(`\n════ ĐẾM NHẮC TÊN HỆ/KHÁI NIỆM TRONG ${arts.length} BÀI ════`);
const counts = {};
const perArticle = detail.map((d) => ({ ...d, hits: {} }));
arts.forEach((a, i) => {
  const text = a.contentMd || "";
  for (const s of SYSTEMS) {
    const re = new RegExp(s, "gi");
    const n = (text.match(re) || []).length;
    if (n > 0) { counts[s.replace(/\\s\*/g, " ")] = (counts[s.replace(/\\s\*/g, " ")] || 0) + n; perArticle[i].hits[s.replace(/\\s\*/g, " ")] = n; }
  }
});
const sorted = Object.entries(counts).filter(([, n]) => n > 0).sort((x, y) => y[1] - x[1]);
for (const [s, n] of sorted) console.log(`  ${s}: ${n}`);
console.log(`\n── Phân bổ theo bài ──`);
perArticle.forEach((d, i) => {
  const top = Object.entries(d.hits).sort((x, y) => y[1] - x[1]).slice(0, 8).map(([s, n]) => `${s}(${n})`).join(", ");
  console.log(`  bài ${String(i + 1).padStart(2, "0")} ${trunc(d.title, 52)} [${d.core}] → ${top || "(không nhắc trong danh sách)"}`);
});

writeFileSync("/home/z/my-project/scripts/tmp/c7-plan-measure.txt",
  `${arts.length} bài ch7: core ${sumCore} / toàn bộ ${sumAll}\nbody hiện ${b} từ\n` +
  detail.map(d => `${d.title} [core ${d.core}/toàn ${d.total}]`).join("\n") + "\n");
await db.$disconnect();
