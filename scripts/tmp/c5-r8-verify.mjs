// ĐỢT 8 CH5 (15/12/2026) — VERIFY SAU MỞ RỘNG CỤM D (§5.7 SiReRAG).
// Khuôn c5-r7-verify.mjs: cấu trúc + band mục · KHÔNG ĐỤNG ĐÁNH SỐ (refs 108 +
// thứ tự [97]-[108] + [105]/[106] first @§5.7 đúng thứ tự + cấm [97]-[104]/[107]/[108]
// trong vùng) · hồi quy P1–P6 đợt 4 (P6 giờ @§5.7 TRONG VÙNG MỚI — phải nguyên văn)
// + đợt 5 Scal/joint + đợt 6 B2.5 + đợt 7 financial [74] + §5.6→§5.7 bridge ·
// numcheck cụm D (27/45/0.81/0.58/0.79/0.61/0.68/0.83/0.89/0.62/0.71/0.85/0.78/
// 10K/5K/8K/7K/41%/2.5/23%/50-100/2.4/1.8) · chống lặp (8-gram shingle draft vs
// ch1-ch4 + ch5-rest) · N-cấm + RAG-Fus đúng 1 name + 28%/42%/35% cấm @§5.7 +
// 34% đúng 2 lượt §5.3+§5.7 · transition (thêm §5.7→§5.8 handoff) · probe mảnh
// worklist cụm D. CHỈ ĐỌC.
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
const backup = readFileSync(`${T}/c5-r8-backups/body-before-expand.md`, "utf-8");
const draft = readFileSync(`${T}/c5-r8-draft.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const secOf = (ch, i) => { const hs = [...ch.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index })); let s = "intro"; for (const h of hs) if (h.i <= i) s = h.s; return s; };

console.log("════ 1. CẤU TRÚC + BAND ĐỢT 8 ════");
const heads = [...body.matchAll(/^## (5\.\d+.*?)$/gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự", heads.length === 12 && heads.every((h, i) => h.startsWith(`5.${i + 1} `)), `${heads.length} mục`);
ok("0 heading ### trong body", !/^###\s/m.test(body));
ok("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ok("0 placeholder {{ch5-n}}", !/\{\{ch5-/.test(body));
ok("0 TODO/XXX", !/\b(TODO|XXX)\b/.test(body));
ok(`band đợt 8: 15.900 ≤ ${words} ≤ 16.460 (cụm D +1.900–2.400)`, words >= 15900 && words <= 16460, `thực ${words} từ (trước đợt 8: 14.028, +${words - 14028})`);
const bHeads = [...backup.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const nHeads = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const secW = (hs, ch, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : ch.length; return wc(ch.slice(hs[i].i, to)); };
const w57 = secW(nHeads, body, "7");
ok(`§5.7 ${w57} trong đích bảng 2.3 2.900–3.100`, w57 >= 2900 && w57 <= 3100, `đợt 8 giãn 641 → ${w57}`);
let untouched = true; const diffSecs = [];
for (const s of ["1", "2", "3", "4", "5", "6", "8", "9", "10", "11", "12"]) {
  const a = secW(bHeads, backup, s), b = secW(nHeads, body, s);
  if (a !== b) { untouched = false; diffSecs.push(`§5.${s}: ${a}→${b}`); }
}
const aIntro = wc(backup.slice(0, bHeads[0].i)), nIntro = wc(body.slice(0, nHeads[0].i));
ok("intro + §5.1–§5.6 + §5.8–§5.12 số từ nguyên vẹn (0 đụng ngoài cụm D)", untouched && aIntro === nIntro, diffSecs.join(" · ") || `intro ${nIntro} từ giữ nguyên`);
ok("byte trước §5.7 identical với backup", body.slice(0, body.indexOf("## 5.7 ")) === backup.slice(0, backup.indexOf("## 5.7 ")));
ok("byte từ §5.8 trở đi identical với backup", body.slice(body.indexOf("## 5.8 ")) === backup.slice(backup.indexOf("## 5.8 ")));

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
const i57 = body.indexOf("## 5.7 "), i58 = body.indexOf("## 5.8 ");
const f105 = firstIdx.get(105) ?? -1, f106 = firstIdx.get(106) ?? -1, f107 = firstIdx.get(107) ?? -1, f108 = firstIdx.get(108) ?? -1;
ok("[105] & [106] first đều ở §5.7 — [105] TRƯỚC [106] (ràng buộc riêng đợt 8)", secOf(body, f105) === "7" && secOf(body, f106) === "7" && f105 < f106, `first [105] @§5.${secOf(body, f105)} < first [106] @§5.${secOf(body, f106)}`);
ok("[107] first @§5.10 + [108] first @§5.11 không dịch (hồi quy đợt 3)", secOf(body, f107) === "10" && secOf(body, f108) === "11");
// vùng §5.7: pool b11 đã map + cấm [97]-[104]/[107]/[108]
const cD = [...body.slice(i57, i58).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const poolD = new Set([5, 8, 13, 15, 28, 43, 87, 88, 105, 106]);
const offD = [...new Set(cD)].filter((n) => !poolD.has(n));
ok(`§5.7 trích trong pool b11 đã map (${cD.length} lượt/${new Set(cD).size} nguồn)`, offD.length === 0, offD.join(","));
const hiD = [...new Set(cD)].filter((n) => (n >= 97 && n <= 104) || n === 107 || n === 108);
ok("0 nguồn [97]–[104]/[107]/[108] trong §5.7 (giữ first-appearance)", hiD.length === 0, hiD.join(","));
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

console.log("════ 3. HỒI QUY ĐỢT 4 P1–P6 + ĐỢT 5–7 + CÂU MỞ ════");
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
ok("câu mở §5.7 nguyên văn @§5.7 (transition §5.6 'next system')", open57 > 0 && secOf(body, open57) === "7");

console.log("════ 4. NUMCHECK CỤM D (b11/a11) ════");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8"));
const artN = {}; for (let b = 1; b <= 11; b++) artN[b] = norm(readFileSync(`${T}/c5-r0-a${String(b).padStart(2, "0")}.txt`, "utf-8"));
const probesD = [
  ["27%", 11], ["45%", 11], ["0.81", 11], ["0.58", 11], ["0.79", 11], ["0.61", 11], ["0.68", 11],
  ["0.83", 11], ["0.89", 11], ["0.62", 11], ["0.71", 11], ["0.85", 11], ["0.78", 11],
  ["10,000", 11], ["5,000", 11], ["8,000", 11], ["7,000", 11], ["41%", 11], ["2.5", 11], ["23%", 11],
  ["50-100|50–100", 11], ["2.4", 11], ["1.8", 11],
];
let pOK = 0;
for (const [needle, feed] of probesD) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/-/g, "–"), n.replace(/(\d),(\d{3})/g, "$1$2")]);
  const bHit = vs.some((v) => body.includes(v));
  const fHit = vs.some((v) => artN[feed].includes(v));
  if (bHit && fHit) pOK++; else console.log(`    ★ probe miss: ${needle} body:${bHit} b${feed}:${fHit}`);
}
ok(`probe cụm D ${probesD.length}/${probesD.length}`, pOK === probesD.length);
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
ok("34% đúng 2 lượt §5.3+§5.7 (đợt 8 KHÔNG thêm lượt mới)", m34.length === 2 && secs34 === "3,7", `lượt ${m34.length} @ §${secs34.split(",").join(",§")}`);
const m42 = [...body.matchAll(/42%/g)];
ok("42% đúng 1 lượt @§5.3", m42.length === 1 && secB(m42[0].index) === 3);
const m35 = [...body.matchAll(/35%/g)];
ok("35% đúng 1 lượt @§5.3", m35.length === 1 && secB(m35[0].index) === 3);
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  ok(`N-cấm "${banned}" 0 match`, !new RegExp(`\\b${banned}\\b`, "i").test(body));
}
const hv = (body.match(/HiVe-Mem/g) || []).length;
ok("HiVe-Mem nhắc đúng 1 lần (hồi quy đợt 6)", hv === 1, `${hv} lượt`);
const tg51 = (body.slice(body.indexOf("## 5.1 "), body.indexOf("## 5.2 ")).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.1 đúng 1 câu name (hồi quy đợt 5)", tg51 === 1, `${tg51} lượt`);
const tg55 = (body.slice(body.indexOf("## 5.5 "), body.indexOf("## 5.6 ")).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.5 KHÔNG name-drop (trích thuần b6 — hồi quy đợt 7)", tg55 === 0, `${tg55} lượt`);
const tg56 = (body.slice(body.indexOf("## 5.6 "), i57).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.6 đúng 1 name (hồi quy đợt 7)", tg56 === 1, `${tg56} lượt`);
const rfAll = (body.match(/RAG-Fus/g) || []).length;
ok("RAG-Fus đúng 1 name toàn chương @§5.7 (đối chứng non-tree — KHÔNG '3 pipeline')", rfAll === 1 && secB(body.indexOf("RAG-Fus")) === 7, `${rfAll} lượt`);
ok("cụm §5.7 KHÔNG chứa '3 pipeline' (đối chứng non-tree là RAG-Fus)", !/3 pipeline/.test(body.slice(i57, i58)));
// shingle 8-gram: draft mới vs ch1–ch4 + ch5 phần còn lại (loại vùng §5.7 cũ)
const nrm = (s) => s.toLowerCase().replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 8) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S = shingle(draft);
let hits = 0; const hitList = [];
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const sh = shingle(ob.contentMd);
  for (const s of S) if (sh.has(s)) { hits++; hitList.push(s + " @ " + ob.key); }
}
const ch5Rest = backup.slice(0, backup.indexOf("## 5.7 ")) + backup.slice(backup.indexOf("## 5.8 "));
const sh5 = shingle(ch5Rest);
for (const s of S) if (sh5.has(s)) { hits++; hitList.push(s + " @ ch5-rest"); }
ok(`0 shingle 8-từ trùng ch0–ch4 + ch5 phần còn lại`, hits === 0, hitList.slice(0, 3).join(" ; "));

console.log("════ 6. TRANSITION + HỆ CHÍNH ════");
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const ch4 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
ok("ch4 kết thúc hứa ch5 (hồi quy)", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test(ch4.contentMd.trimEnd()));
ok("ch5 intro mở từ ch4 (hồi quy)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
ok("§5.12 hứa ch6 Self-Reflection (hồi quy)", /self-reflection, the intervention Chapter 1 promised as the book's next stop/.test(body));
ok("§5.9 kết nối §5.10 memory hierarchies (hồi quy đợt 6)", /memory hierarchies of the next section/.test(body));
const bridge67 = body.indexOf("which is exactly where the next system starts");
ok("§5.6 kết nối §5.7 (hồi quy đợt 7): bridge 'next system' ở cuối §5.6", bridge67 > 0 && secOf(body, bridge67) === "6", "§5.7 mở = summary tree's own measurement");
const end57 = body.indexOf("non-parametric continual learning layered onto the multi-resolution index [87].");
ok("§5.7 kết thúc bằng khối road [87] (nguyên văn khối D.12)", end57 > 0 && secOf(body, end57) === "7");
const open58 = body.indexOf("Once the graph is built, retrieval must choose a piece of it");
ok("§5.8 mở nguyên văn (handoff §5.7→§5.8: index đã dựng → chọn tiểu đồ thị)", open58 > 0 && secOf(body, open58) === "8");
for (const sys of ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"]) {
  if (!body.includes(sys)) { ok(`hệ chính "${sys}" có tên`, false); } else pass++;
}

console.log("════ 7. MẢNH BẮT BUỘC WORKLIST CỤM D (12 khối D.1–D.12) ════");
const frag = [
  ["D.1 Zhang 27%", "Zhang et al. (2023) measured an average 27% loss"],
  ["D.1 45% complex", "rising to 45% for documents with complex interconnections"],
  ["D.1 non-linear", "non-linear and multi-faceted"],
  ["D.1 historical patterns", "the broader patterns it belongs to and the consequences that follow from it"],
  ["D.1 excessive detail", "excessive detail of a level it should have been summarized past"],
  ["D.2 collapsing transform", "transforms multi-hop relationships into compressed semantic triples"],
  ["D.2 đa biểu diễn song song", "from fine-grained semantic triples to more abstract contextualized phrases"],
  ["D.2 expand/contract", "expand or contract with query requirements"],
  ["D.2 temporal-causal", "chronological and causal connections between them"],
  ["D.3 RAPTOR contrast", "The contrast with RAPTOR is architectural, not parametric"],
  ["D.3 summaries of summaries", "summaries of summaries"],
  ["D.3 interconnected", "keeps all levels interconnected"],
  ["D.3 inspectable", "the mechanism that preserves them is inspectable"],
  ["D.4 SPO", "(subject, predicate, object)"],
  ["D.4 3–5 mức", "three to five retained resolution levels"],
  ["D.4 50–100 triple", "50–100 triples per chunk"],
  ["D.4 lọc triple", "filtering threshold for empty or redundant triples"],
  ["D.4 parallel indexing", "parallel indexing"],
  ["D.5 RPI", "Relationship Preservation Index"],
  ["D.5 0.81/0.58", "0.81 against 0.58 for hierarchical summarization"],
  ["D.5 weighted", "importance and complexity both count"],
  ["D.6 Vague Accuracy", "Vague Accuracy"],
  ["D.6 0.79/0.61/0.68", "0.79 against 0.61 for traditional RAG and 0.68 for hierarchical approaches"],
  ["D.6 imperfectly specified", "imperfectly specified"],
  ["D.6 disambiguation", "disambiguation strategies"],
  ["D.7 knowledge elasticity", "knowledge elasticity"],
  ["D.7 why/how", "why- and how-questions"],
  ["D.7 forest/trees", "forest-and-trees"],
  ["D.7 one-size-fits-all", "one-size-fits-all retrieval"],
  ["D.7 historical event", "a specific historical event retrieved with both its details and its place in the broader narrative"],
  ["D.8 34% conflicts", "34% fewer factual-level conflicts than traditional RAG"],
  ["D.8 Table 1", "Table 1 reads factual accuracy 0.83, response time 2.4s, completeness 0.89, relationship preservation 0.81"],
  ["D.8 3 baselines", "traditional RAG at 0.62/1.8/0.65/0.58, hierarchical summarization at 0.68/2.1/0.71/0.62, and vector-based retrieval at 0.71/1.5/0.68/0.55"],
  ["D.8 bridge questions", "bridge questions"],
  ["D.8 vector single-level", "a single level of abstraction"],
  ["D.8 domains strength", "historical text analysis and enterprise knowledge management"],
  ["D.9 Table 2", "Table 2 holds factual accuracy at 0.83 historical, 0.79 financial, 0.85 scientific, 0.78 legal"],
  ["D.9 bộ eval 4 miền", "10,000 historical documents, 5,000 financial filings, 8,000 scientific papers and 7,000 legal cases"],
  ["D.9 financial corpus", "earnings-call transcripts and financial reports"],
  ["D.9 scientific corpus", "biomedical and computer-science research papers"],
  ["D.9 legal corpus", "court cases and legal regulations"],
  ["D.10 multi-source def", "multiple, potentially unrelated sources"],
  ["D.10 structural not lexical", "structural, not lexical"],
  ["D.10 41%", "41% improvement in response quality"],
  ["D.11 2.5×", "2.5 times traditional RAG"],
  ["D.11 3× memory", "memory runs about 3 times"],
  ["D.11 2.4 vs 1.8", "2.4 against 1.8 seconds"],
  ["D.11 collapsing majority", "accounts for the majority of the additional indexing time"],
  ["D.12 RAG-Fus", "RAG-Fus fuses multiple retrieval strategies per query"],
  ["D.12 23%", "loses 23% on factual accuracy for relationship-dependent ones"],
  ["D.12 simple queries win", "wins slightly on simple, direct queries"],
  ["D.12 scale limit", "extremely large graphs"],
  ["D.12 multimodal open", "multimodal extension is unsolved"],
  ["D.12 dynamic resolution", "dynamic resolution adjustment per query"],
  ["D.12 continual learning", "non-parametric continual learning layered onto the multi-resolution index"],
];
let fOK = 0;
for (const [name, s] of frag) { if (body.includes(s)) fOK++; else console.log(`    ★ thiếu mảnh: ${name} — "${s}"`); }
ok(`mảnh bắt buộc worklist cụm D ${frag.length}/${frag.length}`, fOK === frag.length);

console.log("════ 8. PHÂN BỔ TRÍCH + TỪ TỪNG MỤC (SAU ĐỢT 8) ════");
for (let i = 0; i < nHeads.length; i++) {
  const from = nHeads[i].i, to = i + 1 < nHeads.length ? nHeads[i + 1].i : body.length;
  const chunk = body.slice(from, to);
  const cc = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length;
  console.log(`    §5.${nHeads[i].s} — ${wc(chunk)} từ · ${cc} trích`);
}
console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
