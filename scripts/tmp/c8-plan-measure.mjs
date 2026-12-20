// KẾ HOẠCH CH8 "Measuring RAG — RAGAS, Golden Sets & LLM-as-Judge" (theo chỉ thị TB
// 20/12: mỗi chương cấu trúc khác nhau nên SỐ ĐỢT CO GIÃN THEO CHƯƠNG — ch8 sàn KHÔNG
// DƯỚI 11.000 TỪ). Đo nguyên liệu 6 bài gốc ch8: tiêu đề, core/tổng từ, headings, trích
// duy nhất, mật độ hệ/khái niệm + quét cross-chapter ch0–ch7 để thiết kế băng khoán riêng.
// Khuôn: c7-plan-measure.mjs — KHÁC NGUỒN DỮ LIỆU: đọc SNAPSHOT CỤC BỘ
// db/book-snapshot.json (pull 19/12 09:43, byte-verify đợt 11/12) — restriction 402
// exceed_egress_quota: 0 egress, không chạm Prisma/REST/Management API.
import { readFileSync, writeFileSync } from "fs";

const snap = JSON.parse(readFileSync("/home/z/my-project/db/book-snapshot.json", "utf8"));
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35"; // THE SOURCE
const chs = snap.chapters.filter((c) => c.bookId === BOOK).sort((a, b) => a.order - b.order);
const CH = {}; // order -> chapter
for (const c of chs) CH[c.order] = c;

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
const subHeads = (md) => ((md || "").match(/^###\s+/gm) || []).length;

// ══════ 1. DANH SÁCH CHƯƠNG + SỐ BÀI (đối chiếu bang trạng thái toàn sách) ══════
console.log("════ DANH SÁCH CHƯƠNG SÁCH (THE SOURCE) ════");
for (const c of chs) {
  const n = snap.articles.filter((a) => a.chapterId === c.id && !a.parentArticleId && a.status !== "rejected").length;
  const bodySec = snap.sections.find((s) => s.key === `body:${c.id}`);
  console.log(`  order ${c.order} ${trunc(c.title, 62)} — ${n} bài — body ${bodySec ? wc(bodySec.contentMd) : 0} từ — ${c.id}`);
}

// ══════ 2. TỶ LỆ GIỮ NGUYÊN LIỆU — CHƯƠNG ĐÃ BIÊN TẬP ch0–ch7 ══════
console.log(`\n════ TỶ LỆ GIỮ NGUYÊN LIỆU — CHƯƠNG ĐÃ BIÊN TẬP (ch0–ch7) ════`);
for (const o of [0, 1, 2, 3, 4, 5, 6].map((x) => (x === 6 ? 6 : x))) {
  const id = CH[o].id;
  const bodySec = snap.sections.find((s) => s.key === `body:${id}`);
  const bodyW = wc(bodySec?.contentMd);
  const arts = snap.articles.filter((a) => a.chapterId === id && !a.parentArticleId && a.status !== "rejected");
  const totalCore = arts.reduce((t, a) => t + coreWords(a), 0);
  const totalAll = arts.reduce((t, a) => t + wc(a.contentMd), 0);
  // mapping display: order 0 → §1.x … order 6 (Routers) → §7.x; ch8 = order 8 → §8.x
  console.log(`order ${o} → display §${o + 1}.x: body ${bodyW} | ${arts.length} bài | core ${totalCore} = ${(bodyW / totalCore * 100).toFixed(1)}% | toàn bộ ${totalAll} = ${(bodyW / totalAll * 100).toFixed(1)}%`);
}

// ══════ 3. PHÂN TÍCH CH8: 6 BÀI GỐC (order 8 — hiển thị Chapter 8, heading §8.x) ══════
const ch8Id = CH[8].id;
const arts = snap.articles
  .filter((a) => a.chapterId === ch8Id && !a.parentArticleId && a.status !== "rejected")
  .sort((a, b) => (a.chapterOrder ?? 0) - (b.chapterOrder ?? 0) || String(a.createdAt).localeCompare(String(b.createdAt)));
console.log(`\n════ CH8 (chapterId ${ch8Id}) — ${arts.length} BÀI GỐC ════`);
const detail = [];
for (const a of arts) {
  const core = coreWords(a);
  const total = wc(a.contentMd);
  const secs = splitSections(a.contentMd).map(s => s.h);
  const nRefs = [...new Set([...(a.contentMd || "").matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap(m => m[1].split(", ").map(Number)))].length;
  detail.push({ title: a.title, core, total, secs, nRefs, subs: subHeads(a.contentMd) });
  console.log(`\n· ${trunc(a.title, 95)} [core ${core} / toàn ${total} / ${nRefs} trích duy nhất / ${secs.length} mục ## / ${subHeads(a.contentMd)} heading con ###]`);
  console.log(`  headings: ${secs.map(h => trunc(h, 40)).join(" | ")}`);
}
const sumCore = detail.reduce((t, d) => t + d.core, 0);
const sumAll = detail.reduce((t, d) => t + d.total, 0);
const sumRefs = detail.reduce((t, d) => t + d.nRefs, 0);
const sumSubs = detail.reduce((t, d) => t + d.subs, 0);
console.log(`\nTỔNG ${arts.length} bài: core ${sumCore} | toàn bộ ${sumAll} | trích duy nhất chưa gộp ${sumRefs} | heading con ### ${sumSubs}`);
const bodySec8 = snap.sections.find((s) => s.key === `body:${ch8Id}`);
console.log(`BODY CH8 HIỆN TẠI: ${bodySec8 ? wc(bodySec8.contentMd) : 0} từ`);

// ══════ 4. SÀN KHOÁN TB 11.000 ĐỐI CHIẾU ══════
console.log(`\n── SÀN KHOÁN TB 11.000 (chỉ thị 20/12: 'không dưới 11.000 từ') đối chiếu nguyên liệu ──`);
for (const t of [11000, 11500, 12000, 12500, 13000]) {
  console.log(`mốc ${t}: = ${(t / sumCore * 100).toFixed(1)}% core | = ${(t / sumAll * 100).toFixed(1)}% toàn bộ`);
}

// ══════ 5. NHẬN DIỆN HỆ/KHÁI NIỆM TRONG 6 BÀI (domaine đo lường ch8) ══════
const SYSTEMS = [
  "RAGAS", "golden set", "golden dataset", "golden data", "LLM-as-judge", "LLM-as-a-judge",
  "LLM as a judge", "judge", "human evaluation", "human evaluator", "human annotator",
  "inter-rater", "inter-annotator", "agreement", "Cohen", "Krippendorff", "faithfulness",
  "answer relevancy", "answer relevance", "context precision", "context recall",
  "context relevancy", "specialized metric", "specialized metrics", "holistic",
  "benchmark", "evaluation", "DSPy", "compilation", "compile", "optimizer",
  "pipeline optimization", "component", "regression test", "regression testing",
  "regression suite", "silent", "degradation", "drift", "monitoring", "CI/CD",
  "unit test", "test set", "coverage", "representativeness", "annotation",
  "ground truth", "position bias", "verbosity bias", "length bias", "self-enhancement",
  "self-preference", "calibration", "variance", "statistical significance",
  "confidence interval", "bootstrap", "ARES", "TruLens", "DeepEval", "pairwise",
  "pointwise", "Likert", "rubric", "verdict", "proxy", "reference-free",
  "MRR", "nDCG", "hit rate", "precision", "recall", "F1", "ablation",
  "judge model", "ensemble", "majority vote", "judge agreement",
];
console.log(`\n════ ĐẾM NHẮC TÊN HỆ/KHÁI NIỆM TRONG ${arts.length} BÀI ════`);
const counts = {};
const perArticle = detail.map((d) => ({ ...d, hits: {} }));
arts.forEach((a, i) => {
  const text = a.contentMd || "";
  for (const s of SYSTEMS) {
    const re = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    const n = (text.match(re) || []).length;
    if (n > 0) { counts[s] = (counts[s] || 0) + n; perArticle[i].hits[s] = n; }
  }
});
const sorted = Object.entries(counts).sort((x, y) => y[1] - x[1]);
for (const [s, n] of sorted) console.log(`  ${s}: ${n}`);
console.log(`\n── Phân bổ theo bài ──`);
perArticle.forEach((d, i) => {
  const top = Object.entries(d.hits).sort((x, y) => y[1] - x[1]).slice(0, 8).map(([s, n]) => `${s}(${n})`).join(", ");
  console.log(`  bài ${String(i + 1).padStart(2, "0")} ${trunc(d.title, 54)} [core ${d.core}] → ${top || "(không nhắc trong danh sách)"}`);
});

// ══════ 6. QUÉT CROSS-CHAPTER ch0–ch7 + preface (đón transition + spot cũ) ══════
console.log(`\n════ QUÉT CROSS-CHAPTER ch0–ch7 + preface — khái niệm trục ch8 (để đợt 1 chốt mức chạm) ════`);
const TERMS = ["golden set", "RAGAS", "LLM-as-judge", "LLM as a judge", "faithfulness", "DSPy",
  "regression test", "regression testing", "regression suite", "specialized metric",
  "context precision", "answer relevancy", "judge model", "benchmark", "evaluation pipeline"];
const bodyKeys = [0, 1, 2, 3, 4, 5, 6].map((o) => `body:${CH[o].id}`);
for (const key of ["preface", ...bodyKeys]) {
  const sec = snap.sections.find((s) => s.key === key);
  if (!sec) continue;
  const label = key === "preface" ? "preface" : `ch${[0, 1, 2, 3, 4, 5, 6].find((o) => `body:${CH[o].id}` === key)} body`;
  const hits = [];
  for (const t of TERMS) {
    const n = ((sec.contentMd || "").match(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")) || []).length;
    if (n > 0) hits.push(`${t}(${n})`);
  }
  console.log(`  ${label.padEnd(10)}: ${hits.join(" · ") || "(0 hit)"}`);
}
// §7.12 đã hứa gì cho ch8 — trích câu transition
const routersBody = snap.sections.find((s) => s.key === `body:${CH[6].id}`).contentMd;
const s712 = routersBody.slice(routersBody.indexOf("## 7.12"));
const promise = (s712.match(/golden[^.]*\./i) || [""])[0];
console.log(`\n§7.12 transition đã hứa (đoạn chứa 'golden'): ${trunc(promise, 220)}`);

writeFileSync("/home/z/my-project/scripts/tmp/c8-plan-measure.txt",
  `${arts.length} bài ch8: core ${sumCore} / toàn bộ ${sumAll} / trích chưa gộp ${sumRefs} / heading con ### ${sumSubs}\nbody hiện ${bodySec8 ? wc(bodySec8.contentMd) : 0} từ\n` +
  detail.map(d => `${d.title} [core ${d.core}/toàn ${d.total}]`).join("\n") + "\n");
console.log("\n→ đã ghi scripts/tmp/c8-plan-measure.txt");
