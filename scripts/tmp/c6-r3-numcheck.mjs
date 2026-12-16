// ĐỢT 4 CH6 (18/12/2026) — NUMCHECK: rà MỌI con số trong body:ch6 đối chiếu 9 bài gốc.
// Khuôn c5-r3-numcheck.mjs v2: (a) nguồn ch6 gộp 1 file → slice 9 bài theo marker @@@@ [0X];
// (b) gán mục theo vị trí heading; (c) chuẩn hoá en-dash→hyphen + bỏ dấu phẩy khi đối chiếu.
// CHỈ ĐỌC — không ghi DB. Output: c6-r3-number-raw.txt + console.
import { createRequire } from "module";
import { writeFileSync, readFileSync } from "fs";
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const T = "/home/z/my-project/scripts/tmp";

const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } })).contentMd;
const SRC = readFileSync(`${T}/c6-r0-bodies.txt`, "utf-8");

// ── slice 9 bài theo marker @@@@ [0X] ──
const artTxt = {};
const markerRe = /@@@@ \[(\d{2})\]/g;
const marks = [...SRC.matchAll(markerRe)].map((m) => ({ b: +m[1], idx: m.index }));
// b1 bắt đầu từ đầu file (marker [01] ở đầu — nếu không có thì b1 = SRC.slice(0, marks[0] đầu tiên khác))
let b1Start = 0;
if (marks.length && marks[0].b === 1) b1Start = marks[0].idx;
const byNum = {};
for (const m of marks) byNum[m.b] = m.idx;
const order = marks.map((m) => m.b);
for (let i = 0; i < order.length; i++) {
  const b = order[i];
  const from = byNum[b];
  const to = i + 1 < order.length ? byNum[order[i + 1]] : SRC.length;
  artTxt[b] = SRC.slice(from, to);
}
for (let b = 1; b <= 9; b++) if (!artTxt[b]) throw new Error(`thiếu slice bài b${b}`);

// bài nuôi từng mục: §6.1←b1 · §6.2←b5 · §6.3←b2 · §6.4←b9 · §6.5←b6 · §6.6←b7 · §6.7←b8 · §6.8←b4 · §6.9←b3
const SEC_FEED = { 1: 1, 2: 5, 3: 2, 4: 9, 5: 6, 6: 7, 7: 8, 8: 4, 9: 3 };

// vị trí heading để gán mục CHÍNH XÁC (tính trên CÙNG chuỗi stripped — cùng hệ chỉ số)
const stripped = body
  .replace(/\[\d+(?:,\s*\d+)*\]/g, "§")
  .replace(/§\s?6\.\d+((\s?[–-]\s?)?(§\s?6\.\d+)|,\s§\s?6\.\d+)*/g, "§"); // tham chiếu mục nội bộ
const heads = [...stripped.matchAll(/^## 6\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
function secAt(i) {
  let s = 0;
  for (const h of heads) if (h.idx <= i) s = h.sec;
  return s;
}
// chuẩn hoá để đối chiếu: en-dash → hyphen, bỏ comma trong số
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(SRC);
const artN = {}; for (let b = 1; b <= 9; b++) artN[b] = norm(artTxt[b]);

// ── 1) trích xuất mọi con số dữ liệu ──
const seen = new Map();
const re = /(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g;
let m;
while ((m = re.exec(stripped))) {
  const num = m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  const sec = secAt(m.index);
  const ctx = stripped.slice(Math.max(0, m.index - 80), m.index + 40).replace(/\s+/g, " ").trim();
  if (!seen.has(num)) seen.set(num, []);
  seen.get(num).push({ sec, ctx });
}

// ── 2) đối chiếu từng số: kho nguồn + bài nuôi mục xuất hiện ──
const rows = [];
let nOK = 0, nFeedOK = 0, nMiss = 0;
const misses = [];
for (const [num, occ] of seen) {
  const bare = norm(num.replace(/%|K/, ""));
  const inSrc = SRCn.includes(bare);
  const secs = [...new Set(occ.map((o) => o.sec))].filter((s) => s >= 1 && s <= 10);
  const feedHit = [];
  for (const s of secs) if (SEC_FEED[s] && artN[SEC_FEED[s]].includes(bare)) feedHit.push(`b${SEC_FEED[s]}`);
  const inFeed = feedHit.length > 0;
  if (inSrc) nOK++; else nMiss++;
  if (inFeed) nFeedOK++;
  if (!inSrc) misses.push({ num, sec: occ[0].sec, ctx: occ[0].ctx });
  rows.push(
    `${num.padStart(9)} | kho:${inSrc ? "CO" : "KHONG"} | bai-nuoi:${inFeed ? feedHit.join(",") : "—"} | §${occ[0].sec} | ${occ[0].ctx.slice(-76)}`
  );
}
console.log(`════ ${seen.size} CON SỐ DỮ LIỆU KHÁC NHAU TRONG BODY ════`);
console.log(`   thấy trong kho nguồn (chuẩn hoá dash/comma): ${nOK}/${seen.size} · ★ KHÔNG thấy: ${nMiss}`);
console.log(`   thấy trong BÀI NUÔI của mục xuất hiện đầu:    ${nFeedOK}/${seen.size}`);
for (const miss of misses)
  console.log(`     ★ §6.${miss.sec} ${miss.num.padEnd(8)} | …${miss.ctx.slice(-80)}`);
writeFileSync(`${T}/c6-r3-number-raw.txt`, rows.join("\n"));

// ── 3) probe trọng điểm: số card chốt PHẢI có trong đúng bài nuôi ──
console.log(`\n════ PROBE TRỌNG ĐIỂM (số card chốt — đúng bài nuôi) ════`);
const probes = [
  ["60% token savings (sparse reading)", "60%", 1, "b1[11]→[21]: 60% savings khi ghép reflection"],
  ["CRAG +34% factual", "34%", 5, "b5[6]→[18]: +34% factual accuracy"],
  ["CRAG −28% hallucination rates", "28%", 5, "b5[6]→[18]: −28% hallucination rates"],
  ["CRAG +41% complex", "41%", 5, "b5[6]→[18]: +41% faster complex"],
  ["CRAG +56% time-sensitive", "56%", 5, "b5[6]→[18]: +56% time-sensitive"],
  ["CRAG 2.3× processing", "2.3", 5, "b5[6]: 2.3× processing"],
  ["CRAG 1.8× memory", "1.8", 5, "b5[6]: 1.8× memory"],
  ["CRAG 3.2× API", "3.2", 5, "b5[6]: 3.2× API calls"],
  ["CRAG ngưỡng 0.85 medical", "0.85", 5, "b5[2]→[11]: medical 0.85"],
  ["CRAG ngưỡng 0.7 general", "0.7", 5, "b5[2]→[11]: general 0.7"],
  ["CRAG 78% rewrites thừa", "78%", 5, "b5[2]: 0.9+ → 78% unnecessary"],
  ["CRAG melanoma +40% survival", "40%", 5, "b5[7]→[40]: 2023 FDA +40% survival"],
  ["CRAG 85-95% fact-based", "85-95%|85–95%", 5, "b5[9]→[115]: accuracy theo loại"],
  ["CRAG medical 92/76", "92%", 5, "b5[9]: 92% treatment / 76% emerging"],
  ["CRAG legal 88/65", "88%", 5, "b5[9]: 88% established / 65% novel"],
  ["CRAG technical 85", "85%", 5, "b5[9]: technical 85%"],
  ["b2 web 3-5× response", "3-5x|3–5x|3-5 times|3–5 times", 2, "b2[9]→[21]: web 3-5× response times"],
  ["b2 grader +5-10%", "5-10%|5–10%", 2, "b2[9]→[21]: grader +5-10% processing"],
  ["b2 rewriting +20-30%", "20-30%|20–30%", 2, "b2[3]→[4]: rewriting +20-30%"],
  ["b2 web +200-500%", "200-500%|200–500%", 2, "b2[9]→[21]: web +200-500%"],
  ["b2 rewriting +15-25% accuracy", "15-25%|15–25%", 2, "b2[4]→[12]: misalign +15-25%"],
  ["b2 grader sót 30%", "30%", 2, "b2[7]→[37]: misclassify 30% misaligned"],
  ["b2 KB hỏng 40% attempts", "40%", 2, "b2[7]→[37]: up to 40% retrieval attempts"],
  ["b2 web giải 70-85% absence", "70-85%|70–85%", 2, "b2[6]→[116]: web 70-85%"],
  ["b2 rewriting 10-15% absence", "10-15%|10–15%", 2, "b2[6]→[116]: rewriting 10-15%"],
  ["b2 adaptive +20-30%", "20-30%|20–30%", 2, "b2[8]→[18]: adaptive +20-30%"],
  ["b2 grader-first 40-60%", "40-60%|40–60%", 2, "b2[9]→[21]: grader-first −40-60%"],
  ["b2 rewrite-first 25-35%", "25-35%|25–35%", 2, "b2[4]→[12]: rewrite-first −25-35%"],
  ["b2 web-first 50-70%", "50-70%|50–70%", 2, "b2[6]→[116]: web-first −50-70%"],
  ["b2 10.000 queries/ngày", "10,000|10000", 2, "b2[9]→[21]: 10,000 queries daily"],
  ["b2 2-4 GPU-hours", "2-4|2–4", 2, "b2[9]→[21]: save 2-4 GPU-hours"],
  ["b2 memory 1-2%", "1-2%|1–2%", 2, "b2[9]→[21]: grader +1-2% memory"],
  ["b2 memory 30-50%", "30-50%|30–50%", 2, "b2[9]→[21]: web +30-50% memory"],
  ["b2 KG 80-90% vs vector 60-70%", "80-90%|80–90%", 2, "b2[3]→[4]: KG 80-90% phân biệt"],
  ["b2 adaptive future +30-50%", "30-50%|30–50%", 2, "b2[5]→[28]: adaptive +30-50%"],
  ["b2 parallel −20-40% response", "20-40%|20–40%", 2, "b2[7]→[37]: parallel −20-40%"],
  ["b9 early-rejection 40 to 60%", "40 to 60%|40-60%", 9, "b9[7]→[85]: downstream −40-60% (body dạng chữ — quy tắc 7 cards-internal)"],
  ["b9 rewriting 35-50%", "35-50%|35–50%", 9, "b9[6]→[82]: cross-lingual 35-50%"],
  ["b9 web 2-3×", "2-3|2–3", 9, "b9[4]→[21]: web 2-3× internal"],
  ["b9 grader 30-50% rẻ hơn", "30-50%|30–50%", 9, "b9[2]→[18]: operational 30-50% lower"],
  ["b9 rewriting 25-40%", "25-40%|25–40%", 9, "b9[2]→[18]: 25-40% savings"],
  ["b9 web-gap 20-30%", "20-30%|20–30%", 9, "b9[11]→[41]: gaps >20-30%"],
  ["b9 ML +15-20%", "15-20%|15–20%", 9, "b9[3,13]→[8],[28]: ML +15-20%"],
  ["b7 prompt (0-100%)", "0-100%", 7, "b7[5]→[65]: prompt verbatim"],
  ["b7 medical abstain 90%", "90%", 7, "b7 §Abstain: below 90%"],
  ["b8 quadratic-or-worse", "quadratically", 8, "b8[2]→[37]: grows quadratically or worse"],
  ["b4 40% drop", "40%", 4, "b4[1]→[37]: drop by as much as 40%"],
  ["b4 ratio 30%/70%", "30%", 4, "b4[1]→[37]: 30% distractor / 70% relevant"],
  ["b6 order-of-magnitude", "order of magnitude|order-of-magnitude", 6, "b6[9]→[118]: order of magnitude reduction"],
];
let pOK = 0;
for (const [label, needle, feed, desc] of probes) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–"), n.replace(/–/g, "-")]);
  const bodyHit = vs.some((v) => body.includes(v));
  const feedHit = vs.some((v) => artN[feed].includes(v));
  const ok = bodyHit && feedHit;
  if (ok) pOK++;
  console.log(`   ${ok ? "PASS" : "★CHECK"} ${label.padEnd(34)} body:${bodyHit ? "✓" : "✗"} b${feed}:${feedHit ? "✓" : "✗"} — ${desc}`);
}
console.log(`   → probe đạt: ${pOK}/${probes.length}`);

// ── 4) chống lặp số chéo chương + quy tắc đặc biệt ──
console.log(`\n════ CHỐNG LẶP SỐ + QUY TẮC ĐẶC BIỆT ════`);
let n28 = 0, n28ok = 0;
for (const m28 of body.matchAll(/28%/g)) {
  n28++;
  const ctx = body.slice(Math.max(0, m28.index - 70), m28.index + 70);
  const kèm = /hallucination rates/.test(ctx);
  if (kèm) n28ok++;
  console.log(`   28% @ …${ctx.replace(/\s+/g, " ").slice(0, 130)}… → ${kèm ? "kèm 'hallucination rates' ✓" : "★ BARE — vi phạm"}`);
}
console.log(`   22% (STAR-RAG card ch2 — CẤM ở ch6): ${/\b22%/.test(body) ? "★ VI PHẠM" : "KHÔNG có — ĐẠT"}`);
console.log(`   34% (CRAG [18] — chỉ §6.2): ${[...body.matchAll(/34%/g)].map((x) => "§6." + secAt(x.index)).join(", ")} — chuẩn: 1 lượt §6.2`);
let n4060 = 0;
for (const x of body.matchAll(/40–60%/g)) { n4060++; console.log(`   40–60% @ §6.${secAt(x.index)} (chuẩn: 1 lượt §6.3)`); }
let n4060w = 0;
for (const x of body.matchAll(/40 to 60%/g)) { n4060w++; console.log(`   "40 to 60%" @ §6.${secAt(x.index)} (chuẩn: 1 lượt §6.4)`); }
console.log(`   → 28%: ${n28} lượt (${n28ok} kèm ngữ cảnh) · 40–60%: ${n4060} · "40 to 60%": ${n4060w}`);

await db.$disconnect();
