// ĐỢT 6 CH7 (18/12/2026) — MỞ RỘNG CỤM 2 MID-CHAIN: §7.4 FLARE (b3) + §7.6 Search-o1 (b8) — core cụm 4.418.
// Khuôn c7-r4-finalize.mjs (guard idempotent + backup + verify sau ghi). Splice HAI VÙNG:
//   head (intro + §7.1–§7.3) + draft§7.4 + §7.5 (DB NGUYÊN VĂN — ownership b7, KHÔNG đụng) +
//   draft§7.6 + tail (§7.7–§7.12) — head/§7.5/tail BYTE-IDENTICAL.
// KHÔNG đụng đánh số (refs nguyên vẹn 143, 0 nguồn mới, 0 renumber) — trích thẳng pool đã map:
//   §7.4 {3, 12, 37} · §7.6 {16, 129, 130, 131, 132, 133, 134, 135} — CẤM [136]+ trong vùng
//   (first @§7.9+). Bất biến: [129]–[135] first @§7.6 đúng thứ tự tăng dần · chuỗi first-appearance
//   [126]→[143] monotonic toàn body. 32 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN + thứ tự.
// Claims-một-lần vùng: 40-60% ×1 §7.4 · "40 to 60 percent" ×1 · 2-5% ×1 · $200,000-$300,000 ×1 ·
//   $0.10 ×2 · $1.00 ×1 · 20-30%/3-5/35%/20-60% = 0. 衜 cụm 2 KHÔNG TIÊU (3 chủ đề: 0 từ khoá).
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

const draft = fs.readFileSync(`${T}/c7-r5-draft.md`, "utf-8");
const curS74 = fs.readFileSync(`${T}/c7-r5-cur-s74.md`, "utf-8").trimEnd();
const curS75 = fs.readFileSync(`${T}/c7-r5-cur-s75.md`, "utf-8").trimEnd();
const curS76 = fs.readFileSync(`${T}/c7-r5-cur-s76.md`, "utf-8").trimEnd();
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

// ── 1. Tách draft 2 vùng + pre-check ──
const i76d = draft.indexOf("## 7.6 Search-o1: Interrupting the Chain\n");
if (i76d < 0) throw new Error("Draft thiếu heading §7.6");
const draft74 = draft.slice(0, i76d).trimEnd();
const draft76 = draft.slice(i76d).trimEnd();
if (!draft74.startsWith("## 7.4 FLARE: Retrieval After Reasoning\n")) throw new Error("Draft phải mở đầu đúng heading §7.4");
const headsD = [...draft.matchAll(/^## (7\.\d+) (.+)$/gm)].map((m) => `${m[1]} ${m[2]}`);
if (JSON.stringify(headsD) !== JSON.stringify(["7.4 FLARE: Retrieval After Reasoning", "7.6 Search-o1: Interrupting the Chain"])) throw new Error("Draft phải có đúng 2 heading §7.4 + §7.6: " + headsD.join(" | "));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));

const EXP_POOL = { 74: [3, 12, 37], 76: [16, 129, 130, 131, 132, 133, 134, 135] };
const EXP_BAND = { 74: [2200, 2350], 76: [1900, 2000] };
const EXP_PARAS = { 74: 8, 76: 5 };
for (const [tag, txt] of [["§7.4", draft74], ["§7.6", draft76]]) {
  const key = tag === "§7.4" ? 74 : 76;
  const paras = txt.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  if (paras.length !== EXP_PARAS[key]) throw new Error(`${tag} phải có đúng ${EXP_PARAS[key]} khối (đoạn), thực ${paras.length}`);
  const c = citesOf(txt);
  const uniq = [...new Set(c)];
  const off = uniq.filter((n) => !EXP_POOL[key].includes(n));
  if (off.length) throw new Error(`${tag} trích ngoài pool cụm 2: ` + off.join(","));
  const hi = uniq.filter((n) => n >= 136);
  if (hi.length) throw new Error(`${tag} chứa bracket [136]+ (cấm trong vùng): ` + hi.join(","));
  const w = wc(txt);
  if (w < EXP_BAND[key][0] || w > EXP_BAND[key][1]) throw new Error(`${tag} ${w} từ ngoài band đích ${EXP_BAND[key][0]}–${EXP_BAND[key][1]}`);
  console.log(`${tag}: ${w} từ (band ${EXP_BAND[key][0]}–${EXP_BAND[key][1]}) · ${EXP_PARAS[key]} khối ${paras.map(wc).join("/")} · ${c.length} trích/${uniq.length} nguồn — pool OK`);
}
const regionW = wc(draft74) + wc(draft76);
if (regionW < 4100 || regionW > 4350) throw new Error(`Vùng mới ${regionW} từ ngoài band 4.100–4.350`);
// first-appearance [129]→[135] trong §7.6 draft: tăng dần
{
  const posOf = (txt, n) => { for (const m of txt.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) if (m[1].split(/, ?/).map(Number).includes(n)) return m.index; return -1; };
  let last = -1;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) {
    const p = posOf(draft76, n);
    if (p < 0 || p <= last) throw new Error(`first[${n}] @${p} vi phạm thứ tự tăng dần trong §7.6 draft`);
    last = p;
  }
  console.log("first-appearance giữ: [129]→[135] first @§7.6 draft đúng thứ tự tăng dần");
}

// claims-một-lần trong draft
const CLAIMS = [
  [/40-60%/g, 1, "40-60% (§7.4 ops)"],
  [/40 to 60 percent/g, 1, "40 to 60 percent (§7.4 resources — dạng chữ)"],
  [/2-5%/g, 1, "2-5% (§7.4)"],
  [/\$200,000-\$300,000/g, 1, "$200,000-$300,000"],
  [/\$0\.10/g, 2, "$0.10 (op + budget)"],
  [/\$1\.00/g, 1, "$1.00"],
  [/20-30%/g, 0, "20-30% (§7.1/§7.3/§7.5 sở hữu)"],
  [/3-5/g, 0, "3-5 (§7.1 sở hữu)"],
  [/35%/g, 0, "35% (§7.1)"],
  [/20-60%/g, 0, "20-60% (§7.1)"],
  [/28%|22%/g, 0, "STAR-RAG 28%/22% (ch2 — cấm)"],
  [/50-60%|90%|50-70%/g, 0, "ch3 §4.3 cấm"],
  [/token savings/gi, 0, "ch6 §6.1 cấm"],
];
for (const [re, exp, name] of CLAIMS) {
  const got = (draft.match(re) || []).length;
  if (got !== exp) throw new Error(`Claims-một-lần ${name}: ${got} ≠ ${exp}`);
}
console.log("claims-một-lần vùng: 13/13 OK (40-60% ×1 · 40-to-60-percent ×1 · 2-5% ×1 · $200-300K ×1 · $0.10 ×2 · $1.00 ×1 · 6 số chấm = 0)");

// 衜 dự trữ cụm 2: 0 từ khoá (b3[8] Time-Varying-Graph · b3[9] Hierarchical-Agentic · b8[2] world-model planning)
for (const w of ["time-varying", "Time-Varying", "risk-constrained", "operational graph", "hierarchical", "Hierarchical", "world model", "world-model", "repair"]) {
  if (new RegExp(w.replace(/-/g, "\\-"), "g").test(draft)) throw new Error(`衜 probe: '${w}' xuất hiện trong vùng — cơ chế dự trữ bị tiêu`);
}
console.log("衜 cụm 2 giữ nguyên (0 time-varying / 0 risk-constrained / 0 hierarchical / 0 world-model / 0 repair)");

// name-drop 32 tên cấm
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { if ((draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length) { nb++; console.log(`  ★ ${w}`); } }
if (nb) throw new Error(`${nb} name-drop cấm trong draft`);
for (const w of ["SkinMind", "CommunityKG", "ReCAP", "ReSearch"]) if (draft.includes(w)) throw new Error(`'${w}' không được named trong vùng`);
console.log("name-drop: 0/32 cấm · SkinMind/CommunityKG/ReCAP/ReSearch không named");

// ownership cặp FLARE b3/b7 trong §7.4 draft
if (/DRAGIN/.test(draft74)) throw new Error("§7.4 chứa 'DRAGIN' — §7.5 sở hữu");
if (/Forward-Looking/.test(draft74)) throw new Error("§7.4 chứa 'Forward-Looking' — §7.5 sở hữu");
if ((draft74.match(/token-level/g) || []).length !== 1) throw new Error("§7.4 'token-level' phải đúng 1 (liệt kê chỉ báo — sâu ở §7.5)");
if ((draft74.match(/Section 7\.5/g) || []).length !== 1) throw new Error("§7.4 tham chiếu ngắn 'Section 7.5' đúng 1");
console.log("ownership §7.4: 0 DRAGIN · 0 Forward-Looking · token-level đúng 1 · tham chiếu §7.5 đúng 1 — mảng so sánh + token-level thuộc §7.5");

// skeleton 32 câu nguyên văn + thứ tự (từ snapshot §7.4 + §7.6 hiện tại)
const curS = [curS74, curS76];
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
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 143 — nguyên vẹn đợt 6)`);
if (rNums.length !== 143) throw new Error("Refs phải nguyên vẹn 143 — thực " + rNums.length);

const cur = byKey[`body:${CH7}`];
if (!cur) throw new Error("body:ch7 không tồn tại");
// ── 3. Guard idempotent (TRƯỚC kiểm baseline — lần 2 phải thoát sạch) ──
if (cur.includes("The premise underneath is older than the split")) {
  console.log("ĐÃ MỞ RỘNG đợt 6 rồi (body chứa câu C1.1 mới 'The premise underneath is older than the split') — thoát idempotent, không ghi lại");
  console.log(`body:ch7 hiện ${wc(cur)} từ — byte không đổi`);
  await db.$disconnect();
  process.exit(0);
}
const curW = wc(cur);
console.log(`body:ch7 hiện tại: ${curW} từ (kỳ vọng sau đợt 5 = 9.558)`);
if (curW !== 9558) throw new Error(`Body kỳ vọng 9.558 từ (post-đợt-5), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync(`${T}/c7-r5-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r5-backups/body-before-expand.md`, cur);
console.log("backup body cũ → c7-r5-backups/body-before-expand.md (9.558 từ — rollback: ghi lại file này nếu cần)");

// ── 5. Splice HAI VÙNG (§7.4 thay · §7.5 nguyên văn · §7.6 thay) ──
const i74 = cur.indexOf("## 7.4 FLARE: Retrieval After Reasoning\n");
const i75 = cur.indexOf("## 7.5 DRAGIN: Self-Reflection Against Token Confidence\n");
const i76 = cur.indexOf("## 7.6 Search-o1: Interrupting the Chain\n");
const i77 = cur.indexOf("## 7.7 Adaptive Retrieval Depth\n");
if (i74 < 0 || i75 < 0 || i76 < 0 || i77 < 0 || !(i74 < i75 && i75 < i76 && i76 < i77)) throw new Error("Không tìm thấy ranh giới §7.4/§7.5/§7.6/§7.7 trong body");
const cur74 = cur.slice(i74, i75).trimEnd();
const cur75raw = cur.slice(i75, i76); // giữ nguyên cả \n\n cuối
const cur76 = cur.slice(i76, i77).trimEnd();
if (cur74 !== curS74) throw new Error("§7.4 trong DB khác snapshot c7-r5-cur-s74.md — DB đã đổi từ lúc dump, dừng");
if (cur75raw.trimEnd() !== curS75) throw new Error("§7.5 trong DB khác snapshot c7-r5-cur-s75.md — DB đã đổi, dừng");
if (cur76 !== curS76) throw new Error("§7.6 trong DB khác snapshot c7-r5-cur-s76.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i74);
const tail = cur.slice(i77);
const next = head + draft74 + "\n\n" + cur75raw + draft76 + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const midOK = next.slice(head.length + draft74.length + 2, head.length + draft74.length + 2 + cur75raw.length) === cur75raw;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice 2 vùng: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · §7.5 giữa ${cur75raw.length} chars ${midOK ? "OK" : "LỆCH!"} (nguyên văn) · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !midOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm 2 đích +3.000–3.400 · vùng mới ${regionW} từ thay 1.007)`);
if (nextW < 12550 || nextW > 12950) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 6 12.550–12.950`);
if (delta < 3000 || delta > 3400) throw new Error(`Delta +${delta} ngoài band cụm +3.000–3.400`);
// 12 mục còn nguyên
const headsN = [...next.matchAll(/^## 7\.(\d+) /gm)].map((m) => +m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
{
  const a = cur.split("\n"), b = next.split("\n");
  let d = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  console.log(`diff backup↔body mới: ${d} dòng đổi — head/§7.5/tail byte-identical đã xác ở trên`);
}
// trích + treo sau ghép
const nCites = citesOf(next);
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// first-appearance [126]–[143] monotonic toàn body + [129]–[135] @§7.6 đúng thứ tự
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
// claims-một-lần TOÀN BODY sau ghép (các mục khác giữ nguyên số lượt)
{
  const g = (re) => (next.match(re) || []).length;
  if (g(/40-60%/g) !== 6) throw new Error("'40-60%' toàn body phải 6 (5 claim + 1 ledger §7.12)");
  if (g(/20-30%/g) !== 3) throw new Error("'20-30%' toàn body phải 3 (§7.1 · §7.3 · §7.5)");
  if (g(/35%/g) !== 2) throw new Error("'35%' toàn body phải 2 (đều §7.1)");
  if (g(/3-5 times/g) !== 2) throw new Error("'3-5 times' toàn body phải 2 (§7.1 + §7.12)");
  if (g(/20-60%/g) !== 1) throw new Error("'20-60%' toàn body phải 1 (§7.1)");
  if (g(/40 to 60 percent/g) !== 1) throw new Error("'40 to 60 percent' toàn body phải 1 (§7.4)");
  if (g(/2-5%/g) !== 1) throw new Error("'2-5%' toàn body phải 1 (§7.4)");
  if (g(/\$200,000-\$300,000/g) !== 1) throw new Error("'$200,000-$300,000' toàn body phải 1 (§7.4)");
  if (g(/28%|22%/g) !== 0) throw new Error("STAR-RAG 28%/22% = 0");
  console.log("claims-một-lần toàn body sau ghép: 9/9 OK (40-60% ×6 · 20-30% ×3 · 35% ×2 · 3-5 ×2 · 20-60% ×1 · 40-to-60-percent ×1 · 2-5% ×1 · $200-300K ×1 · 28/22% ×0)");
}
// skeleton sau ghép
{
  let miss = 0, last = -1;
  const flatNext = strip(next);
  for (const s of allSents) { const at = flatNext.indexOf(s); if (at < 0 || at < last) miss++; else last = at; }
  if (miss) throw new Error(`Sau ghép thiếu/violate thứ tự ${miss} câu skeleton`);
}

// ── 6. Ghi DB ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } }, data: { contentMd: next } });
console.log("body:ch7 → ĐÃ GHI ĐỢT 6 (chỉ section body:ch7 — References/Appendix/§7.5/intro/§7.7-§7.12 không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const aW = wc(after.contentMd);
const aCites = citesOf(after.contentMd);
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt (trước: 459) / ${new Set(aCites).size} nguồn | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
const refs2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;
console.log(`refs nguyên vẹn: ${[...refs2.matchAll(/^\[(\d+)\]/gm)].length} mục (143) — đợt 6 không đụng`);
console.log("OK — chạy c7-r5-verify.mjs để verify đầy đủ 14 nhóm");
await db.$disconnect();
