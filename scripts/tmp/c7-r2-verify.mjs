// ĐỢT 3 CH7 — VERIFY SAU GHI (18/12/2026). Khuôn c6-r2-verify + c3-r4-numcheck.
// Chuẩn kế hoạch đợt 3: "verify đánh số liên tục toàn sách [1]–[143], 0 trích treo,
// chú giải khớp, first-appearance đúng." Số liệu hard-check lấy từ precheck đo thực:
// 51 lượt/18 nguồn · cơ cấu solo 34 · grpStart 4 · grpEnd 3 · mid 1 · pair 4 · bare 0
// (46 nhóm bracket) · lượt từng nguồn {126:3,127:2,128:1,129:7,130:3,131:3,132:1,133:2,
// 134:1,135:1,136:1,137:3,138:2,139:4,140:1,141:11,142:2,143:3} · phân bổ {7.1:3,7.2:3,
// 7.6:17,7.9:1,7.10:6,7.11:21} · trích 333 lượt/53 nguồn (282 tái dùng + 51 mới).
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const { execSync } = require("node:child_process");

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
const VIETCJK = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/;

let PASS = 0, FAIL = 0;
const ck = (name, ok, detail = "") => {
  if (ok) { PASS++; console.log(`  PASS ${name}${detail ? " — " + detail : ""}`); }
  else { FAIL++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
};

// ═══ 1. REFS — đánh số liên tục toàn sách ═══
console.log("══ 1. REFERENCES — đánh số liên tục toàn sách [1]-[143] ══");
const secRows = await db.bookSection.findMany({ where: { bookId: BOOK } });
const refs = secRows.find((r) => r.key === "references")?.contentMd ?? "";
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
ck("refs 143 mục", refNums.length === 143, `${refNums.length} mục`);
ck("refs liên tục 1-143 mỗi số 1 lần", refSet.size === 143 && Math.min(...refNums) === 1 && Math.max(...refNums) === 143);
const dupNums = refNums.filter((n, i) => refNums.indexOf(n) !== i);
ck("refs không số trùng", dupNums.length === 0, dupNums.join(","));
const heads = [...refs.matchAll(/^## Chapter (\d+) — (.+)$/gm)];
ck("refs 7 khối chương đúng thứ tự", heads.map((h) => h[1]).join(",") === "1,2,3,4,5,6,7", heads.map((h) => "Ch" + h[1]).join(" "));
ck("khối ch7 đúng title", heads[6]?.[2] === "Routers, Active Retrieval & Agentic RAG", heads[6]?.[2]);
ck("'## Chapter 7 — Routers' xuất hiện đúng 1 lần trong references", (refs.match(/^## Chapter 7 — Routers/m) || []).length === 1 && (refs.match(/## Chapter 7/g) || []).length === 1);
const ch7Block = refs.slice(refs.indexOf("## Chapter 7"));
const ch7Nums = [...ch7Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("khối ch7 = đúng 18 mục [126]-[143]", ch7Nums.join(",") === "126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143");
ck("refs 0 ký tự Việt/CJK", !VIETCJK.test(refs));
const refs0 = fs.readFileSync(`${T}/c7-r2-backups/references-125.md`, "utf-8");
ck("refs phần cũ [1]-[125] nguyên vẹn (prefix sau trimEnd)", refs.startsWith(refs0.trimEnd()));
const ch7Entries = [...ch7Block.matchAll(/^\[(\d+)\] (.+?) — (.+?) \((\d{4})\)\./gm)];
ck("18 entry ch7 đủ 'Title — Venue (Year)'", ch7Entries.length === 18, `${ch7Entries.length}/18`);
// 13 entry có DOI: 126,127,128,129,130,132,133,134,135,136,137,138,142 — 3 HF + 2 arXiv không DOI
ck("13 entry có DOI đúng danh sách ([126-130,132-138,142] — không bịa DOI cho 5 entry còn lại)", (() => {
  const expDoi = [126, 127, 128, 129, 130, 132, 133, 134, 135, 136, 137, 138, 142];
  const expNo = [131, 139, 140, 141, 143];
  return expDoi.every((n) => new RegExp(`^\\[${n}\\].*DOI: `, "m").test(ch7Block)) && expNo.every((n) => !new RegExp(`^\\[${n}\\].*DOI`, "m").test(ch7Block));
})(), "DOI: [126,127,128,129,130,132,133,134,135,136,137,138,142] · không DOI: [131,139,140,141,143]");
// DOI toàn sách (đầy đủ đến cuối dòng): 88 cũ + 13 mới = 101 distinct — không trùng
const allDois = [...refs.matchAll(/^.*DOI: (.+)$/gm)].map((m) => m[1].trim().replace(/\.$/, "").toLowerCase());
const doiSet = new Set(allDois);
ck("DOI toàn sách không trùng (88 cũ + 13 mới = 101 distinct)", doiSet.size === allDois.length && allDois.length === 101, `${allDois.length} lượt / ${doiSet.size} distinct`);
// venue HF Papers chuẩn hóa 3 entry + arXiv trần 2 entry
ck("3 entry 'Hugging Face Papers (2026)' ([131,139,143])", [...ch7Block.matchAll(/— Hugging Face Papers \(2026\)\./gm)].length === 3);
ck("2 entry 'arXiv (2026)' không DOI ([140,141])", [...ch7Block.matchAll(/— arXiv \(2026\)\./gm)].length === 2);

// ═══ 2. APPENDIX — khối ch7 + chú giải khớp refs ═══
console.log("══ 2. APPENDIX — khối ch7 + chú giải khớp References ══");
const app = secRows.find((r) => r.key === "appendix")?.contentMd ?? "";
const appHeads = [...app.matchAll(/^## Chapter (\d+)/gm)].map((m) => +m[1]);
ck("appendix 7 khối chương", appHeads.join(",") === "1,2,3,4,5,6,7", appHeads.join(","));
ck("'## Chapter 7' xuất hiện đúng 1 lần trong appendix", (app.match(/## Chapter 7/g) || []).length === 1);
const app0 = fs.readFileSync(`${T}/c7-r2-backups/appendix-6chuong.md`, "utf-8");
ck("appendix phần cũ 6 chương nguyên vẹn (prefix sau trimEnd)", app.startsWith(app0.trimEnd()));
const a7 = app.slice(app.indexOf("## Chapter 7"));
ck("khối ch7 có '### Annotated sources' + '### Datasets and evaluation metrics'", /### Annotated sources/.test(a7) && /### Datasets and evaluation metrics/.test(a7));
const anns = [...a7.matchAll(/\*\*\[(\d+)\] (.+?)\.\*\*/g)];
ck("18 chú giải [126]-[143] đúng thứ tự", anns.map((m) => +m[1]).join(",") === "126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143");
let annMatch = 0;
for (const [i, n] of Array.from({ length: 18 }, (_, i) => [i, 126 + i])) {
  const refLine = (ch7Block.match(new RegExp(`^\\[${n}\\] (.+)$`, "m")) || [])[1] || "";
  const refTitle = refLine.split(" — ")[0].replace(/\.$/, "").trim();
  if (anns[i] && anns[i][2].trim() === refTitle) annMatch++;
  else console.log(`    lệch [${n}]: annotation "${anns[i]?.[2]}" vs refs "${refTitle}"`);
}
ck("18/18 chú giải title khớp ĐÚNG chuỗi refs", annMatch === 18, `${annMatch}/18`);
const boldParas = [...a7.split("### Datasets and evaluation metrics")[1].matchAll(/^\*\*(.+?)\.\*\*/gm)];
ck("datasets 6 đoạn bold (Routing benchmarks · Active-retrieval cost · Mid-chain · Decomposition · Deep-research · Depth+caching)", boldParas.length === 6, `${boldParas.length} đoạn`);
ck("appendix khối ch7 0 ký tự Việt/CJK", !VIETCJK.test(a7));
const appNums = [...app.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
const appDang = [...new Set(appNums)].filter((n) => !refSet.has(n));
ck("appendix 0 trích treo (sau chèn [126]-[143])", appDang.length === 0, appDang.join(","));
// chú giải chương cũ nguyên vẹn — spot-check [1] và [109] còn đúng vị trí khối
const ann1 = "**[1] A Survey of Knowledge Graph Enhanced Retrieval-Augmented Generation.**";
const ann109 = "**[109] The Value of Thinking: Learning When to Reason in Hybrid Decision Models.**";
const blk1s = app.indexOf("## Chapter 1"), blk1e = app.indexOf("## Chapter 2");
const blk6s = app.indexOf("## Chapter 6"), blk6e = app.indexOf("## Chapter 7");
const p1 = app.indexOf(ann1), p109 = app.indexOf(ann109);
ck("spot-check chú giải cũ [1] còn đúng vị trí (khối Chapter 1)", p1 >= blk1s && p1 < blk1e, `@${p1}`);
ck("spot-check chú giải cũ [109] còn đúng vị trí (khối Chapter 6)", p109 >= blk6s && p109 < blk6e, `@${p109}`);

// ═══ 3. BODY CH7 — sau map ═══
console.log("══ 3. BODY CH7 — map [126]-[143], ±0 từ, spot-check vị trí nhà ══");
const body = secRows.find((r) => r.key === `body:${CH7}`)?.contentMd ?? "";
const w = (body.match(/\S+/g) || []).length;
ck("body 6.421 từ (giữ nguyên ±0)", w === 6421, `${w} từ`);
ck("0 placeholder {{ch7-}}", !/\{\{ch7-/.test(body));
ck("0 ký tự Việt/CJK", !VIETCJK.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
const secs = [...body.matchAll(/^## 7\.(\d+) /gm)].map((m) => +m[1]);
ck("12 heading 7.1→7.12 đúng thứ tự", secs.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12", secs.join(","));
ck("byte-khớp backup (map chỉ thay placeholder trong bracket)", (() => {
  const before = fs.readFileSync(`${T}/c7-r2-backups/body-before-map.md`, "utf-8");
  const reApplied = before
    .replace(/\[([^\]\n]*)\]/g, (m, inner) => {
      if (!inner.includes("{{ch7-")) return m;
      return "[" + inner.split(",").map((p) => p.trim().replace(/^\{\{ch7-(\d+)\}\}$/, (_x, d) => String(125 + Number(d)))).join(", ") + "]";
    })
    .replace(/\{\{ch7-(\d+)\}\}/g, (_m, d) => `[${125 + Number(d)}]`);
  return reApplied === body;
})(), "re-apply group-map lên backup == body trong DB");
// bóc trích hỗn hợp (như c7-r1-verify): [14, 126] → 14 + 126
const citesOf = (t) => { const out = [];
  for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue; for (const x of g.split(",")) { const n = Number(x.trim()); if (n) out.push(n); } }
  return out; };
const cites = citesOf(body);
const uniq = [...new Set(cites)];
ck("trích 333 lượt / 53 nguồn (282 tái dùng + 51 mới)", cites.length === 333 && uniq.length === 53, `${cites.length} lượt / ${uniq.length} nguồn`);
ck("0 trích treo (đối chiếu refs 143)", uniq.every((n) => refSet.has(n)));
ck("0 trích ngoài [1]-[143]", uniq.every((n) => n >= 1 && n <= 143));
const newCites = cites.filter((n) => n >= 126);
ck("51 lượt trích mới [126]-[143]", newCites.length === 51, `${newCites.length} lượt`);
const newsUniq = uniq.filter((n) => n >= 126);
ck("đủ 18 nguồn mới [126]-[143]", newsUniq.length === 18 && newsUniq.join(",") === "126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143");
// thứ tự xuất hiện đầu tăng dần 126→143 (map thẳng theo order precheck 1→18)
const firstIdx = new Map();
for (const m of body.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].trim();
  if (!g || !/^[\d,\s]+$/.test(g)) continue;
  for (const d of g.split(",").map((x) => Number(x.trim()))) if (d >= 126 && !firstIdx.has(d)) firstIdx.set(d, m.index); }
const fo = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
ck("thứ tự xuất hiện đầu [126]→[143] tăng dần", fo.join(",") === "126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143", fo.join(","));
// bảng lượt trích từng nguồn mới (đối chiếu precheck)
const perNew = {};
for (const n of newCites) perNew[n] = (perNew[n] || 0) + 1;
console.log("  lượt/nguồn mới:", JSON.stringify(perNew));
const expPer = { 126: 3, 127: 2, 128: 1, 129: 7, 130: 3, 131: 3, 132: 1, 133: 2, 134: 1, 135: 1, 136: 1, 137: 3, 138: 2, 139: 4, 140: 1, 141: 11, 142: 2, 143: 3 };
ck("lượt từng nguồn khớp precheck", JSON.stringify(perNew) === JSON.stringify(expPer));
ck("[141] ESSI nhiều lượt nhất (2 bài b10[6]=b12[1] chung 1 số — 11 lượt)", (perNew[141] || 0) === 11, `${perNew[141]} lượt`);
ck("[129] LATS nhì (7 lượt)", (perNew[129] || 0) === 7, `${perNew[129]} lượt`);
ck("tổng lượt 18 nguồn = 51 (bảo toàn 100% placeholder)", Object.values(perNew).reduce((a, b) => a + b, 0) === 51);
// spot-check vị trí nhà: lần xuất hiện đầu của mỗi số phải nằm trong mục tương ứng
const firstOcc = (n) => { for (const m of body.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].trim();
  if (!g || !/^[\d,\s]+$/.test(g)) continue;
  if (g.split(",").map((x) => Number(x.trim())).includes(n)) return m.index; } return -1; };
const headM = [...body.matchAll(/^## 7\.(\d+) /gm)];
const secRange = (secN) => { const h = headM.find((x) => +x[1] === secN); if (!h) return [-1, -1];
  const nx = headM.filter((x) => x.index > h.index).sort((a, b) => a.index - b.index)[0];
  return [h.index, nx ? nx.index : body.length]; };
for (const [n, sec] of [[126, "7.1"], [127, "7.2"], [129, "7.6"], [136, "7.9"], [137, "7.10"], [139, "7.11"]]) {
  const idx = firstOcc(n);
  const [lo, hi] = secRange(+sec.split(".")[1]);
  ck(`[${n}] lần đầu nằm trong §${sec} (đúng vị trí nhà mapping)`, idx >= lo && idx < hi, `@${idx}`);
}
// prose không đổi do map (khóa đợt 2): số kép giữ nguyên
ck("'40-60%' vẫn 6 string (5 claim + 1 ledger — map không đụng prose)", (body.match(/40-60%/g) || []).length === 6, `${(body.match(/40-60%/g) || []).length} string`);
ck("2 dải ngưỡng không gộp: '0.7-0.8' đúng 1 (b10/[18]) · '0.7-0.9' đúng 1 (b12/[141])", (body.match(/0\.7-0\.8/g) || []).length === 1 && (body.match(/0\.7-0\.9/g) || []).length === 1);

// ═══ 4. TOÀN SÁCH — 0 trích treo mọi section + số từ 7 chương ═══
console.log("══ 4. TOÀN SÁCH — 0 trích treo + số từ 7 chương ══");
const bodySecs = secRows.filter((r) => r.key.startsWith("body:"));
const preface = secRows.find((r) => r.key === "preface")?.contentMd ?? "";
let allDangling = [];
for (const s of [...bodySecs, { key: "preface", contentMd: preface }]) {
  const nums = [...s.contentMd.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
  const dang = [...new Set(nums)].filter((n) => !refSet.has(n));
  if (dang.length) allDangling.push(`${s.key}: ${dang.join(",")}`);
}
ck(`0 trích treo toàn sách (7 body chương + preface)`, allDangling.length === 0, allDangling.join(" | "));
ck("10 section đúng bộ (preface + 7 body + references + appendix)", secRows.length === 10 && !!preface && bodySecs.length === 7, `${secRows.length} section`);
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" } });
const ch07 = chapters.filter((c) => c.order >= 0 && c.order <= 6); // body 7 chương (order 0-6); ch8/ch9 chưa viết
const expWords = [7184, 6357, 11321, 12346, 21020, 20443, 6421];
const gotWords = ch07.map((c) => (secRows.find((r) => r.key === `body:${c.id}`)?.contentMd.match(/\S+/g) || []).length);
ck("số từ 7 chương (order 0-6) đúng 7.184/6.357/11.321/12.346/21.020/20.443/6.421", gotWords.join(",") === expWords.join(","), gotWords.join("/"));
ck("preface nguyên vẹn 929 từ", (preface.match(/\S+/g) || []).length === 929, `${(preface.match(/\S+/g) || []).length} từ`);
const ch7row = chapters.find((c) => c.id === CH7);
ck("chapter #6 title khớp 'Routers' + order 6", ch7row.order === 6 && /Routers/i.test(ch7row.title), `"${ch7row.title}"`);

// ═══ 5. DIFF body trước/sau — 51 chỗ đổi, chỉ placeholder thành số ═══
console.log("══ 5. DIFF body trước/sau (backup body-before-map.md) ══");
const before = fs.readFileSync(`${T}/c7-r2-backups/body-before-map.md`, "utf-8");
let bi = 0, ci = 0, spots = 0, badSpot = null, wrongNum = [];
while (bi < before.length && ci < body.length) {
  if (before[bi] === body[ci]) { bi++; ci++; continue; }
  const m = before.slice(bi).match(/^\{\{ch7-(\d+)\}\}/);
  if (!m) { badSpot = `backup@${bi} lệch ngoài placeholder: "${before.slice(bi, bi + 24)}"`; break; }
  let jj = ci, opened = false;
  if (body[jj] === "[" && before[bi] !== "[") { jj++; opened = true; }
  const got = (body.slice(jj).match(/^\d+/) || [""])[0];
  if (!got || Number(got) !== 125 + Number(m[1])) { wrongNum.push(`@${ci}: {{ch7-${m[1]}}} → "${got}" (kỳ vọng ${125 + Number(m[1])})`); break; }
  if (opened && body[jj + got.length] !== "]") { badSpot = `body@${jj}: thiếu ']' sau ${got}`; break; }
  bi += m[0].length; ci = jj + got.length + (opened ? 1 : 0); spots++;
}
if (!badSpot && !wrongNum.length && (bi < before.length || ci < body.length))
  badSpot = `đuôi lệch: backup còn ${before.length - bi} byte, body còn ${body.length - ci} byte`;
ck("diff: đúng 51 chỗ đổi — mỗi chỗ 1 placeholder", spots === 51 && !badSpot && !wrongNum.length, badSpot || `${spots} chỗ`);
ck("diff: chỉ placeholder thành đúng số [125+n], 0 chỗ lạ", !badSpot && wrongNum.length === 0, badSpot || wrongNum.join("; ") || `51/51 khớp [125+n]`);

// ═══ 6. IDEMPOTENT — finalize lần 2 thoát 'ĐÃ GHI', 3 section byte không đổi ═══
console.log("══ 6. IDEMPOTENT — finalize lần 2 ══");
const pre = {
  body: secRows.find((r) => r.key === `body:${CH7}`)?.contentMd,
  refs: secRows.find((r) => r.key === "references")?.contentMd,
  app: secRows.find((r) => r.key === "appendix")?.contentMd,
};
let finOut = "";
try { finOut = execSync(`node ${T}/c7-r2-finalize.mjs`, { encoding: "utf-8", cwd: "/home/z/my-project" }); }
catch (e) { finOut = (e.stdout || "") + (e.stderr || ""); }
ck("finalize lần 2 thoát 'ĐÃ GHI' (không ghi lại)", /ĐÃ GHI/.test(finOut), finOut.split("\n").filter(Boolean).pop() || "");
const rows2 = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: [`body:${CH7}`, "references", "appendix"] } } });
const k2 = Object.fromEntries(rows2.map((r) => [r.key, r.contentMd]));
ck("3 section byte không đổi sau lần 2 (body + references + appendix)", k2[`body:${CH7}`] === pre.body && k2.references === pre.refs && k2.appendix === pre.app);

console.log(`\n════ KẾT QUẢ: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
