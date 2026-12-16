// ĐỢT 1 (R0-1) — DUMP TOÀN VĂN 9 BÀI CHƯƠNG 6 "Self-Reflection & Retrieval Error Correction" (16/12/2026)
// Khuôn: c5-r0-dump.mjs (đợt 1 ch5 — tách body/appendix/refs) · kết nối theo c6-plan-measure.mjs.
// CHỈ ĐỌC — đợt 1 KHÔNG ghi DB (nguyên tắc kế hoạch c6-rounds-plan.md đợt 1).
// Kết quả: c6-r0-bodies.txt (9 bài core) · c6-r0-appendices.txt · c6-r0-refs.txt
//          c6-r0-structure.txt (heading ##/### từng bài + số từ từng khối — ration worklist)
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
const chId = "996c7448-a809-4365-b4aa-c0bce340a06a"; // Self-Reflection & Retrieval Error Correction (display Chapter 6)

const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;

// chốt bài = phần trước "## Research Appendix" và "## References"
function splitArticle(md) {
  const mApx = md.match(/^##\s*Research Appendix\s*$/im);
  const mRef = md.match(/^##\s*References\s*$/im);
  const cutApx = mApx ? mApx.index : md.length;
  const cutRef = mRef && mRef.index < cutApx ? mRef.index : cutApx;
  return {
    body: md.slice(0, cutRef).trim(),
    refs: mRef && mRef.index < cutApx ? md.slice(mRef.index, cutApx).trim() : "",
    appx: mApx ? md.slice(mApx.index).trim() : "",
  };
}

// cấu trúc heading ## / ### + số từ từng khối (ration cho worklist đích từ từng khối)
function structure(md) {
  const lines = md.split("\n");
  const out = [];
  let cur = null, buf = [];
  const flush = () => { if (cur) out.push({ h: cur, words: wc(buf.join("\n")) }); };
  for (const ln of lines) {
    const m = ln.match(/^(#{2,3})\s+(.*)$/);
    if (m) { flush(); cur = `${m[1].length === 2 ? "##" : "###"} ${m[2].trim()}`; buf = []; }
    else if (cur) buf.push(ln);
  }
  flush();
  return out;
}

const arts = await db.article.findMany({
  where: { chapterId: chId, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
  select: { id: true, title: true, slug: true, contentMd: true, wordCount: true, status: true },
});

let bodies = "", appx = "", refs = "", struct = "";
const refCount = {};
console.log(`════ ${arts.length} BÀI GỐC CH6 ════`);
arts.forEach((a, i) => {
  const md = a.contentMd ?? "";
  const parts = splitArticle(md);
  const tag = `@@@@ [${String(i + 1).padStart(2, "0")}] ${a.title}\n@@@@ SLUG: ${a.slug}\n@@@@ DB-ID: ${a.id}\n@@@@ STATUS: ${a.status} · wordCount ${a.wordCount ?? "?"} · body ${wc(parts.body)} từ · refs ${wc(parts.refs)} từ · appx ${parts.appx ? wc(parts.appx) + " từ" : "(không)"}`;
  bodies += `\n\n${tag}\n${parts.body}\n`;
  if (parts.refs) refs += `\n\n@@@@ [${String(i + 1).padStart(2, "0")}] ${a.title}\n${parts.refs}\n`;
  if (parts.appx) appx += `\n\n@@@@ [${String(i + 1).padStart(2, "0")}] ${a.title}\n${parts.appx}\n`;
  // đếm lượt trích [n] trong body (ration cho đợt 3 dồn số [109]+)
  const cites = [...parts.body.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number));
  const uniq = [...new Set(cites)];
  refCount[i + 1] = { total: cites.length, uniq: uniq.length };
  // structure
  struct += `\n@@@@ [${String(i + 1).padStart(2, "0")}] ${a.title} — body ${wc(parts.body)} từ · ${uniq.length} nguồn duy nhất (${cites.length} lượt)\n`;
  for (const s of structure(parts.body)) struct += `  ${s.h} — ${s.words} từ\n`;
  console.log(`· [${String(i + 1).padStart(2, "0")}] ${a.title.slice(0, 66)} | body ${wc(parts.body)} | trích ${cites.length} lượt/${uniq.length} duy nhất | ${parts.appx ? "appx ✓" : "appx ✗"}`);
});

const sumBody = arts.reduce((t, a) => t + wc(splitArticle(a.contentMd ?? "").body), 0);
const sumRefs = Object.values(refCount).reduce((t, r) => t + r.total, 0);
const sumUniq = Object.values(refCount).reduce((t, r) => t + r.uniq, 0);
console.log(`\nTỔNG body 9 bài: ${sumBody} từ · trích ${sumRefs} lượt / ${sumUniq} duy nhất-từng-bài (đợt 3 sẽ gộp trùng giữa các bài → ước 20–30 nguồn mới [109]+)`);

writeFileSync("/home/z/my-project/scripts/tmp/c6-r0-bodies.txt", bodies);
writeFileSync("/home/z/my-project/scripts/tmp/c6-r0-appendices.txt", appx || "(không bài nào có Research Appendix)");
writeFileSync("/home/z/my-project/scripts/tmp/c6-r0-refs.txt", refs);
writeFileSync("/home/z/my-project/scripts/tmp/c6-r0-structure.txt", struct + `\nTỔNG body 9 bài: ${sumBody} từ · trích ${sumRefs} lượt / ${sumUniq} duy nhất-từng-bài\n`);
console.log(`\nĐÃ GHI: c6-r0-bodies.txt (${bodies.length} chars) · c6-r0-refs.txt (${refs.length}) · c6-r0-appendices.txt (${appx.length}) · c6-r0-structure.txt (${struct.length})`);
await db.$disconnect();
