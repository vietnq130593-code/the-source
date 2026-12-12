// PHASE 0 — dump bài gốc ch0 + ch1 (theo chapterId) để làm nguyên liệu card.
// Khuôn c1-dump-articles.ts / c2-dump-articles.ts. Xuất 1 file/chương:
// ===== ARTICLE <i>/<title> ===== + contentMd.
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
const TMP = "/home/z/my-project/the-source/scripts/tmp";
const CHS = [
  { n: 0, id: "e34477c1-4c33-474f-83f1-84854b8bf911", out: "cards-ch0-articles.txt" },
  { n: 1, id: "a558759c-d86b-44e0-88d2-3e1d21184537", out: "cards-ch1-articles.txt" },
];
for (const { n, id, out } of CHS) {
  const arts = await db.article.findMany({
    where: { chapterId: id },
    select: { title: true, contentMd: true, chapterOrder: true },
    orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
  });
  const parts = [];
  let words = 0;
  arts.forEach((a, i) => {
    const body = a.contentMd || "";
    words += (body.match(/\S+/g) || []).length;
    parts.push(`===== ARTICLE ${i + 1}/${arts.length} :: ${a.title} =====\n${body}`);
  });
  fs.writeFileSync(`${TMP}/${out}`, parts.join("\n\n"));
  console.log(`ch#${n}: ${arts.length} bài · ${words} từ → ${out}`);
}
// Xác minh dumps ch2/ch3 cũ còn nguyên
for (const f of ["c3-bodies.txt", "c4-bodies.txt"]) {
  const p = `${TMP}/${f}`;
  const ok = fs.existsSync(p);
  const w = ok ? (fs.readFileSync(p, "utf-8").match(/\S+/g) || []).length : 0;
  const n = ok ? (fs.readFileSync(p, "utf-8").match(/===== ARTICLE/g) || []).length : 0;
  console.log(`${f}: ${ok ? "CÓ" : "THẤT"} · ${n} đoạn marker · ${w} từ`);
}
await db.$disconnect();
