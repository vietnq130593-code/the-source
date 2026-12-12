// ĐÁNH GIÁ LẠI CH4 (11/12/2026) — đo tỷ lệ giữ nguyên liệu ch1-ch4 + liệt kê 9 bài gốc
// (tiêu đề, core/tổng từ, heading ##) để thiết kế kế hoạch chia đợt triển khai đầy đủ.
// Khuôn: c3-r4-retention.mjs (core = bài trừ References/Research Appendix).
import { createRequire } from "module";
import { writeFileSync } from "fs";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH = {
  ch1: "e34477c1-4c33-474f-83f1-84854b8bf911",
  ch2: "a558759c-d86b-44e0-88d2-3e1d21184537",
  ch3: "da3926a2-b18c-4be0-938e-ad0a3c7010e0",
  ch4: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555",
};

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

console.log("════ TỶ LỆ GIỮ NGUYÊN LIỆU SO SÁNH 4 CHƯƠNG ════");
for (const [k, id] of Object.entries(CH)) {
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

// ══════ PHÂN TÍCH CH4: 9 BÀI GỐC ══════
const arts = await db.article.findMany({
  where: { chapterId: CH.ch4, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
});
const detail = [];
console.log(`\n════ 9 BÀI GỐC CH4 ════`);
for (const a of arts) {
  const core = coreWords(a);
  const total = wc(a.contentMd);
  const secs = splitSections(a.contentMd).map(s => s.h);
  detail.push({ title: a.title, core, total, secs });
  console.log(`\n· ${trunc(a.title, 90)} [core ${core} / toàn ${total}]`);
  console.log(`  headings: ${secs.map(h => trunc(h, 34)).join(" | ")}`);
}
const sumCore = detail.reduce((t, d) => t + d.core, 0);
const sumAll = detail.reduce((t, d) => t + d.total, 0);
console.log(`\nTỘNG 9 bài: core ${sumCore} | toàn bộ ${sumAll}`);

// body ch4 hiện tại: số mục + trích
const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH.ch4}` } } });
const hs = [...bodySec.contentMd.matchAll(/^## .*$/gm)].map(m => m[0]);
console.log(`\nBODY CH4 HIỆN TẠI: ${wc(bodySec.contentMd)} từ | ${hs.length} mục | ${(wc(bodySec.contentMd) / sumAll * 100).toFixed(1)}% (toàn bộ) / ${(wc(bodySec.contentMd) / sumCore * 100).toFixed(1)}% (core)`);
for (const h of hs) console.log("  " + h.slice(0, 78));
const cites = [...new Set([...bodySec.contentMd.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number)))];
console.log(`số trích duy nhất: ${cites.length}`);

// ước lượng các mốc khôi phục
const b = wc(bodySec.contentMd);
for (const m of [0.34, 0.44, 0.46, 0.54]) {
  const target = Math.round(m * sumAll);
  console.log(`mốc ${(m * 100).toFixed(0)}% thước toàn bộ: body ≈ ${target} từ (cần +${target - b})`);
}

writeFileSync("/home/z/my-project/the-source/scripts/tmp/c4-plan-measure.txt",
  `9 bài ch4: core ${sumCore} / toàn bộ ${sumAll}\nbody hiện ${b} từ = ${(b / sumAll * 100).toFixed(1)}% (toàn bộ) / ${(b / sumCore * 100).toFixed(1)}% (core)\n` +
  detail.map(d => `${d.title} [core ${d.core}/toàn ${d.total}]`).join("\n"));
await db.$disconnect();
