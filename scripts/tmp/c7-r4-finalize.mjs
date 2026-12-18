// ĐỢT 5 CH7 (18/12/2026) — MỞ RỘNG CỤM 1 ROUTING: §7.1 (b2) + §7.2 (b5) + §7.3 (b6) — core cụm 4.602.
// Khuôn c6-r4-finalize.mjs (guard idempotent + backup + verify sau ghi). Splice MỘT VÙNG:
// head (intro trước §7.1) + tail (§7.4→cuối) BYTE-IDENTICAL; vùng thay = §7.1→trước §7.4.
// KHÔNG đụng đánh số (refs nguyên vẹn 143, 0 nguồn mới, 0 renumber) — trích thẳng pool đã map:
//   §7.1 {3,5,8,14,18,22,29,37,41,44,65,97,126} · §7.2 {3,20,23,24,39,83,95,127,128}
//   §7.3 {4,5,6,13,15,18,28,40,75,115} — CẤM [129]+ trong vùng (first @§7.6+).
// Bất biến: [126] first §7.1 · [127] first §7.2 · [128] first §7.2 SAU [127] · chuỗi
// first-appearance [126]→[143] monotonic. 36 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN + thứ tự.
// Claims-một-lần vùng: 40-60% ×1 §7.1 · 20-30% ×1 §7.1 + ×1 §7.3 · 35% ×2 §7.1 ·
// up to 40% ×1 · 3-5 ×1 · 20-60% ×1 · K=1, 3, 5, and 10 ×1 · 10,000+ ×1 · 28%/22% = 0.
// 衜 cụm 1 KHÔNG TIÊU: tutoring multi-LLM orchestration (b2[11]) / IoT compliance workflow
// (b2[5]) / RL self-learning cơ chế (b5[3]) — giữ mức câu, 0 từ cơ chế (orchestration/
// reinforcement/Incentivizing = 0 trong vùng).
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

const draft = fs.readFileSync(`${T}/c7-r4-draft.md`, "utf-8");
const curS = ["c7-r4-cur-s71.md", "c7-r4-cur-s72.md", "c7-r4-cur-s73.md"].map((f) => fs.readFileSync(`${T}/${f}`, "utf-8").trimEnd());
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

// ── 1. Pre-check draft ──
const headsD = [...draft.matchAll(/^## (7\.\d+) (.+)$/gm)].map((m) => `${m[1]} ${m[2]}`);
const EXP_HEADS = [
  "7.1 Question Complexity Routing: The First Cut",
  "7.2 Self-Route: Pricing Retrieval Against Long Context",
  "7.3 StructRAG: Routing by Data Structure",
];
if (JSON.stringify(headsD) !== JSON.stringify(EXP_HEADS)) throw new Error("Draft phải có đúng 3 heading đúng tên + thứ tự: " + headsD.join(" | "));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));

const secTxt = [];
for (let i = 0; i < 3; i++) secTxt[i] = draft.slice(draft.indexOf(`## ${EXP_HEADS[i]}`), i < 2 ? draft.indexOf(`## ${EXP_HEADS[i + 1]}`) : draft.length).trimEnd();
const EXP_POOL = [
  [3, 5, 8, 14, 18, 22, 29, 37, 41, 44, 65, 97, 126],
  [3, 20, 23, 24, 39, 83, 95, 127, 128],
  [4, 5, 6, 13, 15, 18, 28, 40, 75, 115],
];
const EXP_BAND = [[1800, 1900], [1100, 1200], [1400, 1500]];
const EXP_PARAS = [9, 5, 6];
const parasD = [];
for (let i = 0; i < 3; i++) {
  const paras = secTxt[i].split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  parasD.push(paras);
  const c = citesOf(secTxt[i]);
  const uniq = [...new Set(c)];
  const off = uniq.filter((n) => !EXP_POOL[i].includes(n));
  if (off.length) throw new Error(`§7.${i + 1} trích ngoài pool cụm 1: ` + off.join(","));
  const hi = uniq.filter((n) => n >= 129);
  if (hi.length) throw new Error(`§7.${i + 1} chứa bracket [129]+ (cấm trong vùng): ` + hi.join(","));
  if (paras.length !== EXP_PARAS[i]) throw new Error(`§7.${i + 1} phải có đúng ${EXP_PARAS[i]} khối (đoạn), thực ${paras.length}`);
  const w = wc(secTxt[i]);
  if (w < EXP_BAND[i][0] || w > EXP_BAND[i][1]) throw new Error(`§7.${i + 1} ${w} từ ngoài band đích ${EXP_BAND[i][0]}–${EXP_BAND[i][1]}`);
  console.log(`§7.${i + 1}: ${w} từ (band ${EXP_BAND[i][0]}–${EXP_BAND[i][1]}) · ${EXP_PARAS[i]} khối ${paras.map(wc).join("/")} · ${c.length} trích/${uniq.length} nguồn — pool OK`);
}
const regionW = secTxt.reduce((a, s) => a + wc(s), 0);
if (regionW < 4300 || regionW > 4600) throw new Error(`Vùng mới ${regionW} từ ngoài band 4.300–4.600`);

// first [127] < [128] trong §7.2 draft
const posOf = (txt, n) => { for (const m of txt.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) if (m[1].split(/, ?/).map(Number).includes(n)) return m.index; return -1; };
const f127 = posOf(secTxt[1], 127), f128 = posOf(secTxt[1], 128);
if (f127 < 0 || f128 < 0 || f127 >= f128) throw new Error(`Bất biến first-appearance: [127]@${f127} phải TRƯỚC [128]@${f128} trong §7.2`);
if (posOf(secTxt[0], 126) < 0) throw new Error("[126] phải có trong §7.1 (first-appearance giữ)");
console.log(`first-appearance giữ: [126] §7.1 · [127]@${f127} < [128]@${f128} §7.2 OK`);

// claims-một-lần trong draft
const CLAIMS = [
  [/40-60%/g, 1, "40-60% (§7.1 latency)"],
  [/20-30%/g, 2, "20-30% (1×§7.1 single-hop + 1×§7.3 margins)"],
  [/35%/g, 2, "35% (enterprise + IoT)"],
  [/up to 40%/g, 1, "up to 40% (CobbleAI)"],
  [/3-5/g, 1, "3-5 (multi-hop error)"],
  [/20-60%/g, 1, "20-60% (savings band)"],
  [/K=1, 3, 5, and 10/g, 1, "K=1, 3, 5, and 10"],
  [/10,000\+/g, 1, "10,000+ benchmark"],
  [/28%|22%/g, 0, "STAR-RAG 28%/22% (ch2 — cấm)"],
  [/L×L/g, 1, "L×L (chỉ skeleton B1.2)"],
];
for (const [re, exp, name] of CLAIMS) {
  const got = (draft.match(re) || []).length;
  if (got !== exp) throw new Error(`Claims-một-lần ${name}: ${got} ≠ ${exp}`);
}
console.log("claims-một-lần vùng: 10/10 OK (40-60% ×1 · 20-30% ×2 · 35% ×2 · up-to-40% ×1 · 3-5 ×1 · 20-60% ×1 · K ×1 · 10,000+ ×1 · 28%/22% ×0 · L×L ×1)");

// 衜 dự trữ: 0 từ cơ chế
for (const w of ["orchestration", "reinforcement", "Incentivizing", "multi-LLM", "certificate", "compliance workflow"]) {
  if (new RegExp(w.replace(/-/g, "\\-"), "i").test(draft)) throw new Error(`衜 probe: '${w}' xuất hiện trong vùng — cơ chế dự trữ bị tiêu`);
}
console.log("衜 cụm 1 giữ nguyên (0 orchestration / 0 reinforcement / 0 workflow-mechanism)");

// name-drop 32 tên cấm + SkinMind/CommunityKG/ReCAP không named
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { if ((draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length) { nb++; console.log(`  ★ ${w}`); } }
if (nb) throw new Error(`${nb} name-drop cấm trong draft`);
for (const w of ["SkinMind", "CommunityKG", "ReCAP"]) if (draft.includes(w)) throw new Error(`'${w}' không được named trong vùng`);
console.log("name-drop: 0/32 cấm · SkinMind/CommunityKG/ReCAP không named");

// skeleton 36 câu nguyên văn + thứ tự
const flatDraft = strip(draft);
let allSents = [];
for (const f of curS) {
  const ps = f.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  for (const p of ps) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
}
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
let missS = 0, lastIdx = -1;
for (const s of allSents) {
  const at = flatDraft.indexOf(s);
  if (at < 0) { missS++; console.log("  ★ THIẾU CÂU SKELETON: " + s.slice(0, 90) + "..."); }
  else if (at < lastIdx) { missS++; console.log("  ★ SAI THỨ TỰ: " + s.slice(0, 60) + "..."); }
  else lastIdx = at;
}
if (missS) throw new Error(`${missS}/${allSents.length} câu skeleton thiếu/sai thứ tự — cấm mất nội dung đợt 2–4`);
console.log(`skeleton: ${allSents.length}/${allSents.length} câu đợt 2–4 nguyên văn + đúng thứ tự`);

// ── 2. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH7}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(rNums);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 143 — nguyên vẹn đợt 5)`);
if (rNums.length !== 143) throw new Error("Refs phải nguyên vẹn 143 — thực " + rNums.length);

const cur = byKey[`body:${CH7}`];
if (!cur) throw new Error("body:ch7 không tồn tại");
// ── 3. Guard idempotent (TRƯỚC kiểm baseline — lần 2 phải thoát sạch) ──
if (cur.includes("The cost-quality dilemma is the field's inherited tension")) {
  console.log("ĐÃ MỞ RỘNG đợt 5 rồi (body chứa câu B1.1 mới 'The cost-quality dilemma is the field's inherited tension') — thoát idempotent, không ghi lại");
  console.log(`body:ch7 hiện ${wc(cur)} từ — byte không đổi`);
  await db.$disconnect();
  process.exit(0);
}
const curW = wc(cur);
console.log(`body:ch7 hiện tại: ${curW} từ (kỳ vọng sau đợt 4 = 6.424)`);
if (curW !== 6424) throw new Error(`Body kỳ vọng 6.424 từ (post-đợt-4), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync(`${T}/c7-r4-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r4-backups/body-before-expand.md`, cur);
console.log("backup body cũ → c7-r4-backups/body-before-expand.md (6.424 từ — rollback: ghi lại file này nếu cần)");

// ── 5. Splice MỘT vùng (§7.1→trước §7.4) ──
const i71 = cur.indexOf("## 7.1 Question Complexity Routing: The First Cut\n");
const i74 = cur.indexOf("## 7.4 FLARE: Retrieval After Reasoning\n");
if (i71 < 0 || i74 < 0 || i71 >= i74) throw new Error("Không tìm thấy ranh giới §7.1/§7.4 trong body");
const curRegion = cur.slice(i71, i74);
const curSecs = [];
{
  const i72 = cur.indexOf("## 7.2 Self-Route: Pricing Retrieval Against Long Context\n");
  const i73 = cur.indexOf("## 7.3 StructRAG: Routing by Data Structure\n");
  if (i72 < 0 || i73 < 0 || !(i71 < i72 && i72 < i73 && i73 < i74)) throw new Error("Ranh giới §7.2/§7.3 sai");
  curSecs.push(cur.slice(i71, i72).trimEnd(), cur.slice(i72, i73).trimEnd(), cur.slice(i73, i74).trimEnd());
}
for (let i = 0; i < 3; i++) if (curSecs[i] !== curS[i]) throw new Error(`§7.${i + 1} trong DB khác snapshot c7-r4-cur-s7${i + 1}.md — DB đã đổi từ lúc dump, dừng`);
const head = cur.slice(0, i71);
const tail = cur.slice(i74);
const next = head + draft.trimEnd() + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice 1 vùng: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm 1 đích +3.000–3.400 · vùng mới ${regionW} từ thay 1.237)`);
if (nextW < 9400 || nextW > 9800) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 5 9.400–9.800`);
if (delta < 3000 || delta > 3400) throw new Error(`Delta +${delta} ngoài band cụm +3.000–3.400`);
// 12 mục còn nguyên + diff dòng chỉ trong vùng
const headsN = [...next.matchAll(/^## 7\.(\d+) /gm)].map((m) => +m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
{
  const a = cur.split("\n"), b = next.split("\n");
  let d = 0, outRegion = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  // mọi dòng đổi phải nằm giữa §7.1 và §7.4: kiểm tra qua slice so head/tail đã byte-khớp ở trên
  console.log(`diff backup↔body mới: ${d} dòng đổi (vùng §7.1–§7.3) — head/tail byte-identical đã xác`);
}
// trích + treo sau ghép
const nCites = citesOf(next);
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// first-appearance [126]–[143] monotonic toàn body + [126]@§7.1, [127]<[128]@§7.2
{
  const first = {};
  for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in first)) first[t] = m.index;
  const order = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
  const want = Array.from({ length: 18 }, (_, i) => 126 + i).join(",");
  if (order.join(",") !== want) throw new Error("first-appearance [126]-[143] lệch monotonic: " + order.join(","));
  const i72n = next.indexOf("## 7.2 Self-Route: Pricing Retrieval Against Long Context\n");
  if (!(first[126] < i72n)) throw new Error("[126] first phải trong §7.1");
  if (!(first[127] >= i72n && first[128] > first[127])) throw new Error("[127] trước [128] trong §7.2 bị phá");
  console.log("first-appearance [126]→[143] monotonic + [126]@§7.1 + [127]<[128]@§7.2 OK");
}
// claims-một-lần TOÀN BODY sau ghép (các mục khác giữ nguyên số lượt)
{
  const g = (re) => (next.match(re) || []).length;
  if (g(/40-60%/g) !== 6) throw new Error("'40-60%' toàn body phải 6 (5 claim + 1 ledger §7.12)");
  if (g(/20-30%/g) !== 3) throw new Error("'20-30%' toàn body phải 3 (§7.1 · §7.3 · §7.5)");
  if (g(/35%/g) !== 2) throw new Error("'35%' toàn body phải 2 (đều §7.1)");
  if (g(/3-5 times/g) !== 2) throw new Error("'3-5 times' toàn body phải 2 (§7.1 + §7.12)");
  if (g(/20-60%/g) !== 1) throw new Error("'20-60%' toàn body phải 1 (§7.1)");
  if (g(/K=1, 3, 5, and 10/g) !== 1) throw new Error("'K=1, 3, 5, and 10' phải 1 (§7.3)");
  if (g(/10,000\+/g) !== 1) throw new Error("'10,000+' phải 1 (§7.3)");
  if (g(/28%|22%/g) !== 0) throw new Error("STAR-RAG 28%/22% = 0");
  console.log("claims-một-lần toàn body sau ghép: 8/8 OK (40-60% ×6 · 20-30% ×3 · 35% ×2 · 3-5 ×2 · 20-60% ×1 · K ×1 · 10,000+ ×1 · 28/22% ×0)");
}
// skeleton sau ghép
{
  let miss = 0, last = -1;
  const flatNext = strip(next);
  for (const s of allSents) { const at = flatNext.indexOf(s); if (at < 0 || at < last) miss++; else last = at; }
  if (miss) throw new Error(`Sau ghép thiếu/violate thứ tự ${miss} câu skeleton`);
}
// 衜 + name-drop sau ghép (vùng mới là phần chênh — head/tail đã giữ nguyên nên chỉ cần draft-level đã pass)

// ── 6. Ghi DB ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } }, data: { contentMd: next } });
console.log("body:ch7 → ĐÃ GHI ĐỢT 5 (chỉ section body:ch7 — References/Appendix/intro/§7.4-§7.12 không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const aW = wc(after.contentMd);
const aCites = citesOf(after.contentMd);
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt (trước: 336) / ${new Set(aCites).size} nguồn | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
// refs/appendix không đụng
const refs2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;
console.log(`refs nguyên vẹn: ${[...refs2.matchAll(/^\[(\d+)\]/gm)].length} mục (143) — đợt 5 không đụng`);
console.log("OK — chạy c7-r4-verify.mjs để verify đầy đủ 14 nhóm");
await db.$disconnect();
