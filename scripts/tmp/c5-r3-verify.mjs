// ĐỢT 4 CH5 (15/12/2026) — VERIFY SAU VÁ P1–P6 (c5-r3-review.md phần G).
// Kiểm: cấu trúc · trích treo TOÀN SÁCH 5 body + appendix · thứ tự [97]-[108] · 6 vá còn nguyên
// · numcheck probe 32 · transition 2 đầu · card-check quy tắc (28% cấm · 34% đúng vị trí ·
// N-cấm 0 match) · refs 108 nguyên vẹn · band đợt 5.500–6.800. CHỈ ĐỌC.
import { createRequire } from "module";
import { readFileSync } from "fs";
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
const CH_IDS = {
  ch1: "1ac0c0f2-4880-4e94-a318-9c6db3519d92", // Query Transformation (đo sẽ fail-safe nếu id khác — bỏ qua nếu null)
};
const T = "/home/z/my-project/scripts/tmp";
let pass = 0, fail = 0;
const ok = (name, cond, detail = "") => {
  if (cond) { pass++; console.log(`  PASS ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
};

// ── đọc DB ──
const keys = [`body:${CH5}`, "references", "appendix"];
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: keys } } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const body = byKey[`body:${CH5}`];
const refs = byKey.references;
const appx = byKey.appendix;
const words = (body.match(/\S+/g) || []).length;

console.log("════ 1. CẤU TRÚC ════");
const heads = [...body.matchAll(/^## (5\.\d+.*?)$/gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự", heads.length === 12 && heads.every((h, i) => h.startsWith(`5.${i + 1}`)), `${heads.length} mục`);
ok("0 heading ### trong body", !/^###\s/m.test(body));
ok("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ok("0 placeholder {{ch5-n}}", !/\{\{ch5-/.test(body));
ok("0 TODO/XXX", !/\b(TODO|XXX)\b/.test(body));
ok(`band đợt 4: 5.500 ≤ ${words} ≤ 6.800`, words >= 5500 && words <= 6800, `thực ${words} từ (trước vá 6.374, +1 bracket P2)`);

console.log("════ 2. TRÍCH DẪN — KHÔNG ĐỤNG ĐÁNH SỐ ════");
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ok("references nguyên vẹn 108 mục liên tục", rNums.length === 108 && new Set(rNums).size === 108 && Math.min(...rNums) === 1 && Math.max(...rNums) === 108);
const rSet = new Set(rNums);
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const dangling = [...new Set(cites)].filter((n) => !rSet.has(n));
ok(`0 trích treo body:ch5 (trích ${cites.length} lượt / ${new Set(cites).size} nguồn)`, dangling.length === 0, dangling.join(","));
// appendix chú giải khớp
const annNums = [...appx.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]);
const ch5Ann = annNums.filter((n) => n >= 97);
ok("appendix 12 chú giải [97]–[108] nguyên vẹn", ch5Ann.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108");
// thứ tự xuất hiện đầu [97]-[108] tăng dần (không đụng đánh số — thứ tự giữ nguyên đợt 3)
const firstIdx = new Map();
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !firstIdx.has(n)) firstIdx.set(n, m.index);
const order = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
ok("thứ tự xuất hiện đầu [97]→[108] tăng dần (giữ nguyên đợt 3)", order.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108", order.join(","));
// trích treo TOÀN SÁCH các body khác (ch1..ch4) + appendix
const otherBodies = await db.bookSection.findMany({ where: { bookId: BOOK, key: { startsWith: "body:" } } });
let treoAll = 0, cnt = 0;
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const oc = [...ob.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  const bad = oc.filter((n) => !rSet.has(n)).length;
  treoAll += bad; cnt++;
  if (bad) console.log(`    ⚠ ${ob.key}: ${bad} trích treo`);
}
const aCites = [...appx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
const aBad = aCites.filter((n) => !rSet.has(n)).length;
ok(`0 trích treo TOÀN SÁCH (${cnt} body khác + appendix)`, treoAll === 0 && aBad === 0, `body khác ${treoAll} · appendix ${aBad}`);

console.log("════ 3. 6 VÁ CÒN NGUYÊN (P1–P6) ════");
const checks = [
  ["P1", "and updates as documents arrive or change [3].", "and updates as documents arrive or change [10]."],
  ["P2", "relationship-aware precision that pure vector search cannot match [3], while", "cannot match, while"],
  ["P3", "incremental updates without graph rebuilds remain a practical edge [3].", "practical edge [10]."],
  ["P4", "and quality procedures update frequently instead of opportunistically [3],", "opportunistically [10],"],
  ["P5", "stay queryable precisely because maintenance is affordable [3].", "maintenance is affordable [41]."],
  ["P6", "mismatching broad questions and specific ones alike [105].", "specific ones alike [88]."],
];
for (const [n, want, ban] of checks) {
  ok(`${n} mới có mặt`, body.includes(want));
  ok(`${n} cũ đã mất`, !body.includes(ban));
}

console.log("════ 4. NUMCHECK PROBE (32 số card chốt — đúng bài nuôi) ════");
const SRC = readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(SRC);
const artN = {}; for (let b = 1; b <= 11; b++) artN[b] = norm(readFileSync(`${T}/c5-r0-a${String(b).padStart(2, "0")}.txt`, "utf-8"));
const probes = [
  ["1,300|1300", 1], ["2%", 1], ["42%", 2], ["35%", 2], ["2-3", 2],
  ["85-90%", 3], ["60-75%", 3], ["70-80%", 3], ["300-500%", 3],
  ["27%", 11], ["45%", 11], ["0.81", 11], ["0.58", 11], ["0.79", 11], ["0.61", 11],
  ["0.83", 11], ["2.4", 11], ["0.89", 11], ["0.62|0.71", 11], ["0.85", 11], ["0.78", 11],
  ["5,000|5000", 11], ["41%", 11], ["2.5", 11], ["23%", 11], ["50-100", 11],
  ["80-90%|30-40%", 6], ["10,000|10000", 6], ["60-70%|85-90%", 5],
  ["one to five million|1-5 million|1 to 5 million", 9], ["100 million", 9], ["Mem0", 7],
];
let pOK = 0;
for (const [needle, feed] of probes) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/(\d),(\d{3})/g, "$1$2"), n.replace(/-/g, "–")]);
  const bHit = vs.some((v) => body.includes(v));
  const fHit = vs.some((v) => artN[feed].includes(v));
  if (bHit && fHit) pOK++; else console.log(`    ★ probe miss: ${needle} body:${bHit} b${feed}:${fHit}`);
}
ok(`probe 32/32`, pOK === probes.length, `đạt ${pOK}/${probes.length}`);
// mọi số dữ liệu thấy trong kho
const stripped = body.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/§\s?5\.\d+((\s?[–-]\s?)?(§\s?5\.\d+)|,\s§\s?5\.\d+)*/g, "§");
const seen = new Set();
for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|K\b)?/g)) {
  const raw = (m[1].replace(/,$/, "")).replace(/%/g, "") + (m[2] === "%" || m[2] === "K" ? m[2] : ""); // bỏ dấu phẩy CÂU cuối số
  if (/^5\.\d+$/.test(raw)) continue; // heading mục
  seen.add(norm(raw.replace(/%|K/, "")));
}
const unseen = [...seen].filter((n) => n && !SRCn.includes(n));
ok("0 con số ngoài nguyên liệu", unseen.length === 0, unseen.join(" | "));

console.log("════ 5. CHỐNG LẶP CHÉO + N-CẤM ════");
ok("28% (số cấm ch2 §3.2) KHÔNG có trong body", !/\b28%/.test(body));
const m34 = [...body.matchAll(/34%/g)];
const secOf = (i) => { let s = 0; for (const h of [...stripped.matchAll(/^## 5\.(\d+)/gm)].map((x) => ({ sec: +x[1], idx: x.index }))) if (h.idx <= i) s = h.sec; return s; };
// secOf dùng stripped; m34 index trong body — tính lại bằng body trực tiếp
const headsB = [...body.matchAll(/^## 5\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secB = (i) => { let s = 0; for (const h of headsB) if (h.idx <= i) s = h.sec; return s; };
const secs34 = m34.map((m) => secB(m.index)).sort().join(",");
ok("34% đúng 2 lượt §5.3+§5.7 (2 số khác nhau của 2 bài)", m34.length === 2 && secs34 === "3,7", `lượt ${m34.length} @ §${secs34.split(",").join(",§")}`);
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  const re = new RegExp(`\\b${banned}\\b`, "i");
  const has = re.test(body);
  ok(`N-cấm "${banned}" 0 match`, !has);
}

console.log("════ 6. TRANSITION + CARD-CHECK QUY TẮC ════");
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const ch4 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
ok("ch4 kết thúc hứa ch5 (summary trees… RAPTOR)", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test(ch4.contentMd.trimEnd()));
ok("ch5 intro mở từ ch4 (Chapter 4 ended…)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
ok("§5.12 hứa ch6 Self-Reflection (Chapter 1 promised)", /self-reflection, the intervention Chapter 1 promised as the book's next stop/.test(body));
// 11 hệ chính có mặt
for (const sys of ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"]) {
  ok(`hệ chính "${sys}" có tên trong body`, body.includes(sys));
}
// HiVe-Mem 1 tên (khuôn X-hàng: 1 câu chú giải)
const hv = (body.match(/HiVe-Mem/g) || []).length;
ok("HiVe-Mem nhắc đúng 1 lần (giữ chú giải)", hv === 1, `${hv} lượt`);
// RAPTOR ô11 Scal: xác nhận CÒN MỎNG để đợt 5 xử (ghi worklist) — không đòi đợt 4
ok("RAPTOR Scal baseline mỏng được ghi nhận (0 câu 'extremely large corpora' — đợt 5 cụm A)", !/extremely large corpora/.test(body));

console.log("════ 7. PHÂN BỔ TRÍCH THEO MỤC (sau vá) ════");
for (let i = 0; i < headsB.length; i++) {
  const from = headsB[i].idx, to = i + 1 < headsB.length ? headsB[i + 1].idx : body.length;
  const chunk = body.slice(from, to);
  const wc = (chunk.match(/\S+/g) || []).length;
  const cc = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length;
  console.log(`    §5.${headsB[i].sec} — ${wc} từ · ${cc} trích`);
}

console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
