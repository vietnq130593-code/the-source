// ĐỢT 7 CH7 (18/12/2026) — MỞ RỘNG CỤM 3 DRAGIN: §7.5 (b7) — bài lớn nhất chương, core 3.403, đợt riêng.
// Khuôn c7-r5-finalize.mjs (guard idempotent + backup + verify sau ghi) thu về MỘT VÙNG splice:
//   head (intro + §7.1–§7.4) + draft§7.5 + tail (§7.6–§7.12) — head/tail BYTE-IDENTICAL.
// KHÔNG đụng đánh số (refs nguyên vẹn 143, 0 nguồn mới, 0 renumber) — trích thẳng pool đã map:
//   §7.5 {3, 5, 12, 13, 15, 28} — CẤM mọi bracket khác (đặc biệt [126]+: [129]–[135] first @§7.6
//   SAU vùng, [136]+ first @§7.9+). Bất biến: chuỗi first-appearance [126]→[143] monotonic toàn body.
//   27 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN + thứ tự. Claims-một-lần vùng: 40-60% ×1 · 20-30% ×1 ·
//   up to 30% ×1 · 2-5%/$0.10/$1.00/$200-300K/40-to-60-percent = 0 (§7.4 sở hữu) · 衜 cụm 3 giữ
//   mức câu (mKG-RAG 0 · fairness-aware 1 · manipulation 1 · bias amplification 1 · multimodal 1).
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

const draft = fs.readFileSync(`${T}/c7-r6-draft.md`, "utf-8");
const curS75 = fs.readFileSync(`${T}/c7-r6-cur-s75.md`, "utf-8").trimEnd();
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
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
if (!draft.startsWith("## 7.5 DRAGIN: Self-Reflection Against Token Confidence\n")) throw new Error("Draft phải mở đầu đúng heading §7.5");
if (draft.includes("## 7.5 DRAGIN") === false || [...draft.matchAll(/^## /gm)].length !== 1) throw new Error("Draft phải có đúng 1 heading §7.5");
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));

const draft75 = draft.trimEnd();
const EXP_POOL = [3, 5, 12, 13, 15, 28];
const paras = draft75.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
if (paras.length !== 6) throw new Error(`§7.5 phải có đúng 6 khối (D1.1–D1.6), thực ${paras.length}`);
{
  const c = citesOf(draft75);
  const uniq = [...new Set(c)];
  const off = uniq.filter((n) => !EXP_POOL.includes(n));
  if (off.length) throw new Error("§7.5 trích ngoài pool cụm 3: " + off.join(","));
  const hi = uniq.filter((n) => n >= 126);
  if (hi.length) throw new Error("§7.5 chứa bracket [126]+ (cấm trong vùng): " + hi.join(","));
  const w = wc(draft75);
  if (w < 3100 || w > 3300) throw new Error(`§7.5 ${w} từ ngoài band CỨNG 3.100–3.300`);
  const lim = [465, 604];
  for (const p of paras) if (wc(p) < lim[0] || wc(p) > lim[1]) throw new Error(`Khối ${wc(p)} từ ngoài ±10% ước 517–549 (${lim[0]}–${lim[1]})`);
  console.log(`§7.5: ${w} từ (band CỨNG 3.100–3.300) · 6 khối ${paras.map(wc).join("/")} · ${c.length} trích/${uniq.length} nguồn — pool OK · per-block ±10% OK`);
}
const delta = wc(draft75) - 760;
if (delta < 2500 || delta > 2800) throw new Error(`Delta cụm +${delta} ngoài band +2.500–2.800`);
console.log(`delta cụm: +${delta} (band +2.500–2.800) · body sau: ${12060 + wc(draft75)} (band kiểm 15.300–15.400)`);

// claims-một-lần trong draft (vùng §7.5)
const CLAIMS = [
  [/40-60%/g, 1, "40-60% (DRAGIN gen-time §7.5)"],
  [/20-30%/g, 1, "20-30% (FLARE gen-time §7.5)"],
  [/up to 30%/g, 1, "up to 30% (hybrid §7.5)"],
  [/30%/g, 2, "30% tổng (trong 20-30% + up to 30%)"],
  [/2-5%/g, 0, "2-5% (§7.4 sở hữu)"],
  [/40 to 60 percent/g, 0, "40 to 60 percent (§7.4)"],
  [/\$0\.10/g, 0, "$0.10 (§7.4)"],
  [/\$1\.00/g, 0, "$1.00 (§7.4)"],
  [/\$200,000-\$300,000/g, 0, "$200,000-$300,000 (§7.4)"],
  [/35%/g, 0, "35% (§7.1)"],
  [/3-5/g, 0, "3-5 (§7.1)"],
  [/20-60%/g, 0, "20-60% (§7.1)"],
  [/28%|22%/g, 0, "STAR-RAG 28%/22% (ch2 — cấm)"],
  [/50-60%|90%|50-70%/g, 0, "ch3 §4.3 cấm"],
  [/token savings/gi, 0, "ch6 §6.1 cấm"],
];
for (const [re, exp, name] of CLAIMS) {
  const got = (draft75.match(re) || []).length;
  if (got !== exp) throw new Error(`Claims-một-lần ${name}: ${got} ≠ ${exp}`);
}
console.log("claims-một-lần vùng: 15/15 OK (40-60% ×1 · 20-30% ×1 · up-to-30% ×1 · 30% ×2 · 12 số khác = 0)");

// 衜 dự trữ cụm 3: giữ mức câu (KHÔNG tiêu — chờ đợt 11b)
{
  const keep = [["mKG-RAG", 0], ["fairness-aware", 1], ["information manipulation", 1], ["bias amplification", 1], ["multimodal", 1], ["temporal and causal", 1]];
  for (const [w, exp] of keep) {
    const got = (draft75.match(new RegExp(w.replace(/-/g, "\\-"), "g")) || []).length;
    if (got !== exp) throw new Error(`衜 '${w}': ${got} ≠ giữ ${exp}`);
  }
  console.log("衜 cụm 3 giữ mức câu (0 mKG-RAG · fairness-aware 1 · manipulation 1 · bias 1 · multimodal 1 · temporal-causal 1)");
}

// name-drop 32 tên cấm + SkinMind/CommunityKG/ReCAP/ReSearch
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { if ((draft75.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length) { nb++; console.log(`  ★ ${w}`); } }
if (nb) throw new Error(`${nb} name-drop cấm trong draft`);
for (const w of ["SkinMind", "CommunityKG", "ReCAP", "ReSearch", "IRCoT", "Search-o1"]) if (draft75.includes(w)) throw new Error(`'${w}' không được named trong vùng §7.5`);
console.log("name-drop: 0/32 cấm · SkinMind/CommunityKG/ReCAP/ReSearch/IRCoT/Search-o1 không named trong vùng");

// skeleton 27 câu nguyên văn + thứ tự (từ snapshot §7.5 hiện tại)
{
  let allSents = [];
  for (const p of curS75.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
  allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
  const flatDraft = strip(draft75);
  let missS = 0, lastIdx = -1;
  for (const s of allSents) {
    const at = flatDraft.indexOf(s);
    if (at < 0) { missS++; console.log("  ★ THIẾU CÂU SKELETON: " + s.slice(0, 90) + "..."); }
    else if (at < lastIdx) { missS++; console.log("  ★ SAI THỨ TỰ: " + s.slice(0, 60) + "..."); }
    else lastIdx = at;
  }
  if (missS) throw new Error(`${missS}/${allSents.length} câu skeleton thiếu/sai thứ tự — cấm mất nội dung đợt 2–4`);
  console.log(`skeleton: ${allSents.length}/${allSents.length} câu đợt 2–4 nguyên văn + đúng thứ tự`);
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
// ── 3. Guard idempotent (TRƯỚC kiểm baseline — lần 2 thoát sạch) ──
if (cur.includes("The question the older architectures never asked is when")) {
  console.log("ĐÃ MỞ RỘNG đợt 7 rồi (body chứa câu D1.1 mới 'The question the older architectures never asked is when') — thoát idempotent, không ghi lại");
  console.log(`body:ch7 hiện ${wc(cur)} từ — byte không đổi`);
  await db.$disconnect();
  process.exit(0);
}
const curW = wc(cur);
console.log(`body:ch7 hiện tại: ${curW} từ (kỳ vọng sau đợt 6 = 12.820)`);
if (curW !== 12820) throw new Error(`Body kỳ vọng 12.820 từ (post-đợt-6), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync(`${T}/c7-r6-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r6-backups/body-before-expand.md`, cur);
console.log("backup body cũ → c7-r6-backups/body-before-expand.md (12.820 từ — rollback: ghi lại file này nếu cần)");

// ── 5. Splice MỘT VÙNG (§7.5 thay; head + tail nguyên văn) ──
const h75 = "## 7.5 DRAGIN: Self-Reflection Against Token Confidence\n";
const h76 = "## 7.6 Search-o1: Interrupting the Chain\n";
const i75 = cur.indexOf(h75);
const i76 = cur.indexOf(h76);
if (i75 < 0 || i76 < 0 || !(i75 < i76)) throw new Error("Không tìm thấy ranh giới §7.5/§7.6 trong body");
const cur75 = cur.slice(i75, i76).trimEnd();
if (cur75 !== curS75) throw new Error("§7.5 trong DB khác snapshot c7-r6-cur-s75.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i75);
const tail = cur.slice(i76);
const next = head + draft75 + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice 1 vùng: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · §7.5 mới ${wc(draft75)} từ thay ${wc(cur75)} · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
console.log(`body sau ghép: ${nextW} từ (+${nextW - curW} — cụm 3 đích +2.500–2.800 · vùng mới ${wc(draft75)} từ thay 760)`);
if (nextW < 15300 || nextW > 15400) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 7 15.300–15.400`);
if (nextW - curW < 2500 || nextW - curW > 2800) throw new Error(`Delta +${nextW - curW} ngoài band cụm +2.500–2.800`);
// 12 mục còn nguyên
const headsN = [...next.matchAll(/^## 7\.(\d+) /gm)].map((m) => +m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
{
  const a = cur.split("\n"), b = next.split("\n");
  let d = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  console.log(`diff backup↔body mới: ${d} dòng đổi — head/tail byte-identical đã xác ở trên`);
}
// trích + treo sau ghép
const nCites = citesOf(next);
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// first-appearance [126]–[143] monotonic toàn body + [129]–[135] @§7.6 + [136]+ giữ mục
{
  const first = {};
  for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in first)) first[t] = m.index;
  const order = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
  const want = Array.from({ length: 18 }, (_, i) => 126 + i).join(",");
  if (order.join(",") !== want) throw new Error("first-appearance [126]-[143] lệch monotonic: " + order.join(","));
  const idxN = [...next.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], i: m.index }));
  const secOf = (i) => { let s = 0; for (const h of idxN) if (h.i <= i) s = h.s; return s; };
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  for (const n of [136, 137, 138, 139, 140, 141, 142, 143]) if (secOf(first[n]) < 7) ordOK = false;
  if (!ordOK) throw new Error("Bất biến first-appearance §7.6/§7.9+ bị phá");
  console.log("first-appearance [126]→[143] monotonic + [129]-[135] first @§7.6 tăng dần + [136]+ giữ mục ≥§7.9 OK");
}
// claims-một-lần TOÀN BODY sau ghép (các mục khác giữ nguyên số lượt đợt 6)
{
  const g = (re) => (next.match(re) || []).length;
  if (g(/40-60%/g) !== 6) throw new Error("'40-60%' toàn body phải 6 (5 claim + 1 ledger §7.12)");
  if (g(/20-30%/g) !== 3) throw new Error("'20-30%' toàn body phải 3 (§7.1 · §7.3 · §7.5)");
  if (g(/up to 30%/g) !== 1) throw new Error("'up to 30%' toàn body phải 1 (§7.5 hybrid)");
  if (g(/35%/g) !== 2) throw new Error("'35%' toàn body phải 2 (đều §7.1)");
  if (g(/3-5 times/g) !== 2) throw new Error("'3-5 times' toàn body phải 2 (§7.1 + §7.12)");
  if (g(/20-60%/g) !== 1) throw new Error("'20-60%' toàn body phải 1 (§7.1)");
  if (g(/40 to 60 percent/g) !== 1) throw new Error("'40 to 60 percent' toàn body phải 1 (§7.4)");
  if (g(/2-5%/g) !== 1) throw new Error("'2-5%' toàn body phải 1 (§7.4)");
  if (g(/\$200,000-\$300,000/g) !== 1) throw new Error("'$200,000-$300,000' toàn body phải 1 (§7.4)");
  if (g(/28%|22%/g) !== 0) throw new Error("STAR-RAG 28%/22% = 0");
  console.log("claims-một-lần toàn body sau ghép: 10/10 OK (40-60% ×6 · 20-30% ×3 · up-to-30% ×1 · 35% ×2 · 3-5-times ×2 · 20-60% ×1 · 40-to-60-percent ×1 · 2-5% ×1 · $200-300K ×1 · 28/22% ×0)");
}
// skeleton sau ghép
{
  let allSents = [];
  for (const p of curS75.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
  allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
  let miss = 0, last = -1;
  const flatNext = strip(next);
  for (const s of allSents) { const at = flatNext.indexOf(s); if (at < 0 || at < last) miss++; else last = at; }
  if (miss) throw new Error(`Sau ghép thiếu/violate thứ tự ${miss} câu skeleton`);
}

// ── 6. Ghi DB ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } }, data: { contentMd: next } });
console.log("body:ch7 → ĐÃ GHI ĐỢT 7 (chỉ section body:ch7 — References/Appendix/head/tail không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const aW = wc(after.contentMd);
const aCites = citesOf(after.contentMd);
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt (trước: 563) / ${new Set(aCites).size} nguồn | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
const refs2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;
console.log(`refs nguyên vẹn: ${[...refs2.matchAll(/^\[(\d+)\]/gm)].length} mục (143) — đợt 7 không đụng`);
console.log("OK — chạy c7-r6-verify.mjs để verify đầy đủ 14 nhóm");
await db.$disconnect();
