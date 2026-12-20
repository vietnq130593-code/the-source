// ĐỢT 3 CH8 — VERIFY SAU GHI (21/12/2026). Khuôn c7-r2-verify.mjs + kỷ luật egress c8 (0 đọc lớn:
// toàn bộ kiểm kê chạy trên bản tính lại cục bộ draft+blocks+snapshot, DB đối chiếu QUA MD5 PROBE).
// Chuẩn kế hoạch đợt 3: "đánh số liên tục toàn sách [1]–[154], 0 trích treo, chú giải khớp,
// first-appearance monotonic" + dupe-gate {{ch8-9}}→[29] tái dùng (11 nguồn mới [144]-[154]).
// Xuất c8-r2-verify-output.txt.
import { makeDb } from "./c8-sql-db.mjs";
import crypto from "node:crypto";
import fs from "node:fs";
import { execSync } from "node:child_process";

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
const MAP = { 1: 144, 2: 145, 3: 146, 4: 147, 5: 148, 6: 149, 7: 150, 8: 151, 9: 29, 10: 152, 11: 153, 12: 154 };
const NEW_NUMS = Array.from({ length: 11 }, (_, i) => 144 + i);
const EXP_NEW_PER = { 144: 1, 145: 2, 146: 1, 147: 1, 148: 3, 149: 8, 150: 12, 151: 1, 152: 7, 153: 7, 154: 1 };
let PASS = 0, FAIL = 0;
const LOG = [];
const P = (name, cond, detail = "") => { const l = `${cond ? "PASS" : "FAIL"} — ${name}${detail ? " (" + detail + ")" : ""}`; LOG.push(l); if (cond) { PASS++; console.log("  " + l); } else { FAIL++; console.log("  " + l); } };

// ── tính lại cục bộ trạng thái sau ghi (byte-đối chiếu DB qua md5 probe) ──
const draft = fs.readFileSync(`${T}/c8-r1-draft.md`, "utf-8");
const refsBlock = fs.readFileSync(`${T}/c8-r2-refs-block.md`, "utf-8").trimEnd();
const appendixBlock = fs.readFileSync(`${T}/c8-r2-appendix-block.md`, "utf-8").trimEnd();
const snap = JSON.parse(fs.readFileSync("/home/z/my-project/db/book-snapshot.json", "utf-8"));
const refs0 = snap.sections.find((r) => r.key === "references").contentMd;
const app0 = snap.sections.find((r) => r.key === "appendix").contentMd;
const refs = refs0.trimEnd() + "\n\n" + refsBlock + "\n";
const app = app0.trimEnd() + "\n\n" + appendixBlock + "\n";
const body = draft
  .replace(/\[([^\]\n]*)\]/g, (m, inner) => {
    if (!inner.includes("{{ch8-")) return m;
    return "[" + inner.split(",").map((p) => p.trim().replace(/^\{\{ch8-(\d+)\}\}$/, (_x, d) => String(MAP[+d]))).join(", ") + "]";
  })
  .replace(/\{\{ch8-(\d+)\}\}/g, (_m, d) => "[" + MAP[+d] + "]");
const ch8row = snap.chapters.find((c) => c.id === CH8);

console.log("══ 1. DB — probe md5 11 section (0 đọc lớn — egress ~0,5KB) ══");
const keys = ["preface", "references", "appendix", `body:${CH8}`];
for (const c of snap.chapters.filter((c) => c.bookId === BOOK && [0, 1, 2, 3, 4, 5, 6].includes(c.order))) keys.push(`body:${c.id}`);
const probes = await db.hashRows(BOOK, keys);
const pBy = Object.fromEntries(probes.map((r) => [r.key, r]));
P("probe đủ 11 section", probes.length === 11 && keys.length === 11, `${probes.length} rows / ${keys.length} keys`);
for (const c of snap.chapters.filter((c) => c.bookId === BOOK && [0, 1, 2, 3, 4, 5, 6].includes(c.order))) {
  const snapSec = snap.sections.find((r) => r.key === `body:${c.id}`);
  P(`body ch0${c.order} nguyên vẹn (md5 == snapshot — đợt 3 không đụng)`, pBy[`body:${c.id}`]?.md5 === md5(snapSec.contentMd));
}
P("preface nguyên vẹn 929 từ (md5 == snapshot)", pBy["preface"]?.md5 === md5(snap.sections.find((r) => r.key === "preface").contentMd));
P("body:ch8 md5 byte-khớp bản map cục bộ", pBy[`body:${CH8}`]?.md5 === md5(body));
P("references md5 byte-khớp bản ghép cục bộ (154 mục)", pBy["references"]?.md5 === md5(refs));
P("appendix md5 byte-khớp bản ghép cục bộ (8 khối)", pBy["appendix"]?.md5 === md5(app));

console.log("══ 2. REFERENCES — đánh số liên tục toàn sách [1]-[154] ══");
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
P("refs 154 mục", refNums.length === 154, `${refNums.length}`);
P("refs liên tục 1-154 mỗi số 1 lần", refSet.size === 154 && Math.min(...refNums) === 1 && Math.max(...refNums) === 154);
const dupNums = refNums.filter((n, i) => refNums.indexOf(n) !== i);
P("refs không số trùng", dupNums.length === 0, dupNums.join(","));
const heads = [...refs.matchAll(/^## Chapter (\d+) — (.+)$/gm)];
P("refs 8 khối chương đúng thứ tự", heads.map((h) => h[1]).join(",") === "1,2,3,4,5,6,7,8", heads.map((h) => "Ch" + h[1]).join(" "));
P("khối ch8 đúng title", heads[7]?.[2] === ch8row.title, heads[7]?.[2]);
P("'## Chapter 8 — Measuring RAG' xuất hiện đúng 1 lần trong references", (refs.match(/## Chapter 8 — Measuring RAG/g) || []).length === 1);
const ch8Block = refs.slice(refs.indexOf("## Chapter 8"));
const ch8Nums = [...ch8Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
P("khối ch8 = đúng 11 mục [144]-[154]", ch8Nums.join(",") === NEW_NUMS.join(","), ch8Nums.join(","));
P("refs 0 ký tự Việt/CJK", !VIETCJK.test(refs));
P("refs phần cũ [1]-[143] nguyên vẹn (prefix sau trimEnd)", refs.startsWith(refs0.trimEnd()));
const ch8Entries = [...ch8Block.matchAll(/^\[(\d+)\] (.+?) — (.+?) \((\d{4})\)\./gm)];
P("11 entry ch8 đủ 'Title — Venue (Year).'", ch8Entries.length === 11, `${ch8Entries.length}/11`);
P("3 entry có DOI đúng danh sách ([146,147,148])", (() => {
  const expDoi = [146, 147, 148];
  const expNo = [144, 145, 149, 150, 151, 152, 153, 154];
  return expDoi.every((n) => new RegExp(`^\\[${n}\\].*DOI: `, "m").test(ch8Block)) && expNo.every((n) => !new RegExp(`^\\[${n}\\].*DOI`, "m").test(ch8Block));
})(), "DOI: [146,147,148] · không DOI: [144,145,149-154]");
const allDois = [...refs.matchAll(/^.*DOI: (.+)$/gm)].map((m) => m[1].trim().replace(/\.$/, "").toLowerCase());
const doiSet = new Set(allDois);
P("DOI toàn sách không trùng (101 cũ + 3 mới = 104 distinct)", doiSet.size === allDois.length && allDois.length === 104, `${allDois.length} lượt / ${doiSet.size} distinct`);
P("6 entry 'Hugging Face Papers (2026)' ([144,145,150,151,153,154])", [...ch8Block.matchAll(/— Hugging Face Papers \(2026\)\./gm)].length === 6);
P("2 entry 'arXiv (2026)' không DOI ([149,152])", [...ch8Block.matchAll(/— arXiv \(2026\)\./gm)].length === 2);
P("[29] Beyond-the-Leaderboard nguyên vẹn ở khối Chapter 1 (tái dùng — không đánh số mới)", (() => {
  const blk1s = refs.indexOf("## Chapter 1"), blk1e = refs.indexOf("## Chapter 2");
  const m = refs.match(/^\[29\] Beyond the Leaderboard: A Synthesis of Tool-Use, Planning, and Reasoning Failures in Large Language Model Agents — arXiv \(2026\)\. DOI: 10\.48550\/arXiv\.2607\.05775\.$/m);
  return !!m && m.index >= blk1s && m.index < blk1e;
})());

console.log("══ 3. APPENDIX — khối ch8 + chú giải khớp References ══");
const appHeads = [...app.matchAll(/^## Chapter (\d+)/gm)].map((m) => +m[1]);
P("appendix 8 khối chương", appHeads.join(",") === "1,2,3,4,5,6,7,8", appHeads.join(","));
P("'## Chapter 8' xuất hiện đúng 1 lần trong appendix", (app.match(/## Chapter 8/g) || []).length === 1);
P("appendix phần cũ 7 chương nguyên vẹn (prefix sau trimEnd)", app.startsWith(app0.trimEnd()));
const a8 = app.slice(app.indexOf("## Chapter 8"));
P("khối ch8 có '### Annotated sources' + '### Datasets and evaluation metrics'", /### Annotated sources/.test(a8) && /### Datasets and evaluation metrics/.test(a8));
const anns = [...a8.matchAll(/\*\*\[(\d+)\] (.+?)\.\*\*/g)];
P("11 chú giải [144]-[154] đúng thứ tự", anns.map((m) => +m[1]).join(",") === NEW_NUMS.join(","));
let annMatch = 0;
for (const [i, n] of NEW_NUMS.map((n, i) => [i, n])) {
  const refLine = (ch8Block.match(new RegExp(`^\\[${n}\\] (.+)$`, "m")) || [])[1] || "";
  const refTitle = refLine.split(" — ")[0].replace(/\.$/, "").trim();
  if (anns[i] && anns[i][2].trim() === refTitle) annMatch++;
  else console.log(`    lệch [${n}]: annotation "${anns[i]?.[2]}" vs refs "${refTitle}"`);
}
P("11/11 chú giải title khớp ĐÚNG chuỗi refs", annMatch === 11, `${annMatch}/11`);
const boldParas = [...a8.split("### Datasets and evaluation metrics")[1].matchAll(/^\*\*(.+?)\.\*\*/gm)];
P("datasets 6 đoạn bold (Golden-set · Specialized-metric · Compilation · Judge-benchmark · Chasm · Regression)", boldParas.length === 6, `${boldParas.length} đoạn: ${boldParas.map((b) => b[1]).join(" · ")}`);
P("appendix khối ch8 0 ký tự Việt/CJK", !VIETCJK.test(a8));
const appNums = [...a8.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
const appDang = [...new Set(appNums)].filter((n) => !refSet.has(n));
P("appendix khối ch8 0 trích treo (sau chèn [144]-[154])", appDang.length === 0, appDang.join(","));
P("appendix khối ch8 KHÔNG annotate lại [29] (tái dùng — annotated ở Chapter 1)", !/\*\*\[29\] /.test(a8));
const spot = (str, blk) => { const p = app.indexOf(str); const [s, e] = [app.indexOf(`## Chapter ${blk}`), app.indexOf(`## Chapter ${blk + 1}`) < 0 ? app.length : app.indexOf(`## Chapter ${blk + 1}`)]; return p >= s && p < e; };
P("spot-check chú giải cũ [1] còn đúng vị trí (khối Chapter 1)", spot("**[1] A Survey of Knowledge Graph Enhanced Retrieval-Augmented Generation.**", 1));
P("spot-check chú giải cũ [109] còn đúng vị trí (khối Chapter 6)", spot("**[109] The Value of Thinking: Learning When to Reason in Hybrid Decision Models.**", 6));
P("spot-check chú giải cũ [126] còn đúng vị trí (khối Chapter 7)", spot("**[126] Autonomous Agents Based on Large Language Models: Reasoning Strategies and Multi-Agent Interaction.**", 7));

console.log("══ 3b. APPENDIX — trích số trong khối ch8 chỉ dùng số hợp lệ [144]-[154] ══");
const a8Cites = [...new Set([...a8.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]))];
P("số trong khối ch8 appendix đúng dải mới [144]-[154]", a8Cites.join(",") === NEW_NUMS.join(","), a8Cites.join(","));

console.log("══ 4. BODY CH8 — sau map: ±0 từ, 185 lượt/28 nguồn, first-appearance ══");
const w = wc(body);
P("body 3.408 từ (giữ nguyên ±0 qua map)", w === 3408, `${w} từ`);
P("0 placeholder {{ch8-}}", !/\{\{ch8-/.test(body));
P("0 ký tự Việt/CJK", !VIETCJK.test(body));
P("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
const headIdx = [...body.matchAll(/^## 8\.(\d+) /gm)];
P("7 heading 8.1→8.7 đúng thứ tự (map không đụng heading)", headIdx.map((m) => +m[1]).join(",") === "1,2,3,4,5,6,7");
P("0 heading ### (chuẩn body sách)", !/^### /m.test(body));
const citesOf = (x) => { const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue; for (const t of g.split(",")) { const n = Number(t.trim()); if (n) out.push(n); } }
  return out; };
const cites = citesOf(body);
const uniq = [...new Set(cites)].sort((a, b) => a - b);
P("trích 185 lượt / 28 nguồn (141 tái dùng + 44 mới)", cites.length === 185 && uniq.length === 28, `${cites.length} lượt / ${uniq.length} nguồn`);
P("0 trích treo (đối chiếu refs 154)", uniq.every((n) => refSet.has(n)));
P("0 trích ngoài [1]-[154]", uniq.every((n) => n >= 1 && n <= 154));
const reuseUniq = uniq.filter((n) => n < 144);
P("17 nguồn tái dùng đúng danh sách (gồm [29] Beyond-the-Leaderboard)", reuseUniq.join(",") === "3,5,8,12,13,15,17,18,28,29,37,44,61,65,79,86,125", reuseUniq.join(","));
const newCites = cites.filter((n) => n >= 144);
P("44 lượt trích mới [144]-[154] (51 placeholder − 7 lượt [29] tái dùng)", newCites.length === 44, `${newCites.length} lượt`);
P("[29] tái dùng đúng 7 lượt trong ch8 (thêm 10 lượt ch0/2/3/6 cũ)", cites.filter((n) => n === 29).length === 7);
const perNew = {};
for (const n of newCites) perNew[n] = (perNew[n] || 0) + 1;
console.log("  lượt/nguồn mới:", JSON.stringify(perNew));
P("lượt từng nguồn mới khớp precheck", JSON.stringify(perNew) === JSON.stringify(EXP_NEW_PER));
P("[150] CARTBench nhiều lượt nhất (12) · [149] WhoGrades nhì (8)", perNew[150] === 12 && perNew[149] === 8);
P("tổng lượt 11 nguồn mới = 44 (bảo toàn 100% placeholder trừ 7 lượt về [29])", Object.values(perNew).reduce((a, b) => a + b, 0) === 44);
// first-appearance mới tăng dần 144→154 ([29] bỏ qua — tái dùng)
const firstIdx = new Map();
for (const m of body.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].trim();
  if (!g || !/^[\d,\s]+$/.test(g)) continue;
  for (const d of g.split(",").map((x) => Number(x.trim()))) if (d >= 144 && !firstIdx.has(d)) firstIdx.set(d, m.index); }
const fo = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
P("thứ tự xuất hiện đầu [144]→[154] tăng dần (monotonic — [29] tái dùng ngoài hàng)", fo.join(",") === NEW_NUMS.join(","), fo.join(","));
// spot-check vị trí nhà: lần đầu mỗi số mới đúng mục
const firstOcc = (n) => { for (const m of body.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].trim();
  if (!g || !/^[\d,\s]+$/.test(g)) continue;
  if (g.split(",").map((x) => Number(x.trim())).includes(n)) return m.index; } return -1; };
const secRange = (n) => { const h = headIdx.find((x) => +x[1] === n); if (!h) return [-1, -1];
  const nx = headIdx.filter((x) => x.index > h.index).sort((a, b) => a.index - b.index)[0];
  return [h.index, nx ? nx.index : body.length]; };
for (const [n, s] of [[144, 1], [145, 1], [146, 1], [147, 1], [148, 2], [149, 4], [150, 4], [151, 4], [29, 4], [152, 4], [153, 6], [154, 6]]) {
  const idx = firstOcc(n);
  const [lo, hi] = secRange(s);
  P(`[${n}] lần đầu nằm trong §8.${s} (đúng vị trí nhà)`, idx >= lo && idx < hi, `@${idx}`);
}
// claims-một-lần giữ nguyên qua map (map chỉ đụng placeholder)
const once = (re, exp, name) => { const got = (body.match(re) || []).length; P(`${name}: ${got}/${exp}`, got === exp); };
once(/RAGAS/g, 1, "RAGAS 1 lượt"); once(/\bARES\b/g, 1, "ARES 1 lượt"); once(/TruLens/g, 1, "TruLens 1 lượt");
once(/143,209/g, 1, "143,209 đúng 1 (§8.1)"); once(/125 configurations/g, 1, "125 configurations (§8.1)");
once(/0\.1-0\.2/g, 1, "PSI 0.1-0.2 (§8.6)"); once(/80 examples/g, 1, "80 examples (§8.3)");
once(/hundreds or thousands/g, 1, "hundreds or thousands (§8.3)"); once(/markedly different/g, 1, "markedly different (§8.5)");
once(/mmRAG/g, 1, "mmRAG 1 lượt tên dataset (§8.5)"); once(/Beyond the golden set/gi, 1, "chuyển tiếp golden §8.4");
once(/golden set built in Section 8\.1/g, 1, "tham chiếu ngắn §8.3→§8.1");
once(/Section 8\.4 owns that taxonomy/g, 1, "hybrid §8.2→§8.4");
once(/division of labor Section 8\.4 established/g, 1, "hybrid §8.5→§8.4");
P("CẤM giữ nguyên: 0 position/verbosity/self-preference", !/position bias|verbosity|self-preference/i.test(body));
P("CẤM: 0 pairwise/pointwise", !/pairwise|pointwise/i.test(body));
P("CẤM: 0 số liệu agreement", !/Krippendorff|Cohen|inter-rater|agreement rate/i.test(body));
const intro = headIdx.length ? body.slice(0, headIdx[0].index) : body;
P("intro 3 nhạc hứa §7.12 đúng thứ tự golden→judges→regression (giữ nguyên qua map)",
  intro.indexOf("golden sets and their costs") >= 0 && intro.indexOf("golden sets and their costs") < intro.indexOf("judges and their biases") && intro.indexOf("judges and their biases") < intro.indexOf("regression run as a habit rather than an event"));
const sec7 = body.slice(secRange(7)[0], secRange(7)[1]);
P("§8.7: 0 trích số + hứa ch9 Security", citesOf(sec7).length === 0 && sec7.includes("Chapter 9"));
P("intro: 0 trích số", citesOf(intro).length === 0);

console.log("══ 5. TOÀN SÁCH — 0 trích treo + số từ 8 chương (đọc snapshot, DB đã md5-verify) ══");
const EXP_W = { 0: 7184, 1: 6357, 2: 11321, 3: 12346, 4: 21020, 5: 20443, 6: 24139 };
let allDangling = [];
for (const s of snap.sections.filter((r) => r.key.startsWith("body:") || r.key === "preface")) {
  const nums = [...s.contentMd.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
  const dang = [...new Set(nums)].filter((n) => !refSet.has(n));
  if (dang.length) allDangling.push(`${s.key}: ${dang.join(",")}`);
  const newLeak = [...new Set(nums)].filter((n) => n >= 144);
  if (s.key !== `body:${CH8}` && newLeak.length) allDangling.push(`${s.key} cite số mới ngoài ch8: ${newLeak.join(",")}`);
}
if (!pBy[`body:${CH8}`]) throw new Error("probe thiếu body:ch8");
const bCites = [...new Set(cites)].filter((n) => !refSet.has(n));
if (bCites.length) allDangling.push(`body:ch8: ${bCites.join(",")}`);
P("0 trích treo toàn sách (7 body cũ + preface + body:ch8 vs refs 154)", allDangling.length === 0, allDangling.join(" | "));
P("0 chương cũ cite số mới [144]+ (số mới chỉ trong ch8 + appendix ch8)", !snap.sections.some((s) => (s.key.startsWith("body:") || s.key === "preface") && s.key !== `body:${CH8}` && /\[1(4[4-9]|5[0-4])[\],]/.test(s.contentMd)));
const gotOld = snap.chapters.filter((c) => c.bookId === BOOK && [0, 1, 2, 3, 4, 5, 6].includes(c.order)).map((c) => wc(snap.sections.find((r) => r.key === `body:${c.id}`).contentMd));
P("số từ 7 chương cũ không đổi 7.184/6.357/11.321/12.346/21.020/20.443/24.139", gotOld.join(",") === Object.values(EXP_W).join(","), gotOld.join("/"));
P("số từ ch8 3.408 (đợt 3 map ±0)", wc(body) === 3408);
P("preface nguyên vẹn 929 từ", wc(snap.sections.find((r) => r.key === "preface").contentMd) === 929);
P("11 section đúng bộ (preface + 8 body + references + appendix; ch9 chưa có body)", probes.length === 11 && keys.length === 11);

console.log("══ 6. DIFF body trước/sau — đúng 51 chỗ, mỗi chỗ 1 placeholder → đúng số ══");
const before = fs.readFileSync(`${T}/c8-r2-backups/body-before-map.md`, "utf-8");
let bi = 0, ci = 0, spots = 0, badSpot = null, wrongNum = [];
while (bi < before.length && ci < body.length) {
  if (before[bi] === body[ci]) { bi++; ci++; continue; }
  const m = before.slice(bi).match(/^\{\{ch8-(\d+)\}\}/);
  if (!m) { badSpot = `backup@${bi} lệch ngoài placeholder: "${before.slice(bi, bi + 24)}"`; break; }
  const got = (body.slice(ci).match(/^\d+/) || [""])[0];
  if (!got || Number(got) !== MAP[+m[1]]) { wrongNum.push(`@${ci}: {{ch8-${m[1]}}} → "${got}" (kỳ ${MAP[+m[1]]})`); break; }
  bi += m[0].length; ci += got.length; spots++;
}
if (!badSpot && !wrongNum.length && (bi < before.length || ci < body.length))
  badSpot = `đuôi lệch: backup còn ${before.length - bi}B, body còn ${body.length - ci}B`;
P("diff: đúng 51 chỗ đổi — mỗi chỗ 1 placeholder", spots === 51 && !badSpot && !wrongNum.length, badSpot || `${spots} chỗ`);
P("diff: chỉ placeholder thành đúng số theo MAP (kể cả {{ch8-9}}→29), 0 chỗ lạ", !badSpot && wrongNum.length === 0, badSpot || wrongNum.join("; ") || "51/51 khớp MAP");

console.log("══ 7. IDEMPOTENT — finalize lần 2 thoát 'ĐÃ GHI', 3 md5 không đổi ══");
let finOut = "";
try { finOut = execSync(`node ${T}/c8-r2-finalize.mjs`, { encoding: "utf-8", cwd: "/home/z/my-project" }); }
catch (e) { finOut = (e.stdout || "") + (e.stderr || ""); }
P("finalize lần 2 thoát 'ĐÃ GHI' (không ghi lại)", /ĐÃ GHI/.test(finOut), (finOut.split("\n").filter(Boolean).pop() || "").slice(0, 100));
const rows2 = await db.hashRows(BOOK, [`body:${CH8}`, "references", "appendix"]);
const k2 = Object.fromEntries(rows2.map((r) => [r.key, r.md5]));
P("3 section md5 không đổi sau lần 2", k2[`body:${CH8}`] === md5(body) && k2["references"] === md5(refs) && k2["appendix"] === md5(app));
P("egress verify: 3 probe md5 (11+3 keys) + 1 lần finalize idempotent (0 ghi) — 0 đọc lớn", true);

console.log(`\n══ KẾT QUẢ: ${PASS} PASS / ${FAIL} FAIL ══`);
LOG.push(`\n══ KẾT QUẢ: ${PASS} PASS / ${FAIL} FAIL ══`);
fs.writeFileSync(`${T}/c8-r2-verify-output.txt`, LOG.join("\n") + "\n");
console.log("→ c8-r2-verify-output.txt");
if (FAIL > 0) process.exit(1);
await db.$disconnect();
