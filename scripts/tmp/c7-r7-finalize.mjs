// ĐỢT 8 CH7 (18/12/2026) — MỞ RỘNG CỤM 4 AGENTIC DECOMPOSITION: §7.8 (b9 Self-Ask/ReAct) + §7.9 (b4 frameworks).
// Khuôn c7-r4-finalize.mjs — MỘT vùng splice liền (§7.8+§7.9 kề nhau): head (intro+§7.1–§7.7) + draft + tail
// (§7.10–§7.12) — head/tail BYTE-IDENTICAL. KHÔNG đụng đánh số (refs 143 nguyên vẹn, 0 nguồn mới).
// Pool trích cứng: §7.8 {24, 95} · §7.9 {3, 12, 14, 15, 28, 37, 61, 65, 84, 136} — CẤM [137]+ (first @§7.10+).
// Bất biến: [136] first @§7.9 (draft giữ ≥1 lượt [136] trong §7.9); first-appearance [126]→[143] monotonic.
// Skeleton 30 câu nguyên văn + thứ tự. Claims-một-lần vùng: 40-60%/20-30%/up to 30%/35%/3-5/20-60%/
// 40 to 60 percent/2-5%/$0.10/$1.00/$200-300K/28%/22%/50-60%/90%/50-70%/token savings = 0;
// 95% ×1 · 65% ×2 · 78% ×1 · 82% ×1 · 40% ×1 (mức skeleton b9). 衜 cụm 4 KHÔNG TIÊU:
// robotics ×1 · physical environments ×1 · scene-graph ×1 · SG2/embodied/Evidence-Governed = 0.
// Guard idempotent: câu G1.1 "What rides on the choice is reliability" có trong body → thoát không ghi.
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
const T = "/home/z/my-project/scripts/tmp";

const draft = fs.readFileSync(`${T}/c7-r7-draft.md`, "utf-8");
const curS78 = fs.readFileSync(`${T}/c7-r7-cur-s78.md`, "utf-8").trimEnd();
const curS79 = fs.readFileSync(`${T}/c7-r7-cur-s79.md`, "utf-8").trimEnd();
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (x) => { const out = []; for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const y of m[1].split(",")) out.push(Number(y.trim())); } return out; };

// ── 1. Pre-check draft ──
const H78 = "## 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition\n";
const H79 = "## 7.9 Agentic Frameworks and Subgraph Retrieval\n";
if (!draft.startsWith(H78)) throw new Error("Draft phải mở đầu đúng heading §7.8");
const i79d = draft.indexOf(H79);
if (i79d < 0 || [...draft.matchAll(/^## /gm)].length !== 2) throw new Error("Draft phải có đúng 2 heading §7.8+§7.9");
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
const s78d = draft.slice(H78.length, i79d), s79d = draft.slice(i79d + H79.length);
const p78 = s78d.trim().split(/\n\n+/).filter(Boolean), p79 = s79d.trim().split(/\n\n+/).filter(Boolean);
if (p78.length !== 5 || p79.length !== 5) throw new Error(`Draft phải 5+5 khối, thực ${p78.length}+${p79.length}`);
if (!p78.every((p) => wc(p) >= 369 && wc(p) <= 450)) throw new Error("§7.8 per-block ngoài 369-450: " + p78.map(wc).join("/"));
if (!p79.every((p) => wc(p) >= 270 && wc(p) <= 330)) throw new Error("§7.9 per-block ngoài 270-330: " + p79.map(wc).join("/"));
const w78 = wc(s78d) + 9, w79 = wc(s79d) + 7;
if (w78 < 2000 || w78 > 2100) throw new Error(`§7.8 ${w78} từ ngoài band CỨNG 2.000-2.100`);
if (w79 < 1450 || w79 > 1550) throw new Error(`§7.9 ${w79} từ ngoài band CỨNG 1.450-1.550`);
const regionW = w78 + w79;
if (regionW < 3450 || regionW > 3650) throw new Error(`Vùng ${regionW} ngoài 3.450-3.650`);
const POOL78 = [24, 95], POOL79 = [3, 12, 14, 15, 28, 37, 61, 65, 84, 136];
{
  const c78 = citesOf(s78d), c79 = citesOf(s79d);
  const u78 = [...new Set(c78)], u79 = [...new Set(c79)];
  const off78 = u78.filter((n) => !POOL78.includes(n)), off79 = u79.filter((n) => !POOL79.includes(n));
  if (off78.length) throw new Error("§7.8 trích ngoài pool cụm 4: " + off78.join(","));
  if (off79.length) throw new Error("§7.9 trích ngoài pool cụm 4: " + off79.join(","));
  const hi = [...u78, ...u79].filter((n) => n >= 137);
  if (hi.length) throw new Error("Bracket [137]+ cấm trong vùng: " + hi.join(","));
  if (!u79.includes(136)) throw new Error("§7.9 thiếu [136] — first-appearance @§7.9 bị phá");
  if (!u78.includes(95)) throw new Error("§7.8 thiếu [95] (b9[4] refs — câu hybrid skeleton)");
  console.log(`draft: §7.8 ${w78} (5 khối ${p78.map(wc).join("/")}) · §7.9 ${w79} (5 khối ${p79.map(wc).join("/")}) · vùng ${regionW} (+${regionW - 885})`);
  console.log(`pool: §7.8 ${c78.length} lượt/${u78.length} nguồn · §7.9 ${c79.length} lượt/${u79.length} nguồn · 0 bracket [137]+`);
}
const CLAIMS = [
  [/40-60%/g, 0, "40-60%"], [/20-30%/g, 0, "20-30%"], [/up to 30%/g, 0, "up to 30%"], [/35%/g, 0, "35%"],
  [/3-5/g, 0, "3-5"], [/20-60%/g, 0, "20-60%"], [/40 to 60 percent/g, 0, "40 to 60 percent"], [/2-5%/g, 0, "2-5%"],
  [/\$0\.10/g, 0, "$0.10"], [/\$1\.00/g, 0, "$1.00"], [/\$200,000-\$300,000/g, 0, "$200-300K"],
  [/28%|22%/g, 0, "STAR-RAG 28%/22%"], [/50-60%|90%|50-70%/g, 0, "ch3 cấm"], [/token savings/gi, 0, "ch6 cấm"],
  [/95%/g, 1, "95%"], [/65%/g, 2, "65%"], [/78%/g, 1, "78%"], [/82%/g, 1, "82%"], [/40%/g, 1, "40%"],
];
for (const [re, exp, name] of CLAIMS) {
  const got = (draft.match(re) || []).length;
  if (got !== exp) throw new Error(`Claims-một-lần vùng ${name}: ${got} ≠ ${exp}`);
}
console.log("claims-một-lần vùng: 19/19 OK (16 số = 0 · 95% ×1 · 65% ×2 · 78% ×1 · 82% ×1 · 40% ×1)");
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { if ((draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length) { nb++; console.log(`  ★ ${w}`); } }
if (nb) throw new Error(`${nb} name-drop cấm trong draft`);
for (const w of ["SkinMind", "CommunityKG", "ReCAP", "ReSearch", "FLARE", "DRAGIN", "Search-o1"]) if (draft.includes(w)) throw new Error(`'${w}' không được named trong vùng`);
if ((draft.match(/IRCoT/g) || []).length !== 5) throw new Error("IRCoT vùng phải đúng 5 (mức skeleton)");
if ((draft.match(/MegaRAG/g) || []).length !== 1) throw new Error("MegaRAG vùng phải đúng 1");
if ((draft.match(/Talk2Doc/g) || []).length !== 1) throw new Error("Talk2Doc vùng phải đúng 1");
if ((draft.match(/scene-graph/g) || []).length !== 1) throw new Error("scene-graph vùng phải đúng 1");
if ((draft.match(/Section 7\.4/g) || []).length !== 1) throw new Error("'Section 7.4' vùng phải đúng 1 (crossref skeleton)");
if ((draft.match(/Section 7\.5/g) || []).length !== 0) throw new Error("'Section 7.5' vùng phải 0");
if ((draft.match(/robotics/g) || []).length !== 1) throw new Error("衜 'robotics' giữ đúng 1");
if ((draft.match(/physical environments/g) || []).length !== 1) throw new Error("衜 'physical environments' giữ đúng 1");
if (/SG2|embodied|[Ee]vidence-[Gg]overned/.test(draft)) throw new Error("衜 SG2/embodied/Evidence-Governed bị named");
if ((draft.match(/grounding/g) || []).length !== 1 || (draft.match(/grounded/g) || []).length !== 0 || (draft.match(/grounds/g) || []).length !== 3) throw new Error("衜 ground* sai mức skeleton (grounding 1 · grounded 0 · grounds 3)");
console.log("name-drop 0/32 + SkinMind/CommunityKG/ReCAP/ReSearch/FLARE/DRAGIN/Search-o1 0 + 衜 giữ mức (robotics 1 · physical environments 1 · scene-graph 1 · SG2/embodied/Evidence-Governed 0)");
let allSents = [];
for (const f of [curS78, curS79]) {
  for (const p of f.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
}
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
{
  const flatDraft = strip(draft);
  let missS = 0, lastIdx = -1;
  for (const s of allSents) {
    const at = flatDraft.indexOf(s);
    if (at < 0) { missS++; console.log("  ★ THIẾU CÂU SKELETON: " + s.slice(0, 90) + "..."); }
    else if (at < lastIdx) { missS++; console.log("  ★ SAI THỨ TỰ: " + s.slice(0, 60) + "..."); }
    else lastIdx = at;
  }
  if (missS) throw new Error(`${missS}/${allSents.length} câu skeleton thiếu/sai thứ tự`);
  console.log(`skeleton: ${allSents.length}/${allSents.length} câu đợt 2-4 nguyên văn + đúng thứ tự`);
}

// ── 2. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH7}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(rNums);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 143 — nguyên vẹn)`);
if (rNums.length !== 143) throw new Error("Refs phải nguyên vẹn 143 — thực " + rNums.length);
const cur = byKey[`body:${CH7}`];
if (!cur) throw new Error("body:ch7 không tồn tại");
// ── 3. Guard idempotent ──
if (cur.includes("What rides on the choice is reliability")) {
  console.log("ĐÃ MỞ RỘNG đợt 8 rồi (body chứa câu G1.1 'What rides on the choice is reliability') — thoát idempotent, không ghi lại");
  console.log(`body:ch7 hiện ${wc(cur)} từ — byte không đổi`);
  await db.$disconnect();
  process.exit(0);
}
const curW = wc(cur);
console.log(`body:ch7 hiện tại: ${curW} từ (kỳ vọng sau đợt 7 = 15.344)`);
if (curW !== 15344) throw new Error(`Body kỳ vọng 15.344 từ (post-đợt-7), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync(`${T}/c7-r7-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r7-backups/body-before-expand.md`, cur);
console.log("backup body cũ → c7-r7-backups/body-before-expand.md (15.344 từ — rollback: ghi lại file này nếu cần)");

// ── 5. Splice MỘT vùng (§7.8+§7.9 thay) ──
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";
const i78 = cur.indexOf(H78), i79b = cur.indexOf(H79), i710 = cur.indexOf(H710);
if (i78 < 0 || i79b < 0 || i710 < 0 || !(i78 < i79b && i79b < i710)) throw new Error("Không tìm thấy ranh giới §7.8/§7.9/§7.10 trong body");
const cur78 = cur.slice(i78, i79b).trimEnd(), cur79 = cur.slice(i79b, i710).trimEnd();
if (cur78 !== curS78.trimEnd()) throw new Error("§7.8 trong DB khác snapshot c7-r7-cur-s78.md — DB đã đổi từ lúc dump, dừng");
if (cur79 !== curS79.trimEnd()) throw new Error("§7.9 trong DB khác snapshot c7-r7-cur-s79.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i78);
const tail = cur.slice(i710);
const next = head + draft.trimEnd() + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice 1 vùng: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · vùng mới ${regionW} từ thay 885 · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm 4 đích +2.500-2.900)`);
if (nextW < 17800 || nextW > 18200) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 8 17.800-18.200`);
if (delta < 2500 || delta > 2900) throw new Error(`Delta +${delta} ngoài band cụm +2.500-2.900`);
const headsN = [...next.matchAll(/^## 7\.(\d+) /gm)].map((m) => +m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
{
  const a = cur.split("\n"), b = next.split("\n");
  let d = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  console.log(`diff backup↔body mới: ${d} dòng đổi — head/tail byte-identical đã xác`);
}
const nCites = citesOf(next);
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
{
  const first = {};
  for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in first)) first[t] = m.index;
  const order = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
  const want = Array.from({ length: 18 }, (_, i) => 126 + i).join(",");
  if (order.join(",") !== want) throw new Error("first-appearance [126]-[143] lệch monotonic: " + order.join(","));
  const idxN = [...next.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], i: m.index }));
  const secOf = (i) => { let s = 0; for (const h of idxN) if (h.i <= i) s = h.s; return s; };
  if (secOf(first[136]) !== 9) throw new Error("[136] first KHÔNG @§7.9");
  if (secOf(first[137]) !== 10 || secOf(first[138]) !== 10) throw new Error("[137]/[138] first KHÔNG @§7.10");
  for (const n of [139, 140, 141, 142, 143]) if (secOf(first[n]) !== 11) throw new Error(`[${n}] first KHÔNG @§7.11`);
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  if (!ordOK) throw new Error("Bất biến [129]-[135] @§7.6 tăng dần bị phá");
  console.log("first-appearance [126]→[143] monotonic + [136] @§7.9 + [137]/[138] @§7.10 + [139]-[143] @§7.11 + [129]-[135] @§7.6 OK");
}
{
  const g = (re) => (next.match(re) || []).length;
  const checks = [
    [/40-60%/g, 6, "'40-60'"], [/20-30%/g, 3, "'20-30'"], [/up to 30%/g, 1, "'up to 30'"], [/35%/g, 2, "'35'"],
    [/3-5 times/g, 2, "'3-5 times'"], [/20-60%/g, 1, "'20-60'"], [/40 to 60 percent/g, 1, "'40 to 60 percent'"],
    [/2-5%/g, 1, "'2-5'"], [/\$0\.10/g, 2, "'$0.10'"], [/\$1\.00/g, 1, "'$1.00'"], [/\$200,000-\$300,000/g, 1, "'$200-300K'"],
    [/28%|22%/g, 0, "STAR-RAG"], [/95%/g, 1, "'95'"], [/65%/g, 2, "'65'"], [/78%/g, 1, "'78'"], [/82%/g, 1, "'82'"], [/40%/g, 3, "'40'"],
  ];
  for (const [re, exp, name] of checks) if (g(re) !== exp) throw new Error(`claims-một-lần TOÀN BODY ${name}: ${g(re)} ≠ ${exp}`);
  console.log("claims-một-lần toàn body sau ghép: 17/17 OK (40-60% ×6 · 20-30% ×3 · up-to-30 ×1 · 35% ×2 · 3-5-times ×2 · 20-60% ×1 · 40-to-60-percent ×1 · 2-5% ×1 · $0.10 ×2 · $1.00 ×1 · $200-300K ×1 · 28/22% ×0 · 95% ×1 · 65% ×2 · 78% ×1 · 82% ×1 · 40% ×3)");
}
{
  let miss = 0, last = -1;
  const flatNext = strip(next);
  for (const s of allSents) { const at = flatNext.indexOf(s); if (at < 0 || at < last) miss++; else last = at; }
  if (miss) throw new Error(`Sau ghép thiếu/violate thứ tự ${miss} câu skeleton`);
}

// ── 6. Ghi DB ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } }, data: { contentMd: next } });
console.log("body:ch7 → ĐÃ GHI ĐỢT 8 (chỉ section body:ch7 — References/Appendix/head/tail không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const aW = wc(after.contentMd);
const aCites = citesOf(after.contentMd);
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt (trước: 671) / ${new Set(aCites).size} nguồn | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
const refs2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;
console.log(`refs nguyên vẹn: ${[...refs2.matchAll(/^\[(\d+)\]/gm)].length} mục (143) — đợt 8 không đụng`);
console.log("OK — chạy c7-r7-verify.mjs để verify đầy đủ 14 nhóm");
await db.$disconnect();
