// TB chỉ thị 12/12/2026 — trả lời câu hỏi "đã có hệ thống RAG nào được đề cập trong 4 chương
// đã biên tập chưa, hay các hệ RAG đều ở chương sau?" (CHỈ ĐỌC — không đụng nội dung sách).
// Kèm: quét mọi chỗ xuất hiện "The Source" (thương hiệu app cá nhân — TB chỉ thị bỏ tên)
// và lưu dump body 4 chương + danh sách bài gốc gán cho 5 chương đang chờ.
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
const OUT = "/home/z/my-project/the-source/scripts/tmp/sys-scan-report.txt";
const lines = [];
const say = (s) => { lines.push(s); };

// ── Danh sách hệ RAG / kiến trúc có tên (case-sensitive trừ nơi ghi chú) ──
const SYSTEMS = [
  ["GraphRAG", /GraphRAG/g],
  ["LightRAG", /LightRAG/g],
  ["HippoRAG", /HippoRAG/g],
  ["RAPTOR", /\bRAPTOR\b/g],
  ["Self-RAG", /Self-RAG/g],
  ["CRAG / Corrective RAG", /\bCRAG\b|Corrective[ -]RAG/g],
  ["Adaptive-RAG", /Adaptive[- ]RAG/g],
  ["RAG-Fusion", /RAG[- ]Fusion/g],
  ["HyDE", /\bHyDE\b/g],
  ["FLARE", /\bFLARE\b/g],
  ["REALM", /\bREALM\b/g],
  ["RETRO", /\bRETRO\b/g],
  ["DPR / Dense Passage Retrieval", /\bDPR\b|Dense Passage Retrieval/g],
  ["ColBERT", /ColBERT/g],
  ["PLAID", /\bPLAID\b/g],
  ["SPLADE", /\bSPLADE\b/g],
  ["RankGPT", /RankGPT/g],
  ["RankZephyr", /RankZephyr/g],
  ["RankLLaMA", /RankLLaMA/g],
  ["MonoT5 / RankT5", /\b(?:MonoT5|RankT5)\b/g],
  ["STAR-RAG", /STAR-RAG/g],
  ["mmRAG", /\bmmRAG\b/g],
  ["TagRAG", /TagRAG/g],
  ["ToR-RAG / Tree-of-Retrieval", /ToR-RAG|[Tt]ree[- ]of[- ][Rr]etrieval/g],
  ["CommunityKG-RAG", /CommunityKG(?:-RAG)?/g],
  ["InfraRSI", /InfraRSI/g],
  ["HybridRAG", /HybridRAG/g],
  ["TriRAG", /TriRAG/g],
  ["Talk2Doc", /Talk2Doc/g],
  ["De-TarDis", /De-TarDis/g],
  ["SkinMind", /SkinMind/g],
  ["MemFolder", /MemFolder/g],
  ["HiVe-Mem", /HiVe-Mem/g],
  ["mKG-RAG", /mKG-RAG/g],
  ["Think-on-Graph", /Think-on-Graph/g],
  ["CobbleAI", /CobbleAI/g],
  ["PseudoAct", /PseudoAct/g],
  ["Bandit (bandit-enhanced)", /bandit/gi],
  ["KG-Anchored RAG", /KG-Anchored/g],
  ["LongRAG", /\bLongRAG\b/g],
  ["MemoRAG", /MemoRAG/g],
  ["ColPali", /ColPali/g],
  ["ColQwen", /ColQwen/g],
  ["MiniMax", /MiniMax/g],
  ["TruthfulRAG", /TruthfulRAG/gi],
  ["MemOnce", /MemOnce/g],
  ["Search-R1", /Search-R1/g],
  ["R1-Searcher", /R1-Searcher/g],
  ["Search-o1", /Search-o1/g],
  ["DeepResearcher", /DeepResearcher/g],
  ["WebThinker", /WebThinker/g],
  ["ReAct", /\bReAct\b/g],
  ["RAGAS", /\bRAGAS\b/g],
  ["TruLens", /\bTruLens\b/g],
  ["Leiden", /\bLeiden\b/g],
  ["Lost in the Middle", /[Ll]ost in the [Mm]iddle/g],
  ["Entity resolution", /entity resolution/gi],
  ["Naive RAG", /[Nn]aive RAG/g],
  ["Advanced RAG", /[Aa]dvanced RAG/g],
  ["Modular RAG", /[Mm]odular RAG/g],
  ["Agentic RAG", /[Aa]gentic RAG/g],
  ["Hybrid RAG (2 từ)", /Hybrid RAG/g],
  ["RRF", /\bRRF\b/g],
  ["Reciprocal Rank Fusion", /Reciprocal Rank Fusion/gi],
  ["BM25", /\bBM25\b/g],
  ["Late chunking", /[Ll]ate chunking/g],
  ["Contextual Retrieval", /contextual retrieval/gi],
  ["Contextual embeddings", /contextual embeddings/gi],
];

const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
const clip = (s) => s.replace(/\s+/g, " ").slice(0, 130);

// ── 1. Sách + 9 chương ──
const book = await db.book.findUnique({ where: { id: BOOK } });
say(`# QUÉT HỆ RAG XUẤT HIỆN — sách "${book.title}"${book.subtitle ? " — " + book.subtitle : ""}`);
say(`author=${book.author || "(n/a)"} · description=${clip(book.description || "(n/a)")}`);
say("");
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" } });
const sections = await db.bookSection.findMany({ where: { bookId: BOOK } });
const secMap = new Map(sections.map((s) => [s.key, s.contentMd]));
say(`## DANH SÁCH ${chapters.length} CHƯƠNG (order · title · body)`);
const chBodies = [];
for (const ch of chapters) {
  const body = secMap.get(`body:${ch.id}`) || "";
  const has = body.length > 0;
  chBodies.push({ ch, body, has });
  say(`- #${ch.order} ${ch.title} — ${has ? `body ${wc(body)} từ · ${citeCount(body)} trích` : "CHƯA CÓ BODY (đang chờ)"}${ch.description ? " · desc: " + clip(ch.description) : ""}`);
}
say("");

// ── 2. Bài gốc gán từng chương (cho thấy các hệ planned cho chương sau) ──
say("## BÀI GỐC GÁN THEO CHƯƠNG");
for (const { ch } of chBodies) {
  const arts = await db.article.findMany({ where: { chapterId: ch.id }, select: { title: true, chapterOrder: true }, orderBy: { createdAt: "asc" } });
  say(`### #${ch.order} ${ch.title} — ${arts.length} bài:`);
  for (const a of arts) say(`  - ${a.title}`);
  say("");
}

// ── 3. Quét hệ RAG trong body 4 chương ĐÃ biên tập ──
say("## HỆ RAG CÓ TÊN XUẤT HIỆN TRONG BODY (4 chương đã biên tập)");
const done = chBodies.filter((x) => x.has);
for (const { ch, body } of done) {
  say(`### #${ch.order} ${ch.title}`);
  for (const [name, re] of SYSTEMS) {
    const fresh = new RegExp(re.source, re.flags);
    const hits = body.match(fresh) || [];
    if (hits.length) {
      const reCtx = new RegExp(re.source, re.flags);
      const m = reCtx.exec(body);
      const ctx = m ? clip(body.slice(Math.max(0, m.index - 70), m.index + 60)) : "";
      say(`  ${name}: ${hits.length} lần | đầu: …${ctx}…`);
    }
  }
  say("");
}

// ── 4. Quét "The Source" / "the source" trên MỌI section + tiêu đề sách ──
say("## QUÉT 'THE SOURCE' (thương hiệu — TB chỉ thị bỏ) TOÀN BỘ SECTIONS");
let ts = 0;
for (const s of sections) {
  if (!s.contentMd) continue;
  const re = /the[ -]source/gi;
  let m;
  const seen = [];
  while ((m = re.exec(s.contentMd)) !== null) {
    ts++;
    const ctx = s.contentMd.slice(Math.max(0, m.index - 90), m.index + m.index === 0 ? 120 : m.index + 90).replace(/\s+/g, " ");
    seen.push(`[${ts}] ${s.key} @${m.index}: …${clip(ctx)}…`);
  }
  if (seen.length) say(seen.join("\n"));
}
if (ts === 0) say("(không match nào)");
say(`\nTổng match "the[ -]source" (chưa phân biệt danh từ chung/tmux riêng): ${ts}`);
say(`Book.title=${book.title} | subtitle=${book.subtitle || ""} | author=${book.author || ""}`);

fs.writeFileSync(OUT, lines.join("\n"));
console.log(`Đã ghi ${OUT} (${lines.length} dòng). Match "the source": ${ts}`);

// ── 5. Dump body 4 chương để đọc tiếp nếu cần ──
for (const { ch, body } of done) {
  const slug = `sys-scan-ch${ch.order}`;
  fs.writeFileSync(`/home/z/my-project/the-source/scripts/tmp/${slug}.md`, body);
  console.log(`dump ${slug}.md — ${wc(body)} từ`);
}
await db.$disconnect();
