// ĐỢT 1 CH8 (20/12/2026) — DUMP MỘT LẦN 6 BÀI GỐC + QUÉT CROSS-CHAPTER cho rà nguyên liệu,
// card 15 ô × 6 hệ, worklist gắn đích từ (kế hoạch c8-rounds-plan.md đợt 1).
// Khuôn: c7-r10-dump.mjs (đợt 11) NHƯNG NGUỒN = SNAPSHOT CỤC BỘ db/book-snapshot.json
// (pull 19/12 09:43, byte-verify đợt 11/12 — 721KB body + 2,78MB snapshot toàn phần) —
// KỶ LUẬT EGRESS restriction 402 (kế hoạch §7.9 "ưu tiên snapshot khi chỉ cần đọc"):
// đợt 1 KHÔNG ghi DB, mọi thứ đọc cục bộ 0 egress. Drift probe duy nhất qua SQL-mgmt API
// (api.supabase.com control plane khuôn c7-r8-sql-db.mjs): length("contentMd") 6 bài
// ~0,3KB egress — chứng minh snapshot còn hiện hành (đợt 11/12 KHÔNG ghi DB, chưa ai
// đụng 6 bài ch8). Probe fail → ghi cảnh báo, dựa vào byte-verify đợt 11/12.
// Output (cache cục bộ — card + worklist + mọi scan sau đọc từ đây, 0 egress):
//   c8-r0-dumps/b1.md..b6.md   6 bài gốc ch8 (full contentMd, đánh số theo key-map)
//   c8-r0-dumps/references.md  References sách [1]-[143] (bảng tái dùng đợt 1/đợt 3)
//   c8-r0-dumps/meta.json       đếm từ + heading + trích + updatedAt + drift probe
//   c8-r0-refs.txt              References section từng bài (đối chiếu tái dùng b[n]→[x])
//   c8-r0-crosschapter.txt     quét 6 hệ chính + từ khoá mật độ cao qua preface + ch0–ch7
import { makeDb } from "./c7-r8-sql-db.mjs";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

// ── nguồn: SNAPSHOT CỤC BỘ (0 egress) ──
const snap = JSON.parse(readFileSync("/home/z/my-project/db/book-snapshot.json", "utf8"));
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const T = "/home/z/my-project/scripts/tmp";
const D = `${T}/c8-r0-dumps`;
mkdirSync(D, { recursive: true });

const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length; // quy ước c8-plan-measure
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
// regex trích: bắt cả "[1, 5]" (space) lẫn "[2,3]" (không space — b2/b3/b5/b6 dùng kiểu này)
const uniqueRefs = (md) => [...new Set([...(md || "").matchAll(/\[(\d+(?:\s*,\s*\d+)*)\]/g)].flatMap(m => m[1].split(",").map(Number)))];

// ── 6 bài ch8 theo thứ tự key-map b1–b6 (sort khuôn c8-plan-measure: chapterOrder → createdAt) ──
const chs = snap.chapters.filter(c => c.bookId === BOOK).sort((a, b) => a.order - b.order);
const CH8 = chs.find(c => c.order === 8);
if (!CH8) { console.error("★ không tìm chapter order 8 trong snapshot"); process.exit(1); }
const arts = snap.articles
  .filter(a => a.chapterId === CH8.id && !a.parentArticleId && a.status !== "rejected")
  .sort((a, b) => (a.chapterOrder ?? 0) - (b.chapterOrder ?? 0) || String(a.createdAt).localeCompare(String(b.createdAt)));
if (arts.length !== 6) { console.error(`★ kỳ vọng 6 bài ch8, snapshot có ${arts.length}`); process.exit(1); }

// Số đo khóa đối chiếu c8-plan-measure.txt (đo cùng nguồn snapshot 20/12)
const EXPECT = [ // [core, total] theo thứ tự b1..b6
  [4202, 5035], [2801, 3531], [1659, 2171], [1368, 2269], [2113, 2647], [1124, 1712],
];

const meta = { dumpedAt: new Date().toISOString(), source: "db/book-snapshot.json (pull 19/12 09:43, byte-verify đợt 11/12)", chapter: { id: CH8.id, order: CH8.order, title: CH8.title }, articles: [] };
const bodySec8 = snap.sections.find(s => s.key === `body:${CH8.id}`);
meta.bodyCh8Words = bodySec8 ? wc(bodySec8.contentMd) : 0;

console.log(`CH8 ${trunc(CH8.title, 60)} — body hiện ${meta.bodyCh8Words} từ — ${arts.length} bài gốc`);
let sumCore = 0, sumAll = 0;
const refsTxt = [];
arts.forEach((a, i) => {
  const b = `b${i + 1}`;
  const core = coreWords(a); const total = wc(a.contentMd);
  sumCore += core; sumAll += total;
  const [eC, eT] = EXPECT[i];
  const ok = core === eC && total === eT;
  const secs = splitSections(a.contentMd);
  const nH3 = ((a.contentMd || "").match(/^###\s+/gm) || []).length;
  const refsSec = secs.find(s => /^references$/i.test(s.h));
  const bodyNoRefs = secs.filter(s => !/^references$/i.test(s.h)).map(s => s.text).join("\n");
  writeFileSync(`${D}/${b}.md`, a.contentMd);
  console.log(`${ok ? "✓" : "★LỆCH"} ${b}: core ${core}/${eC} · toàn ${total}/${eT} · ${secs.length} heading ## · ${nH3} ### · trích duy nhất ${uniqueRefs(bodyNoRefs).length} — ${trunc(a.title, 80)}`);
  if (!ok) { console.error(`  đối chiếu c8-plan-measure LỆCH — DỪNG điều tra`); process.exit(1); }
  meta.articles.push({ b, id: a.id, title: a.title, core, total, headings: secs.map(s => s.h), subHeads: nH3, refsUsed: uniqueRefs(bodyNoRefs).sort((x, y) => x - y), refsTotal: refsSec ? uniqueRefs(refsSec.text).length : 0, updatedAt: a.updatedAt });
  refsTxt.push(`══ ${b} — ${a.title}\n${(refsSec ? refsSec.text : "(không có References section)").trim()}\n`);
});
if (sumCore !== 13267 || sumAll !== 17365) { console.error(`★ TỔNG ${sumCore}/${sumAll} ≠ 13.267/17.365`); process.exit(1); }
console.log(`TỔNG 6 bài: core ${sumCore} · toàn bộ ${sumAll} — khớp c8-plan-measure ±0`);
writeFileSync(`${T}/c8-r0-refs.txt`, refsTxt.join("\n"));

// ── References sách [1]-[143] (bảng tái dùng) ──
const bookRefs = snap.sections.find(s => s.key === "references");
if (bookRefs) { writeFileSync(`${D}/references.md`, bookRefs.contentMd); }
const refN = [...bookRefs.contentMd.matchAll(/^\[(\d+)\]/gm)].length;
console.log(`references sách: ${refN} mục (kỳ vọng 143) → c8-r0-dumps/references.md`);

// ── Drift probe MGMT API: length(contentMd) 6 bài — chứng minh snapshot hiện hành ──
let probeNote = "KHÔNG CHẠY";
try {
  const envLines = readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
  const env = {};
  for (const l of envLines) {
    if (!l.includes("=") || l.trim().startsWith("#")) continue;
    const ix = l.indexOf("="); let k = l.slice(0, ix).trim(), v = l.slice(ix + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    env[k] = v;
  }
  const db = makeDb(env);
  const ids = arts.map(a => `'${a.id}'`).join(",");
  const rows = await db.query(`SELECT "id", length("contentMd") AS len, "updatedAt" FROM "Article" WHERE "id" IN (${ids}) ORDER BY "updatedAt" ASC`);
  let allOk = true;
  meta.driftProbe = [];
  rows.forEach(r => {
    const i = arts.findIndex(a => a.id === r.id);
    const snapLen = (arts[i].contentMd || "").length;
    const ok = snapLen === r.len;
    if (!ok) allOk = false;
    meta.driftProbe.push({ b: `b${i + 1}`, dbLen: r.len, snapLen, ok, updatedAt: r.updatedAt });
    console.log(`${ok ? "✓" : "★LỆCH"} drift ${`b${i + 1}`}: DB length() ${r.len} == snapshot ${snapLen} · updatedAt ${r.updatedAt}`);
  });
  probeNote = allOk ? `6/6 PASS — snapshot KHỚP DB (length)` : "CÓ LỆCH — điều tra trước khi viết card";
  await db.$disconnect();
} catch (e) { probeNote = `MGMT API lỗi (${String(e).slice(0, 120)}) — dựa vào byte-verify đợt 11/12 (đợt 11/12 không ghi DB)`; }
console.log(`drift probe: ${probeNote}`);
meta.driftProbeNote = probeNote;
writeFileSync(`${D}/meta.json`, JSON.stringify(meta, null, 2));

// ── QUÉT CROSS-CHAPTER: 6 hệ chính + từ khoá mật độ cao qua preface + ch0–ch7 ──
const TERMS = {
  "golden set": /golden (?:sets?|dataset|data)/gi,
  "RAGAS": /ragas/gi,
  "ARES": /\bares\b/gi,
  "TruLens": /trulens/gi,
  "DSPy": /\bdspy\b/gi,
  "MIPRO": /\bmipro\b/gi,
  "LLM-as-judge": /llm[- ]as[- ](?:a[- ])?judge/gi,
  "faithfulness": /faithfulness/gi,
  "answer relevancy": /answer relevanc/gi,
  "context precision": /context precision/gi,
  "specialized metric": /specialized metric/gi,
  "regression test": /regression (?:test|suite|testing)/gi,
  "evaluation chasm": /evaluation chasm/gi,
  "human evaluation": /human (?:evaluation|evaluator|annotator)/gi,
  "judge model/bias": /\bjudge[s']?\b.{0,24}bias|position bias|verbosity bias|self-preference|self-enhancement/gi,
  "benchmark": /benchmark/gi,
  "silent degradation": /silent.{0,20}degradation/gi,
  "query drift": /(?:query|distribution|embedding|data) drift/gi,
};
const scan = {};
const labelOf = {};
for (const c of chs) {
  if (c.order === 8 || c.order === 7) continue; // ch7 = order 6 (Routers) — xem CHS mapping
}
const ORDERS = [0, 1, 2, 3, 4, 5, 6].map(o => chs.find(c => c.order === o)).filter(Boolean);
const labelFor = (o) => (o === 6 ? "ch7 Routers" : `ch${o} ${trunc(ORDERS.find(c => c.order === o)?.title, 22)}`);
const targets = [["preface", snap.sections.find(s => s.key === "preface")]];
for (const c of ORDERS) targets.push([labelFor(c.order), snap.sections.find(s => s.key === `body:${c.id}`)]);
const out = [`QUÉT CROSS-CHAPTER ĐỢT 1 CH8 — preface + ch0–ch7 (nguồn: snapshot cục bộ · 0 egress)`, ``];
const hitDetail = {};
for (const [label, sec] of targets) {
  const text = sec ? sec.contentMd || "" : "";
  const hits = [];
  for (const [name, re0] of Object.entries(TERMS)) {
    const re = new RegExp(re0.source, "gi");
    const ms = [...text.matchAll(re)];
    if (ms.length) {
      hits.push(`${name}(${ms.length})`);
      (hitDetail[name] ??= []).push(...ms.map(m => ({ ch: label, idx: m.index, snip: text.slice(Math.max(0, m.index - 60), m.index + 90).replace(/\s+/g, " ") })));
    }
  }
  out.push(`${label.padEnd(26)}: ${hits.join(" · ") || "(0 hit)"}`);
}
// vị trí § của hit quan trọng (golden set / faithfulness / context precision / RAGAS / DSPy / regression)
out.push(``, `── Vị trí § của hit hệ chính (để chốt "chỗ cũ tham chiếu ngắn") ──`);
for (const name of ["golden set", "RAGAS", "DSPy", "LLM-as-judge", "faithfulness", "context precision", "specialized metric", "regression test", "human evaluation", "benchmark"]) {
  const det = hitDetail[name] || [];
  if (!det.length) { out.push(`  ${name}: 0 hit toàn ch0–ch7+preface`); continue; }
  const perCh = {};
  for (const h of det) {
    const key = h.ch;
    (perCh[key] ??= []).push(h);
  }
  const lines = [];
  for (const [ch, arr] of Object.entries(perCh)) {
    const secs = [];
    if (ch !== "preface") {
      // tìm heading § gần nhất trước mỗi hit
      const secObj = targets.find(t => t[0] === ch)[1];
      const text = secObj.contentMd || "";
      for (const h of arr) {
        const before = text.slice(0, h.idx);
        const hs = [...before.matchAll(/^##\s+([^\n]+)$/gm)];
        const last = hs.length ? hs[hs.length - 1][1].trim() : "(intro)";
        if (!secs.includes(last)) secs.push(last);
      }
    }
    lines.push(`${ch}${secs.length ? ` @${secs.map(s => trunc(s, 34)).join(" | ")}` : ""} ×${arr.length}`);
  }
  out.push(`  ${name}: ${lines.join(" · ")}`);
}
// §7.12 lời hứa cho ch8
const routers = ORDERS.find(c => c.order === 6);
const rBody = snap.sections.find(s => s.key === `body:${routers.id}`).contentMd;
const s712 = rBody.slice(rBody.indexOf("## 7.12"));
const promise = (s712.match(/[^.\n]*golden[^.\n]*\./i) || [""])[0];
out.push(``, `§7.12 lời hứa ch8 (intro ch8 PHẢI đón đúng thứ tự golden sets → judges → regression):`, `  ${trunc(promise, 300)}`);
const outTxt = out.join("\n");
writeFileSync(`${T}/c8-r0-crosschapter.txt`, outTxt);
console.log(`\n→ đã ghi c8-r0-dumps/ (6 bài + references + meta.json) · c8-r0-refs.txt · c8-r0-crosschapter.txt`);
console.log(`egress toàn đợt dump: ~0,3KB (drift probe duy nhất) — mọi scan đọc snapshot/dump cục bộ`);
