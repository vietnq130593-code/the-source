// ĐỢT 10 CH5 (15/12/2026) — VERIFY SAU MỞ RỘNG CỤM F (§5.11 Silent Cascade + §5.12 chốt).
// Khuôn c5-r9-verify.mjs: cấu trúc + band 2 mục cuối · KHÔNG ĐỤNG ĐÁNH SỐ (refs 108 +
// thứ tự [97]–[108] + [105]/[106] first @§5.7 + [107] first @§5.10 + [108] first @§5.11
// + pool §5.11 = b3 8 nguồn + pool §5.12 = {2}) · hồi quy P1–P6 đợt 4 + đợt 5 Scal/joint
// + đợt 6 B2.5 + đợt 7 financial [74] + đợt 8 open §5.7/§5.7 kết/bridge §5.6→§5.7 + đợt 9
// open §5.8/bridge §5.9→§5.10/§5.10 open/§5.10 kết bill + MỚI đợt 10: §5.11 mở 'graph is
// worth reading' + §5.12 mở 'ledger closes' + hứa ch6 + câu kết + numcheck cụm F
// (85–90 · 60–75 · 70–80 · 300–500 · 2020 · 2024 + 0 số ngoài nguyên liệu toàn body) ·
// chống lặp (8-gram shingle draft vs ch0–ch4 + ch5-head, strip heading cấu trúc) · N-cấm +
// HiVe-Mem 1 + RAG-Fus 1 + 28%/42%/35% cấm vùng + 34% đúng 2 lượt §5.3+§5.7 · transition ·
// probe mảnh worklist cụm F (F1.1–F1.6 + §5.12). CHỈ ĐỌC.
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
const backup = readFileSync(`${T}/c5-r10-backups/body-before-expand.md`, "utf-8");
const draft = readFileSync(`${T}/c5-r10-draft.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const secOf = (ch, i) => { const hs = [...ch.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index })); let s = "intro"; for (const h of hs) if (h.i <= i) s = h.s; return s; };

console.log("════ 1. CẤU TRÚC + BAND ĐỢT 10 ════");
const heads = [...body.matchAll(/^## (5\.\d+.*?)$/gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự", heads.length === 12 && heads.every((h, i) => h.startsWith(`5.${i + 1} `)), `${heads.length} mục`);
ok("0 heading ### trong body", !/^###\s/m.test(body));
ok("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ok("0 placeholder {{ch5-n}}", !/\{\{ch5-/.test(body));
ok("0 TODO/XXX", !/\b(TODO|XXX)\b/.test(body));
ok(`band đợt 10: 20.400 ≤ ${words} ≤ 21.300 (cụm F +2.400–3.050)`, words >= 20400 && words <= 21300, `thực ${words} từ (trước đợt 10: 18.088, +${words - 18088})`);
ok(`SÀN KHOÁN ≥ 18.000 CH5 ĐẠT SỚM`, words >= 18000, `${words} — vượt sàn ${words - 18000} từ`);
const bHeads = [...backup.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const nHeads = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const secW = (hs, ch, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : ch.length; return wc(ch.slice(hs[i].i, to)); };
const w11 = secW(nHeads, body, "11"), w12 = secW(nHeads, body, "12");
ok(`§5.11 ${w11} trong đích bảng 2.3 3.400–3.600`, w11 >= 3400 && w11 <= 3600, `đợt 10 giãn 706 → ${w11}`);
ok(`§5.12 ${w12} trong đích bảng 2.3 500–700`, w12 >= 500 && w12 <= 700, `đợt 10 giãn 416 → ${w12}`);
let untouched = true; const diffSecs = [];
for (const s of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]) {
  const a = secW(bHeads, backup, s), b = secW(nHeads, body, s);
  if (a !== b) { untouched = false; diffSecs.push(`§5.${s}: ${a}→${b}`); }
}
const aIntro = wc(backup.slice(0, bHeads[0].i)), nIntro = wc(body.slice(0, nHeads[0].i));
ok("intro + §5.1–§5.10 số từ nguyên vẹn (0 đụng ngoài cụm F)", untouched && aIntro === nIntro, diffSecs.join(" · ") || `intro ${nIntro} từ giữ nguyên`);
ok("byte trước §5.11 identical với backup", body.slice(0, body.indexOf("## 5.11 ")) === backup.slice(0, backup.indexOf("## 5.11 ")));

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
const i57 = body.indexOf("## 5.7 "), i58 = body.indexOf("## 5.8 "), i510 = body.indexOf("## 5.10 "), i511 = body.indexOf("## 5.11 "), i512 = body.indexOf("## 5.12 ");
const f105 = firstIdx.get(105) ?? -1, f106 = firstIdx.get(106) ?? -1, f107 = firstIdx.get(107) ?? -1, f108 = firstIdx.get(108) ?? -1;
ok("[105] & [106] first đều ở §5.7 — [105] TRƯỚC [106] (hồi quy đợt 8)", secOf(body, f105) === "7" && secOf(body, f106) === "7" && f105 < f106, `first [105] @§5.${secOf(body, f105)} < first [106] @§5.${secOf(body, f106)}`);
ok("[107] first @§5.10 + [108] first @§5.11 không dịch (hồi quy đợt 3/9)", secOf(body, f107) === "10" && secOf(body, f108) === "11");
// vùng §5.11: pool b3 đã map
const c11 = [...body.slice(i511, i512).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const pool11 = new Set([2, 12, 13, 15, 28, 43, 92, 108]);
const off11 = [...new Set(c11)].filter((n) => !pool11.has(n));
ok(`§5.11 trích trong pool b3 đã map (${c11.length} lượt/${new Set(c11).size} nguồn)`, off11.length === 0, off11.join(","));
const hi11 = [...new Set(c11)].filter((n) => n >= 97 && n !== 108);
ok("0 nguồn [97]–[107] trong §5.11 (b3 không map nguồn ch5 nào khác)", hi11.length === 0, hi11.join(","));
// vùng §5.12: chỉ [2]
const c12 = [...body.slice(i512).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
ok(`§5.12 chỉ trích [2] (${c12.length} lượt)`, new Set(c12).size === 1 && c12[0] === 2, [...new Set(c12)].join(","));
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

console.log("════ 3. HỒI QUY ĐỢT 4 P1–P6 + ĐỢT 5–9 + CÂU MỞ/KẾT ════");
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
ok("câu mở §5.7 nguyên văn @§5.7 (hồi quy đợt 8)", open57 > 0 && secOf(body, open57) === "7");
const end57 = body.indexOf("non-parametric continual learning layered onto the multi-resolution index [87].");
ok("đợt 8 hồi quy: §5.7 kết thúc bằng khối road [87]", end57 > 0 && secOf(body, end57) === "7");
const bridge67 = body.indexOf("which is exactly where the next system starts");
ok("đợt 7 hồi quy: bridge 'next system' cuối §5.6", bridge67 > 0 && secOf(body, bridge67) === "6");
const open58 = body.indexOf("Once the graph is built, retrieval must choose a piece of it");
ok("câu mở §5.8 nguyên văn @§5.8 (hồi quy đợt 8)", open58 > 0 && secOf(body, open58) === "8");
const br910 = body.indexOf("memory hierarchies of the next section");
ok("§5.9 kết nối §5.10 memory hierarchies (hồi quy đợt 6)", br910 > 0 && secOf(body, br910) === "9");
const open510 = body.indexOf("The structural instinct reaches its largest market in agent memory");
ok("§5.10 mở nguyên văn (hồi quy đợt 9)", open510 > 0 && secOf(body, open510) === "10");
const end510 = body.indexOf("every capability arrives with a bill attached");
ok("§5.10 kết 'bill attached' (hồi quy đợt 9)", end510 > 0 && secOf(body, end510) === "10");
const end58 = body.indexOf("the portfolio beats the bet");
ok("§5.8 kết khối hybrid-choice E1.6 (hồi quy đợt 9)", end58 > 0 && secOf(body, end58) === "8");
const open511 = body.indexOf("Every system in this chapter assumes the graph is worth reading");
ok("MỚI đợt 10: §5.11 mở 'graph is worth reading' khớp §5.10 kết 'bill attached'", open511 > 0 && secOf(body, open511) === "11");
const open512 = body.indexOf("The chapter's ledger closes on structure itself");
ok("MỚI đợt 10: §5.12 mở 'ledger closes' nguyên văn", open512 > 0 && secOf(body, open512) === "12");
const end512 = body.indexOf("The graph taught the system what it knows; reflection is what teaches it what it does not");
ok("MỚI đợt 10: §5.12 kết bằng câu chốt chương nguyên văn", end512 > 0 && secOf(body, end512) === "12" && body.trimEnd().endsWith("what it does not."));

console.log("════ 4. NUMCHECK CỤM F (b3/a03) ════");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8"));
const artN = {}; for (let b = 1; b <= 11; b++) artN[b] = norm(readFileSync(`${T}/c5-r0-a${String(b).padStart(2, "0")}.txt`, "utf-8"));
const probesF = [
  ["85-90%|85–90%", 3], ["60-75%|60–75%", 3], ["70-80%|70–80%", 3],
  ["300-500%|300–500%", 3], ["2020", 3], ["2024", 3],
];
let pOK = 0;
for (const [needle, feed] of probesF) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/-/g, "–"), n.replace(/(\d),(\d{3})/g, "$1$2")]);
  const bHit = vs.some((v) => body.includes(v));
  const fHit = vs.some((v) => artN[feed].includes(v));
  if (bHit && fHit) pOK++; else console.log(`    ★ probe miss: ${needle} body:${bHit} b${feed}:${fHit}`);
}
ok(`probe cụm F ${probesF.length}/${probesF.length}`, pOK === probesF.length);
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
ok("34% đúng 2 lượt §5.3+§5.7 (đợt 10 KHÔNG thêm lượt mới)", m34.length === 2 && secs34 === "3,7", `lượt ${m34.length} @ §${secs34.split(",").join(",§")}`);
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
ok("TagRAG trong §5.5 KHÔNG name-drop (hồi quy đợt 7)", tg55 === 0, `${tg55} lượt`);
const tg56 = (body.slice(body.indexOf("## 5.6 "), i57).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.6 đúng 1 name (hồi quy đợt 7)", tg56 === 1, `${tg56} lượt`);
const sg58 = (body.slice(i58, body.indexOf("## 5.9 ")).match(/SimGRAG/g) || []).length;
ok("SimGRAG KHÔNG name-drop trong §5.8 (hồi quy đợt 9)", sg58 === 0, `${sg58} lượt`);
const mf510 = (body.slice(i510, i511).match(/MemFolder/g) || []).length;
ok("MemFolder KHÔNG name-drop trong §5.10 (hồi quy đợt 9)", mf510 === 0, `${mf510} lượt`);
const rfAll = (body.match(/RAG-Fus/g) || []).length;
ok("RAG-Fus đúng 1 name toàn chương @§5.7 (hồi quy đợt 8)", rfAll === 1 && secB(body.indexOf("RAG-Fus")) === 7, `${rfAll} lượt`);
ok("body KHÔNG chứa '3 pipeline' (toàn chương)", !/3 pipeline/.test(body));
// shingle 8-gram: draft mới vs ch1–ch4 + ch5-head (strip heading cấu trúc — khuôn r9 nâng cấp)
const nrm = (s) => s.toLowerCase().replace(/^##.*$/gm, " ").replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 8) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S = shingle(draft);
let hits = 0; const hitList = [];
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const sh = shingle(ob.contentMd);
  for (const s of S) if (sh.has(s)) { hits++; hitList.push(s + " @ " + ob.key); }
}
const ch5Head = backup.slice(0, backup.indexOf("## 5.11 "));
const sh5 = shingle(ch5Head);
for (const s of S) if (sh5.has(s)) { hits++; hitList.push(s + " @ ch5-head"); }
ok(`0 shingle 8-từ trùng ch0–ch4 + ch5 phần còn lại`, hits === 0, hitList.slice(0, 3).join(" ; "));

console.log("════ 6. TRANSITION + HỆ CHÍNH ════");
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const ch4 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
ok("ch4 kết thúc hứa ch5 (hồi quy)", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test(ch4.contentMd.trimEnd()));
ok("ch5 intro mở từ ch4 (hồi quy)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
ok("§5.12 hứa ch6 Self-Reflection (hồi quy)", /self-reflection, the intervention Chapter 1 promised as the book's next stop/.test(body));
ok("§5.12 mầm ch6 nối từ §5.11 verification loop (b3[3] trích [2])", body.includes("a model that catches the graph contradicting itself during generation and triggers its own repair [2]"));
for (const sys of ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"]) {
  if (!body.includes(sys)) { ok(`hệ chính "${sys}" có tên`, false); } else pass++;
}
ok("hệ chính §5.12 ledger có tên: LightRAG + LazyGraphRAG đúng mục", body.slice(i512).includes("LightRAG") && body.slice(i512).includes("LazyGraphRAG"));
ok("hệ phụ tầng đoạn đúng mục: FRAG @§5.8 · Letta/Graphiti @§5.10 (hồi quy đợt 9)", body.slice(i58, body.indexOf("## 5.9 ")).includes("FRAG") && body.slice(i510, i511).includes("Letta") && body.slice(i510, i511).includes("Graphiti"));

console.log("════ 7. MẢNH BẮT BUỘC WORKLIST CỤM F (F1.1–F1.6 + §5.12) ════");
const frag = [
  // F1.1 the cascade problem
  ["F1.1 stakes", "not an inconvenience but a liability"],
  ["F1.1 cascade begins", "The entity stage is where the cascade begins"],
  ["F1.1 NER miss", "incorrect classification, boundary detection failures or contextual misunderstanding"],
  ["F1.1 multiplier", "every miss is a multiplier rather than a scratch"],
  ["F1.1 wrong pairings", "now process incorrect entity pairings and compound the error"],
  ["F1.1 numbers", "The numbers are ordinary and damning"],
  ["F1.1 hallucinated", "connections hallucinated between entities that never related at all"],
  ["F1.1 first-class", "an incorrect relation becomes a first-class citizen of the knowledge base"],
  ["F1.1 provenance", "no indication of its questionable provenance"],
  ["F1.1 unreconciled", "lets contradictory claims coexist unreconciled"],
  ["F1.1 sound-wrong", "appear structurally sound while containing factually incorrect information"],
  ["F1.1 multi-stage", "detect and mitigate errors at multiple stages of the construction pipeline"],
  // F1.2 how errors travel
  ["F1.2 launder", "Retrieval then launders the errors"],
  ["F1.2 equally reliable", "regardless of provenance or extraction confidence"],
  ["F1.2 no verify", "no mechanism to prioritize or verify the accuracy of what came back"],
  ["F1.2 plausible", "may still be contextually coherent, and an embedding cannot tell it from the real thing"],
  ["F1.2 never told", "once by the generator that was never told"],
  ["F1.2 faulty", "building inference on a faulty foundation"],
  ["F1.2 confidence gap", "creates the confidence gap"],
  ["F1.2 same authority", "presenting uncertain information with the same authority as well-established knowledge"],
  ["F1.2 fourth channel", "Time is the fourth channel"],
  ["F1.2 outdated", "contextually outdated or chronologically inconsistent"],
  ["F1.2 both sides", "Mitigation therefore has to attack both sides"],
  // F1.3 temporal-causal
  ["F1.3 anchor", "anchor entities and events in timeframes and intervals"],
  ["F1.3 medical", "tells 2020 treatment protocols from 2024 ones"],
  ["F1.3 causality", "event B cannot follow event A where A is B's prerequisite"],
  ["F1.3 machinery", "The machinery is concrete"],
  ["F1.3 implicit", "implicit references and contextual time expressions that never name a date outright"],
  ["F1.3 static", "instead of treating every relation as static and context-independent"],
  ["F1.3 exclude", "excludes what was true of it five years ago"],
  ["F1.3 arbitrate", "arbitrate by temporal proximity, causal structure or source credibility"],
  ["F1.3 narrative", "handle narrative documents with inherent temporal sequences better"],
  ["F1.3 budget line", "earns a budget line rather than a default"],
  ["F1.3 one level up", "the mitigation is itself a construction-quality problem, one level up"],
  // F1.4 hybrid verification
  ["F1.4 oversight", "Hybrid verification scales the oversight back in"],
  ["F1.4 sweeps", "simple consistency sweeps against existing knowledge bases to cross-validation across multiple independent sources"],
  ["F1.4 certifies", "a verification layer pointed at the wrong authorities certifies nothing"],
  ["F1.4 economics", "efficient enough to preserve automation's economics"],
  ["F1.4 channels", "add redundant confirmation channels"],
  ["F1.4 pathways", "claims travel with independent confirmation pathways"],
  ["F1.4 cross-modal", "cross-modal validation surfaces inconsistencies that single-channel checking misses"],
  ["F1.4 two halves", "The mechanism has two halves"],
  ["F1.4 metric", "reflecting how many sources confirm it, how consistent those sources are with each other"],
  ["F1.4 training signal", "turns verification from a cost center into a training signal"],
  ["F1.4 criticality", "tune effort by query criticality, user expertise or domain sensitivity"],
  // F1.5 the price
  ["F1.5 premium", "verification increases construction time by 300–500% over purely automated pipelines"],
  ["F1.5 names", "trade-offs with names, not bugs awaiting patches"],
  ["F1.5 physician", "the subtle contextual reading a physician or a lawyer brings to validation"],
  ["F1.5 dialect", "every confidence score is a local dialect"],
  ["F1.5 trap", "the validation trap — reinforcing exactly the biases the base already contains"],
  ["F1.5 diversity", "limiting the diversity and inclusivity of what the knowledge represents"],
  ["F1.5 tension", "the field's least comfortable tension"],
  ["F1.5 two-sided", "The disagreement is genuinely two-sided"],
  ["F1.5 queue", "the queue itself becomes the staleness problem"],
  // F1.6 where this goes
  ["F1.6 loop", "self-correcting systems where the LLM notices inconsistencies during generation and triggers verification and graph updates"],
  ["F1.6 custodian", "extends the model's role from consumer to custodian"],
  ["F1.6 ecosystem", "a dynamic knowledge ecosystem"],
  ["F1.6 protocols", "Multi-layered domain protocols of the kind healthcare deployments already sketch"],
  ["F1.6 tailoring", "match the reliability requirements and knowledge structures of each field"],
  ["F1.6 second opinion", "Cross-modal validation as the independent second opinion"],
  ["F1.6 binary", "moves the metrics past binary indicators"],
  ["F1.6 hardware", "Graph-specialized hardware shrinking the verification bill"],
  ["F1.6 org chart", "is human-AI collaboration assigning people the high-impact, high-uncertainty residue"],
  ["F1.6 apps", "healthcare decision support, scientific literature analysis and financial monitoring"],
  ["F1.6 closing", "acknowledge, detect and mitigate their own errors while continuing to provide value"],
  // §5.12 chốt + transition
  ["S12 ledger", "The chapter's ledger closes on structure itself"],
  ["S12 eleven", "What the eleven systems bought"],
  ["S12 two-tier", "pricing the same communities down to a two-tier hybrid"],
  ["S12 deferring", "deferring the community bill until a query makes it due"],
  ["S12 surcharge", "the verification surcharge"],
  ["S12 audit", "What §5.11 added was the audit line"],
  ["S12 error budget", "every structure built automatically carries a hidden error budget"],
  ["S12 decision map", "The chapter's decision map, assembled from its own prices"],
  ["S12 receipt", "the higher both sides of the receipt"],
  ["S12 boundary", "the purchase has a boundary the next chapter crosses"],
  ["S12 outside", "Everything so far fixed the pipeline outside the model"],
  ["S12 mirror", "give the system a mirror"],
  ["S12 brush", "but a brush is not a mechanism"],
];
let fOK = 0;
for (const [name, s] of frag) { if (body.includes(s)) fOK++; else console.log(`    ★ thiếu mảnh: ${name} — "${s}"`); }
ok(`mảnh bắt buộc worklist cụm F ${frag.length}/${frag.length}`, fOK === frag.length);

console.log("════ 8. PHÂN BỔ TRÍCH + TỪ TỪNG MỤC (SAU ĐỢT 10) ════");
for (let i = 0; i < nHeads.length; i++) {
  const from = nHeads[i].i, to = i + 1 < nHeads.length ? nHeads[i + 1].i : body.length;
  const chunk = body.slice(from, to);
  const cc = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length;
  console.log(`    §5.${nHeads[i].s} — ${wc(chunk)} từ · ${cc} trích`);
}
// bảng đích/đạt 12 mục (bảng 2.3 kế hoạch v2)
const DEST = { 1: [1900, 2100], 2: [1100, 1300], 3: [1650, 1850], 4: [1650, 1850], 5: [1500, 1700], 6: [1500, 1700], 7: [2900, 3100], 8: [1200, 1400], 9: [1550, 1750], 10: [1250, 1450], 11: [3400, 3600], 12: [500, 700] };
let inBand = 0; const bandReport = [];
for (const s of ["1","2","3","4","5","6","7","8","9","10","11","12"]) {
  const w = secW(nHeads, body, s);
  const [lo, hi] = DEST[s];
  const okBand = w >= lo && w <= hi;
  if (okBand) inBand++; else bandReport.push(`§5.${s} ${w} (đích ${lo}–${hi})`);
}
ok(`bảng đích/đạt 12 mục: ${inBand}/12 trong band bảng 2.3`, bandReport.length === 0, bandReport.join(" · ") || "12/12 ĐẠT");
console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
