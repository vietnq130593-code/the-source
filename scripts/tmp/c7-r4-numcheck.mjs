// ĐỢT 5 CH7 (18/12/2026) — NUMCHECK VÙNG MỞ RỘNG CỤM 1: mọi con số trong vùng
// §7.1–§7.3 (mở rộng) đối chiếu b2/b5/b6 (bài nuôi cụm — c7-r0-bodies.txt).
// Khuôn c7-r3-numcheck.mjs (đợt 4) thu hẹp vùng: (a) slice vùng từ body hiện tại;
// (b) gán mục theo heading; (c) chuẩn hoá en-dash→hyphen + bỏ dấu phẩy khi đối chiếu.
// CHỈ ĐỌC — không ghi DB. Output: c7-r4-number-raw.txt + console.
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
const marks = [...SRC.matchAll(/@@@@ \[(\d{2})\]/g)].map((m) => ({ b: +m[1], idx: m.index }));
for (let i = 0; i < marks.length; i++) artTxt[marks[i].b] = SRC.slice(marks[i].idx, i + 1 < marks.length ? marks[i + 1].idx : SRC.length);
for (const b of [2, 5, 6]) if (!artTxt[b]) throw new Error(`thiếu slice bài b${b}`);

// vùng mở rộng cụm 1: §7.1 → §7.3
const i71 = body.indexOf("## 7.1 ");
const i74 = body.indexOf("## 7.4 ");
if (i71 < 0 || i74 < 0 || i71 >= i74) throw new Error("không tìm thấy vùng §7.1–§7.3");
const region = body.slice(i71, i74);
const SEC_FEED = { 1: 2, 2: 5, 3: 6 }; // §7.1←b2 · §7.2←b5 · §7.3←b6

const stripped = region
  .replace(/\[\d+(?:,\s*\d+)*\]/g, "§")
  .replace(/§\s?7\.\d+((\s?[–-]\s?)?(§\s?7\.\d+)|,\s§\s?7\.\d+)*/g, "§");
const heads = [...stripped.matchAll(/^## 7\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
function secAt(i) {
  let s = 0;
  for (const h of heads) if (h.idx <= i) s = h.sec;
  return s;
}
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const artN = {}; for (const b of [2, 5, 6]) artN[b] = norm(artTxt[b]);

// ── 1) trích xuất mọi con số dữ liệu trong vùng ──
const seen = new Map();
const re = /(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g;
let m;
while ((m = re.exec(stripped))) {
  const num = m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^7\.[123]$/.test(num)) continue; // heading artifact
  const sec = secAt(m.index);
  const ctx = stripped.slice(Math.max(0, m.index - 80), m.index + 40).replace(/\s+/g, " ").trim();
  if (!seen.has(num)) seen.set(num, []);
  seen.get(num).push({ sec, ctx });
}

// ── 2) đối chiếu từng số: kho b2/b5/b6 của đúng mục ──
const rows = [];
let nOK = 0, nFeedOK = 0, nMiss = 0;
const misses = [];
for (const [num, occ] of seen) {
  const bare = norm(num.replace(/%|K/, ""));
  const secs = [...new Set(occ.map((o) => o.sec))].filter((s) => s >= 1 && s <= 3);
  const inFeed = secs.some((s) => artN[SEC_FEED[s]].includes(bare));
  const anyB = [2, 5, 6].some((b) => artN[b].includes(bare)); // kho rộng (tham chiếu chéo hợp lệ)
  if (inFeed) nFeedOK++;
  if (anyB) nOK++; else nMiss++;
  if (!anyB) misses.push({ num, sec: occ[0].sec, ctx: occ[0].ctx });
  rows.push(
    `${num.padStart(9)} | bai-nuoi-dung-muc:${inFeed ? "b" + SEC_FEED[occ[0].sec] : "—"} | kho-b2b5b6:${anyB ? "CO" : "KHONG"} | §${occ[0].sec} | ${occ[0].ctx.slice(-76)}`
  );
}
console.log(`════ ${seen.size} CON SỐ DỮ LIỆU KHÁC NHAU TRONG VÙNG §7.1–§7.3 MỞ RỘNG ════`);
console.log(`   thấy trong b2/b5/b6 (chuẩn hoá dash/comma): ${nOK}/${seen.size} · ★ KHÔNG thấy: ${nMiss}`);
console.log(`   thấy trong BÀI NUÔI của mục xuất hiện đầu:    ${nFeedOK}/${seen.size}`);
for (const miss of misses) console.log(`     ★ §7.${miss.sec} ${miss.num.padEnd(8)} | …${miss.ctx.slice(-80)}`);
fs.writeFileSync(`${T}/c7-r4-number-raw.txt`, rows.join("\n"));

// ── 3) probe số card chốt cụm 1 (đúng bài nuôi) ──
console.log(`\n════ PROBE SỐ CARD CHỐT CỤM 1 (đúng bài nuôi) ════`);
const probes = [
  ["§7.1 latency no-retrieval 40-60%", "40-60%|40–60%", 2, "b2[1]→[14]: reduce latency by 40-60%"],
  ["§7.1 single-hop 20-30%", "20-30%|20–30%", 2, "b2[1]→[14]: single-hop still 20-30% savings"],
  ["§7.1 enterprise up to 35%", "35%", 2, "b2[4]→[8]: reduce computational costs by up to 35%"],
  ["§7.1 IoT 35%", "35%", 2, "b2[5]→[44]: reducing computational costs by 35%"],
  ["§7.1 CobbleAI up to 40%", "40%", 2, "b2[10]→[22]: up to 40% savings"],
  ["§7.1 multi-hop error 3-5 times", "3-5 times|3–5 times|3-5×|3–5×", 2, "b2[1,13]→[14],[126]: 3-5 times higher"],
  ["§7.1 savings band 20-60% (ledger)", "20-60%|20–60%", 2, "b2 Conclusion: ranging from 20-60%"],
  ["§7.2 quadratic double-context", "quadratic", 5, "b5[1]→[83]: doubling context length quadruples computational requirements"],
  ["§7.2 L×L attention matrices", "L×L", 5, "b5[1]→[83]: dense L×L attention matrices"],
  ["§7.3 multi-hop margins 20-30%", "20-30%|20–30%", 6, "b6: margins of 20-30% on complex benchmarks"],
  ["§7.3 Precision@K (dạng body 'K=1, 3, 5, and 10')", "K=1, 3, 5, and 10", 6, "b6 appendix: cutoff points (K=1,3,5,10) — body viết dạng liệt kê, bài gốc dạng K=1,3,5,10", "K=1,3,5,10"],
  ["§7.3 benchmark 10,000+", "10,000+|10000+", 6, "b6 appendix: dataset of 10,000+ questions"],
];
let pOK = 0;
for (const entry of probes) {
  const [label, needle, feed, desc] = entry;
  const feedNeedle = entry[4] || needle;
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–"), n.replace(/–/g, "-")]);
  const fv = feedNeedle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–"), n.replace(/–/g, "-")]);
  const bodyHit = vs.some((v) => region.includes(v));
  const feedHit = fv.some((v) => artN[feed].includes(v));
  const ok = bodyHit && feedHit;
  if (ok) pOK++;
  console.log(`   ${ok ? "PASS" : "★CHECK"} ${label.padEnd(42)} body:${bodyHit ? "✓" : "✗"} b${feed}:${feedHit ? "✓" : "✗"} — ${desc}`);
}
console.log(`   → probe đạt: ${pOK}/${probes.length}`);

// ── 4) claims-một-lần cụm 1 + chống lặp chéo ──
console.log(`\n════ CLAIMS-MỘT-LẦN VÙNG + CHỐNG LẶP CHÉO ════`);
const cnt = (pat) => (region.match(pat) || []).length;
console.log(`   "40-60%": ${cnt(/40-60%|40–60%/g)} (chuẩn 1 @§7.1 — 5 claim + 1 ledger toàn body giữ)`);
console.log(`   "20-30%": §7.1 ${cnt(/20-30%|20–30%/g)} vùng (chuẩn 2: §7.1 ×1 + §7.3 ×1; §7.5 ×1 ngoài vùng — tổng 3)`);
console.log(`   "35%": ${cnt(/35%/g)} (chuẩn 2 — enterprise [8] + IoT [44], mỗi con 1 lần §7.1)`);
console.log(`   "up to 40%": ${cnt(/up to 40%/g)} (chuẩn 1 @§7.1 CobbleAI [22]; §7.7 b11 [6] ngoài vùng — nguồn khác)`);
console.log(`   "3-5": ${cnt(/3-5/g)} (chuẩn 1 @§7.1; ledger '3-5 times' §7.12 ngoài vùng)`);
console.log(`   "20-60%": ${cnt(/20-60%|20–60%/g)} (chuẩn 1 @§7.1 — ledger band)`);
console.log(`   CHỐNG LẶP ch3 §4.3 (50-60%/90%/50-70%): ${cnt(/50-60%|50–60%/g)}/${cnt(/90%/g)}/${cnt(/50-70%|50–70%/g)} — chuẩn 0/0/0`);
console.log(`   CHỐNG LẶP ch6 §6.1 "token savings": ${cnt(/token savings/g)} — chuẩn 0`);
console.log(`   STAR-RAG 28%/22% (ch2 sở hữu — cấm ch7): ${cnt(/28%/g)}/${cnt(/22%/g)} — chuẩn 0/0`);
await db.$disconnect();
