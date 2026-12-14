// ĐỢT 3 CH5 — VERIFY SAU GHI (15/12/2026). Khuôn c5-r1-verify + c3-r4-numcheck.
// Chuẩn plan v2 đợt 3: "Verify: đánh số liên tục toàn sách, 0 trích treo, chú giải khớp."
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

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
ck("refs 108 mục", refNums.length === 108, `${refNums.length} mục`);
ck("refs liên tục 1-108 mỗi số 1 lần", refSet.size === 108 && Math.min(...refNums) === 1 && Math.max(...refNums) === 108);
const dupNums = refNums.filter((n, i) => refNums.indexOf(n) !== i);
ck("refs không số trùng", dupNums.length === 0, dupNums.join(","));
const heads = [...refs.matchAll(/^## Chapter (\d+) — (.+)$/gm)];
ck("refs 5 khối chương đúng thứ tự", heads.map((h) => h[1]).join(",") === "1,2,3,4,5", heads.map((h) => "Ch" + h[1]).join(" "));
ck("khối ch5 đúng title", heads[4]?.[2] === "Summary Trees & Knowledge Graphs", heads[4]?.[2]);
const ch5Block = refs.slice(refs.indexOf("## Chapter 5"));
const ch5Nums = [...ch5Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("khối ch5 = đúng 12 mục [97]-[108]", ch5Nums.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108");
ck("refs 0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(refs));
// 12 entry ch5 có title — venue (năm)
const ch5Entries = [...ch5Block.matchAll(/^\[(\d+)\] (.+?) — (.+?) \((\d{4})\)\./gm)];
ck("12 entry ch5 đủ 'Title — Venue (Year)'", ch5Entries.length === 12, `${ch5Entries.length}/12`);
const noDoi = ch5Entries.filter((e) => !/DOI: /.test(e[0]));
ck("3 entry HuggingFace Papers không DOI (99/100/101/104 không bịa)", [99, 100, 101, 104].every((n) => !new RegExp(`^\\[${n}\\].*DOI`, "m").test(ch5Block)) && [97, 98, 103, 105, 106, 107, 108].every((n) => new RegExp(`^\\[${n}\\].*DOI: `, "m").test(ch5Block)));

// ═══ 2. BODY CH5 — sau map ═══
console.log("══ 2. BODY CH5 — map [97]-[108], ±0 từ ══");
const body = secRows.find((r) => r.key === `body:${CH5}`)?.contentMd ?? "";
const w = (body.match(/\S+/g) || []).length;
ck("body 6.374 từ (giữ nguyên ±0)", w === 6374, `${w} từ`);
ck("0 placeholder {{ch5-}}", !/\{\{ch5-/.test(body));
ck("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(body));
const secs = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => +m[1]);
ck("12 heading 5.1→5.12 đúng thứ tự", secs.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12");
ck("byte-khớp backup (map chỉ thay placeholder)", (() => {
  const before = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r2-backups/body-before-map.md", "utf-8");
  const reApplied = before
    .replace(/\[(\d+(?:, )*)\{\{ch5-(\d+)\}\}\]/g, (_m, g1, d) => `[${g1}${96 + Number(d)}]`)
    .replace(/\[\{\{ch5-(\d+)\}\}(, \d+(?:, \d+)*)\]/g, (_m, d, g2) => `[${96 + Number(d)}${g2}]`)
    .replace(/\[\{\{ch5-(\d+)\}\}\]/g, (_m, d) => `[${96 + Number(d)}]`)
    .replace(/\{\{ch5-(\d+)\}\}/g, (_m, d) => `[${96 + Number(d)}]`);
  return reApplied === body;
})(), "re-apply 4 pass lên backup == body trong DB");
const cites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
ck("trích 256 lượt / 47 nguồn (213+6 nhóm-mixed tái dùng + 37 mới)", cites.length === 256 && uniq.length === 47, `${cites.length} lượt / ${uniq.length} nguồn`);
ck("0 trích treo (đối chiếu refs 108)", uniq.every((n) => refSet.has(n)));
ck("0 trích ngoài [1]-[108]", uniq.every((n) => n >= 1 && n <= 108));
const newCites = cites.filter((n) => n >= 97);
ck("37 lượt trích mới [97]-[108]", newCites.length === 37, `${newCites.length} lượt`);
const newsUniq = uniq.filter((n) => n >= 97);
ck("đủ 12 nguồn mới [97]-[108]", newsUniq.length === 12 && newsUniq.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108");
// thứ tự xuất hiện đầu tăng dần 97→108 (map thẳng theo order đợt 2)
const firstIdx = new Map();
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const d of m[1].split(/, ?/).map(Number)) if (d >= 97 && !firstIdx.has(d)) firstIdx.set(d, m.index);
const fo = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
ck("thứ tự xuất hiện đầu [97]→[108] tăng dần", fo.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108", fo.join(","));
// bảng lượt trích từng nguồn mới (đối chiếu key-map: 102 nhiều nhất = 9)
const perNew = {};
for (const n of newCites) perNew[n] = (perNew[n] || 0) + 1;
console.log("  lượt/nguồn mới:", JSON.stringify(perNew));
ck("[102] HippoRAG nhiều lượt nhất (đo thực: §5.3×1 + §5.8×5 + §5.10×4 = 10 — key-map bảng A ghi 9 do sót lượt '[87, {{ch5-6}}]' cuối §5.10)", (perNew[102] || 0) === 10, `${perNew[102]} lượt`);
ck("[106] SiReRAG nhì (đo thực §5.7: dòng71×2 + 73×1 + 75×1 + 77×2 = 6)", (perNew[106] || 0) === 6, `${perNew[106]} lượt`);
ck("tổng lượt 12 nguồn = 37 (bảo toàn 100% placeholder)", Object.values(perNew).reduce((a, b) => a + b, 0) === 37);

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
const otherSecs = secRows.filter((r) => r.key === "appendix");
for (const s of otherSecs) {
  const nums = [...s.contentMd.matchAll(/\[(\d+)\]/g)].map((m) => +m[1]);
  const dang = [...new Set(nums)].filter((n) => !refSet.has(n));
  ck(`appendix 0 trích treo (sau chèn [97]-[108])`, dang.length === 0, dang.join(","));
}

// ═══ 4. APPENDIX — khối ch5 + chú giải khớp refs ═══
console.log("══ 4. APPENDIX — chú giải khớp References ══");
const app = secRows.find((r) => r.key === "appendix")?.contentMd ?? "";
const appHeads = [...app.matchAll(/^## Chapter (\d+)/gm)].map((m) => +m[1]);
ck("appendix 5 khối chương", appHeads.join(",") === "1,2,3,4,5", appHeads.join(","));
const a5 = app.slice(app.indexOf("## Chapter 5"));
ck("khối ch5 có '### Annotated sources' + '### Datasets and evaluation metrics'", /### Annotated sources/.test(a5) && /### Datasets and evaluation metrics/.test(a5));
const anns = [...a5.matchAll(/\*\*\[(\d+)\] (.+?)\.\*\*/g)];
ck("12 chú giải [97]-[108] đúng thứ tự", anns.map((m) => +m[1]).join(",") === "97,98,99,100,101,102,103,104,105,106,107,108");
let annMatch = 0;
for (const [i, n] of [97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108].entries()) {
  const refLine = (ch5Block.match(new RegExp(`^\\[${n}\\] (.+)$`, "m")) || [])[1] || "";
  const refTitle = refLine.split(" — ")[0].replace(/\.$/, "").trim();
  if (anns[i] && anns[i][2].trim() === refTitle) annMatch++;
  else console.log(`    lệch [${n}]: annotation "${anns[i]?.[2]}" vs refs "${refTitle}"`);
}
ck("12/12 chú giải title khớp ĐÚNG chuỗi refs", annMatch === 12, `${annMatch}/12`);
const boldParas = [...a5.split("### Datasets and evaluation metrics")[1].matchAll(/^\*\*(.+?)\.\*\*/gm)];
ck("datasets ≥ 5 đoạn bold", boldParas.length >= 5, `${boldParas.length} đoạn`);
ck("appendix 0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(a5));

// ═══ 5. NUMCHECK — số đặc trưng 12 nguồn còn nguyên (khuôn c3-r4-numcheck) ═══
console.log("══ 5. NUMCHECK — số đặc trưng sau map ══");
const probes = [
  ["[97] grow [97] — bracket đã có chỗ trần", /grow \[97\]/.test(body)],
  ["[98] not a one-time build [98]", /build \[98\]/.test(body)],
  ["[99] contested [99]", /contested \[99\]/.test(body)],
  ["[101] 42% degradation + Eiffel", /42% fewer instances/.test(body) && /\[101\]/.test(body)],
  ["[102] nhóm trích [94, 103]→'[94, 103]' ok", /\[94, 103\]/.test(body)],
  ["[106] đầu nhóm '[106, 28]'", /\[106, 28\]/.test(body)],
  ["[108] cuối nhóm '[13, 108]'", /\[13, 108\]/.test(body)],
  ["105: 27%/45% relational loss", /average 27% loss/.test(body) && /45% for documents with complex interconnections/.test(body)],
  ["105: RPI 0.81 vs 0.58", /0\.81 against 0\.58/.test(body)],
  ["106: Vague 0.79/0.61/0.68", /0\.79 against 0\.61/.test(body) && /0\.68 for hierarchical/.test(body)],
  ["106: +41% multi-source", /41% in response quality/.test(body)],
  ["106: 2.5×/3×/2.4s", /2\.5 times traditional RAG/.test(body) && /about 3 times/.test(body) && /2\.4 against 1\.8 seconds/.test(body)],
  ["108: 70-80% relation", /70–80% on standard benchmarks/.test(body)],
  ["5.11: NER 85-90%→60-75%", /85–90% on well-structured/.test(body) && /60–75% on complex domain texts/.test(body)],
  ["5.11: 300-500% verification", /300–500%/.test(body)],
  ["5.3: 2-3× storage (kèm [103])", /2–3 times the vector equivalent/.test(body)],
];
for (const [name, ok] of probes) ck(name, ok);

// ═══ 6. PHÂN BỐ TRÍCH MỚI THEO MỤC (đối chiếu key-map bảng A) ═══
console.log("══ 6. PHÂN BỐ TRÍCH MỚI THEO MỤC ══");
const sec5 = body.split(/^## 5\.(\d+) /m).slice(1);
// sec5 sau slice(1): ["1", t1, "2", t2, ...] → cap ở chẵn, text ở lẻ
const perSec = {};
for (let i = 0; i + 1 < sec5.length; i += 2) {
  const n = sec5[i];
  const text = sec5[i + 1];
  const nums = [...text.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  perSec["5." + n] = nums.filter((x) => x >= 97).length;
}
const introNews = [...body.slice(0, body.indexOf("## 5.1")).matchAll(/\[(\d+)\]/g)].map((m) => +m[1]).filter((n) => n >= 97).length;
// đo thực từng mục (đối chiếu từng dòng body): §5.1: 1×2+2×2+3×2=6 · §5.3: 4×2+5×3+6+7+8=8 ·
// §5.7: 9×2+10×6=8 · §5.8: 6×5=5 · §5.10: 6×4+11=5 · §5.11: 12×5=5 → tổng 37
const expectedDist = { "5.1": 6, "5.2": 0, "5.3": 8, "5.4": 0, "5.5": 0, "5.6": 0, "5.7": 8, "5.8": 5, "5.9": 0, "5.10": 5, "5.11": 5, "5.12": 0 };
let distOk = true, distDetail = [];
for (const [sec, cnt] of Object.entries(perSec)) {
  const exp = expectedDist[sec] ?? 0;
  if (cnt !== exp) { distOk = false; distDetail.push(`§${sec}: ${cnt}≠${exp}`); }
}
ck("phân bổ trích mới khớp đo thực (§5.1:6 · §5.3:8 · §5.7:8 · §5.8:5 · §5.10:5 · §5.11:5 — tổng 37, intro 0)", distOk && (Object.values(perSec).reduce((a, b) => a + b, 0) + introNews) === 37, `intro ${introNews} + ` + JSON.stringify(perSec));

console.log(`\n════ KẾT QUẢ: ${PASS} PASS / ${FAIL} FAIL ════`);
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
