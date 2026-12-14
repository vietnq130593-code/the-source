// ĐỢT 4 CH5 (15/12/2026) — NUMCHECK v2: rà MỌI con số trong body:ch5 đối chiếu 11 bài gốc.
// Sửa v1: (a) map bài→file trực tiếp b1→a01..b11→a11 cho probe; (b) gán mục theo vị trí
// heading (không regex-swillow); (c) chuẩn hoá en-dash→hyphen + bỏ dấu phẩy khi đối chiếu.
// CHỈ ĐỌC — không ghi DB.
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";
const T = "/home/z/my-project/scripts/tmp";

const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } })).contentMd;
const SRC = readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8");
// bài nuôi từng mục: §5.1←b1 · §5.2←b8 · §5.3←b2 · §5.4←b4 · §5.5←b6 · §5.6←b5
// §5.7←b11 · §5.8←b9 · §5.9←b10 · §5.10←b7 · §5.11←b3
const SEC_FEED = { 1: 1, 2: 8, 3: 2, 4: 4, 5: 6, 6: 5, 7: 11, 8: 9, 9: 10, 10: 7, 11: 3 };
const artTxt = {}; // b{n} -> text
for (let b = 1; b <= 11; b++) artTxt[b] = readFileSync(`${T}/c5-r0-a${String(b).padStart(2, "0")}.txt`, "utf-8");

// vị trí heading để gán mục CHÍNH XÁC (tính trên CÙNG chuỗi stripped — cùng hệ chỉ số)
function secAt(i) {
  let s = 0;
  for (const h of heads) if (h.idx <= i) s = h.sec;
  return s;
}
// chuẩn hoá để đối chiếu: en-dash → hyphen, bỏ comma trong số
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(SRC);
const artN = {}; for (let b = 1; b <= 11; b++) artN[b] = norm(artTxt[b]);

// ── 1) trích xuất mọi con số dữ liệu (bỏ trích dẫn [n] và tham chiếu nội §5.x/§4.x) ──
const stripped = body
  .replace(/\[\d+(?:,\s*\d+)*\]/g, "§")
  .replace(/§\s?5\.\d+((\s?[–-]\s?)?(§\s?5\.\d+)|,\s§\s?5\.\d+)*/g, "§"); // tham chiếu mục nội bộ
// vị trí heading để gán mục CHÍNH XÁC (dùng trên CÙNG chuỗi stripped — cùng hệ chỉ số)
const heads = [...stripped.matchAll(/^## 5\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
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
  const secs = [...new Set(occ.map((o) => o.sec))].filter((s) => s >= 1 && s <= 11);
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
console.log(`   thấy trong BÀI NUÔI của mục xuất hiện đầu:     ${nFeedOK}/${seen.size}`);
for (const miss of misses)
  console.log(`     ★ §5.${miss.sec} ${miss.num.padEnd(8)} | …${miss.ctx.slice(-80)}`);
writeFileSync(`${T}/c5-r3-number-raw.txt`, rows.join("\n"));

// ── 3) probe trọng điểm: số card chốt PHẢI có trong đúng bài nuôi ──
console.log(`\n════ PROBE TRỌNG ĐIỂM (28 số card chốt — đúng bài nuôi) ════`);
const probes = [
  ["~1.300 nguồn", "1,300|1300", 1, "b1: đích 3-4 lớp tại ~1.300 nguồn"],
  ["lợi biên <2%/lớp", "2%", 1, "b1: biên <2%/lớp thêm"],
  ["HippoRAG 42% degradation", "42%", 2, "b2: 42% ít memory-induced degradation"],
  ["HippoRAG 35% itinerary", "35%", 2, "b2: itinerary đa ràng buộc +35%"],
  ["lưu trữ 2-3×", "2-3", 2, "b2: lưu trữ 2-3× vector"],
  ["NER 85-90%", "85-90%", 3, "b3: NER 85-90% well-structured"],
  ["NER rơi 60-75%", "60-75%", 3, "b3: NER domain phức tạp"],
  ["relation 70-80%", "70-80%", 3, "b3: relation extraction"],
  ["verify +300-500%", "300-500%", 3, "b3: +300-500% thời gian xây"],
  ["SiReRAG mất 27% TB", "27%", 11, "b11: Zhang 2023 mất 27% trung bình"],
  ["45% quan hệ phức tạp", "45%", 11, "b11: 45% quan hệ phức tạp"],
  ["RPI 0.81", "0.81", 11, "b11: RPI 0.81"],
  ["RPI baseline 0.58", "0.58", 11, "b11: hierarchical 0.58"],
  ["Vague 0.79", "0.79", 11, "b11: Vague Accuracy 0.79"],
  ["Vague 0.61/0.68", "0.61", 11, "b11: traditional 0.61 / hierarchical 0.68"],
  ["T1 factual 0.83", "0.83", 11, "b11: T1 factual 0.83"],
  ["T1 2.4s", "2.4", 11, "b11: response time 2.4s"],
  ["T1 completeness 0.89", "0.89", 11, "b11: T1 completeness 0.89"],
  ["T1 baselines 0.62/0.68/0.71", "0.62|0.71", 11, "b11: traditional 0.62 · hier 0.68 · vector 0.71"],
  ["T2 scientific 0.85", "0.85", 11, "b11: scientific 0.85"],
  ["T2 financial 0.79/legal 0.78", "0.78", 11, "b11: legal 0.78 (financial 0.79 trùng probe 0.79)"],
  ["eval 5,000/8,000/7,000", "5,000|5000", 11, "b11: bộ eval 4 lĩnh vực"],
  ["+41% multi-source", "41%", 11, "b11: multi-source +41%"],
  ["index 2.5×", "2.5", 11, "b11: indexing 2.5×"],
  ["RAG-Fus thua 23%", "23%", 11, "b11: thua 23% query quan hệ"],
  ["50-100 triples/chunk", "50-100", 11, "b11: 50-100 triple/chunk"],
  ["LightRAG 80-90% @30-40%", "80-90%|30-40%", 6, "b6: chất lượng/tài nguyên"],
  ["sweet spot 10K-100K", "10,000|10000", 6, "b6: sweet spot 10.000-100.000 docs"],
  ["Lazy -60-70% giữ 85-90%", "60-70%|85-90%", 5, "b5: -60-70% chi phí giữ 85-90%"],
  ["GNN trần 1-5M node", "one to five million|1-5 million|1 to 5 million", 9, "b9: >1-5 triệu node"],
  ["Wikidata 100M+", "100 million", 9, "b9: Wikidata 100M entities"],
  ["Mem0/Letta/Zep graded", "Mem0", 7, "b7: 3 hệ memory graded fit"],
];
let pOK = 0;
for (const [label, needle, feed, desc] of probes) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–")]);
  const bodyHit = vs.some((v) => body.includes(v));
  const feedHit = vs.some((v) => artN[feed].includes(v));
  const ok = bodyHit && feedHit;
  if (ok) pOK++;
  console.log(`   ${ok ? "PASS" : "★CHECK"} ${label.padEnd(30)} body:${bodyHit ? "✓" : "✗"} b${feed}:${feedHit ? "✓" : "✗"} — ${desc}`);
}
console.log(`   → probe đạt: ${pOK}/${probes.length}`);

// ── 4) chống lặp số chéo chương: 28% STAR-RAG cấm + 34% đúng vị trí ──
console.log(`\n════ CHỐNG LẶP SỐ CHÉO CHƯƠNG ════`);
console.log(`   28% (STAR-RAG card ch2 §3.2 — CẤM ở ch5): ${/\b28%/.test(body) ? "★ VI PHẠM" : "KHÔNG có — ĐẠT"}`);
for (const m34 of body.matchAll(/34%/g)) {
  const s = secAt(m34.index);
  const ctx = body.slice(Math.max(0, m34.index - 70), m34.index + 40).replace(/\s+/g, " ");
  console.log(`   34% @ §5.${s} — …${ctx}…`);
}
console.log(`   (chuẩn: 1 lượt §5.3 kèm [6] — 34% irrelevant-reduction; 1 lượt §5.7 — 34% factual-level conflicts, 2 số khác nhau của 2 bài)`);

await db.$disconnect();
