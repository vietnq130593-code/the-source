// ĐỢT 4 CH7 (18/12/2026) — NUMCHECK: rà MỌI con số trong body:ch7 đối chiếu 12 bài gốc.
// Khuôn c6-r3-numcheck.mjs v2 (gốc c3-r4): (a) nguồn ch7 gộp 1 file → slice 12 bài theo marker @@@@ [XX];
// (b) gán mục theo vị trí heading; (c) chuẩn hoá en-dash→hyphen + bỏ dấu phẩy khi đối chiếu.
// CHỈ ĐỌC — không ghi DB. Output: c7-r3-number-raw.txt + console.
import { createRequire } from "module";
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp";

const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
const SRC = fs.readFileSync(`${T}/c7-r0-bodies.txt`, "utf-8");

// ── slice 12 bài theo marker @@@@ [XX] ──
const artTxt = {};
const markerRe = /@@@@ \[(\d{2})\]/g;
const marks = [...SRC.matchAll(markerRe)].map((m) => ({ b: +m[1], idx: m.index }));
const byNum = {};
for (const m of marks) byNum[m.b] = m.idx;
const order = marks.map((m) => m.b);
for (let i = 0; i < order.length; i++) {
  const b = order[i];
  const from = byNum[b];
  const to = i + 1 < order.length ? byNum[order[i + 1]] : SRC.length;
  artTxt[b] = SRC.slice(from, to);
}
for (let b = 1; b <= 12; b++) if (!artTxt[b]) throw new Error(`thiếu slice bài b${b}`);

// bài nuôi từng mục: §7.1←b2 · §7.2←b5 · §7.3←b6 · §7.4←b3 · §7.5←b7 · §7.6←b8 · §7.7←b11 ·
// §7.8←b9 · §7.9←b4 · §7.10←b1 · §7.11←b10+b12 (2 bài hợp nhất) · §7.12←chốt (không bài)
const SEC_FEED = { 1: [2], 2: [5], 3: [6], 4: [3], 5: [7], 6: [8], 7: [11], 8: [9], 9: [4], 10: [1], 11: [10, 12] };

// vị trí heading để gán mục CHÍNH XÁC (tính trên CÙNG chuỗi stripped — cùng hệ chỉ số)
const stripped = body
  .replace(/\[\d+(?:,\s*\d+)*\]/g, "§")
  .replace(/§\s?7\.\d+((\s?[–-]\s?)?(§\s?7\.\d+)|,\s§\s?7\.\d+)*/g, "§"); // tham chiếu mục nội bộ
const heads = [...stripped.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
function secAt(i) {
  let s = 0;
  for (const h of heads) if (h.idx <= i) s = h.sec;
  return s;
}
// chuẩn hoá để đối chiếu: en-dash → hyphen, bỏ comma trong số
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(SRC);
const artN = {}; for (let b = 1; b <= 12; b++) artN[b] = norm(artTxt[b]);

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
  const secs = [...new Set(occ.map((o) => o.sec))].filter((s) => s >= 1 && s <= 12);
  const feedHit = [];
  for (const s of secs) for (const f of SEC_FEED[s] || []) if (artN[f].includes(bare) && !feedHit.includes(`b${f}`)) feedHit.push(`b${f}`);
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
  console.log(`     ★ §7.${miss.sec} ${miss.num.padEnd(8)} | …${miss.ctx.slice(-80)}`);
fs.writeFileSync(`${T}/c7-r3-number-raw.txt`, rows.join("\n"));

// ── 3) probe số card chốt PHẢI có trong đúng bài nuôi (đối chiếu lại số khóa đợt 2) ──
console.log(`\n════ PROBE TRỌNG ĐIỂM (số card chốt — đúng bài nuôi) ════`);
const probes = [
  ["§7.1 latency no-retrieval 40-60%", "40-60%|40–60%", 2, "b2[1]→[14]: reduce latency by 40-60%"],
  ["§7.1 single-hop 20-30%", "20-30%|20–30%", 2, "b2[1]→[14]: single-hop still 20-30% savings"],
  ["§7.1 enterprise up to 35%", "35%", 2, "b2[4]→[8]: reduce computational costs by up to 35%"],
  ["§7.1 IoT 35%", "35%", 2, "b2[5]→[44]: reducing computational costs by 35%"],
  ["§7.1 CobbleAI up to 40%", "40%", 2, "b2[10]→[22]: up to 40% savings"],
  ["§7.1 multi-hop error 3-5 times", "3-5 times|3–5 times|3-5×|3–5×", 2, "b2[1,13]→[14],[126]: 3-5 times higher"],
  ["§7.1 savings band 20-60%", "20-60%|20–60%", 2, "b2 Conclusion: ranging from 20-60%"],
  ["§7.3 multi-hop margins 20-30%", "20-30%|20–30%", 6, "b6: margins of 20-30% on complex benchmarks"],
  ["§7.3 benchmark 10,000+", "10,000+|10,000+|10000+", 6, "b6 appendix: dataset of 10,000+ questions"],
  ["§7.3 Precision@K (dạng body 'K=1, 3, 5, and 10')", "K=1, 3, 5, and 10", 6, "b6 appendix: cutoff points (K=1,3,5,10) — body viết dạng liệt kê, bài gốc dạng K=1,3,5,10", "K=1,3,5,10"],
  ["§7.4 retrieval-ops giảm 40-60%", "40-60%|40–60%", 3, "b3[1]→[12]: reduce retrieval operations by 40-60%"],
  ["§7.4 within 2-5%", "2-5%|2–5%", 3, "b3[1]→[12]: within 2-5% of IRCoT's performance"],
  ["§7.4 '40 to 60 percent' dạng chữ (feed dạng số — quy tắc đợt 2)", "40 to 60 percent", 3, "b3[1]→[12]: using 40-60% of the retrieval resources — body viết dạng chữ giữ 1 string/claim (needle feed = dạng số)", "40-60%|40–60%"],
  ["§7.4 $0.10/op", "$0.10", 3, "b3: each retrieval operation costs $0.10 (2 ví dụ: 1M-queries [1] + budget [4])"],
  ["§7.4 $1.00 budget", "$1.00", 3, "b3[4]→[37]: total budget is $1.00"],
  ["§7.4 $200,000-$300,000", "$200,000-$300,000|$200,000–$300,000", 3, "b3[1]→[12]: monthly cost difference of $200,000-$300,000"],
  ["§7.5 DRAGIN +40-60% gen-time", "40-60%|40–60%", 7, "b7[1]→[12]: increase generation time by 40-60%"],
  ["§7.5 FLARE +20-30% gen-time", "20-30%|20–30%", 7, "b7[2]→[3]: FLARE can increase generation time by 20-30%"],
  ["§7.5 hybrid giảm up to 30%", "30%", 7, "b7[1]→[12]: up to 30% reduction in computational overhead"],
  ["§7.8 compositionality 95% sub-questions", "95%", 9, "b9[3]→[24]: 95% accuracy on individual sub-questions"],
  ["§7.8 65% integrated", "65%", 9, "b9[3]→[24]: only 65% on the fully integrated problem"],
  ["§7.8 ReAct 78% vs Self-Ask 65%", "78%", 9, "b9[3]→[24]: ReAct demonstrated 78% accuracy"],
  ["§7.8 IRCoT 82%", "82%", 9, "b9[3]→[24]: IRCoT achieved 82% accuracy"],
  ["§7.8 Self-Ask 40% fewer resources", "40%", 9, "b9[3]→[24]: Self-Ask required 40% fewer computational resources"],
  ["§7.10 retrieval 60-70% time+tokens", "60-70%|60–70%", 1, "b1[1]→[21]: 60-70% of processing time and token consumption"],
  ["§7.10 token giảm up to 70%", "70%", 1, "b1[1]→[21]: reduce token consumption by up to 70%"],
  ["§7.10 single-agent up to 60% performance", "60%", 1, "b1[1]→[21]: achieve up to 60% of the performance"],
  ["§7.11 mmRAG 40-60% calibrated", "40-60%|40–60%", 10, "b10[4]→[18]: reduce computational costs by 40-60% when properly calibrated"],
  ["§7.11 GPTCache up to 40-60% high-similarity", "40-60%|40–60%", 12, "b12[2]→[142]: up to 40-60% in applications with high query semantic similarity"],
  ["§7.11 sweet spot 0.7-0.8 (feed 'between 0.7 and 0.8')", "0.7-0.8|0.7–0.8", 10, "b10[4]→[18]: falls between 0.7 and 0.8 — body viết dạng dải, bài gốc dạng 'between 0.7 and 0.8'", "between 0.7 and 0.8"],
  ["§7.11 range 0.7-0.9", "0.7-0.9|0.7–0.9", 12, "b12[1]→[141]: fall within a range of 0.7 to 0.9"],
  ["§7.11 cosine -1 to 1", "-1 to 1", 12, "b12: metric ranges from -1 to 1"],
  ["§7.7 adaptive up to 40%", "40%", 11, "b11[1]→[6]: reduce computational overhead by up to 40%"],
  ["§7.2 quadratic double-context", "quadratic", 5, "b5[1]→[83]: doubling the context length quadruples the computational requirements"],
  ["§7.2 L×L attention matrices", "L×L", 5, "b5[1]→[83]: dense L×L attention matrices"],
];
let pOK = 0;
for (const entry of probes) {
  const [label, needle, feed, desc] = entry;
  const feedNeedle = entry[4] || needle; // dạng bài gốc khi body viết khác dạng (quy tắc đợt 2)
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–"), n.replace(/–/g, "-")]);
  const fv = feedNeedle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–"), n.replace(/–/g, "-")]);
  const bodyHit = vs.some((v) => body.includes(v));
  const feedHit = Array.isArray(feed) ? feed.some((f) => fv.some((v) => artN[f].includes(v))) : fv.some((v) => artN[feed].includes(v));
  const ok = bodyHit && feedHit;
  if (ok) pOK++;
  console.log(`   ${ok ? "PASS" : "★CHECK"} ${label.padEnd(38)} body:${bodyHit ? "✓" : "✗"} b${Array.isArray(feed) ? feed.join("+b") : feed}:${feedHit ? "✓" : "✗"} — ${desc}`);
}
console.log(`   → probe đạt: ${pOK}/${probes.length}`);

// ── 4) chống lặp số chéo chương + quy tắc đặc biệt (số kép khóa đợt 2) ──
console.log(`\n════ SỐ KÉP + CHỐNG LẶP CHÉO CHƯƠNG ════`);
let n4060 = 0;
for (const x of body.matchAll(/40-60%|40–60%/g)) { n4060++; console.log(`   "40-60%" @ §7.${secAt(x.index)} — chuẩn: 6 string = 5 claim (§7.1 [14] · §7.4 ops [12] · §7.5 [12] · §7.11 calibrated [18] · §7.11 high-similarity [142]) + 1 ledger re-quote §7.12`); }
let n4060w = 0;
for (const x of body.matchAll(/40 to 60 percent/g)) { n4060w++; console.log(`   "40 to 60 percent" @ §7.${secAt(x.index)} — chuẩn: 1 lượt §7.4 (dòng resources — giữ 1 string/claim)`); }
console.log(`   → "40-60%": ${n4060} string (chuẩn 6) · "40 to 60 percent": ${n4060w} (chuẩn 1)`);
let n2030 = 0;
for (const x of body.matchAll(/20-30%|20–30%/g)) { n2030++; console.log(`   "20-30%" @ §7.${secAt(x.index)} (chuẩn 3: §7.1 [14] · §7.3 [75,13] · §7.5 [3])`); }
console.log(`   → "20-30%": ${n2030} (chuẩn 3)`);
let n35 = 0;
for (const x of body.matchAll(/35%/g)) { n35++; console.log(`   "35%" @ §7.${secAt(x.index)} — ctx: …${body.slice(Math.max(0, x.index - 40), x.index + 30).replace(/\s+/g, " ")}…`); }
console.log(`   → "35%": ${n35} lượt (chuẩn 2 — enterprise [8] + IoT [44], mỗi con 1 lần, §7.1)`);
console.log(`   "0.7-0.8": ${(body.match(/0\.7-0\.8|0\.7–0\.8/g) || []).length} (chuẩn 1 — b10/[18]) · "0.7-0.9": ${(body.match(/0\.7-0\.9|0\.7–0\.9/g) || []).length} (chuẩn 1 — b12/[141]) — 2 dải KHÔNG gộp`);
console.log(`   "3-5 times": ${(body.match(/3-5 times|3–5 times/g) || []).length} (chuẩn 2 — §7.1 + ledger §7.12)`);
console.log(`   CobbleAI 40% [22] §7.1 + adaptive 40% [6] §7.7 + Self-Ask 40% [24] §7.8 — 3 claim khác nguồn, mỗi claim 1 lần`);
console.log(`   §7.10 bộ số [21]: 60-70% = ${(body.match(/60-70%|60–70%/g) || []).length} · "up to 70%" = ${(body.match(/up to 70%/g) || []).length} · "up to 60%" = ${(body.match(/up to 60%/g) || []).length}`);
console.log(`   CHỐNG LẶP ch3 §4.3 (50-60%/90%/50-70%): "50-60%" = ${(body.match(/50-60%|50–60%/g) || []).length} · "90%" = ${(body.match(/90%/g) || []).length} · "50-70%" = ${(body.match(/50-70%|50–70%/g) || []).length} — chuẩn: 0/0/0`);
console.log(`   CHỐNG LẶP ch6 §6.1 "token savings": ${(body.match(/token savings/g) || []).length} — chuẩn: 0`);
console.log(`   STAR-RAG 28%/22% (ch2 sở hữu — cấm ch7): "28%" = ${(body.match(/28%/g) || []).length} · "22%" = ${(body.match(/22%/g) || []).length} — chuẩn: 0/0`);

await db.$disconnect();
