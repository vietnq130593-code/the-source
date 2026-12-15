// ĐỢT 6 CH5 (15/12/2026) — VERIFY SAU MỞ RỘNG CỤM B (§5.3+§5.9).
// Khuôn c5-r5-verify.mjs: cấu trúc + band mục · KHÔNG ĐỤNG ĐÁNH SỐ (refs 108 +
// thứ tự [97]-[108] + appendix chú giải) · deferred B2.5 (câu empirical baseline
// trích [87]) · hồi quy đợt 4 P1–P6 + đợt 5 Scal/joint/mảnh cụm A · numcheck cụm B
// (34%/42%/35%/2–3×/1,536) · chống lặp (8-gram shingle draft vs ch1–ch4 + ch5-rest)
// · N-cấm · transition (thêm §5.9→§5.10) · probe mảnh bắt buộc worklist cụm B.
// CHỈ ĐỌC.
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
const backup = readFileSync(`${T}/c5-r6-backups/body-before-expand.md`, "utf-8");
const draft = readFileSync(`${T}/c5-r6-draft.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const secOf = (ch, i) => { const hs = [...ch.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index })); let s = "intro"; for (const h of hs) if (h.i <= i) s = h.s; return s; };

console.log("════ 1. CẤU TRÚC + BAND ĐỢT 6 ════");
const heads = [...body.matchAll(/^## (5\.\d+.*?)$/gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự", heads.length === 12 && heads.every((h, i) => h.startsWith(`5.${i + 1} `)), `${heads.length} mục`);
ok("0 heading ### trong body", !/^###\s/m.test(body));
ok("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ok("0 placeholder {{ch5-n}}", !/\{\{ch5-/.test(body));
ok("0 TODO/XXX", !/\b(TODO|XXX)\b/.test(body));
ok(`band đợt 6: 10.600 ≤ ${words} ≤ 11.100`, words >= 10600 && words <= 11100, `thực ${words} từ (trước đợt 6: 8.467, +${words - 8467})`);
const bHeads = [...backup.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const nHeads = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const secW = (hs, ch, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : ch.length; return wc(ch.slice(hs[i].i, to)); };
ok(`§5.3 ${secW(nHeads, body, "3")} trong đích 1.650–1.850`, secW(nHeads, body, "3") >= 1650 && secW(nHeads, body, "3") <= 1850);
ok(`§5.9 ${secW(nHeads, body, "9")} trong đích 1.550–1.750`, secW(nHeads, body, "9") >= 1550 && secW(nHeads, body, "9") <= 1750);
let untouched = true; const diffSecs = [];
for (const s of ["1", "2", "4", "5", "6", "7", "8", "10", "11", "12"]) {
  const a = secW(bHeads, backup, s), b = secW(nHeads, body, s);
  if (a !== b) { untouched = false; diffSecs.push(`§5.${s}: ${a}→${b}`); }
}
const aIntro = wc(backup.slice(0, bHeads[0].i)), nIntro = wc(body.slice(0, nHeads[0].i));
ok("intro + §5.1–§5.2 + §5.4–§5.8 + §5.10–§5.12 số từ nguyên vẹn (0 đụng ngoài cụm B)", untouched && aIntro === nIntro, diffSecs.join(" · ") || `intro ${nIntro} từ giữ nguyên`);
ok("byte trước §5.3 identical với backup", body.slice(0, body.indexOf("## 5.3 ")) === backup.slice(0, backup.indexOf("## 5.3 ")));
ok("byte §5.4–§5.8 identical với backup", body.slice(body.indexOf("## 5.4 "), body.indexOf("## 9.")) === backup.slice(backup.indexOf("## 5.4 "), backup.indexOf("## 9.")) || body.slice(body.indexOf("## 5.4 "), body.indexOf("## 5.9 ")) === backup.slice(backup.indexOf("## 5.4 "), backup.indexOf("## 5.9 ")));
ok("byte từ §5.10 trở đi identical với backup", body.slice(body.indexOf("## 5.10 ")) === backup.slice(backup.indexOf("## 5.10 ")));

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
ok("[100]→[101]→[102]→[103]→[104] first đều ở §5.3, đúng thứ tự trong mục", secOf(body, f100) === "3" && f100 < f101 && f101 < f102 && f102 < f103 && f103 < f104, "@§5." + secOf(body, f100));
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

console.log("════ 3. DEFERRED ĐỢT 4 B2.5 + HỒI QUY ĐỢT 4–5 ════");
const b25 = body.indexOf("in empirical evaluations, HippoRAG 2 has shown superior performance in maintaining knowledge over time");
ok("B2.5 deferred: câu empirical baseline có mặt, trong §5.9, trích [87]", b25 > 0 && secOf(body, b25) === "9" && /\[87\]/.test(body.slice(b25, b25 + 300)));
const scal = body.match(/may limit scalability for extremely large corpora/g) || [];
const scalPos = body.indexOf("may limit scalability for extremely large corpora");
ok("đợt 5 hồi quy: Scal [88] ngay sau câu đúng 1 lần @§5.2", scal.length === 1 && secOf(body, scalPos) === "2" && /\[88\]/.test(body.slice(scalPos, scalPos + 120)));
const js = body.indexOf("joint support — an answer candidate backed by both");
ok("đợt 5 hồi quy: mệnh đề joint support @§5.1", js > 0 && secOf(body, js) === "1");
const checks = [
  ["P1", "and updates as documents arrive or change [3]."],
  ["P2", "relationship-aware precision that pure vector search cannot match [3], while"],
  ["P3", "incremental updates without graph rebuilds remain a practical edge [3]."],
  ["P4", "and quality procedures update frequently instead of opportunistically [3],"],
  ["P5", "stay queryable precisely because maintenance is affordable [3]."],
  ["P6", "mismatching broad questions and specific ones alike [105]."],
];
for (const [n, want] of checks) ok(`đợt 4 hồi quy ${n} còn nguyên`, body.includes(want));

console.log("════ 4. NUMCHECK CỤM B ════");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8"));
const artN = {}; for (let b = 1; b <= 11; b++) artN[b] = norm(readFileSync(`${T}/c5-r0-a${String(b).padStart(2, "0")}.txt`, "utf-8"));
const probesB = [
  ["34%", 2], ["42%", 2], ["35%", 2], ["2-3 times|2–3 times", 2], ["1,536", 2],
];
let pOK = 0;
for (const [needle, feed] of probesB) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/-/g, "–"), n.replace(/(\d),(\d{3})/g, "$1$2")]);
  const bHit = vs.some((v) => body.includes(v));
  const fHit = vs.some((v) => artN[feed].includes(v));
  if (bHit && fHit) pOK++; else console.log(`    ★ probe miss: ${needle} body:${bHit} b${feed}:${fHit}`);
}
ok(`probe cụm B ${probesB.length}/${probesB.length}`, pOK === probesB.length);
const stripped = body.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/§\s?5\.\d+((\s?[–-]\s?)?(§\s?5\.\d+)|,\s§\s?5\.\d+)*/g, "§");
const seen = new Set();
for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|K\b)?/g)) {
  const raw = (m[1].replace(/,$/, "")).replace(/%/g, "") + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^5\.\d+$/.test(raw)) continue;
  seen.add(norm(raw.replace(/%|K/, "")));
}
const unseen = [...seen].filter((n) => n && !SRCn.includes(n));
ok("0 con số ngoài nguyên liệu (toàn body)", unseen.length === 0, unseen.join(" | "));

console.log("════ 5. CHỐNG LẶP + N-CẤM + CARD QUY TẮC ════");
ok("28% (số cấm ch2) KHÔNG có trong body", !/\b28%/.test(body));
const m34 = [...body.matchAll(/34%/g)];
const headsB2 = [...body.matchAll(/^## 5\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secB = (i) => { let s = 0; for (const h of headsB2) if (h.idx <= i) s = h.sec; return s; };
const secs34 = m34.map((m) => secB(m.index)).sort().join(",");
ok("34% đúng 2 lượt §5.3+§5.7 (đợt 6 KHÔNG thêm lượt mới)", m34.length === 2 && secs34 === "3,7", `lượt ${m34.length} @ §${secs34.split(",").join(",§")}`);
const m42 = [...body.matchAll(/42%/g)];
ok("42% đúng 1 lượt @§5.3", m42.length === 1 && secB(m42[0].index) === 3);
const m35 = [...body.matchAll(/35%/g)];
ok("35% đúng 1 lượt @§5.3", m35.length === 1 && secB(m35[0].index) === 3);
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  ok(`N-cấm "${banned}" 0 match`, !new RegExp(`\\b${banned}\\b`, "i").test(body));
}
const hv = (body.match(/HiVe-Mem/g) || []).length;
ok("HiVe-Mem nhắc đúng 1 lần", hv === 1, `${hv} lượt`);
const tg51 = (body.slice(body.indexOf("## 5.1 "), body.indexOf("## 5.2 ")).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.1 đúng 1 câu name (hồi quy đợt 5)", tg51 === 1, `${tg51} lượt`);
// shingle 8-gram: draft mới vs ch1–ch4 + ch5 phần còn lại
const nrm = (s) => s.toLowerCase().replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 8) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S = shingle(draft);
let hits = 0; const hitList = [];
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const sh = shingle(ob.contentMd);
  for (const s of S) if (sh.has(s)) { hits++; hitList.push(s + " @ " + ob.key); }
}
const ch5Rest = backup.slice(0, backup.indexOf("## 5.3 ")) + backup.slice(backup.indexOf("## 5.4 "), backup.indexOf("## 5.9 ")) + backup.slice(backup.indexOf("## 5.10 "));
const sh5 = shingle(ch5Rest);
for (const s of S) if (sh5.has(s)) { hits++; hitList.push(s + " @ ch5-rest"); }
ok(`0 shingle 8-từ trùng ch0–ch4 + ch5 phần còn lại`, hits === 0, hitList.slice(0, 3).join(" ; "));

console.log("════ 6. TRANSITION + MẢNH BẮT BUỘC WORKLIST CỤM B ════");
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const ch4 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
ok("ch4 kết thúc hứa ch5 (hồi quy)", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test(ch4.contentMd.trimEnd()));
ok("ch5 intro mở từ ch4 (hồi quy)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
ok("§5.12 hứa ch6 Self-Reflection (hồi quy)", /self-reflection, the intervention Chapter 1 promised as the book's next stop/.test(body));
ok("§5.9 kết nối §5.10 memory hierarchies (mới đợt 6)", /memory hierarchies of the next section/.test(body));
for (const sys of ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"]) {
  if (!body.includes(sys)) { ok(`hệ chính "${sys}" có tên`, false); } else pass++;
}
const frag = [
  ["§5.3 B1.1 trade 3 chiều", "memory capacity, retrieval accuracy and computational efficiency"],
  ["§5.3 B1.2 Eiffel multi-hop", "capital of the country where the Eiffel Tower stands"],
  ["§5.3 B1.2 ANN scan", "approximate nearest-neighbor"],
  ["§5.3 B1.2 degradation", "memory-induced degradation"],
  ["§5.3 B1.3 tripartite", "concepts (abstract ideas or entities), relations (connections between concepts), and instances"],
  ["§5.3 B1.3 located_in", "located_in"],
  ["§5.3 B1.3 maintenance", "upkeep of their relationships"],
  ["§5.3 B1.4 surfer", "random surfer"],
  ["§5.3 B1.4 starting distribution", "starting distribution"],
  ["§5.3 B1.4 budget vs luxury", "luxury-resort nodes"],
  ["§5.3 B1.5 34% kèm [6]", "cuts irrelevant results by 34%"],
  ["§5.3 B1.6 quadratic", "quadratically in the worst case"],
  ["§5.3 B1.6 2–3×", "2–3 times the storage"],
  ["§5.3 B1.7 conflict resolution", "conflict-resolution mechanisms"],
  ["§5.3 B1.8 hypergraphs", "hypergraphs that pack multiple relationships"],
  ["§5.9 B2.1 non-parametric", "Non-parametric continual learning"],
  ["§5.9 B2.1 ecosystem", "knowledge ecosystem"],
  ["§5.9 B2.2 two-condition", "two-condition test on answer candidates"],
  ["§5.9 B2.2 unintended degradation", "unintended degradation"],
  ["§5.9 B2.3 tandem", "performed in tandem"],
  ["§5.9 B2.3 bottleneck", "bottleneck in knowledge acquisition"],
  ["§5.9 B2.4 deferred empirical", "in empirical evaluations, HippoRAG 2 has shown superior performance"],
  ["§5.9 B2.4 connectivity", "connectivity and centrality"],
  ["§5.9 B2.5 structural integrity", "structural integrity of the knowledge organization"],
  ["§5.9 B2.5 interventions", "better-targeted learning interventions"],
  ["§5.9 B2.6 chronological", "chronological information"],
  ["§5.9 B2.6 domains temporal", "historical analysis, medical case studies"],
  ["§5.9 B2.6 adaptive", "adaptive PageRank algorithms"],
];
let fOK = 0;
for (const [name, s] of frag) { if (body.includes(s)) fOK++; else console.log(`    ★ thiếu mảnh: ${name} — "${s}"`); }
ok(`mảnh bắt buộc worklist cụm B ${frag.length}/${frag.length}`, fOK === frag.length);

console.log("════ 7. PHÂN BỔ TRÍCH + TỪ TỪNG MỤC (SAU ĐỢT 6) ════");
for (let i = 0; i < nHeads.length; i++) {
  const from = nHeads[i].i, to = i + 1 < nHeads.length ? nHeads[i + 1].i : body.length;
  const chunk = body.slice(from, to);
  const cc = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length;
  console.log(`    §5.${nHeads[i].s} — ${wc(chunk)} từ · ${cc} trích`);
}
console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
