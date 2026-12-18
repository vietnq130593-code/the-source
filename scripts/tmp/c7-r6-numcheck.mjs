// ĐỢT 7 CH7 (18/12/2026) — NUMCHECK VÙNG MỞ RỘNG CỤM 3: mọi con số trong vùng §7.5 (mở rộng)
// đối chiếu b7 (bài nuôi cụm — c7-r0-bodies.txt). Khuôn c7-r5-numcheck.mjs thu về MỘT slice
// §7.5→§7.6 (head/§7.1-§7.4/tail KHÔNG thuộc numcheck — không đụng đợt 7).
// (b) gán mục theo heading; (c) chuẩn hoá en-dash→hyphen + bỏ dấu phẩy khi đối chiếu;
// lọc heading artifact + crossref "Section 7.4" (chữ số trong tham chiếu chéo).
// CHỈ ĐỌC — không ghi DB. Output: c7-r6-number-raw.txt + console.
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
if (!artTxt[7]) throw new Error("thiếu slice bài b7");

// vùng mở rộng cụm 3: §7.5 (MỘT slice)
const i75 = body.indexOf("## 7.5 ");
const i76 = body.indexOf("## 7.6 ");
if (i75 < 0 || i76 < 0 || !(i75 < i76)) throw new Error("không tìm thấy ranh giới vùng §7.5/§7.6");
const region = body.slice(i75, i76);
const SEC_FEED = 7; // §7.5 ← b7

const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const artN = norm(artTxt[7]);

// ── 1) trích xuất mọi con số dữ liệu trong vùng ──
const rows = [];
let nOK = 0, nMiss = 0, totDistinct = 0;
const misses = [];
const stripped = region
  .replace(/\[\d+(?:,\s*\d+)*\]/g, "§")
  .replace(/Section §?\s?7\.4/g, "X"); // crossref artifact
const re = /(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g;
const seen = new Map();
let m;
while ((m = re.exec(stripped))) {
  const num = m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^7\.5$/.test(num)) continue; // heading artifact
  const ctx = stripped.slice(Math.max(0, m.index - 80), m.index + 40).replace(/\s+/g, " ").trim();
  if (!seen.has(num)) seen.set(num, []);
  seen.get(num).push(ctx);
}
totDistinct = seen.size;
console.log(`\n══ §7.5 — ${totDistinct} con số dữ liệu khác nhau (sau lọc heading/crossref) ══`);
for (const [num, occ] of seen) {
  const bare = norm(num.replace(/%|K/, ""));
  const inFeed = artN.includes(bare);
  if (inFeed) nOK++; else { nMiss++; misses.push({ num, ctx: occ[0] }); }
  console.log(`   ${num.padStart(9)} | b7:${inFeed ? "CO" : "KHONG"} | ${occ[0].slice(-70)}`);
  rows.push(`${num.padStart(9)} | §7.5 | b7:${inFeed ? "CO" : "KHONG"} | ${occ[0].slice(-76)}`);
}
console.log(`\n════ TỔNG: ${totDistinct} con số dữ liệu — thấy trong b7 (chuẩn hoá dash/comma): ${nOK}/${totDistinct} · ★ KHÔNG thấy: ${nMiss}`);
for (const miss of misses) console.log(`     ★ §7.5 ${miss.num.padEnd(8)} | …${miss.ctx.slice(-80)}`);
fs.writeFileSync(`${T}/c7-r6-number-raw.txt`, rows.join("\n"));

// ── 2) probe số card chốt cụm 3 (đúng bài nuôi b7) ──
console.log(`\n════ PROBE SỐ CARD CHỐT CỤM 3 (đúng bài nuôi b7) ════`);
const probes = [
  ["§7.5 DRAGIN +40-60% generation time", "40-60%", "b7[1]→[12]: increase generation time by 40-60% compared to baseline models", "increase generation time by 40-60%"],
  ["§7.5 FLARE +20-30% generation time", "20-30%", "b7[2]→[3]: FLARE can increase generation time by 20-30% compared to non-dynamic approaches", "increase generation time by 20-30%"],
  ["§7.5 hybrid giảm tới 30% overhead", "up to 30%", "b7[1]→[12]: achieving up to 30% reduction in computational overhead compared to pure DRAGIN", "up to 30% reduction in computational overhead"],
];
let pOK = 0;
for (const [label, needle, desc, feedNeedle] of probes) {
  const vs = [needle, needle.replace(/-/g, "–")];
  const fv = [feedNeedle, feedNeedle.replace(/-/g, "–")];
  const bodyHit = vs.some((v) => region.includes(v));
  const feedHit = fv.some((v) => artN.includes(v));
  const ok = bodyHit && feedHit;
  if (ok) pOK++;
  console.log(`   ${ok ? "PASS" : "★CHECK"} ${label.padEnd(42)} body:${bodyHit ? "✓" : "✗"} b7:${feedHit ? "✓" : "✗"} — ${desc}`);
}
console.log(`   → probe đạt: ${pOK}/${probes.length}`);
console.log(`\n   Ghi chú ownership số: cost b3 (40-60% OPS · 2-5% · $0.10/$1.00/10-ops · $200-300K) giữ @§7.4 — đợt 7 KHÔNG lặp;`);
console.log(`   cost b7 (+40-60% GEN-TIME · +20-30% GEN-TIME · 30% hybrid) chỉ @§7.5 — mỗi claim đúng 1 lượt (verify nhóm 7).`);
await db.$disconnect();
