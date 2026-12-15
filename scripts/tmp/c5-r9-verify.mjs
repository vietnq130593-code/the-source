// ĐỢT 9 CH5 (15/12/2026) — VERIFY SAU MỞ RỘNG CỤM E (§5.8 GNN/PPR + §5.10 Mem hierarchies).
// Khuôn c5-r8-verify.mjs: cấu trúc + band 2 mục · KHÔNG ĐỤNG ĐÁNH SỐ (refs 108 +
// thứ tự [97]–[108] + [105]/[106] first @§5.7 đúng thứ tự + [107] first @§5.10 +
// [108] first @§5.11 + cấm [107] trong §5.8) · hồi quy P1–P6 đợt 4 + đợt 5 Scal/joint
// + đợt 6 B2.5 + đợt 7 financial [74] + đợt 8 open §5.7/§5.7 kết/bridge §5.6→§5.7 +
// MỚI đợt 9: open §5.8 + §5.9→§5.10 bridge + §5.10 kết nối §5.11 · numcheck cụm E
// (100 million · 1–5 million · 2024 + 0 số ngoài nguyên liệu toàn body) · chống lặp
// (8-gram shingle draft vs ch1–ch4 + ch5-rest) · N-cấm + HiVe-Mem 1 + RAG-Fus 1 +
// 28%/42%/35% cấm vùng + 34% đúng 2 lượt §5.3+§5.7 · transition · probe mảnh
// worklist cụm E (E1.1–E1.6 + E2.1–E2.6). CHỈ ĐỌC.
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
const backup = readFileSync(`${T}/c5-r9-backups/body-before-expand.md`, "utf-8");
const draft = readFileSync(`${T}/c5-r9-draft.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const secOf = (ch, i) => { const hs = [...ch.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index })); let s = "intro"; for (const h of hs) if (h.i <= i) s = h.s; return s; };

console.log("════ 1. CẤU TRÚC + BAND ĐỢT 9 ════");
const heads = [...body.matchAll(/^## (5\.\d+.*?)$/gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự", heads.length === 12 && heads.every((h, i) => h.startsWith(`5.${i + 1} `)), `${heads.length} mục`);
ok("0 heading ### trong body", !/^###\s/m.test(body));
ok("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ok("0 placeholder {{ch5-n}}", !/\{\{ch5-/.test(body));
ok("0 TODO/XXX", !/\b(TODO|XXX)\b/.test(body));
ok(`band đợt 9: 17.900 ≤ ${words} ≤ 18.550 (cụm E +1.700–2.100)`, words >= 17900 && words <= 18550, `thực ${words} từ (trước đợt 9: 16.332, +${words - 16332})`);
const bHeads = [...backup.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const nHeads = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const secW = (hs, ch, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : ch.length; return wc(ch.slice(hs[i].i, to)); };
const w58 = secW(nHeads, body, "8"), w510 = secW(nHeads, body, "10");
ok(`§5.8 ${w58} trong đích bảng 2.3 1.200–1.400`, w58 >= 1200 && w58 <= 1400, `đợt 9 giãn 429 → ${w58}`);
ok(`§5.10 ${w510} trong đích bảng 2.3 1.250–1.450`, w510 >= 1250 && w510 <= 1450, `đợt 9 giãn 484 → ${w510}`);
let untouched = true; const diffSecs = [];
for (const s of ["1", "2", "3", "4", "5", "6", "7", "9", "11", "12"]) {
  const a = secW(bHeads, backup, s), b = secW(nHeads, body, s);
  if (a !== b) { untouched = false; diffSecs.push(`§5.${s}: ${a}→${b}`); }
}
const aIntro = wc(backup.slice(0, bHeads[0].i)), nIntro = wc(body.slice(0, nHeads[0].i));
ok("intro + §5.1–§5.7 + §5.9 + §5.11–§5.12 số từ nguyên vẹn (0 đụng ngoài cụm E)", untouched && aIntro === nIntro, diffSecs.join(" · ") || `intro ${nIntro} từ giữ nguyên`);
ok("byte trước §5.8 identical với backup", body.slice(0, body.indexOf("## 5.8 ")) === backup.slice(0, backup.indexOf("## 5.8 ")));
ok("byte §5.9 (giữa 2 vùng) identical với backup", body.slice(body.indexOf("## 5.9 "), body.indexOf("## 5.10 ")) === backup.slice(backup.indexOf("## 5.9 "), backup.indexOf("## 5.10 ")));
ok("byte từ §5.11 trở đi identical với backup", body.slice(body.indexOf("## 5.11 ")) === backup.slice(backup.indexOf("## 5.11 ")));

console.log("════ 2. TRÍCH DẪN — KHÔNG ĐỤNG ĐÁNH SỐ ════");
const rNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ok("references nguyên vẹn 108 mục liên tục", rNums.length === 108 && new Set(rNums).size === 108 && Math.min(...rNums) === 1 && Math.max(...rNums) === 108);
const rSet = new Set(rNums);
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const dangling = [...new Set(cites)].filter((n) => !rSet.has(n));
ok(`0 trích treo body:ch5 (trích ${cites.length} lượt / ${new Set(cites).size} nguồn)`, dangling.length === 0, dangling.join(","));
const annNums = [...appx.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]);
const ch5Ann = annNums.filter((n) => n >= 97);
ok("appendix 12 chú giải [97]–[108] nguyên vẹn", ch5Ann.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108");
const firstIdx = new Map();
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !firstIdx.has(n)) firstIdx.set(n, m.index);
const order = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
ok("thứ tự xuất hiện đầu [97]→[108] tăng dần (giữ nguyên đợt 3)", order.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108", order.join(","));
const f100 = firstIdx.get(100) ?? -1, f101 = firstIdx.get(101) ?? -1, f102 = firstIdx.get(102) ?? -1, f103 = firstIdx.get(103) ?? -1, f104 = firstIdx.get(104) ?? -1;
ok("[100]→[104] first đều ở §5.3, đúng thứ tự (hồi quy đợt 6)", secOf(body, f100) === "3" && f100 < f101 && f101 < f102 && f102 < f103 && f103 < f104, "@§5." + secOf(body, f100));
const i57 = body.indexOf("## 5.7 "), i58 = body.indexOf("## 5.8 "), i510 = body.indexOf("## 5.10 "), i511 = body.indexOf("## 5.11 ");
const f105 = firstIdx.get(105) ?? -1, f106 = firstIdx.get(106) ?? -1, f107 = firstIdx.get(107) ?? -1, f108 = firstIdx.get(108) ?? -1;
ok("[105] & [106] first đều ở §5.7 — [105] TRƯỚC [106] (hồi quy đợt 8)", secOf(body, f105) === "7" && secOf(body, f106) === "7" && f105 < f106, `first [105] @§5.${secOf(body, f105)} < first [106] @§5.${secOf(body, f106)}`);
ok("[107] first @§5.10 + [108] first @§5.11 không dịch (hồi quy đợt 3)", secOf(body, f107) === "10" && secOf(body, f108) === "11");
// vùng §5.8: pool b9 đã map + cấm [107]/[108]
const c58 = [...body.slice(i58, body.indexOf("## 5.9 ")).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const pool58 = new Set([3, 6, 9, 12, 37, 102]);
const off58 = [...new Set(c58)].filter((n) => !pool58.has(n));
ok(`§5.8 trích trong pool b9 đã map (${c58.length} lượt/${new Set(c58).size} nguồn)`, off58.length === 0, off58.join(","));
const hi58 = [...new Set(c58)].filter((n) => (n >= 97 && n <= 104 && n !== 102) || n === 107 || n === 108);
ok("0 nguồn [97]–[101]/[103]/[104]/[107]/[108] trong §5.8 ([102] hợp lệ — first @§5.3)", hi58.length === 0, hi58.join(","));
// vùng §5.10: pool b7 đã map
const c510 = [...body.slice(i510, i511).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const pool510 = new Set([23, 76, 77, 87, 94, 102, 107]);
const off510 = [...new Set(c510)].filter((n) => !pool510.has(n));
ok(`§5.10 trích trong pool b7 đã map (${c510.length} lượt/${new Set(c510).size} nguồn)`, off510.length === 0, off510.join(","));
const hi510 = [...new Set(c510)].filter((n) => n === 108 || (n >= 97 && n <= 106 && n !== 102 && n !== 107));
ok("0 nguồn [97]–[106]/[108] ngoài [102]/[107] trong §5.10 (giữ first-appearance)", hi510.length === 0, hi510.join(","));
ok("[107] có mặt trong §5.10 (MeMAT [94, 107])", c510.includes(107));
// trích treo toàn sách
const otherBodies = await db.bookSection.findMany({ where: { bookId: BOOK, key: { startsWith: "body:" } } });
let treoAll = 0, cnt = 0;
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const oc = [...ob.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  treoAll += oc.filter((n) => !rSet.has(n)).length; cnt++;
}
const aCites = [...appx.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
const aBad = aCites.filter((n) => !rSet.has(n)).length;
ok(`0 trích treo TOÀN SÁCH (${cnt} body khác + appendix)`, treoAll === 0 && aBad === 0, `body khác ${treoAll} · appendix ${aBad}`);

console.log("════ 3. HỒI QUY ĐỢT 4 P1–P6 + ĐỢT 5–8 + CÂU MỞ ════");
const checks = [
  ["P1", "and updates as documents arrive or change [3].", "5"],
  ["P2", "relationship-aware precision that pure vector search cannot match [3], while", "5"],
  ["P3", "incremental updates without graph rebuilds remain a practical edge [3].", "5"],
  ["P4", "and quality procedures update frequently instead of opportunistically [3],", "5"],
  ["P5", "stay queryable precisely because maintenance is affordable [3].", "5"],
  ["P6", "The static hierarchy compounds the loss by forcing one predetermined structure onto every query, mismatching broad questions and specific ones alike [105].", "7"],
];
for (const [n, want, sec] of checks) {
  const pos = body.indexOf(want);
  ok(`đợt 4 hồi quy ${n} còn nguyên @§5.${sec}`, pos > 0 && secOf(body, pos) === sec);
}
const scal = body.match(/may limit scalability for extremely large corpora/g) || [];
const scalPos = body.indexOf("may limit scalability for extremely large corpora");
ok("đợt 5 hồi quy: Scal [88] ngay sau câu đúng 1 lần @§5.2", scal.length === 1 && secOf(body, scalPos) === "2" && /\[88\]/.test(body.slice(scalPos, scalPos + 120)));
const js = body.indexOf("joint support — an answer candidate backed by both");
ok("đợt 5 hồi quy: mệnh đề joint support @§5.1", js > 0 && secOf(body, js) === "1");
const b25 = body.indexOf("in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time");
ok("đợt 6 hồi quy: B2.5 deferred empirical baseline @§5.9 trích [87]", b25 > 0 && secOf(body, b25) === "9" && /\[87\]/.test(body.slice(b25, b25 + 300)));
const defi = body.indexOf("squarely in the 10,000–100,000 band where the design's advantages are most pronounced [74]");
ok("đợt 7 hồi quy: deferred financial [74] @§5.5", defi > 0 && secOf(body, defi) === "5");
const open57 = body.indexOf("The summary tree\u0027s own measurement is its indictment.");
ok("câu mở §5.7 nguyên văn @§5.7 (transition §5.6 'next system' — hồi quy đợt 8)", open57 > 0 && secOf(body, open57) === "7");
const end57 = body.indexOf("non-parametric continual learning layered onto the multi-resolution index [87].");
ok("đợt 8 hồi quy: §5.7 kết thúc bằng khối road [87]", end57 > 0 && secOf(body, end57) === "7");
const bridge67 = body.indexOf("which is exactly where the next system starts");
ok("đợt 7 hồi quy: bridge 'next system' cuối §5.6", bridge67 > 0 && secOf(body, bridge67) === "6");
const open58 = body.indexOf("Once the graph is built, retrieval must choose a piece of it");
ok("câu mở §5.8 nguyên văn @§5.8 (handoff §5.7→§5.8 — hồi quy đợt 8)", open58 > 0 && secOf(body, open58) === "8");
const br910 = body.indexOf("memory hierarchies of the next section");
ok("§5.9 kết nối §5.10 memory hierarchies (hồi quy đợt 6, §5.9 nguyên vẹn)", br910 > 0 && secOf(body, br910) === "9");

console.log("════ 4. NUMCHECK CỤM E (b9/a09 + b7/a07) ════");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8"));
const artN = {}; for (let b = 1; b <= 11; b++) artN[b] = norm(readFileSync(`${T}/c5-r0-a${String(b).padStart(2, "0")}.txt`, "utf-8"));
const probesE = [
  ["100 million", 9], ["1-5 million|1–5 million", 9], ["2024", 9],
];
let pOK = 0;
for (const [needle, feed] of probesE) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/-/g, "–"), n.replace(/(\d),(\d{3})/g, "$1$2")]);
  const bHit = vs.some((v) => body.includes(v));
  const fHit = vs.some((v) => artN[feed].includes(v));
  if (bHit && fHit) pOK++; else console.log(`    ★ probe miss: ${needle} body:${bHit} b${feed}:${fHit}`);
}
ok(`probe cụm E ${probesE.length}/${probesE.length}`, pOK === probesE.length);
const stripped = body.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/§\s?5\.\d+((\s?[–-]\s?)?(§\s?5\.\d+)|,\s§\s?5\.\d+)*/g, "§");
const seen = new Set();
for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|K\b)?/g)) {
  const raw = (m[1].replace(/,$/, "")).replace(/%/g, "") + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^5\.\d+$/.test(raw)) continue;
  seen.add(norm(raw.replace(/%|K/, "")));
}
const unseen = [...seen].filter((n) => n && !SRCn.includes(n));
ok("0 con số ngoài nguyên liệu (toàn body)", unseen.length === 0, unseen.join(" | "));

console.log("════ 5. CHỐNG LẶP + N-CẤM + QUY TẮC CARD ════");
ok("28% (số cấm ch2) KHÔNG có trong body", !/\b28%/.test(body));
const m34 = [...body.matchAll(/34%/g)];
const headsB2 = [...body.matchAll(/^## 5\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secB = (i) => { let s = 0; for (const h of headsB2) if (h.idx <= i) s = h.sec; return s; };
const secs34 = m34.map((m) => secB(m.index)).sort().join(",");
ok("34% đúng 2 lượt §5.3+§5.7 (đợt 9 KHÔNG thêm lượt mới)", m34.length === 2 && secs34 === "3,7", `lượt ${m34.length} @ §${secs34.split(",").join(",§")}`);
const m42 = [...body.matchAll(/42%/g)];
ok("42% đúng 1 lượt @§5.3", m42.length === 1 && secB(m42[0].index) === 3);
const m35 = [...body.matchAll(/35%/g)];
ok("35% đúng 1 lượt @§5.3", m35.length === 1 && secB(m35[0].index) === 3);
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  ok(`N-cấm "${banned}" 0 match`, !new RegExp(`\\b${banned}\\b`, "i").test(body));
}
const hv = (body.match(/HiVe-Mem/g) || []).length;
ok("HiVe-Mem nhắc đúng 1 lần toàn chương @§5.3 (hồi quy đợt 6)", hv === 1 && secB(body.indexOf("HiVe-Mem")) === 3, `${hv} lượt`);
const tg51 = (body.slice(body.indexOf("## 5.1 "), body.indexOf("## 5.2 ")).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.1 đúng 1 câu name (hồi quy đợt 5)", tg51 === 1, `${tg51} lượt`);
const tg55 = (body.slice(body.indexOf("## 5.5 "), body.indexOf("## 5.6 ")).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.5 KHÔNG name-drop (trích thuần b6 — hồi quy đợt 7)", tg55 === 0, `${tg55} lượt`);
const tg56 = (body.slice(body.indexOf("## 5.6 "), i57).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.6 đúng 1 name (hồi quy đợt 7)", tg56 === 1, `${tg56} lượt`);
const sg58 = (body.slice(i58, body.indexOf("## 5.9 ")).match(/SimGRAG/g) || []).length;
ok("SimGRAG KHÔNG name-drop trong §5.8 (trích thuần [9] — khuôn Talk2Doc #5)", sg58 === 0, `${sg58} lượt`);
const mf510 = (body.slice(i510, i511).match(/MemFolder/g) || []).length;
ok("MemFolder KHÔNG name-drop trong §5.10 (trích thuần [77])", mf510 === 0, `${mf510} lượt`);
const rfAll = (body.match(/RAG-Fus/g) || []).length;
ok("RAG-Fus đúng 1 name toàn chương @§5.7 (hồi quy đợt 8)", rfAll === 1 && secB(body.indexOf("RAG-Fus")) === 7, `${rfAll} lượt`);
ok("cụm §5.7 KHÔNG chứa '3 pipeline' (hồi quy đợt 8)", !/3 pipeline/.test(body.slice(i57, i58)));
ok("2 vùng mới KHÔNG chứa '3 pipeline'", !/3 pipeline/.test(body.slice(i58, i511)));
// shingle 8-gram: draft mới vs ch1–ch4 + ch5 phần còn lại (loại 2 vùng §5.8/§5.10 cũ)
const nrm = (s) => s.toLowerCase().replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 8) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S = shingle(draft);
let hits = 0; const hitList = [];
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const sh = shingle(ob.contentMd);
  for (const s of S) if (sh.has(s)) { hits++; hitList.push(s + " @ " + ob.key); }
}
const ch5Rest = backup.slice(0, backup.indexOf("## 5.8 ")) + backup.slice(backup.indexOf("## 5.9 "), backup.indexOf("## 5.10 ")) + backup.slice(backup.indexOf("## 5.11 "));
const sh5 = shingle(ch5Rest);
for (const s of S) if (sh5.has(s)) { hits++; hitList.push(s + " @ ch5-rest"); }
ok(`0 shingle 8-từ trùng ch0–ch4 + ch5 phần còn lại`, hits === 0, hitList.slice(0, 3).join(" ; "));

console.log("════ 6. TRANSITION + HỆ CHÍNH ════");
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const ch4 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
ok("ch4 kết thúc hứa ch5 (hồi quy)", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test(ch4.contentMd.trimEnd()));
ok("ch5 intro mở từ ch4 (hồi quy)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
ok("§5.12 hứa ch6 Self-Reflection (hồi quy)", /self-reflection, the intervention Chapter 1 promised as the book's next stop/.test(body));
const open510 = body.indexOf("The structural instinct reaches its largest market in agent memory");
ok("§5.10 mở nguyên văn (đối âm §5.9 kết 'memory hierarchies of the next section')", open510 > 0 && secOf(body, open510) === "10");
const end510 = body.indexOf("every capability arrives with a bill attached");
ok("§5.10 kết 'bill attached' khớp §5.11 mở 'the graph is worth reading' (đối âm mới đợt 9)", end510 > 0 && secOf(body, end510) === "10");
const end58 = body.indexOf("the portfolio beats the bet");
ok("§5.8 kết bằng khối hybrid-choice (E1.6 chốt)", end58 > 0 && secOf(body, end58) === "8");
for (const sys of ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"]) {
  if (!body.includes(sys)) { ok(`hệ chính "${sys}" có tên`, false); } else pass++;
}
ok("hệ phụ tầng đoạn có mặt đúng mục: FRAG @§5.8 · Letta/Graphiti @§5.10", body.slice(i58, body.indexOf("## 5.9 ")).includes("FRAG") && body.slice(i510, i511).includes("Letta") && body.slice(i510, i511).includes("Graphiti"));

console.log("════ 7. MẢNH BẮT BUỘC WORKLIST CỤM E (E1.1–E1.6 + E2.1–E2.6) ════");
const frag = [
  // §5.8 — E1.1 needle in the haystack
  ["E1.1 tension", "tension between precision and computational efficiency"],
  ["E1.1 multi-hop weak", "drags weakly relevant relations in as it goes"],
  ["E1.1 needle", "the needle in the haystack"],
  ["E1.1 Wikidata", "over 100 million entities"],
  ["E1.1 BioKG", "BioKG"],
  ["E1.1 PPR breadth", "breadth-first exploration"],
  ["E1.1 trade", "trading precision for reach"],
  // E1.2 what a GNN learns
  ["E1.2 message passing", "message passing"],
  ["E1.2 relational context", "semantically coherent subgraphs"],
  ["E1.2 random walks", "random walks with restarts"],
  ["E1.2 structural position", "structural position and semantic properties of each node"],
  ["E1.2 answer evidence", "answer-supporting evidence"],
  // E1.3 three designs
  ["E1.3 KAPING", "KAPING places triples and natural-language queries in one shared embedding space"],
  ["E1.3 top-triples", "selecting top-triples by similarity"],
  ["E1.3 alignment gap", "alignment gap"],
  ["E1.3 GNN-RAG authors", "Mavromatis and Karypis, 2024"],
  ["E1.3 QA scoring", "score nodes on real knowledge graphs using question-answer pairs"],
  ["E1.3 retraining", "every knowledge-graph update forces retraining"],
  ["E1.3 dynamic", "dynamic environments"],
  ["E1.3 SubgraphRAG", "SubgraphRAG takes the third road"],
  ["E1.3 graph attention", "graph attention mechanisms weight node importance by structural connectivity and semantic similarity"],
  // E1.4 against PPR
  ["E1.4 evidence density", "higher density of answer-supporting evidence"],
  ["E1.4 focus", "maintains focus on key entities and their relationships"],
  ["E1.4 multi-hop", "multi-hop reasoning"],
  ["E1.4 complex queries", "complex queries that require understanding relationships between multiple entities"],
  ["E1.4 transparent", "transparent and controllable"],
  ["E1.4 audit", "audit-bound applications"],
  ["E1.4 auditable", "auditable or explainable"],
  // E1.5 cost ceiling
  ["E1.5 1–5 million", "1–5 million nodes"],
  ["E1.5 quadratic", "quadratically with neighborhood size"],
  ["E1.5 sparsity", "sparsity real-world graphs happen to have"],
  ["E1.5 milliseconds", "answer in milliseconds"],
  ["E1.5 update frequency", "Update frequency"],
  ["E1.5 hardware", "specialized hardware"],
  // E1.6 hybrids and sampling
  ["E1.6 FRAG", "FRAG makes the hybrid modular"],
  ["E1.6 GNN→PPR", "GNN for initial subgraph identification, PPR for refinement"],
  ["E1.6 Chapter 2", "the framework Chapter 2 introduced"],
  ["E1.6 coarsening", "graph coarsening, node sampling and edge sampling"],
  ["E1.6 transfer", "transfer learning pre-trains a GNN on one large graph and fine-tunes per domain"],
  ["E1.6 distillation", "knowledge distillation"],
  ["E1.6 web-scale", "Web-scale graphs remain the open frontier"],
  // §5.10 — E2.1 evolution of LLM memory
  ["E2.1 open skeleton", "The structural instinct reaches its largest market in agent memory"],
  ["E2.1 §5.3 bridge", "The need is the one that opened §5.3"],
  ["E2.1 catastrophic", "catastrophic forgetting"],
  ["E2.1 non-parametric", "non-parametric storage"],
  ["E2.1 GPU", "GPU memory growing linearly with context, computation quadratically"],
  ["E2.1 accumulate", "accumulate vast amounts of knowledge while integrating new information"],
  ["E2.1 cognition", "hierarchical organization and retrieval by contextual relevance"],
  // E2.2 hierarchical organization
  ["E2.2 family", "categorizes memories by importance, recency and context"],
  ["E2.2 layers", "short-term, long-term and working layers"],
  ["E2.2 priority", "each with its own retrieval priority and update frequency"],
  ["E2.2 monolithic", "rather than a monolithic store"],
  ["E2.2 fast layers", "recent, frequently accessed information stays in fast layers"],
  ["E2.2 retention", "selective retention and compression keep performance stable as the store grows"],
  ["E2.2 timestamp", "Timestamping is the family's signature"],
  ["E2.2 temporal adjacent", "temporally adjacent information"],
  // E2.3 HippoRAG counterpoint
  ["E2.3 bridge §5.3/§5.9", "the index of §5.3 and the PageRank coupling of §5.9"],
  ["E2.3 hippocampus", "hippocampus"],
  ["E2.3 evolution", "millions of years"],
  ["E2.3 adapt", "the way human brains adapt to changing environments"],
  ["E2.3 nuanced", "nuanced patterns"],
  ["E2.3 maintenance cost", "maintaining and querying an index structure can cost more than hierarchical retrieval mechanisms"],
  // E2.4 the real differences
  ["E2.4 explicit", "explicit categorization and temporal markers"],
  ["E2.4 implicit", "implicit index structure"],
  ["E2.4 temporal precision", "sacrifice some temporal precision for semantic flexibility"],
  ["E2.4 thresholds", "memory consolidation thresholds and recall layers"],
  ["E2.4 predictable paths", "predictable paths through defined layers"],
  // E2.5 single-user suitability
  ["E2.5 editorial", "editorial workflows — the setting this book itself runs in"],
  ["E2.5 recall", "recall of specific decisions at specific moments"],
  ["E2.5 particular times", "specific decisions made at particular times"],
  ["E2.5 estimable", "make computational requirements estimable in advance"],
  ["E2.5 Mem0", "Mem0 integrates quickly with minimal overhead"],
  ["E2.5 Letta", "Letta manages most sophisticatedly"],
  ["E2.5 Zep", "temporal knowledge anchoring"],
  ["E2.5 exponential", "scales exponentially with interaction count"],
  ["E2.5 configuration", "demands explicit configuration"],
  // E2.6 limits and hybrids
  ["E2.6 hybrid future", "explicit temporal organization over a semantic index — the chapter's two answers composed into one"],
  ["E2.6 preserve", "what to preserve and how to compress"],
  ["E2.6 compression research", "efficient memory compression"],
  ["E2.6 personalization", "personalization features that demand significant tuning"],
  ["E2.6 coupling", "memory and model parameters"],
];
let fOK = 0;
for (const [name, s] of frag) { if (body.includes(s)) fOK++; else console.log(`    ★ thiếu mảnh: ${name} — "${s}"`); }
ok(`mảnh bắt buộc worklist cụm E ${frag.length}/${frag.length}`, fOK === frag.length);

console.log("════ 8. PHÂN BỔ TRÍCH + TỪ TỪNG MỤC (SAU ĐỢT 9) ════");
for (let i = 0; i < nHeads.length; i++) {
  const from = nHeads[i].i, to = i + 1 < nHeads.length ? nHeads[i + 1].i : body.length;
  const chunk = body.slice(from, to);
  const cc = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length;
  console.log(`    §5.${nHeads[i].s} — ${wc(chunk)} từ · ${cc} trích`);
}
console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
