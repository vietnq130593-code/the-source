// ĐỢT 5 CH5 (15/12/2026) — VERIFY SAU MỞ RỘNG CỤM A (§5.1+§5.2).
// Khuôn c5-r3-verify.mjs, nâng cấp đợt 5: cấu trúc + band mục · KHÔNG ĐỤNG ĐÁNH SỐ
// (refs 108 + thứ tự [97]-[108] + appendix chú giải) · 2 deferred (RAPTOR Scal [88]
// + A1.6 multi-agent viết lại) · đợt 4 P1–P6 nguyên vẹn · numcheck cụm A · chống lặp
// (8-gram shingle draft vs ch1–ch4 + ch5 phần còn lại) · N-cấm · transition · probe
// mảnh bắt buộc worklist. CHỈ ĐỌC.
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
const backup = readFileSync(`${T}/c5-r5-backups/body-before-expand.md`, "utf-8");
const draft = readFileSync(`${T}/c5-r5-draft.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const secOf = (ch, i) => { const hs = [...ch.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index })); let s = "intro"; for (const h of hs) if (h.i <= i) s = h.s; return s; };

console.log("════ 1. CẤU TRÚC + BAND ĐỢT 5 ════");
const heads = [...body.matchAll(/^## (5\.\d+.*?)$/gm)].map((m) => m[1]);
ok("12 heading §5.1–§5.12 đúng thứ tự", heads.length === 12 && heads.every((h, i) => h.startsWith(`5.${i + 1} `) || h.startsWith(`5.${i + 1} `)), `${heads.length} mục`);
ok("0 heading ### trong body", !/^###\s/m.test(body));
ok("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ok("0 placeholder {{ch5-n}}", !/\{\{ch5-/.test(body));
ok("0 TODO/XXX", !/\b(TODO|XXX)\b/.test(body));
ok(`band đợt 5: 7.700 ≤ ${words} ≤ 9.400`, words >= 7700 && words <= 9400, `thực ${words} từ (trước đợt 5: 6.375, +2.083)`);
// số từ từng mục: §5.1/§5.2 trong đích bảng 2.3; các mục khác NGUYÊN VẸN như đợt 4
const bHeads = [...backup.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const nHeads = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const secW = (hs, ch, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : ch.length; return wc(ch.slice(hs[i].i, to)); };
ok(`§5.1 ${secW(nHeads, body, "1")} trong đích 1.900–2.100`, secW(nHeads, body, "1") >= 1900 && secW(nHeads, body, "1") <= 2100);
ok(`§5.2 ${secW(nHeads, body, "2")} trong đích 1.100–1.300`, secW(nHeads, body, "2") >= 1100 && secW(nHeads, body, "2") <= 1300);
let untouched = true; const diffSecs = [];
for (const s of ["3", "4", "5", "6", "7", "8", "9", "11", "12"]) {
  const a = secW(bHeads, backup, s), b = secW(nHeads, body, s);
  if (a !== b) { untouched = false; diffSecs.push(`§5.${s}: ${a}→${b}`); }
}
const aIntro = wc(backup.slice(0, bHeads[0].i)), nIntro = wc(body.slice(0, nHeads[0].i));
ok("intro + §5.3–§5.12 số từ nguyên vẹn (0 đụng ngoài cụm A)", untouched && aIntro === nIntro, diffSecs.join(" · ") || `intro ${nIntro} từ giữ nguyên`);
// đuôi byte-identical
ok("byte từ §5.3 trở đi identical với backup", body.slice(body.indexOf("## 5.3 ")) === backup.slice(backup.indexOf("## 5.3 ")));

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
// đếm lượt nguồn mới 97-99 (đợt 5 chỉ đụng 3 số này trong cụm A)
const cntNew = {};
for (const n of [97, 98, 99]) cntNew[n] = cites.filter((x) => x === n).length;
const expNew = { 97: 2, 98: 2, 99: 3 }; // đợt 4: [97]:2 [98]:2 [99]:2 → đợt 5 [99]+1 lượt (A1.8 câu exit)
ok(`[97]×${cntNew[97]} [98]×${cntNew[98]} [99]×${cntNew[99]} (đợt 4: 2/2/2 → [99]+1)`, cntNew[97] === expNew[97] && cntNew[98] === expNew[98] && cntNew[99] === expNew[99]);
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

console.log("════ 3. 2 MỤC DEFERRED ĐỢT 4 → ĐÃ XỬ ════");
const scal = body.match(/may limit scalability for extremely large corpora/g) || [];
const scalPos = body.indexOf("may limit scalability for extremely large corpora");
ok(`RAPTOR ô11 Scal: câu baseline có mặt đúng 1 lần, trong §5.2, trích [88]`, scal.length === 1 && secOf(body, scalPos) === "2" && /\[88\]\s*$/.test(body.slice(scalPos, body.indexOf(".", scalPos) + 400).split(/(?<=\.)\s/)[0].trim().replace(/\.$/, "") ? body.slice(scalPos).match(/may limit scalability for extremely large corpora[\s\S]{0,400}?\[88\]/) !== null : body.slice(scalPos).match(/may limit scalability for extremely large corpora[\s\S]{0,400}?\[88\]/) !== null));
ok("mệnh đề multi-agent CŨ (LRPLAN, không trích) đã mất", !body.includes("agents sharing one hierarchy keep consistent domain concepts in collaborative planning"));
const maPos = body.indexOf("the structure supplies the relations their reasoning steps draw on");
ok("A1.6 mệnh đề multi-agent mới theo phương án (a) — scope [68], nằm §5.1", maPos > 0 && secOf(body, maPos) === "1" && /\[68\]/.test(body.slice(maPos, maPos + 300)));

console.log("════ 4. ĐỢT 4 P1–P6 VÁ CÒN NGUYÊN (hồi quy) ════");
const checks = [
  ["P1", "and updates as documents arrive or change [3]."],
  ["P2", "relationship-aware precision that pure vector search cannot match [3], while"],
  ["P3", "incremental updates without graph rebuilds remain a practical edge [3]."],
  ["P4", "and quality procedures update frequently instead of opportunistically [3],"],
  ["P5", "stay queryable precisely because maintenance is affordable [3]."],
  ["P6", "mismatching broad questions and specific ones alike [105]."],
];
for (const [n, want] of checks) ok(`${n} còn nguyên`, body.includes(want));

console.log("════ 5. NUMCHECK CỤM A ════");
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8"));
const artN = {}; for (let b = 1; b <= 11; b++) artN[b] = norm(readFileSync(`${T}/c5-r0-a${String(b).padStart(2, "0")}.txt`, "utf-8"));
const probesA = [
  ["1,300|1300", 1], ["2%", 1], ["3-4|three to four", 1],
];
let pOK = 0;
for (const [needle, feed] of probesA) {
  const vs = needle.split("|").flatMap((n) => [n, n.replace(/-/g, "–"), n.replace(/(\d),(\d{3})/g, "$1$2")]);
  const bHit = vs.some((v) => body.includes(v));
  const fHit = vs.some((v) => artN[feed].includes(v));
  if (bHit && fHit) pOK++; else console.log(`    ★ probe miss: ${needle} body:${bHit} b${feed}:${fHit}`);
}
ok(`probe cụm A ${probesA.length}/${probesA.length}`, pOK === probesA.length);
// mọi số dữ liệu trong body phải thấy trong kho nguyên liệu
const stripped = body.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/§\s?5\.\d+((\s?[–-]\s?)?(§\s?5\.\d+)|,\s§\s?5\.\d+)*/g, "§");
const seen = new Set();
for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|K\b)?/g)) {
  const raw = (m[1].replace(/,$/, "")).replace(/%/g, "") + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^5\.\d+$/.test(raw)) continue;
  seen.add(norm(raw.replace(/%|K/, "")));
}
const unseen = [...seen].filter((n) => n && !SRCn.includes(n));
ok("0 con số ngoài nguyên liệu (toàn body)", unseen.length === 0, unseen.join(" | "));

console.log("════ 6. CHỐNG LẶP + N-CẤM + CARD QUY TẮC ════");
ok("28% (số cấm ch2) KHÔNG có trong body", !/\b28%/.test(body));
const m34 = [...body.matchAll(/34%/g)];
const headsB = [...body.matchAll(/^## 5\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secB = (i) => { let s = 0; for (const h of headsB) if (h.idx <= i) s = h.sec; return s; };
const secs34 = m34.map((m) => secB(m.index)).sort().join(",");
ok("34% đúng 2 lượt §5.3+§5.7 (nguyên vẹn)", m34.length === 2 && secs34 === "3,7", `lượt ${m34.length} @ §${secs34.split(",").join(",§")}`);
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  ok(`N-cấm "${banned}" 0 match`, !new RegExp(`\\b${banned}\\b`, "i").test(body));
}
const hv = (body.match(/HiVe-Mem/g) || []).length;
ok("HiVe-Mem nhắc đúng 1 lần", hv === 1, `${hv} lượt`);
const tg51 = (body.slice(body.indexOf("## 5.1 "), body.indexOf("## 5.2 ")).match(/TagRAG/g) || []).length;
ok("TagRAG trong §5.1 đúng 1 câu name (X-hàng 1–2 câu)", tg51 === 1, `${tg51} lượt`);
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
const ch5Rest = backup.slice(backup.indexOf("## 5.3 ")) + backup.slice(0, backup.indexOf("## 5.1 "));
const sh5 = shingle(ch5Rest);
for (const s of S) if (sh5.has(s)) { hits++; hitList.push(s + " @ ch5-rest"); }
ok(`0 shingle 8-từ trùng ch0–ch4 + ch5 phần còn lại`, hits === 0, hitList.slice(0, 3).join(" ; "));

console.log("════ 7. TRANSITION + MẢNH BẮT BUỘC WORKLIST ════");
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const ch4 = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } });
ok("ch4 kết thúc hứa ch5", /summary trees and knowledge graphs[\s\S]*RAPTOR's recursive abstraction upward\.?\s*$/.test(ch4.contentMd.trimEnd()));
ok("ch5 intro mở từ ch4 (nguyên vẹn)", body.trimStart().startsWith("Chapter 4 ended with the widest units"));
ok("§5.12 hứa ch6 Self-Reflection", /self-reflection, the intervention Chapter 1 promised as the book's next stop/.test(body));
for (const sys of ["RAPTOR", "HippoRAG", "GraphRAG", "LightRAG", "LazyGraphRAG", "SiReRAG", "KAPING", "GNN-RAG", "SubgraphRAG", "MemGPT", "Mem0", "Zep"]) {
  if (!body.includes(sys)) { ok(`hệ chính "${sys}" có tên`, false); } else pass++;
}
const frag = [
  ["§5.1 A1.2 y-tree", "specialty to condition to treatment"],
  ["§5.1 A1.3 đích 1.300 nguồn", "roughly 1,300 sources"],
  ["§5.1 A1.3 lợi biên <2%", "under 2%"],
  ["§5.1 A1.5 quan hệ yếu", "weakly relevant relations"],
  ["§5.1 A1.5 filter từng tầng", "semantic filters at every level"],
  ["§5.1 A1.6 evidence kiểm chứng", "structured, verifiable evidence"],
  ["§5.1 A1.7 data residency", "data residency requirements"],
  ["§5.1 A1.7 automated KG", "automated methods generate viable hierarchies"],
  ["§5.1 A1.8 adaptive depth", "adaptive hierarchy"],
  ["§5.1 A1.8 bias cấu trúc tiền định", "hard-codes one view of the domain"],
  ["§5.2 A2.2 cây đệ quy", "Chunks are summarized individually"],
  ["§5.2 A2.3 GMM threshold", "Gaussian-mixture-model soft-clustering threshold"],
  ["§5.2 A2.3 minimum cluster size", "minimum cluster size"],
  ["§5.2 A2.4 mức tối ưu theo câu hỏi", "optimal level of abstraction"],
  ["§5.2 A2.5 vượt flat benchmark", "come back substantially more accurate"],
  ["§5.2 A2.6 multi-hop graph", "multi-hop reasoning across structured knowledge"],
  ["§5.2 A2.6 narrative flow", "narrative flow"],
  ["§5.2 A2.6 hybrid survey", "summary trees over documents, entity graphs across them"],
];
let fOK = 0;
for (const [name, s] of frag) { if (body.includes(s)) fOK++; else console.log(`    ★ thiếu mảnh: ${name} — "${s}"`); }
ok(`mảnh bắt buộc worklist ${frag.length}/${frag.length}`, fOK === frag.length);

console.log("════ 8. PHÂN BỔ TRÍCH + TỪ TỪNG MỤC (SAU ĐỢT 5) ════");
for (let i = 0; i < nHeads.length; i++) {
  const from = nHeads[i].i, to = i + 1 < nHeads.length ? nHeads[i + 1].i : body.length;
  const chunk = body.slice(from, to);
  const cc = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number)).length;
  console.log(`    §5.${nHeads[i].s} — ${wc(chunk)} từ · ${cc} trích`);
}
console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
