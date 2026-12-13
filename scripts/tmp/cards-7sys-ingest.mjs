// NẠP 7 PAPER GỐC VÀO DB — Talk2Doc, TriRAG, SkinMind, MemFolder, PseudoAct,
// KG-Anchored RAG, InfraRSI (TB chỉ thị 13/12/2026: xử lý 7 hệ trước worklist).
// Khuôn cards-r0: guard (slug chưa tồn tại — idempotent) + dry-run mặc định,
// --apply mới ghi. Mỗi bài: Article (nguyên liệu sách) + ArticleSource → Source có sẵn
// (citationNo 1; TriRAG 2 source → 1=ICSC 2=IJSC-extension, draft dùng [1]/[2]).
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const path = require("node:path");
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
const APPLY = process.argv.includes("--apply");
const TMP = "/home/z/my-project/the-source/scripts/tmp";
const DRAFTS = `${TMP}/cards-7sys-drafts`;

// Gán chương theo vị trí trích [n] trong body sách hiện tại:
// ch1 Query Transformation: [41] KG-Anchored, [49] PseudoAct · ch2 Fusion: [61] Talk2Doc ×7,
// [63] TriRAG (backmatter), [65] SkinMind ×2, [80] InfraRSI · ch3 Units: [77] MemFolder.
const CH1 = "a558759c-d86b-44e0-88d2-3e1d21184537"; // Query Transformation
const CH2 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0"; // Fusion & Rerank
const CH3 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555"; // Retrieval Units
const SPEC = [
  { file: "kg-anchored-rag-precision-anchored-retrieval-for-power-system-documents.md", ch: CH1, ord: 5, srcKey: "KG-Anchored RAG: Retrieval-Augmented Generation" },
  { file: "pseudoact-pseudocode-synthesis-for-planning-and-action-control-in-llm-agents.md", ch: CH1, ord: 6, srcKey: "PseudoAct: Leveraging Pseudocode Synthesis" },
  { file: "talk2doc-weighted-knowledge-graphs-for-patient-question-answering-systems.md", ch: CH2, ord: 7, srcKey: "Talk2Doc: A Patient Q A system" },
  { file: "trirag-triple-based-knowledge-graph-retrieval-for-question-answering.md", ch: CH2, ord: 8, srcKey: "TriRAG: Enhancing Retrieval-Augmented Generation", src2Key: "Extending TriRAG for Advancing" },
  { file: "skinmind-agentic-graph-probing-for-reliable-multimodal-dermatology-ai.md", ch: CH2, ord: 9, srcKey: "SkinMind: Equipping Agentic RAG" },
  { file: "infrarsi-recursive-self-improvement-for-llm-training-infrastructure.md", ch: CH2, ord: 10, srcKey: "InfraRSI: Harnessing Recursive" },
  { file: "memfolder-structure-guided-memory-folding-for-efficient-agent-memory.md", ch: CH3, ord: 9, srcKey: "MemFolder: Structure-Guided Memory Folding" },
];

// Guard 1: mọi file draft tồn tại + đủ bài
const missing = SPEC.filter(s => !fs.existsSync(`${DRAFTS}/${s.file}`));
if (missing.length) { console.error("THIẾU draft:", missing.map(m => m.file)); process.exit(1); }

// Guard 2: slug chưa tồn tại (idempotent — bỏ chạy lại nếu đã nạp)
const plans = SPEC.map(s => {
  const md = fs.readFileSync(`${DRAFTS}/${s.file}`, "utf-8");
  const title = (md.match(/^# (.+)$/m) || [])[1]?.trim();
  const summary = (md.match(/^## (.+)$/m) || [])[1]?.trim();
  const slug = s.file.replace(/\.md$/, "");
  const words = (md.match(/\S+/g) || []).length;
  // kiểm tra nguyên tắc sách: 0 ký tự ngoài ASCII-in-Markdown (không CJK/Việt)
  const bad = [...md].filter(c => c.charCodeAt(0) > 0x24ff && !"—–…‘’“”×→±≤≥·".includes(c));
  return { ...s, md, title, summary, slug, words, badChars: bad.length };
});
for (const p of plans) {
  if (!p.title || !p.summary) { console.error(`Parse thất bại ${p.file}: title/summary thiếu`); process.exit(1); }
  if (p.badChars) { console.error(`${p.file}: ${p.badChars} ký tự ngoài phạm vi an toàn — dừng`); process.exit(1); }
}

// Guard 3: nguồn Source khớp đủ (mỗi bài ≥1, TriRAG 2)
for (const p of plans) {
  p.sources = [];
  for (const key of [p.srcKey, p.src2Key].filter(Boolean)) {
    const s = await db.source.findFirst({ where: { title: { contains: key } }, select: { id: true, title: true } });
    if (!s) { console.error(`Source không tìm thấy: "${key}"`); process.exit(1); }
    p.sources.push(s);
  }
}

console.log(`KẾ HOẠCH nạp 7 bài (APPLY=${APPLY}):`);
for (const p of plans) {
  const dup = await db.article.findFirst({ where: { slug: p.slug }, select: { id: true, title: true } });
  console.log(`  ${dup ? "ĐÃ CÓ (bỏ qua)" : "mới"} :: ${p.title} :: ${p.words} từ :: ${p.sources.length} source :: ch=${p.ch.slice(0, 8)} ord=${p.ord}${dup ? ` :: id=${dup.id}` : ""}`);
  p.dup = !!dup;
}

if (!APPLY) { console.log("\nDRY-RUN — chạy lại với --apply để ghi DB."); await db.$disconnect(); process.exit(0); }

// Ghi — chỉ những bài chưa có
let created = 0, linked = 0;
for (const p of plans) {
  if (p.dup) continue;
  const a = await db.article.create({
    data: {
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      tier: "quick",
      lang: "en",
      status: "approved", // khuôn "Proposition-Level" — nguyên liệu sách đã duyệt, chưa publish blog
      contentMd: p.md,
      wordCount: p.words,
      chapterId: p.ch,
      chapterOrder: p.ord,
      categories: ["formal"],
    },
  });
  created++;
  for (let i = 0; i < p.sources.length; i++) {
    await db.articleSource.create({ data: { articleId: a.id, sourceId: p.sources[i].id, citationNo: i + 1 } });
    linked++;
  }
  console.log(`ĐÃ TẠO ${a.slug} (${a.id}) · ${p.sources.length} ArticleSource`);
}
console.log(`\nXONG: ${created} Article tạo · ${linked} ArticleSource liên kết.`);
await db.$disconnect();
