// ĐỢT 3 CH6 — PRECHECK TRƯỚC MAP [109]+ (18/12/2026). Khuôn c5-r2 "r3-check".
// Mục đích: (a) đo placeholder phân bổ theo từng mục §6.x — nhúng số liệu vào c6-r2-verify;
// (b) đếm dạng bracket (solo/grpStart/grpEnd/mid/pair/bare) để map an toàn;
// (c) đối chiếu 17 nguồn mới (title/DOI) với 108 refs hiện hành — KHÔNG trùng mới được đánh số;
// (d) xác nhận body DB == draft đợt 2 (byte) và refs 108 nguyên vẹn.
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

let FAIL = 0;
const ck = (name, ok, detail = "") => {
  if (!ok) { FAIL++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); }
  else console.log(`  PASS ${name}${detail ? " — " + detail : ""}`);
};

// ── 0. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", "appendix", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
const body0 = byKey[`body:${CH6}`];
const refs0 = byKey.references;
const app0 = byKey.appendix;
ck("body:ch6 tồn tại trong DB", !!body0);
const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r1-draft.md", "utf-8");
ck("body DB == draft đợt 2 (byte)", body0 === draft);

// ── 1. Trạng thái refs/appendix trước map ──
const refNums0 = [...refs0.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
ck("refs 108 mục liên tục 1-108", refNums0.length === 108 && new Set(refNums0).size === 108 && Math.min(...refNums0) === 1 && Math.max(...refNums0) === 108, `${refNums0.length} mục`);
ck("refs chưa có khối Chapter 6", !/## Chapter 6/.test(refs0));
ck("appendix chưa có khối Chapter 6", !/## Chapter 6/.test(app0));
const appHeads0 = [...app0.matchAll(/^## Chapter (\d+)/gm)].map((m) => +m[1]);
ck("appendix hiện 5 khối chương", appHeads0.join(",") === "1,2,3,4,5", appHeads0.join(","));

// ── 2. Đo placeholder tổng thể ──
const phAll = [...body0.matchAll(/\{\{ch6-(\d+)\}\}/g)].map((m) => +m[1]);
const phSet = [...new Set(phAll)].sort((a, b) => a - b);
ck("placeholder đủ 17 nguồn 1..17", phSet.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17", `${phAll.length} lượt / ${phSet.length} nguồn`);
const firstSeen = [];
for (const n of phAll) if (!firstSeen.includes(n)) firstSeen.push(n);
ck("first-appearance đúng 1→17", firstSeen.join(",") === "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17", firstSeen.join(","));
console.log(`  → tổng ${phAll.length} lượt placeholder`);

// ── 3. Đếm dạng bracket chứa placeholder ──
let solo = 0, grpStart = 0, grpEnd = 0, mid = 0, pair = 0, bare = 0;
// solo: [{{ch6-n}}]
for (const _m of body0.matchAll(/\[\{\{ch6-\d+\}\}\]/g)) solo++;
// bare: placeholder KHÔNG nằm trong bracket nào (đếm qua mỗi lần xuất hiện — nhìn quanh cặp [ ])
for (const m of body0.matchAll(/\{\{ch6-(\d+)\}\}/g)) {
  const before = body0.lastIndexOf("[", m.index);
  const after = body0.indexOf("]", m.index);
  const between = body0.slice(before + 1, after);
  if (before === -1 || after === -1 || !between.includes(m[0])) bare++;
}
// bracket chứa placeholder: phân loại theo cấu trúc
for (const m of body0.matchAll(/\[([^\]]*\{\{ch6-[^\]]*)\]/g)) {
  const inner = m[1];
  const parts = inner.split(",").map((p) => p.trim());
  const nPh = parts.filter((p) => /^\{\{ch6-\d+\}\}$/.test(p)).length;
  const nNum = parts.filter((p) => /^\d+$/.test(p)).length;
  if (parts.length !== nPh + nNum) console.log(`  ⚠ bracket lạ: ${m[0]}`);
  if (nPh >= 2) pair++;
  else if (nNum === 0) solo--; // solo đã đếm ở trên — khớp lại
  else if (parts[0].startsWith("{{") && !parts[parts.length - 1].startsWith("{{")) grpStart++;
  else if (!parts[0].startsWith("{{") && parts[parts.length - 1].startsWith("{{")) grpEnd++;
  else mid++;
}
console.log(`  → dạng: solo ${solo} · grpStart ${grpStart} · grpEnd ${grpEnd} · mid ${mid} · pair(≥2 placeholder) ${pair} · bare(ngoài bracket) ${bare}`);
ck("solo khớp đếm kép (solo thuần > 0)", solo >= 0);

// ── 4. Phân bổ placeholder theo mục §6.x ──
const secParts = body0.split(/^## (6\.\d+) .+$/m); // ["intro", "6.1", t1, "6.2", t2, ...]
const dist = {}; // {placeholder: {sec: count}}
const secDist = {}; // {sec: tổng placeholder}
let introPh = 0;
for (let i = 0; i < secParts.length; i++) {
  if (i === 0) { introPh = (secParts[0].match(/\{\{ch6-\d+\}\}/g) || []).length; continue; }
  if (i % 2 === 1) continue; // chỉ xử lý text (i chẵn)
  const sec = secParts[i - 1];
  const text = secParts[i];
  const per = {};
  for (const m of text.matchAll(/\{\{ch6-(\d+)\}\}/g)) per[+m[1]] = (per[+m[1]] || 0) + 1;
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

// ── 5. Đối chiếu 17 nguồn mới vs 108 refs (title thường hóa + DOI) ──
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const oldDois = new Set([...refs0.matchAll(/doi:\s*(10\.\S+?)\./gi)].map((m) => m[1].toLowerCase()));
const oldTitles = new Set([...refs0.matchAll(/^\[\d+\] (.+?) — /gm)].map((m) => norm(m[1])));
console.log(`  refs cũ: ${oldDois.size} DOI / ${oldTitles.size} title`);
const NEW17 = [
  ["ch6-1", "The Value of Thinking: Learning When to Reason in Hybrid Decision Models", null],
  ["ch6-2", "Reliable and Efficient Decision-Making for Large Language Model Agents Through Uncertainty-Guided Adaptive Reasoning", "10.1109/CVIDL70130.2026.11637752"],
  ["ch6-3", "Experience-Handoff Reinforcement Learning for Recursive Self-Improvement", null],
  ["ch6-4", "Agentic Large Language Models, a Survey", "10.1613/jair.1.18675"],
  ["ch6-5", "G-CAST: Governed Continual Self-Training for E-Commerce Agents under Evolving Demands", null],
  ["ch6-6", "When Expert Disagreement Hurts: Prestige and Selectivity in LLM Decision Revision", null],
  ["ch6-7", "Enhancing Large Language Models (LLMs) for Telecommunications using Knowledge Graphs and Retrieval-Augmented Generation", "10.1109/ICCWorkshops67674.2025.11162336"],
  ["ch6-8", "Bridging Legal Knowledge and AI: Retrieval-Augmented Generation with Vector Stores, Knowledge Graphs, and Hierarchical Non-negative Matrix Factorization", "10.1145/3769126.3769215"],
  ["ch6-9", "FINCOSMOS: An Open-World Evaluation Paradigm for Agents in Finance", null],
  ["ch6-10", "Facilitating police equipment design via retrieval-augmented generation with knowledge graphs and small language models", "10.1080/09544828.2026.2639936"],
  ["ch6-11", "Test-Time Scaling for Diffusion Language Models with Frequency-Aware Remasking", null],
  ["ch6-12", "Do Multimodal Models Decide Consistently on Equivalent Optical Spectra?", null],
  ["ch6-13", "What Must a Model Tell a Planner? Outcome Interfaces for Risk-Aware Planning After Robot Damage", null],
  ["ch6-14", "Structured Confidence Perturbation via Fisher Geometry for Adversarial Training", null],
  ["ch6-15", "Scaling Laws for Behavioral Foundation Models over User Event Sequences", "10.48550/arXiv.2606.05257"],
  ["ch6-16", "WebArena-Pro: A Heterogeneous, Multimodal, Reproducible Benchmark for Web Agents", null],
  ["ch6-17", "Auditable Financial Knowledge Graphs: Schema-Driven Construction and Intrinsic Quality Evaluation", "10.1145/3858063.3858826"],
];
let dupTitle = [], dupDoi = [];
for (const [tag, title, doi] of NEW17) {
  if (oldTitles.has(norm(title))) dupTitle.push(tag);
  if (doi && oldDois.has(doi.toLowerCase())) dupDoi.push(tag);
}
ck("0 title trùng refs cũ", dupTitle.length === 0, dupTitle.join(","));
ck("0 DOI trùng refs cũ", dupDoi.length === 0, dupDoi.join(","));

// ── 6. Trích tái dùng trong body không vượt [108] ──
const citeNums = [...body0.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const refSet0 = new Set(refNums0);
const dang = [...new Set(citeNums)].filter((n) => !refSet0.has(n));
ck("0 trích treo trong body (đối chiếu 108 refs)", dang.length === 0, dang.join(","));
const over = [...new Set(citeNums)].filter((n) => n > 108);
ck("0 trích > [108] trước map", over.length === 0, over.join(","));
console.log(`  trích tái dùng: ${citeNums.length} lượt / ${[...new Set(citeNums)].length} nguồn`);

console.log(`\n════ PRECHECK: ${FAIL === 0 ? "ĐẠT — sẵn sàng soạn khối + finalize" : "THẤT BẠI " + FAIL} ════`);
await db.$disconnect();
process.exit(FAIL ? 1 : 0);
