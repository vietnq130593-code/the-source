// ĐỢT 3 CH7 — PRECHECK TRƯỚC MAP [126]+ (18/12/2026). Khuôn c6-r2-precheck.
// Mục đích: (a) đo placeholder phân bổ theo từng mục §7.x — nhúng số liệu vào c7-r2-verify;
// (b) đếm dạng bracket (solo/grpStart/grpEnd/mid/pair/bare) để map an toàn;
// (c) đối chiếu 18 nguồn mới (title/DOI lấy từ c7-r2-refs-block.md) với 125 refs hiện hành
//     — KHÔNG trùng mới được đánh số;
// (d) xác nhận body DB == draft đợt 2 (byte) và refs 125 nguyên vẹn.
// Script CHỈ ĐỌC — không ghi DB nào cả.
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) {
  console.error("DATABASE_URL không phải postgresql:// — dừng");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";

let FAIL = 0;
const ck = (name, ok, detail = "") => {
  if (!ok) { FAIL++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
  else console.log(`  PASS ${name}${detail ? " — " + detail : ""}`);
};

// ── 0. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", "appendix", `body:${CH7}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
const body0 = byKey[`body:${CH7}`];
const refs0 = byKey.references;
const app0 = byKey.appendix;
ck("body:ch7 tồn tại trong DB", !!body0);
const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r1-draft.md", "utf-8");
ck("body DB == draft đợt 2 (byte)", body0 === draft);

// ── 1. Trạng thái refs/appendix trước map ──
const refNums0 = [...refs0.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("refs 125 mục liên tục 1-125", refNums0.length === 125 && new Set(refNums0).size === 125 && Math.min(...refNums0) === 1 && Math.max(...refNums0) === 125, `${refNums0.length} mục`);
ck("refs chưa có khối Chapter 7", !/## Chapter 7/.test(refs0));
ck("appendix chưa có khối Chapter 7", !/## Chapter 7/.test(app0));
const appHeads0 = [...app0.matchAll(/^## Chapter (\d+)/gm)].map((m) => +m[1]);
ck("appendix hiện 6 khối chương", appHeads0.join(",") === "1,2,3,4,5,6", appHeads0.join(","));

// ── 2. Đo placeholder tổng thể ──
const phAll = [...body0.matchAll(/\{\{ch7-(\d+)\}\}/g)].map((m) => +m[1]);
const phSet = [...new Set(phAll)].sort((a, b) => a - b);
ck("placeholder đủ 18 nguồn 1..18", phSet.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18", `${phAll.length} lượt / ${phSet.length} nguồn`);
const firstSeen = [];
for (const n of phAll) if (!firstSeen.includes(n)) firstSeen.push(n);
ck("first-appearance đúng 1→18", firstSeen.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18", firstSeen.join(","));
ck("tổng 51 lượt placeholder (đợt 2 verify 51/18)", phAll.length === 51, `${phAll.length} lượt`);
console.log(`  → tổng ${phAll.length} lượt placeholder`);

// ── 3. Đếm dạng bracket chứa placeholder ──
// solo: [{ch7-n}}] một mình · grpStart: [{..}, số, …] mở đầu nhóm · grpEnd: [số, {..}] cuối nhóm
// mid: [số, {..}, số] giữa nhóm · pair: ≥2 placeholder cùng bracket · bare: ngoài mọi bracket
let solo = 0, grpStart = 0, grpEnd = 0, mid = 0, pair = 0, bare = 0, grpBrackets = 0, phInBracket = 0;
for (const m of body0.matchAll(/\[([^\]\n]*\{\{ch7-[^\]\n]*)\]/g)) {
  const inner = m[1];
  const parts = inner.split(",").map((p) => p.trim());
  const nPh = parts.filter((p) => /^\{\{ch7-\d+\}\}$/.test(p)).length;
  const nNum = parts.filter((p) => /^\d+$/.test(p)).length;
  if (parts.length !== nPh + nNum) console.log(`  ⚠ bracket lạ: ${m[0]}`);
  grpBrackets++;
  phInBracket += nPh;
  if (nPh >= 2) pair++;
  else if (nNum === 0) solo++;
  else if (parts[0].startsWith("{{") && !parts[parts.length - 1].startsWith("{{")) grpStart++;
  else if (!parts[0].startsWith("{{") && parts[parts.length - 1].startsWith("{{")) grpEnd++;
  else mid++;
}
for (const m of body0.matchAll(/\{\{ch7-(\d+)\}\}/g)) {
  const before = body0.lastIndexOf("[", m.index);
  const after = body0.indexOf("]", m.index);
  const between = body0.slice(before + 1, after);
  if (before === -1 || after === -1 || !between.includes(m[0])) bare++;
}
console.log(`  → dạng: solo ${solo} · grpStart ${grpStart} · grpEnd ${grpEnd} · mid ${mid} · pair(≥2 placeholder) ${pair} · bare(ngoài bracket) ${bare}`);
console.log(`  → ${grpBrackets} nhóm bracket chứa ${phInBracket} lượt placeholder + ${bare} lượt trần = ${phInBracket + bare}`);
ck("cơ cấu khớp tổng 51 lượt (trong bracket + bare)", phInBracket + bare === phAll.length, `bracket ${phInBracket} + bare ${bare}`);
ck("0 bracket chứa phần tử lạ (chỉ placeholder/số)", (body0.match(/\[([^\]\n]*\{\{ch7-[^\]\n]*)\]/g) || []).every((b) => {
  const parts = b.slice(1, -1).split(",").map((p) => p.trim());
  return parts.every((p) => /^\{\{ch7-\d+\}\}$/.test(p) || /^\d+$/.test(p));
}));

// ── 4. Phân bổ placeholder theo mục §7.x ──
const secParts = body0.split(/^## (7\.\d+) .+$/m); // ["intro", "7.1", t1, "7.2", t2, ...]
const dist = {}; // {sec: {placeholder: count}}
const secDist = {}; // {sec: tổng placeholder}
let introPh = 0;
for (let i = 0; i < secParts.length; i++) {
  if (i === 0) { introPh = (secParts[0].match(/\{\{ch7-\d+\}\}/g) || []).length; continue; }
  if (i % 2 === 1) continue; // chỉ xử lý text (i chẵn)
  const sec = secParts[i - 1];
  const text = secParts[i];
  const per = {};
  for (const m of text.matchAll(/\{\{ch7-(\d+)\}\}/g)) per[+m[1]] = (per[+m[1]] || 0) + 1;
  dist[sec] = per;
  secDist[sec] = Object.values(per).reduce((a, b) => a + b, 0);
}
ck("tổng phân bổ == tổng placeholder", Object.values(secDist).reduce((a, b) => a + b, 0) + introPh === phAll.length, `intro ${introPh} + ` + JSON.stringify(secDist));
console.log("  → phân bổ theo mục:");
for (const [sec, per] of Object.entries(dist)) console.log(`    ${sec}: ${JSON.stringify(per)}`);

// lượt từng nguồn
const perSrc = {};
for (const n of phAll) perSrc[n] = (perSrc[n] || 0) + 1;
console.log("  → lượt/nguồn:", JSON.stringify(perSrc));

// ── 5. Khối chèn (sẵn có — input cho finalize): 18 mục [126]-[143] + 18 chú giải ──
const refsBlock = fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r2-refs-block.md", "utf-8");
const appendixBlock = fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r2-appendix-block.md", "utf-8");
const rb = [...refsBlock.matchAll(/^\[(\d+)\] /gm)].map((m) => +m[1]);
ck("refs-block 18 mục liên tục [126]-[143]", rb.join(",") === Array.from({ length: 18 }, (_, i) => 126 + i).join(","), rb.join(","));
ck("refs-block heading '## Chapter 7 — Routers, Active Retrieval & Agentic RAG'", /^## Chapter 7 — Routers, Active Retrieval & Agentic RAG$/.test(refsBlock.split("\n")[0]));
const annNums = [...appendixBlock.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]);
ck("appendix-block 18 chú giải [126]-[143]", annNums.join(",") === rb.join(","), annNums.join(","));
ck("2 khối chèn 0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(refsBlock + appendixBlock));

// ── 6. Đối chiếu 18 nguồn mới vs 125 refs (title thường hóa + DOI) ──
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const oldDois = new Set([...refs0.matchAll(/^\[\d+\].*DOI: (.+)$/gm)].map((m) => m[1].trim().replace(/\.$/, "").toLowerCase()));
const oldTitles = new Set([...refs0.matchAll(/^\[\d+\] (.+?) — /gm)].map((m) => norm(m[1])));
console.log(`  refs cũ: ${oldDois.size} DOI / ${oldTitles.size} title`);
let dupTitle = [], dupDoi = [];
for (const m of refsBlock.matchAll(/^\[(\d+)\] (.+?) — /gm)) {
  const n = +m[1], title = m[2];
  if (oldTitles.has(norm(title))) dupTitle.push(`[${n}]`);
  const doiM = (refsBlock.match(new RegExp(`^\\[${n}\\].*DOI: (.+)$`, "m")) || [])[1];
  if (doiM && oldDois.has(doiM.trim().replace(/\.$/, "").toLowerCase())) dupDoi.push(`[${n}]`);
}
ck("0 title trùng refs cũ", dupTitle.length === 0, dupTitle.join(","));
ck("0 DOI trùng refs cũ", dupDoi.length === 0, dupDoi.join(","));
// 13 entry DOI đúng danh sách chốt
const doiNumsBlk = [...refsBlock.matchAll(/^\[(\d+)\].*DOI: /gm)].map((m) => +m[1]);
ck("refs-block 13 entry DOI đúng danh sách", doiNumsBlk.join(",") === "126,127,128,129,130,132,133,134,135,136,137,138,142", doiNumsBlk.join(","));

// ── 7. Trích tái dùng trong body không vượt [125] ── (bóc trích hỗn hợp như c7-r1-verify)
const citesOf = (t) => { const out = [];
  for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) { const g = m[1].replace(/\{\{ch7-\d+\}\}/g, "").trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue; for (const x of g.split(",")) { const n = Number(x.trim()); if (n) out.push(n); } }
  return out; };
const citeNums = citesOf(body0);
const citeUniq = [...new Set(citeNums)];
const refSet0 = new Set(refNums0);
const dang = citeUniq.filter((n) => !refSet0.has(n));
ck("0 trích treo trong body (đối chiếu 125 refs)", dang.length === 0, dang.join(","));
const over = citeUniq.filter((n) => n > 125);
ck("0 trích > [125] trước map", over.length === 0, over.join(","));
ck("trích tái dùng 282 lượt / 35 nguồn (số đợt 2)", citeNums.length === 282 && citeUniq.length === 35, `${citeNums.length} lượt / ${citeUniq.length} nguồn`);

// ── 8. Body sạch ──
ck("body 6.421 từ (band đợt 2 giữ nguyên)", (body0.match(/\S+/g) || []).length === 6421, `${(body0.match(/\S+/g) || []).length} từ`);
ck("0 ký tự Việt/CJK trong body", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body0));

console.log(`\n════ PRECHECK: ${FAIL === 0 ? "ĐẠT — sẵn sàng finalize map MỘT lần" : "THẤT BẠI " + FAIL} ════`);
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
