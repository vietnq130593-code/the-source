// ĐỢT 8 CH7 — NUMCHECK VÙNG MỞ RỘNG CỤM 4: mọi con số trong §7.8 đối chiếu b9, §7.9 đối chiếu b4
// (bài nuôi cụm — c7-r0-bodies.txt). Khuôn c7-r6-numcheck.mjs, mở rộng 2 slice 2 feed.
// (b) gán mục theo heading; (c) chuẩn hoá en-dash→hyphen + bỏ dấu phẩy nghìn; lọc heading artifact
// (7.8/7.9) + crossref "Section 7.4" + tên Talk2Doc (chữ số trong tên riêng). CHỈ ĐỌC.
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
const marks = [...SRC.matchAll(/@@@@ \[(\d{2})\]/g)].map((m) => ({ b: +m[1], idx: m.index }));
const artTxt = {};
for (let i = 0; i < marks.length; i++) artTxt[marks[i].b] = SRC.slice(marks[i].idx, i + 1 < marks.length ? marks[i + 1].idx : SRC.length);
if (!artTxt[9] || !artTxt[4]) throw new Error("thiếu slice bài b9/b4");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const feed = { 8: norm(artTxt[9]), 9: norm(artTxt[4]) }; // §7.8 ← b9 · §7.9 ← b4
const names = { 8: "§7.8", 9: "§7.9" };
const H78 = "## 7.8 ", H79 = "## 7.9 ", H710 = "## 7.10 ";
const bounds = { 8: [body.indexOf(H78), body.indexOf(H79)], 9: [body.indexOf(H79), body.indexOf(H710)] };
const rows = [];
let totMiss = 0;
for (const n of [8, 9]) {
  const [a, b] = bounds[n];
  if (a < 0 || b < 0 || !(a < b)) throw new Error(`không tìm thấy ranh giới vùng ${names[n]}`);
  const region = body.slice(a, b);
  const stripped = region
    .replace(/\[\d+(?:,\s*\d+)*\]/g, "§")
    .replace(/Section §?\s?7\.4/g, "X")
    .replace(/Talk2Doc/g, "T"); // chữ số trong tên riêng — artifact
  const seen = new Map();
  for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)) {
    const num = (m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")).replace(/,$/, "");
    if (/^7\.[89]$/.test(num)) continue;
    const ctx = stripped.slice(Math.max(0, m.index - 80), m.index + 40).replace(/\s+/g, " ").trim();
    if (!seen.has(num)) seen.set(num, []);
    seen.get(num).push(ctx);
  }
  console.log(`\n══ ${names[n]} — ${seen.size} con số dữ liệu khác nhau (sau lọc heading/crossref/tên riêng) ══`);
  let ok = 0, miss = 0;
  for (const [num, occ] of seen) {
    const bare = norm(num.replace(/%|K/, ""));
    const inFeed = feed[n].includes(bare);
    if (inFeed) ok++; else { miss++; console.log(`     ★ ${names[n]} ${num} KHÔNG thấy trong feed`); }
    console.log(`   ${num.padStart(9)} | feed:${inFeed ? "CO" : "KHONG"} | ${occ[0].slice(-70)}`);
    rows.push(`${num.padStart(9)} | ${names[n]} | feed:${inFeed ? "CO" : "KHONG"} | ${occ[0].slice(-76)}`);
  }
  totMiss += miss;
  console.log(`   → ${names[n]}: ${ok}/${seen.size} thấy trong feed`);
}
console.log(`\n════ NUMCHECK ĐỢT 8: TỔNG thiếu ${totMiss} ════`);
fs.writeFileSync(`${T}/c7-r7-number-raw.txt`, rows.join("\n"));
console.log("\n════ PROBE SỐ CARD CHỐT CỤM 4 (đúng bài nuôi b9) ════");
const probes = [
  ["§7.8 compositionality gap 95% vs 65%", "95%", "b9: models achieved 95% accuracy on individual sub-questions but only 65% accuracy on the fully integrated problem", "95% accuracy on individual sub-questions"],
  ["§7.8 ReAct 78% vs Self-Ask 65%", "78%", "b9: ReAct demonstrated 78% accuracy on complex reasoning tasks, compared to Self-Ask's 65%", "78% accuracy on complex reasoning tasks"],
  ["§7.8 verification 82%", "82%", "b9: IRCoT achieved 82% accuracy on complex reasoning tasks", "82% accuracy on complex reasoning tasks"],
  ["§7.8 Self-Ask 40% ít tài nguyên hơn ReAct", "40%", "b9: Self-Ask required 40% fewer computational resources than ReAct", "40% fewer computational resources"],
];
{
  const i78 = body.indexOf(H78), i79b = body.indexOf(H79);
  const s78 = body.slice(i78, i79b);
  let pOK = 0;
  for (const [label, needle, desc, feedNeedle] of probes) {
    const vs = [needle, needle.replace(/-/g, "–")];
    const fv = [feedNeedle, feedNeedle.replace(/-/g, "–")];
    const bodyHit = vs.some((v) => s78.includes(v));
    const feedHit = fv.some((v) => feed[8].includes(v));
    const ok = bodyHit && feedHit;
    if (ok) pOK++;
    console.log(`   ${ok ? "PASS" : "★CHECK"} ${label.padEnd(44)} body:${bodyHit ? "✓" : "✗"} b9:${feedHit ? "✓" : "✗"} — ${desc}`);
  }
  console.log(`   → probe đạt: ${pOK}/${probes.length}`);
}
console.log("\n   Ghi chú: §7.9 KHÔNG có số liệu đặc thù (b4 không có metrics — N hợp lệ theo mức nguồn);");
console.log("   Talk2Doc '2' lọc tên riêng; số §7.8 = 2022/95%/65%/78%/82%/40% đều nguyên văn b9.");
await db.$disconnect();
