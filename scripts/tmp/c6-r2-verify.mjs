// ĐỢT 3 CH6 — VERIFY SAU GHI (18/12/2026). Khuôn c5-r2-verify + c3-r4-numcheck.
// Chuẩn kế hoạch đợt 3: "Verify: đánh số liên tục toàn sách [1]–[125], 0 trích treo,
// chú giải khớp, first-appearance đúng." Số liệu hard-check lấy từ precheck đo thực:
// 88 lượt/17 nguồn · lượt từng nguồn {109:8,110:6,111:5,112:5,113:2,114:10,115:5,116:13,
// 117:2,118:5,119:5,120:8,121:4,122:2,123:1,124:4,125:3} · phân bổ {6.1:36,6.2:8,6.3:6,
// 6.4:5,6.5:5,6.6:20,6.7:1,6.8:0,6.9:7,6.10:0} · trích 283 lượt/42 nguồn (176 tái dùng
// + 88 mới + 19 lượt số kèm trong 21 nhóm bracket có placeholder).
import { createRequire } from "module";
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

let PASS = 0, FAIL = 0;
const ck = (name, ok, detail = "") => {
  if (ok) { PASS++; console.log(`  PASS ${name}${detail ? " — " + detail : ""}`); }
  else { FAIL++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
};

// ═══ 1. REFS — đánh số liên tục toàn sách ═══
console.log("══ 1. REFERENCES — đánh số liên tục toàn sách ══");
const secRows = await db.bookSection.findMany({ where: { bookId: BOOK } });
const refs = secRows.find((r) => r.key === "references")?.contentMd ?? "";
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
ck("refs 125 mục", refNums.length === 125, `${refNums.length} mục`);
ck("refs liên tục 1-125 mỗi số 1 lần", refSet.size === 125 && Math.min(...refNums) === 1 && Math.max(...refNums) === 125);
const dupNums = refNums.filter((n, i) => refNums.indexOf(n) !== i);
ck("refs không số trùng", dupNums.length === 0, dupNums.join(","));
const heads = [...refs.matchAll(/^## Chapter (\d+) — (.+)$/gm)];
ck("refs 6 khối chương đúng thứ tự", heads.map((h) => h[1]).join(",") === "1,2,3,4,5,6", heads.map((h) => "Ch" + h[1]).join(" "));
ck("khối ch6 đúng title", heads[5]?.[2] === "Self-Reflection & Retrieval Error Correction", heads[5]?.[2]);
const ch6Block = refs.slice(refs.indexOf("## Chapter 6"));
const ch6Nums = [...ch6Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("khối ch6 = đúng 17 mục [109]-[125]", ch6Nums.join(",") === "109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125");
ck("refs 0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(refs));
const ch6Entries = [...ch6Block.matchAll(/^\[(\d+)\] (.+?) — (.+?) \((\d{4})\)\./gm)];
ck("17 entry ch6 đủ 'Title — Venue (Year)'", ch6Entries.length === 17, `${ch6Entries.length}/17`);
// 7 entry có DOI: 110,112,115,116,118,123,125 — 9 HF Papers + 1 arXiv ([121]) không DOI
ck("7 entry có DOI đúng nơi ([110,112,115,116,118,123,125] — không bịa DOI cho 10 entry còn lại)", (() => {
  const expDoi = [110, 112, 115, 116, 118, 123, 125];
  const expNo = [109, 111, 113, 114, 117, 119, 120, 121, 122, 124];
  return expDoi.every((n) => new RegExp(`^\\[${n}\\].*DOI: `, "m").test(ch6Block)) && expNo.every((n) => !new RegExp(`^\\[${n}\\].*DOI`, "m").test(ch6Block));
})(), "DOI: [110,112,115,116,118,123,125]");
// DOI toàn sách (đầy đủ đến cuối dòng): 88 lượt / 88 distinct — không trùng
const allDois = [...refs.matchAll(/^.*DOI: (.+)$/gm)].map((m) => m[1].trim().replace(/\.$/, "").toLowerCase());
const doiSet = new Set(allDois);
ck("DOI toàn sách không trùng (81 cũ + 7 mới = 88 distinct)", doiSet.size === allDois.length && allDois.length === 88, `${allDois.length} lượt / ${doiSet.size} distinct`);
// venue HF Papers chuẩn hóa 9 entry
ck("9 entry 'Hugging Face Papers (2026)'", [...ch6Block.matchAll(/— Hugging Face Papers \(2026\)\./gm)].length === 9);

// ═══ 2. BODY CH6 — sau map ═══
console.log("══ 2. BODY CH6 — map [109]-[125], ±0 từ ══");
const body = secRows.find((r) => r.key === `body:${CH6}`)?.contentMd ?? "";
const w = (body.match(/\S+/g) || []).length;
ck("body 6.490 từ (giữ nguyên ±0)", w === 6490, `${w} từ`);
ck("0 placeholder {{ch6-}}", !/\{\{ch6-/.test(body));
ck("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
const secs = [...body.matchAll(/^## 6\.(\d+) /gm)].map((m) => +m[1]);
ck("10 heading 6.1→6.10 đúng thứ tự", secs.join(",") === "1,2,3,4,5,6,7,8,9,10", secs.join(","));
ck("byte-khớp backup (map chỉ thay placeholder trong bracket)", (() => {
  const before = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r2-backups/body-before-map.md", "utf-8");
  const reApplied = before
    .replace(/\[([^\]]*)\]/g, (m, inner) => {
      if (!inner.includes("{{ch6-")) return m;
      return "[" + inner.split(",").map((p) => p.trim().replace(/^\{\{ch6-(\d+)\}\}$/, (_x, d) => String(108 + Number(d)))).join(", ") + "]";
    })
    .replace(/\{\{ch6-(\d+)\}\}/g, (_m, d) => `[${108 + Number(d)}]`);
  return reApplied === body;
})(), "re-apply group-map lên backup == body trong DB");
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
ck("trích 283 lượt / 42 nguồn (176 tái dùng + 88 mới + 19 số kèm nhóm)", cites.length === 283 && uniq.length === 42, `${cites.length} lượt / ${uniq.length} nguồn`);
ck("0 trích treo (đối chiếu refs 125)", uniq.every((n) => refSet.has(n)));
ck("0 trích ngoài [1]-[125]", uniq.every((n) => n >= 1 && n <= 125));
const newCites = cites.filter((n) => n >= 109);
ck("88 lượt trích mới [109]-[125]", newCites.length === 88, `${newCites.length} lượt`);
const newsUniq = uniq.filter((n) => n >= 109);
ck("đủ 17 nguồn mới [109]-[125]", newsUniq.length === 17 && newsUniq.join(",") === "109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125");
// thứ tự xuất hiện đầu tăng dần 109→125 (map thẳng theo order precheck 1→17)
const firstIdx = new Map();
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const d of m[1].split(/, ?/).map(Number)) if (d >= 109 && !firstIdx.has(d)) firstIdx.set(d, m.index);
const fo = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
ck("thứ tự xuất hiện đầu [109]→[125] tăng dần", fo.join(",") === "109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125", fo.join(","));
// bảng lượt trích từng nguồn mới (đối chiếu precheck)
const perNew = {};
for (const n of newCites) perNew[n] = (perNew[n] || 0) + 1;
console.log("  lượt/nguồn mới:", JSON.stringify(perNew));
const expPer = { 109: 8, 110: 6, 111: 5, 112: 5, 113: 2, 114: 10, 115: 5, 116: 13, 117: 2, 118: 5, 119: 5, 120: 8, 121: 4, 122: 2, 123: 1, 124: 4, 125: 3 };
ck("lượt từng nguồn khớp precheck", JSON.stringify(perNew) === JSON.stringify(Object.fromEntries(Object.entries(expPer).map(([k, v]) => [k, v]))));
ck("[116] Bridging Legal nhiều lượt nhất (4 bài chung 1 số — 13 lượt)", (perNew[116] || 0) === 13, `${perNew[116]} lượt`);
ck("[114] Prestige nhì (10 lượt)", (perNew[114] || 0) === 10, `${perNew[114]} lượt`);
ck("tổng lượt 17 nguồn = 88 (bảo toàn 100% placeholder)", Object.values(perNew).reduce((a, b) => a + b, 0) === 88);

// ═══ 3. TOÀN SÁCH — 0 trích treo mọi section ═══
console.log("══ 3. TOÀN SÁCH — 0 trích treo mọi section ══");
const bodySecs = secRows.filter((r) => r.key.startsWith("body:"));
let allDangling = [];
for (const s of bodySecs) {
  const nums = [...s.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  const dang = [...new Set(nums)].filter((n) => !refSet.has(n));
  if (dang.length) allDangling.push(`${s.key}: ${dang.join(",")}`);
}
ck(`0 trích treo toàn sách (${bodySecs.length} body section)`, allDangling.length === 0, allDangling.join(" | "));
const app = secRows.find((r) => r.key === "appendix")?.contentMd ?? "";
const appNums = [...app.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
const appDang = [...new Set(appNums)].filter((n) => !refSet.has(n));
ck(`appendix 0 trích treo (sau chèn [109]-[125])`, appDang.length === 0, appDang.join(","));

// ═══ 4. APPENDIX — khối ch6 + chú giải khớp refs ═══
console.log("══ 4. APPENDIX — chú giải khớp References ══");
const appHeads = [...app.matchAll(/^## Chapter (\d+)/gm)].map((m) => +m[1]);
ck("appendix 6 khối chương", appHeads.join(",") === "1,2,3,4,5,6", appHeads.join(","));
const a6 = app.slice(app.indexOf("## Chapter 6"));
ck("khối ch6 có '### Annotated sources' + '### Datasets and evaluation metrics'", /### Annotated sources/.test(a6) && /### Datasets and evaluation metrics/.test(a6));
const anns = [...a6.matchAll(/\*\*\[(\d+)\] (.+?)\.\*\*/g)];
ck("17 chú giải [109]-[125] đúng thứ tự", anns.map((m) => +m[1]).join(",") === "109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125");
let annMatch = 0;
for (const [i, n] of [109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125].entries()) {
  const refLine = (ch6Block.match(new RegExp(`^\\[${n}\\] (.+)$`, "m")) || [])[1] || "";
  const refTitle = refLine.split(" — ")[0].replace(/\.$/, "").trim();
  if (anns[i] && anns[i][2].trim() === refTitle) annMatch++;
  else console.log(`    lệch [${n}]: annotation "${anns[i]?.[2]}" vs refs "${refTitle}"`);
}
ck("17/17 chú giải title khớp ĐÚNG chuỗi refs", annMatch === 17, `${annMatch}/17`);
const boldParas = [...a6.split("### Datasets and evaluation metrics")[1].matchAll(/^\*\*(.+?)\.\*\*/gm)];
ck("datasets ≥ 5 đoạn bold (7 đoạn ch6)", boldParas.length >= 5 && boldParas.length === 7, `${boldParas.length} đoạn`);
ck("appendix khối ch6 0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(a6));

// ═══ 5. NUMCHECK — số/cụm đặc trưng sau map (khuôn c3-r4-numcheck) ═══
console.log("══ 5. NUMCHECK — cụm đặc trưng sau map ══");
const probes = [
  ["[109] zero-or-T thinking paradigm kèm [109]", /zero-or-T thinking paradigm/.test(body) && /\[109\]/.test(body)],
  ["[109] nhóm hybrid '[109, 1]' ×2 (grpStart)", (body.match(/\[109, 1\]/g) || []).length === 2],
  ["[110] CVIDL DOI ghi refs đúng (10.1109/CVIDL…)", /^\[110\] .+CVIDL.+DOI: 10\.1109\/CVIDL70130\.2026\.11637752\.$/m.test(ch6Block)],
  ["[112] Agentic Survey — Journal of Artificial Intelligence Research", /\[112\] Agentic Large Language Models, a Survey — Journal of Artificial Intelligence Research \(2025\)\. DOI: 10\.1613\/jair\.1\.18675\.$/m.test(ch6Block)],
  ["[115] '3GPP standards for 5G network slicing in 2026' nhóm '[6, 115]'", /3GPP standards for 5G network slicing in 2026" \[6, 115\]/.test(body)],
  ["[115] accuracy stratification 92%/76% + 'technical domains 85% [115]'", /92% on treatment protocols but 76% on emerging research, law 88%/.test(body) && /technical domains 85% \[115\]/.test(body)],
  ["[115] nhóm '[40, 115]' (telecom standards)", /\[40, 115\]/.test(body)],
  ["[116] nhóm '[18, 116]' (overhead)", /\[18, 116\]/.test(body)],
  ["[116] '70–85% of absence cases' + 'not there [116]'", /web search resolves 70–85% of absence cases/.test(body) && /summon what is not there \[116\]/.test(body)],
  ["[116] mid 3 phần tử '[85, 116, 41]'", /\[85, 116, 41\]/.test(body)],
  ["[116] grpStart '[116, 18]' (rewriting context)", /\[116, 18\]/.test(body)],
  ["[116] grpStart '[116, 38]' (§6.7 legal precedent)", /\[116, 38\]/.test(body)],
  ["[117] FINCOSMOS nhóm '[21, 117]'", /\[21, 117\]/.test(body)],
  ["[117] open-world finance fallback web search kèm [117]", /dynamic, real-time data keeps fallback web search prominent regardless of cost \[117\]/.test(body)],
  ["[118] police equipment design (speculative production)", /police equipment design proving the two-tier economics in production \[118\]/.test(body)],
  ["[119,120] pair entropy/semantic", /\[119, 120\]/.test(body)],
  ["[120,121] pair abstention/interfaces", /\[120, 121\]/.test(body)],
  ["[119,122] pair instantaneous/Fisher", /\[119, 122\]/.test(body)],
  ["[120] nhóm '[3, 120]'", /\[3, 120\]/.test(body)],
  ["[121] nhóm '[65, 121]'", /\[65, 121\]/.test(body)],
  ["[123] scaling laws 1 lượt duy nhất", (body.match(/\[123\]/g) || []).length === 1],
  ["[124] nhóm '[15, 124]' + '[18, 124]' + grpStart '[124, 18]'", /\[15, 124\]/.test(body) && /\[18, 124\]/.test(body) && /\[124, 18\]/.test(body)],
  ["[125] nhóm '[13, 125]' + '[28, 125]'", /\[13, 125\]/.test(body) && /\[28, 125\]/.test(body)],
  ["prompt verbatim 'How confident are you in this answer? (0-100%)' giữ nguyên", /How confident are you in this answer\? \(0-100%\)"/.test(body)],
  ["40–60% §6.3 (en-dash, 1 lần)", (body.match(/40–60% of the cost of resolving that traffic \[21\]/g) || []).length === 1],
  ["'40 to 60%' §6.4 (1 lần)", (body.match(/40 to 60% in complex reasoning tasks \[12, 85\]/g) || []).length === 1],
  ["CRAG 34%/41%/56% giữ nguyên kèm [18]", /34% factual accuracy/.test(body) && /41% faster/.test(body) && /56% on time-sensitive queries \[18\]/.test(body)],
  ["'hallucination rates' kèm −28% (quy tắc CRAG)", /28% in knowledge-intensive domains/.test(body) && /hallucination rates/.test(body)],
];
for (const [name, ok] of probes) ck(name, ok);

// ═══ 6. PHÂN BỔ TRÍCH MỚI THEO MỤC (đối chiếu precheck) ═══
console.log("══ 6. PHÂN BỔ TRÍCH MỚI THEO MỤC ══");
const sec6 = body.split(/^## (6\.\d+) .+$/m).slice(1);
const perSec = {};
for (let i = 0; i + 1 < sec6.length; i += 2) {
  const n = sec6[i];
  const text = sec6[i + 1];
  const nums = [...text.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  perSec[n] = nums.filter((x) => x >= 109).length;
}
const introNews = [...body.slice(0, body.indexOf("## 6.1")).matchAll(/\[(\d+)\]/g)].map((m) => +m[1]).filter((n) => n >= 109).length;
// precheck đo thực: §6.1:36 · §6.2:8 · §6.3:6 · §6.4:5 · §6.5:5 · §6.6:20 · §6.7:1 · §6.8:0 · §6.9:7 · §6.10:0
const expectedDist = { "6.1": 36, "6.2": 8, "6.3": 6, "6.4": 5, "6.5": 5, "6.6": 20, "6.7": 1, "6.8": 0, "6.9": 7, "6.10": 0 };
let distOk = true, distDetail = [];
for (const [sec, cnt] of Object.entries(perSec)) {
  const exp = expectedDist[sec] ?? -1;
  if (cnt !== exp) { distOk = false; distDetail.push(`§${sec}: ${cnt}≠${exp}`); }
}
ck("phân bổ trích mới khớp precheck (§6.1:36 · §6.6:20 · §6.9:7 … tổng 88, intro 0)", distOk && (Object.values(perSec).reduce((a, b) => a + b, 0) + introNews) === 88, `intro ${introNews} + ` + JSON.stringify(perSec) + (distDetail.length ? " lệch: " + distDetail.join(", ") : ""));

console.log(`\n════ KẾT QUẢ: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
