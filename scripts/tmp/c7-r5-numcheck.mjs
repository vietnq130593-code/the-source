// ĐỢT 6 CH7 (18/12/2026) — NUMCHECK VÙNG MỞ RỘNG CỤM 2: mọi con số trong vùng §7.4 + §7.6
// (mở rộng) đối chiếu b3/b8 (bài nuôi cụm — c7-r0-bodies.txt).
// Khuôn c7-r4-numcheck.mjs thu hẹp vùng: HAI slice (§7.4→§7.5 · §7.6→§7.7); §7.5 giữa 2 vùng
// KHÔNG thuộc numcheck (không đụng đợt 6). (b) gán mục theo heading; (c) chuẩn hoá en-dash→hyphen
// + bỏ dấu phẩy khi đối chiếu; lọc heading/crossref artifact + tên "Search-o1" (chữ số trong tên hệ).
// CHỈ ĐỌC — không ghi DB. Output: c7-r5-number-raw.txt + console.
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
for (const b of [3, 8]) if (!artTxt[b]) throw new Error(`thiếu slice bài b${b}`);

// vùng mở rộng cụm 2: §7.4 + §7.6 (HAI slice — §7.5 không đụng)
const i74 = body.indexOf("## 7.4 ");
const i75 = body.indexOf("## 7.5 ");
const i76 = body.indexOf("## 7.6 ");
const i77 = body.indexOf("## 7.7 ");
if (i74 < 0 || i75 < 0 || i76 < 0 || i77 < 0 || !(i74 < i75 && i75 < i76 && i76 < i77)) throw new Error("không tìm thấy ranh giới vùng §7.4/§7.5/§7.6/§7.7");
const regions = { 4: body.slice(i74, i75), 6: body.slice(i76, i77) };
const SEC_FEED = { 4: 3, 6: 8 }; // §7.4←b3 · §7.6←b8

const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const artN = {}; for (const b of [3, 8]) artN[b] = norm(artTxt[b]);

// ── 1) trích xuất mọi con số dữ liệu trong 2 vùng ──
const rows = [];
let nOK = 0, nFeedOK = 0, nMiss = 0, totDistinct = 0;
const misses = [];
for (const [tag, region] of Object.entries(regions)) {
  const stripped = region
    .replace(/\[\d+(?:,\s*\d+)*\]/g, "§")
    .replace(/Search-o1/g, "Search-o§") // chữ số trong tên hệ — artifact
    .replace(/Section §?\s?7\.5/g, "X"); // crossref artifact
  const re = /(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g;
  const seen = new Map();
  let m;
  while ((m = re.exec(stripped))) {
    const num = m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "");
    if (/^7\.[46]$/.test(num)) continue; // heading artifact
    const ctx = stripped.slice(Math.max(0, m.index - 80), m.index + 40).replace(/\s+/g, " ").trim();
    if (!seen.has(num)) seen.set(num, []);
    seen.get(num).push(ctx);
  }
  totDistinct += seen.size;
  console.log(`\n══ §${tag} — ${seen.size} con số dữ liệu khác nhau (sau lọc heading/crossref/Search-o1) ══`);
  for (const [num, occ] of seen) {
    const bare = norm(num.replace(/%|K/, ""));
    const inFeed = artN[SEC_FEED[tag]].includes(bare);
    const anyB = artN[3].includes(bare) || artN[8].includes(bare);
    if (inFeed) nFeedOK++;
    if (anyB) nOK++; else { nMiss++; misses.push({ tag, num, ctx: occ[0] }); }
    console.log(`   ${num.padStart(9)} | bai-nuoi:${inFeed ? "b" + SEC_FEED[tag] : "—"} | kho-b3b8:${anyB ? "CO" : "KHONG"} | ${occ[0].slice(-70)}`);
    rows.push(`${num.padStart(9)} | §${tag} | bai-nuoi:${SEC_FEED[tag]}:${inFeed ? "CO" : "—"} | kho:${anyB ? "CO" : "KHONG"} | ${occ[0].slice(-76)}`);
  }
}
console.log(`\n════ TỔNG: ${totDistinct} con số dữ liệu — thấy trong b3/b8 (chuẩn hoá dash/comma): ${nOK}/${totDistinct} · ★ KHÔNG thấy: ${nMiss}`);
console.log(`   thấy trong BÀI NUÔI của mục xuất hiện: ${nFeedOK}/${totDistinct}`);
for (const miss of misses) console.log(`     ★ §${miss.tag} ${miss.num.padEnd(8)} | …${miss.ctx.slice(-80)}`);
fs.writeFileSync(`${T}/c7-r5-number-raw.txt`, rows.join("\n"));

// ── 2) probe số card chốt cụm 2 (đúng bài nuôi) ──
console.log(`\n════ PROBE SỐ CARD CHỐT CỤM 2 (đúng bài nuôi) ════`);
const region74 = regions[4], region76 = regions[6];
const probes = [
  ["§7.4 ops 40-60% (giảm vs IRCoT)", "40-60%", 3, "b3[1]→[12]: reduce retrieval operations by 40-60%"],
  ["§7.4 within 2-5% performance", "2-5%", 3, "b3[1]→[12]: within 2-5% of IRCoT's performance"],
  ["§7.4 resources '40 to 60 percent' (dạng chữ body)", "40 to 60 percent", 3, "b3[1]→[12]: using 40-60% of the retrieval resources — body viết dạng chữ giữ 1 string/claim", "40-60% of the retrieval resources"],
  ["§7.4 $0.10/op", "$0.10", 3, "b3[4]→[37] + b3[1]→[12]: each retrieval operation costs $0.10"],
  ["§7.4 $1.00 budget", "$1.00", 3, "b3[4]→[37]: the total budget is $1.00"],
  ["§7.4 'ten retrievals per query' (dạng chữ body)", "at most ten retrievals per query", 3, "b3[4]→[37]: no more than 10 retrieval operations per query — body dạng chữ, bài gốc dạng số", "10 retrieval operations per query"],
  ["§7.4 'one million queries a month' (dạng chữ body)", "at one million queries a month and five reasoning steps each", 3, "b3[1]→[12]: 1 million queries per month with an average of 5 reasoning steps — body dạng chữ", "1 million queries per month with an average of 5 reasoning steps"],
  ["§7.4 'five million' vs 'two to three million' (dạng chữ body)", "IRCoT spends five million retrieval operations where FLARE spends two to three million", 3, "b3[1]→[12]: IRCoT might require 5 million retrieval operations, while FLARE might require only 2-3 million — body dạng chữ", "5 million retrieval operations, while FLARE might require only 2-3 million"],
  ["§7.4 $200,000-$300,000/tháng", "$200,000-$300,000", 3, "b3[1]→[12]: a monthly cost difference of $200,000-$300,000"],
  ["§7.4 N steps → N ops (biến chữ)", "a task needing N reasoning steps performs N retrieval operations", 3, "b3[4]→[37]: For a reasoning task requiring N steps, IRCoT would perform N retrieval operations", "For a reasoning task requiring N steps"],
];
let pOK = 0;
for (const entry of probes) {
  const [label, needle, feed, desc] = entry;
  const feedNeedle = entry[4] || needle;
  const bodyTxt = needle.startsWith("at most") || needle.startsWith("at one") || needle.startsWith("IRCoT spends") || needle.startsWith("a task needing") ? region74 : region74;
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–"), n.replace(/–/g, "-")]);
  const fv = feedNeedle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–"), n.replace(/–/g, "-")]);
  const bodyHit = vs.some((v) => bodyTxt.includes(v));
  const feedHit = fv.some((v) => artN[feed].includes(v));
  const ok = bodyHit && feedHit;
  if (ok) pOK++;
  console.log(`   ${ok ? "PASS" : "★CHECK"} ${label.padEnd(52)} body:${bodyHit ? "✓" : "✗"} b${feed}:${feedHit ? "✓" : "✗"} — ${desc}`);
}
console.log(`   → probe đạt: ${pOK}/${probes.length}`);
console.log(`\n   §7.6: 0 con số dữ liệu (b8 không có số trong body — toàn dạng chữ; lọc heading/crossref/tên hệ)`);
await db.$disconnect();
