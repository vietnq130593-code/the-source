// ĐỢT 3 CH8 "Measuring RAG — RAGAS, Golden Sets & LLM-as-Judge" (21/12/2026) — CHỐT ĐÁNH SỐ [144]+ MAP MỘT LẦN.
// Khuôn c7-r2-finalize.mjs (map-một-lần: KHÔNG remap [1]-[143] giữ số thật) + kỷ luật egress 402 của c8:
// SQL-qua-MGMT-API toàn trình, 0 Prisma/TCP, 0 đọc lớn — references/appendix đối chiếu md5 snapshot
// (pull 19/12 byte-verify đợt 2), body:ch8 đối chiếu md5 draft (đợt 2 ghi, byte-khớp).
//
// PHÁT HIỆN DUPE-GATE (sửa khoán đợt 1 "12 ứng viên MỚI"): {{ch8-9}} Beyond-the-Leaderboard
// (DOI 10.48550/arXiv.2607.05775) ĐÃ CÓ SỐ SÁCH [29] — khối Chapter 1, đã body-cited 10 lượt
// ch0/ch2/ch3/ch6 + annotate appendix Chapter 1. Đợt 1 chỉ đối chiếu title/DOI với [126]-[143]
// (khoảng trống scan). Quy tắc "[1]-[143] tái dùng 100%" (plan §6.6) ⇒ {{ch8-9}} → [29],
// nguồn MỚI chỉ còn 11: [144]-[154]. Đoạn script ASSERT điều này bằng máy (title+DOI case-insensitive
// với mọi ứng viên — khoá cửa đợt 1 thiếu).
//
// GHI MỘT LẦN 3 section: body:ch8 (chuỗi replace() lồng NGUYÊN PHIÊN BÊN SERVER — egress ~1KB
// thay vì tái ghi 24,5KB; an toàn vì map-B local == map-A general đã chứng minh md5) + references
// (append server-side "contentMd" || suffix — egress ~1,8KB) + appendix (append — egress ~8,3KB).
// Body giữ độ dài ±0 (3.408 từ — map chỉ thay 51 placeholder bằng số).
// Idempotent: cả 3 section md5 == md5-trạng-thái-mới → thoát 'ĐÃ GHI'; 1 trong 3 → LỖI trạng thái phần.
import { makeDb } from "./c8-sql-db.mjs";
import crypto from "node:crypto";
import fs from "node:fs";

const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = makeDb(env);
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH8 = "8ebe17e3-843d-40f1-8103-d0a15a8a2774";
const T = "/home/z/my-project/scripts/tmp";
const md5 = (s) => crypto.createHash("md5").update(s, "utf-8").digest("hex");
const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;
const VIETCJK = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/;

// MAP {{ch8-n}} → số sách: 11 nguồn MỚI [144]-[154] theo first-appearance + {{ch8-9}} → [29] TÁI DÙNG
const MAP = { 1: 144, 2: 145, 3: 146, 4: 147, 5: 148, 6: 149, 7: 150, 8: 151, 9: 29, 10: 152, 11: 153, 12: 154 };
const NEW_NUMS = Array.from({ length: 11 }, (_, i) => 144 + i); // [144..154]
const REUSE_NUMS = [3, 5, 8, 12, 13, 15, 17, 18, 28, 29, 37, 44, 61, 65, 79, 86, 125]; // 17 nguồn sau khi [29] về sách
// 15 cặp replace chính tác (map-B): 12 solo + 3 form nhóm đo precheck — chứng minh == map-A general
const PAIRS = [
  ["[{{ch8-1}}]", "[144]"], ["[{{ch8-2}}]", "[145]"], ["[{{ch8-3}}]", "[146]"], ["[{{ch8-4}}]", "[147]"],
  ["[{{ch8-5}}]", "[148]"], ["[{{ch8-6}}]", "[149]"], ["[{{ch8-7}}]", "[150]"], ["[{{ch8-8}}]", "[151]"],
  ["[{{ch8-9}}]", "[29]"], ["[{{ch8-10}}]", "[152]"], ["[{{ch8-11}}]", "[153]"], ["[{{ch8-12}}]", "[154]"],
  ["[125, {{ch8-11}}]", "[125, 153]"], ["[37, {{ch8-10}}]", "[37, 152]"], ["[{{ch8-10}}, {{ch8-11}}]", "[152, 153]"],
];
// kỳ vọng precheck (đo 21/12): 51 lượt/12 nguồn · solo 43 · [125,{11}]×2 · [37,{10}]×2 · pair×2 · bare 0
const EXP_SOLO = { 1: 1, 2: 2, 3: 1, 4: 1, 5: 3, 6: 8, 7: 12, 8: 1, 9: 7, 10: 3, 11: 3, 12: 1 };
const EXP_NEW_PER = { 144: 1, 145: 2, 146: 1, 147: 1, 148: 3, 149: 8, 150: 12, 151: 1, 152: 7, 153: 7, 154: 1 };
const EXP_REUSE_LUOT_DRAFT = 134, EXP_REUSE_NGUON_DRAFT = 16;

// ── 0. Đọc tư liệu cục bộ ──
const draft = fs.readFileSync(`${T}/c8-r1-draft.md`, "utf-8");
const refsBlock = fs.readFileSync(`${T}/c8-r2-refs-block.md`, "utf-8").trimEnd();
const appendixBlock = fs.readFileSync(`${T}/c8-r2-appendix-block.md`, "utf-8").trimEnd();
const snap = JSON.parse(fs.readFileSync("/home/z/my-project/db/book-snapshot.json", "utf-8"));
const refs0 = snap.sections.find((r) => r.key === "references").contentMd;
const app0 = snap.sections.find((r) => r.key === "appendix").contentMd;
const ch8row = snap.chapters.find((c) => c.id === CH8);
if (!ch8row || ch8row.order !== 8 || !/Measuring RAG/i.test(ch8row.title)) throw new Error("Chapter ch8 snapshot sai order/title");

// ── 1. Kiểm tra khối chèn trước khi đụng DB ──
const HEAD = `## Chapter 8 — ${ch8row.title}`;
if (refsBlock.split("\n")[0] !== HEAD) throw new Error("refs-block: heading dòng đầu sai: " + refsBlock.split("\n")[0]);
const rb = [...refsBlock.matchAll(/^\[(\d+)\] /gm)].map((m) => +m[1]);
if (rb.join(",") !== NEW_NUMS.join(",")) throw new Error("refs-block: 11 mục [144]-[154] sai: " + rb.join(","));
if (appendixBlock.split("\n")[0] !== HEAD) throw new Error("appendix-block: heading dòng đầu sai");
if (!/### Annotated sources/.test(appendixBlock) || !/### Datasets and evaluation metrics/.test(appendixBlock))
  throw new Error("appendix-block: thiếu mục con chuẩn");
const annNums = [...appendixBlock.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]);
if (annNums.join(",") !== rb.join(",")) throw new Error("appendix-block: 11 chú giải không khớp [144]-[154]: " + annNums.join(","));
const refTitle = (n) => {
  const line = (refsBlock.match(new RegExp(`^\\[${n}\\] (.+)$`, "m")) || [])[1] || "";
  return line.split(" — ")[0].replace(/\.$/, "").trim();
};
const annMismatch = [];
for (const n of rb) {
  const ann = (appendixBlock.match(new RegExp(`\\*\\*\\[${n}\\] (.+?)\\.\\*\\*`)) || [])[1] || "";
  if (ann.trim() !== refTitle(n)) annMismatch.push(`[${n}] "${ann.trim()}" ≠ "${refTitle(n)}"`);
}
if (annMismatch.length) throw new Error("appendix chú giải lệch title:\n" + annMismatch.join("\n"));
const cjkBlk = (refsBlock + appendixBlock).match(VIETCJK);
if (cjkBlk) throw new Error("Khối chèn có ký tự Việt/CJK: " + cjkBlk.join(""));
const doiNums = [...refsBlock.matchAll(/^\[(\d+)\].*DOI: /gm)].map((m) => +m[1]);
if (doiNums.join(",") !== "146,147,148") throw new Error("entry có DOI sai (kỳ vọng 146,147,148): " + doiNums.join(","));
const entFmt = [...refsBlock.matchAll(/^\[(\d+)\] (.+?) — (.+?) \((\d{4})\)\./gm)].map((m) => +m[1]);
if (entFmt.join(",") !== rb.join(",")) throw new Error("entry thiếu format 'Title — Venue (Year).': " + entFmt.join(","));
console.log(`khối chèn: refs 11 mục [144]-[154] (DOI đúng [146,147,148]) + appendix (11 chú giải + datasets) — hợp lệ, 0 Việt/CJK`);

// ── 2. DUPE-GATE: 11 ứng viên MỚI không trùng refs cũ; {{ch8-9}} == [29] tồn tại ──
const refs0Lower = refs0.toLowerCase();
const CANDS = {
  144: ["ViRA: Toward Ultra-High-Resolution Visual Agents", null],
  145: ["Interpreting Coding Agents Through Their Behavioral Trajectories", null],
  146: ["OmniEEG-Bench: A Standardized Evaluation Benchmark", "10.48550/arxiv.2606.00815"],
  147: ["The Application of Machine Learning in Causal Inference for Economic Policy Evaluation", "10.47297/wspcewsp2516-251919.20261002"],
  148: ["Integrating knowledge graphs and retrieval-augmented generation to identify clinical pharmacology gaps", "10.3389/fphar.2026.1955011"],
  149: ["Who Grades the Agent? Privilege Separation for Coding-Agent Benchmarks", null],
  150: ["CARTBench: Rubric-Based Evaluation of Shopping Advice", null],
  151: ["LuthorSQL: A One-Pass Text-to-SQL Model", null],
  152: ["The Dual-Tier Sentiment Framework: Scalable Multimodal UX Attribution", null],
  153: ["Evidence-Governed Adoption of Self-Generated Updates", null],
  154: ["SWE-CoWork: Benchmarking Coding Agents as Digital Employees", null],
};
for (const [n, [title, doi]] of Object.entries(CANDS)) {
  if (refs0Lower.includes(title.toLowerCase())) throw new Error(`DUPE-GATE: ứng viên [${n}] "${title}" ĐÃ có trong refs cũ — cấm đánh số mới`);
  if (doi && refs0Lower.includes(doi.toLowerCase())) throw new Error(`DUPE-GATE: DOI ứng viên [${n}] đã có trong refs cũ`);
}
const p29 = (refs0.match(/^\[29\] Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents — arXiv \(2026\)\. DOI: 10\.48550\/arXiv\.2607\.05775\.$/m) || [])[0];
if (!p29) throw new Error("DUPE-GATE: [29] Beyond-the-Leaderboard không nguyên vẹn trong refs — ánh xạ {{ch8-9}}→[29] mất cơ sở");
console.log("DUPE-GATE: 11 ứng viên [144]-[154] không trùng refs cũ (title+DOI case-insensitive) · {{ch8-9}} → [29] tái dùng (đã có, DOI khớp)");

// ── 3. Validate body draft trước map (kỳ vọng đợt 2) ──
const phAll = [...draft.matchAll(/\{\{ch8-(\d+)\}\}/g)].map((m) => +m[1]);
if (phAll.length !== 51) throw new Error(`placeholder ${phAll.length} lượt ≠ 51`);
const phSet = [...new Set(phAll)].sort((a, b) => a - b);
if (phSet.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("placeholder thiếu 1..12: " + phSet.join(","));
const firstSeen = [];
for (const n of phAll) if (!firstSeen.includes(n)) firstSeen.push(n);
if (firstSeen.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("first-appearance sai thứ tự: " + firstSeen.join(","));
const words0 = wc(draft);
if (words0 !== 3408) throw new Error(`body trước map ${words0} từ ≠ 3.408 (đợt 2)`);
// cơ cấu bracket: solo từng nguồn + 3 form nhóm + bare
const soloCnt = {};
for (const n of phSet) soloCnt[n] = (draft.match(new RegExp(`\\[\\{\\{ch8-${n}\\}\\}\\]`, "g")) || []).length;
if (JSON.stringify(soloCnt) !== JSON.stringify(EXP_SOLO)) throw new Error("solo lệch precheck: " + JSON.stringify(soloCnt));
if ((draft.match(/\[125, \{\{ch8-11\}\}\]/g) || []).length !== 2) throw new Error("[125, {{ch8-11}}] ≠ 2");
if ((draft.match(/\[37, \{\{ch8-10\}\}\]/g) || []).length !== 2) throw new Error("[37, {{ch8-10}}] ≠ 2");
if ((draft.match(/\[\{\{ch8-10\}\}, \{\{ch8-11\}\}\]/g) || []).length !== 2) throw new Error("pair [{{ch8-10}}, {{ch8-11}}] ≠ 2");
const soloTotal = Object.values(soloCnt).reduce((a, b) => a + b, 0);
if (soloTotal !== 43) throw new Error(`solo tổng ${soloTotal} ≠ 43`);
if ((draft.replace(/\[([^\]\n]*)\]/g, (m, inner) => (inner.includes("{{ch8-") ? "" : m))).match(/\{\{ch8-\d+\}\}/)) throw new Error("có placeholder NGOÀI bracket (bare) — map-B không phủ");
// trích số thật trong draft: 134 lượt / 16 nguồn, 0 vượt [143], 0 treo
const citesOf = (x) => { const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].replace(/\{\{ch8-\d+\}\}/g, "").trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue; for (const t of g.split(",")) { const n = Number(t.trim()); if (n) out.push(n); } }
  return out; };
const dCites = citesOf(draft);
const dUniq = [...new Set(dCites)].sort((a, b) => a - b);
if (dCites.length !== EXP_REUSE_LUOT_DRAFT) throw new Error(`trích tái dùng draft ${dCites.length} lượt ≠ ${EXP_REUSE_LUOT_DRAFT}`);
if (dUniq.join(",") !== "3,5,8,12,13,15,17,18,28,37,44,61,65,79,86,125") throw new Error("16 nguồn tái dùng sai danh sách: " + dUniq.join(","));
if (Math.max(...dUniq) > 143) throw new Error("vượt [143] trước map");
const refSet0 = new Set([...refs0.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]));
if (refSet0.size !== 143) throw new Error("snapshot refs ≠ 143 mục");
const dang0 = dUniq.filter((n) => !refSet0.has(n));
if (dang0.length) throw new Error("trích treo trước map: " + dang0.join(","));
console.log(`draft: ${words0} từ | 51 lượt/12 nguồn placeholder (43 solo + 3 form nhóm ×2) | tái dùng ${dCites.length} lượt/16 nguồn | 0 treo`);

// ── 4. MAP-A general (khuôn c7-r2: group-aware + bare) ──
let body1 = draft.replace(/\[([^\]\n]*)\]/g, (m, inner) => {
  if (!inner.includes("{{ch8-")) return m;
  const parts = inner.split(",").map((p) => {
    const t = p.trim();
    const mm = t.match(/^\{\{ch8-(\d+)\}\}$/);
    if (mm) return String(MAP[+mm[1]]);
    if (/^\d+$/.test(t)) return t;
    throw new Error("Bracket chứa phần tử lạ: " + JSON.stringify(m));
  });
  return "[" + parts.join(", ") + "]";
});
body1 = body1.replace(/\{\{ch8-(\d+)\}\}/g, (_m, d) => "[" + MAP[+d] + "]");
if (/\{\{ch8-/.test(body1)) throw new Error("map-A xong vẫn còn placeholder");
// MAP-B: 15 cặp replace chính tác — chứng minh == map-A (cơ sở an toàn cho replace-chain server-side)
let bodyB = draft;
for (const [f, t] of PAIRS) bodyB = bodyB.split(f).join(t);
if (/\{\{ch8-/.test(bodyB)) throw new Error("map-B xong vẫn còn placeholder");
if (md5(bodyB) !== md5(body1)) throw new Error("map-B (15 cặp replace) ≠ map-A general — KHÔNG được ghi server-side");
console.log("map-A == map-B (md5 byte-identical): chuỗi replace server-side an toàn");
const words1 = wc(body1);
if (words1 !== words0) throw new Error(`body đổi độ dài sau map: ${words0} → ${words1} (chuẩn ±0)`);
// kiểm kê trích sau map
const cites1 = citesOf(body1);
const uniq1 = [...new Set(cites1)].sort((a, b) => a - b);
const newCited = uniq1.filter((n) => n >= 144);
if (newCited.join(",") !== NEW_NUMS.join(",")) throw new Error("11 nguồn mới thiếu/sai dải: " + newCited.join(","));
if (!uniq1.includes(29)) throw new Error("[29] tái dùng không xuất hiện sau map");
const newPer = {};
for (const n of cites1) if (n >= 144) newPer[n] = (newPer[n] || 0) + 1;
if (JSON.stringify(newPer) !== JSON.stringify(EXP_NEW_PER)) throw new Error("lượt/nguồn mới lệch precheck: " + JSON.stringify(newPer));
const newLuot = Object.values(newPer).reduce((a, b) => a + b, 0);
if (newLuot !== 44) throw new Error(`trích mới ${newLuot} ≠ 44 (51 − 7 lượt [29])`);
const luot29 = cites1.filter((n) => n === 29).length;
if (luot29 !== 7) throw new Error(`[29] trong ch8 ${luot29} lượt ≠ 7`);
const reuseUniq = uniq1.filter((n) => n < 144);
if (reuseUniq.join(",") !== REUSE_NUMS.join(",")) throw new Error("17 nguồn tái dùng sai danh sách (kỳ vọng thêm 29): " + reuseUniq.join(","));
if (cites1.length !== 185) throw new Error(`tổng trích ${cites1.length} ≠ 185 (141 tái dùng + 44 mới)`);
// first-appearance mới tăng dần 144→154 (bỏ qua [29] tái dùng — không ràng buộc monotonic)
const firstIdx = new Map();
for (const m of body1.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].trim();
  if (!g || !/^[\d,\s]+$/.test(g)) continue;
  for (const d of g.split(",").map((x) => Number(x.trim()))) if (d >= 144 && !firstIdx.has(d)) firstIdx.set(d, m.index); }
const foNew = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
if (foNew.join(",") !== NEW_NUMS.join(",")) throw new Error("first-appearance mới sai thứ tự 144→154: " + foNew.join(","));
console.log(`body sau map: ${words1} từ (±0) | trích 185 lượt/28 nguồn (17 tái dùng 141 + 11 mới 44) | [29] +7 lượt | first-appearance [144]→[154] monotonic`);

// ── 5. Ghép refs + appendix mới (suffix = phần byte sẽ nối server-side) ──
const refs1 = refs0.trimEnd() + "\n\n" + refsBlock + "\n";
const app1 = app0.trimEnd() + "\n\n" + appendixBlock + "\n";
const refsSuffix = refs1.slice(refs0.length);
const appSuffix = app1.slice(app0.length);
const refNums1 = [...refs1.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet1 = new Set(refNums1);
if (refNums1.length !== 154 || refSet1.size !== 154) throw new Error(`refs sau ghép kỳ vọng 154 mục, thực ${refNums1.length}/${refSet1.size}`);
if (Math.max(...refNums1) !== 154 || Math.min(...refNums1) !== 1) throw new Error("refs sau ghép không liên tục 1-154");
if (!refs1.startsWith(refs0.trimEnd())) throw new Error("refs phần cũ không nguyên vẹn prefix");
if (/## Chapter 8/.test(refs0)) throw new Error("refs cũ ĐÃ có khối Chapter 8 — double-check");
if ((refs1.match(/## Chapter 8 — Measuring RAG/g) || []).length !== 1) throw new Error("khối Chapter 8 sai 1 lần trong refs mới");
const appHeads = [...app1.matchAll(/^## Chapter (\d+) /gm)].map((m) => +m[1]);
if (appHeads.join(",") !== "1,2,3,4,5,6,7,8") throw new Error("appendix sau ghép sai 8 khối: " + appHeads.join(","));
if (!app1.startsWith(app0.trimEnd())) throw new Error("appendix phần cũ không nguyên vẹn prefix");
if (/## Chapter 8/.test(app0)) throw new Error("appendix cũ ĐÃ có khối Chapter 8 — double-check");
const dangVsRefs1 = uniq1.filter((n) => !refSet1.has(n));
if (dangVsRefs1.length) throw new Error("trích body treo sau ghép refs: " + dangVsRefs1.join(","));
const doiAll = [...refs1.matchAll(/^.*DOI: (.+)$/gm)].map((m) => m[1].trim().replace(/\.$/, "").toLowerCase());
const doiSet = new Set(doiAll);
if (doiSet.size !== doiAll.length) throw new Error(`DOI toàn sách trùng: ${doiAll.length} lượt / ${doiSet.size} distinct`);
if (doiSet.size !== 104) throw new Error(`DOI distinct ${doiSet.size} ≠ 104 (101 cũ + 3 mới)`);
const cjk2 = (refsSuffix + appSuffix).match(VIETCJK);
if (cjk2) throw new Error("phần ghép có ký tự Việt/CJK: " + cjk2.join(""));
console.log(`refs 143→154 mục liên tục (11 mới) · appendix 7→8 khối · DOI toàn sách 104 distinct không trùng · suffix refs ${refsSuffix.length}B + appendix ${appSuffix.length}B`);

// ── 6. Probe DB (mgmt-API, egress ~150B): 3 section trạng thái hiện tại ──
const probes = await db.hashRows(BOOK, [`body:${CH8}`, "references", "appendix"]);
const pBody = probes.find((r) => r.key === `body:${CH8}`);
const pRef = probes.find((r) => r.key === "references");
const pApp = probes.find((r) => r.key === "appendix");
if (!pBody || !pRef || !pApp) throw new Error("thiếu section trong probe: " + probes.map((r) => r.key).join(","));

// ── 7. Guard idempotent TRƯỚC drift-check (lần 2 chạy sau khi ghi xong phải thoát 'ĐÃ GHI') ──
const isNew = { body: pBody.md5 === md5(body1), refs: pRef.md5 === md5(refs1), app: pApp.md5 === md5(app1) };
if (isNew.body && isNew.refs && isNew.app) {
  console.log("ĐÃ GHI đợt 3 rồi (cả 3 section md5 khớp trạng thái sau map) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (isNew.body || isNew.refs || isNew.app)
  throw new Error(`TRẠNG THÁI PHẦN: body=${isNew.body} refs=${isNew.refs} app=${isNew.app} — một phần đã ghi, điều tra thủ công trước khi tiếp tục`);

// drift-check tiền trạng thái (chỉ đạt được khi CHƯA ghi đợt 3)
if (pRef.md5 !== md5(refs0)) throw new Error(`references DB drift! ${pRef.md5} ≠ snapshot ${md5(refs0)} (len ${pRef.len}/${refs0.length}) — snapshot hết hạn, dừng`);
if (pApp.md5 !== md5(app0)) throw new Error(`appendix DB drift! ${pApp.md5} ≠ snapshot ${md5(app0)} (len ${pApp.len}/${app0.length}) — dừng`);
if (pBody.md5 !== md5(draft)) throw new Error(`body:ch8 drift! ${pBody.md5} ≠ draft đợt 2 ${md5(draft)} (len ${pBody.len}/${draft.length}) — dừng`);
console.log(`probe md5: body:ch8 == draft đợt 2 · references == snapshot (${pRef.len} chars) · appendix == snapshot (${pApp.len} chars) — tiền trạng thái nguyên vẹn`);
console.log("chưa ghi đợt 3 (cả 3 section đều ở tiền trạng thái) — tiến hành GHI MỘT LẦN");

// ── 8. Backup 3 section + đường rollback ──
fs.mkdirSync(`${T}/c8-r2-backups`, { recursive: true });
fs.writeFileSync(`${T}/c8-r2-backups/body-before-map.md`, draft);
fs.writeFileSync(`${T}/c8-r2-backups/references-143.md`, refs0);
fs.writeFileSync(`${T}/c8-r2-backups/appendix-7chuong.md`, app0);
fs.writeFileSync(`${T}/c8-r2-rollback.md`, `# Đường rollback đợt 3 ch8 (21/12/2026)

Đợt 3 ghi 3 section: body:ch8 (map placeholder→số) + references (143→154 mục) + appendix (7→8 khối).
Rollback = khôi phục NGUYÊN content 3 section từ backup (c8-r2-backups/) bằng insertSection upsert:

\`\`\`
bun -e 'import{makeDb}from"/home/z/my-project/scripts/tmp/c8-sql-db.mjs";import fs from"node:fs";import crypto from"node:crypto";const e={};for(const l of fs.readFileSync("/home/z/my-project/.env","utf-8").split(/\\r?\\n/)){if(!l.includes("=")||l.trim().startsWith("#"))continue;const i=l.indexOf("=");let k=l.slice(0,i).trim(),v=l.slice(i+1).trim();if((v.startsWith(String.fromCharCode(34))&&v.endsWith(String.fromCharCode(34)))||(v.startsWith(String.fromCharCode(39))&&v.endsWith(String.fromCharCode(39))))v=v.slice(1,-1);e[k]=v;}const db=makeDb(e);const md5=(s)=>crypto.createHash("md5").update(s,"utf-8").digest("hex");const B="a80a893f-bb71-49fa-8343-dc973a5d2a35";const T="/home/z/my-project/scripts/tmp/c8-r2-backups";const jobs=[["body:8ebe17e3-843d-40f1-8103-d0a15a8a2774","body-before-map.md"],["references","references-143.md"],["appendix","appendix-7chuong.md"]];for(const [k,f] of jobs){const c=fs.readFileSync(T+"/"+f,"utf-8");const r=await db.insertSection({bookId:B,key:k,contentMd:c,id:crypto.randomUUID()});if(r.md5!==md5(c))throw new Error("rollback "+k+" md5 lệch");console.log("rollback OK:",k,r.md5);}'
\`\`\`
`);
console.log("backup 3 section → c8-r2-backups/ + c8-r2-rollback.md (insertSection-upsert khôi phục)");

// ── 9. GHI MỘT LẦN 3 section (server-side: replace-chain + append ×2) ──
const r1 = await db.replaceMapSection(BOOK, `body:${CH8}`, PAIRS);
if (r1.md5 !== md5(body1) || r1.len !== body1.length)
  throw new Error(`GHI body:ch8 LỆCH: md5 ${r1.md5} (kỳ ${md5(body1)}) · len ${r1.len} (kỳ ${body1.length}) — cần rollback + điều tra`);
console.log(`body:ch8 → map xong (replace-chain server-side, ${r1.len} chars, md5 khớp map-A)`);
const r2 = await db.appendSection(BOOK, "references", refsSuffix);
if (r2.md5 !== md5(refs1) || r2.len !== refs1.length)
  throw new Error(`GHI references LỆCH: md5 ${r2.md5} (kỳ ${md5(refs1)}) · len ${r2.len} (kỳ ${refs1.length}) — cần rollback + điều tra`);
console.log(`references → 154 mục (append server-side, ${r2.len} chars)`);
const r3 = await db.appendSection(BOOK, "appendix", appSuffix);
if (r3.md5 !== md5(app1) || r3.len !== app1.length)
  throw new Error(`GHI appendix LỆCH: md5 ${r3.md5} (kỳ ${md5(app1)}) · len ${r3.len} (kỳ ${app1.length}) — cần rollback + điều tra`);
console.log(`appendix → 8 khối chương (append server-side, ${r3.len} chars)`);

// ── 10. Verify probe sau ghi ──
const after = await db.hashRows(BOOK, [`body:${CH8}`, "references", "appendix"]);
const aB = after.find((r) => r.key === `body:${CH8}`);
const aR = after.find((r) => r.key === "references");
const aA = after.find((r) => r.key === "appendix");
if (aB.md5 !== md5(body1)) throw new Error("SAU GHI md5 body:ch8 lệch — rollback + điều tra");
if (aR.md5 !== md5(refs1)) throw new Error("SAU GHI md5 references lệch — rollback + điều tra");
if (aA.md5 !== md5(app1)) throw new Error("SAU GHI md5 appendix lệch — rollback + điều tra");
const egBody = PAIRS.reduce((a, [f, t]) => a + f.length + t.length + 8, 260);
const egTotal = egBody + refsSuffix.length + appSuffix.length + 300 /* probe response */ + 300;
console.log(`SAU GHI: 3/3 md5 byte-khớp (body ${aB.len} · refs ${aR.len} · appendix ${aA.len} chars)`);
console.log(`egress đợt: 2 probe md5 (~300B) + replace-chain body ~${egBody}B + append refs ${refsSuffix.length}B + append appendix ${appSuffix.length}B ≈ ~${(egTotal / 1024).toFixed(1)}KB (0 đọc lớn — body/refs/appendix không qua mạng)`);
console.log("OK — chạy c8-r2-verify.mjs để verify đầy đủ (đánh số liên tục toàn sách + 0 trích treo + chú giải khớp + first-appearance)");
await db.$disconnect();
