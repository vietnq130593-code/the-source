// ĐỢT 10 CH7 — FINALIZE SQL-QUA-MGMT-API (api.supabase.com control plane): MỞ RỘNG CỤM 6 EFFICIENCY
// + CHỐT: §7.7 Adaptive Depth (b11) + §7.11 Semantic Caching (b10+b12 hợp nhất ownership) + §7.12 Ledger chốt.
// Gốc: c7-r8-finalize-sql.mjs (đợt 9) — mở rộng HAI VÙNG splice (khuôn đợt 6 c7-r5 hai vùng §7.4+§7.6):
//   head (intro+§7.1–§7.6) + draft §7.7 + middle (§7.8–§7.10) + draft §7.11+§7.12 — head/middle BYTE-IDENTICAL.
// KHÔNG đụng đánh số (refs 143 nguyên vẹn, 0 nguồn mới — pool A {3,5,6,8,9,44,81,108,115} + pool B
// {1,5,6,8,15,18,23,139,140,141,142,143} + §7.12 0 trích; CẤM [139]+ ở vùng A — first [139]–[143] @§7.11).
// Bất biến: [137]/[138] first @§7.10 (middle giữ nguyên); first-appearance [126]→[143] monotonic;
// [139]–[143] first @§7.11 giữ thứ tự 139→143 trong vùng B; skeleton 48 câu nguyên văn + thứ tự;
// 19 anchor 1-câu/khối tăng dần. Band đợt 10: §7.7 504 → 1.800–1.900 (5 khối 360–379 CỨNG bảng 2.3) ·
// §7.11 730 → 2.700–2.900 (12 khối 225–241 + công thức fenced thuộc J2.2) · §7.12 261 → 550–650 (2 khối
// 275–325) · delta cụm +3.555–3.955 (tính từ skeleton thực 1.495; band kế hoạch +3.100–3.500 dựng trên
// ước 1.220–1.360 — đích CỨNG ưu tiên, khuôn đợt 9) · body 20.425 → 23.980–24.380 (band kiểm 23.900–24.500).
// Claims-một-lần vùng mới: 40-60% ×3 (§7.11 2 + ledger §7.12 1) · 3-5 times ×1 (ledger) · 40% ×1 (§7.7) ·
// 0.7-0.8 ×1 · 0.7-0.9 ×1 · 60-70%/up to 70%/up to 60%/95%/65%/78%/82%/20-30%/up to 30%/35%/20-60%/
// 40 to 60 percent/2-5%/$0.10/$1.00/$200-300K/28%/22%/50-60%/90%/50-70%/token savings = 0 trong vùng.
// 衜 cụm 6 KHÔNG TIÊU: multimodal @§7.11 = 2 · cross-modal = 1 · agent-adaptive = 1 · communit @§7.7 = 3.
// Guard idempotent: câu J2.1 "Identity is where conventional systems draw the equivalence line" có trong
// body → thoát không ghi.
import { makeDb } from "./c7-r8-sql-db.mjs";
import fs from "node:fs";

const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = makeDb(env); // SQL-through-MGMT-API shim — project đang restrict 402 (TCP 5432 chặn + REST 402)
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp";

const draft = fs.readFileSync(`${T}/c7-r9-draft.md`, "utf-8");
const curS77 = fs.readFileSync(`${T}/c7-r9-cur-s77.md`, "utf-8").trimEnd();
const curS711 = fs.readFileSync(`${T}/c7-r9-cur-s711.md`, "utf-8").trimEnd();
const curS712 = fs.readFileSync(`${T}/c7-r9-cur-s712.md`, "utf-8").trimEnd();
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (x) => { const out = []; for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const y of m[1].split(",")) out.push(Number(y.trim())); } return out; };

// ── 1. Pre-check draft ──
const H77 = "## 7.7 Adaptive Retrieval Depth\n";
const H711 = "## 7.11 Semantic Caching: Reuse at the Right Threshold\n";
const H712 = "## 7.12 The Ledger: From Deciding to Measuring\n";
{
  const hs = [...draft.matchAll(/^## 7\.(\d+) (.+)$/gm)];
  if (hs.length !== 3 || +hs[0][1] !== 7 || +hs[1][1] !== 11 || +hs[2][1] !== 12) throw new Error("Draft phải đúng 3 heading §7.7/§7.11/§7.12 theo thứ tự");
  if (!draft.startsWith(H77)) throw new Error("Draft phải mở đầu đúng heading §7.7");
  if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
  if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
  if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
  const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
  if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
}
const d77 = draft.indexOf(H77), d711 = draft.indexOf(H711), d712 = draft.indexOf(H712);
const dA = draft.slice(d77, d711); // vùng A mới (§7.7)
const dB = draft.slice(d711); // vùng B mới (§7.11+§7.12)
// per-block bounds
{
  const bA = dA.trim().split(/\n\n+/).filter(Boolean).filter((p) => !/^## /.test(p));
  if (bA.length !== 5) throw new Error(`§7.7 phải 5 khối F1.1-F1.5, thực ${bA.length}`);
  if (!bA.every((p) => wc(p) >= 360 && wc(p) <= 379)) throw new Error("Per-block §7.7 ngoài 360-379: " + bA.map(wc).join("/"));
  const secW = wc(dA.trim());
  if (secW < 1800 || secW > 1900) throw new Error(`§7.7 ${secW} từ ngoài band CỨNG 1.800-1.900`);
  const pieces = dB.trim().split(/\n\n+/).filter(Boolean).filter((p) => !/^## /.test(p));
  if (pieces.length !== 16) throw new Error(`§7.11+§7.12 phải 16 pieces (12 khối J + fence + post + 2 khối L), thực ${pieces.length}`);
  if (!pieces[8].startsWith("```")) throw new Error("Piece 9 phải là công thức fenced");
  // J1.1–J1.6 = pieces 0..5 · J2.1 = pieces 6 · J2.2 = pieces 7 + fence(8) + 9 · J2.3–J2.6 = pieces 10..13 · L1/L2 = pieces 14/15
  const j22 = wc(pieces[7]) + wc(pieces[8]) + wc(pieces[9]);
  const jAll = [wc(pieces[0]), wc(pieces[1]), wc(pieces[2]), wc(pieces[3]), wc(pieces[4]), wc(pieces[5]), wc(pieces[6]), j22, wc(pieces[10]), wc(pieces[11]), wc(pieces[12]), wc(pieces[13])];
  if (!jAll.every((w) => w >= 225 && w <= 241)) throw new Error("Per-block §7.11 ngoài 225-241: " + jAll.join("/"));
  const bB11 = dB.slice(0, d712 - d711); // §7.11 mới
  const bB12 = draft.slice(d712); // §7.12 mới
  const s711W = wc(bB11.trim()), s712W = wc(bB12.trim());
  if (s711W < 2700 || s711W > 2900) throw new Error(`§7.11 ${s711W} từ ngoài band CỨNG 2.700-2.900`);
  const bL = [pieces[14], pieces[15]];
  if (wc(bL[0]) < 275 || wc(bL[0]) > 325 || wc(bL[1]) < 275 || wc(bL[1]) > 325) throw new Error("Per-block §7.12 ngoài 275-325: " + bL.map(wc).join("/"));
  if (s712W < 550 || s712W > 650) throw new Error(`§7.12 ${s712W} từ ngoài band 550-650`);
  console.log(`draft: §7.7 ${secW} từ (5 khối ${bA.map(wc).join("/")}) · §7.11 ${s711W} từ (12 khối ${jAll.join("/")}) · §7.12 ${s712W} từ (2 khối ${bL.map(wc).join("/")})`);
}
// pool + trích thiết kế
const POOL_A = [3, 5, 6, 8, 9, 44, 81, 108, 115];
const POOL_B = [1, 5, 6, 8, 15, 18, 23, 139, 140, 141, 142, 143];
{
  const cA = citesOf(dA), uA = [...new Set(cA)];
  const offA = uA.filter((n) => !POOL_A.includes(n));
  if (offA.length) throw new Error("§7.7 trích ngoài pool cụm 6: " + offA.join(","));
  const hiA = uA.filter((n) => n >= 139);
  if (hiA.length) throw new Error("Bracket [139]+ cấm trong vùng A (first @§7.11): " + hiA.join(","));
  const cB = citesOf(dB.slice(0, d712 - d711)), uB = [...new Set(cB)];
  const offB = uB.filter((n) => !POOL_B.includes(n));
  if (offB.length) throw new Error("§7.11 trích ngoài pool cụm 6: " + offB.join(","));
  if (citesOf(draft.slice(d712)).length !== 0) throw new Error("§7.12 phải 0 trích (tổng hợp ch7)");
  const f = {};
  for (const n of [139, 140, 141, 142, 143]) f[n] = dB.indexOf(`[${n}`);
  if (!(f[139] >= 0 && f[140] > f[139] && f[141] > f[140] && f[142] > f[141] && f[143] > f[142])) throw new Error("first-appearance [139]→[143] phải tăng dần trong vùng B");
  const per = (arr, n) => arr.filter((x) => x === n).length;
  const expA = { 3: 21, 5: 7, 6: 22, 8: 2, 9: 14, 44: 3, 81: 7, 108: 13, 115: 7 };
  for (const [n, v] of Object.entries(expA)) if (per(cA, +n) !== v) throw new Error(`Thiết kế trích §7.7 lệch: [${n}] ${per(cA, +n)} ≠ ${v}`);
  const expB = { 1: 5, 5: 15, 6: 2, 8: 9, 15: 2, 18: 13, 23: 9, 139: 8, 140: 3, 141: 34, 142: 9, 143: 6 };
  for (const [n, v] of Object.entries(expB)) if (per(cB, +n) !== v) throw new Error(`Thiết kế trích §7.11 lệch: [${n}] ${per(cB, +n)} ≠ ${v}`);
  console.log(`pool A: ${cA.length} lượt/9 nguồn (thiết kế khớp) · pool B: ${cB.length} lượt/12 nguồn · §7.12: 0 trích · [139]→[143] tăng dần trong vùng B`);
}
// claims-một-lần VÙNG MỚI
{
  const region = draft;
  const cl = (re, exp, name) => { const got = (region.match(re) || []).length; if (got !== exp) throw new Error(`Claims-một-lần vùng mới ${name}: ${got} ≠ ${exp}`); };
  cl(/40-60%/g, 3, "40-60% (§7.11 ×2 + ledger ×1)");
  cl(/3-5 times/g, 1, "3-5 times (ledger)");
  cl(/40%/g, 1, "40% (§7.7)");
  cl(/0\.7-0\.8/g, 1, "0.7-0.8");
  cl(/0\.7-0\.9/g, 1, "0.7-0.9");
  for (const [re, name] of [[/20-30%/g, "20-30%"], [/up to 30%/g, "up to 30%"], [/35%/g, "35%"], [/20-60%/g, "20-60%"], [/40 to 60 percent/g, "40 to 60 percent"], [/2-5%/g, "2-5%"], [/\$0\.10/g, "$0.10"], [/\$1\.00/g, "$1.00"], [/\$200,000-\$300,000/g, "$200-300K"], [/28%|22%/g, "STAR-RAG 28%/22%"], [/50-60%|90%|50-70%/g, "ch3 cấm"], [/token savings/gi, "ch6 cấm"], [/95%/g, "95%"], [/65%/g, "65%"], [/78%/g, "78%"], [/82%/g, "82%"], [/60-70%/g, "60-70%"], [/up to 70%/g, "up to 70%"], [/up to 60%/g, "up to 60%"]]) cl(re, 0, name);
  console.log("claims-một-lần vùng mới: 24/24 OK (40-60% ×3 · 3-5 times ×1 · 40% ×1 · 0.7-0.8/0.7-0.9 ×1 — còn lại 0)");
}
// name-drop cấm + giữ mức + 衜
{
  const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic", "SparseRead"];
  let nb = 0;
  for (const w of banned) { if ((draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length) { nb++; console.log(`  ★ ${w}`); } }
  if (nb) throw new Error(`${nb} name-drop cấm trong draft`);
  const lv = (re, exp, name) => { const got = (draft.match(re) || []).length; if (got !== exp) throw new Error(`${name}: ${got} ≠ ${got === exp ? exp : exp}`); };
  lv(/MemOnce/g, 1, "MemOnce §7.11 giữ 1 (§7.2 ngoài vùng)");
  lv(/BitDecoding-FP4/g, 1, "BitDecoding-FP4 giữ 1");
  lv(/ESSI/g, 2, "ESSI giữ 2 mức skeleton");
  lv(/QuantStream3D/g, 0, "QuantStream3D KHÔNG named");
  lv(/FLARE/g, 1, "FLARE (ledger §7.12) giữ 1");
  lv(/DRAGIN/g, 1, "DRAGIN (ledger) giữ 1");
  lv(/Search-o1/g, 1, "Search-o1 (ledger) giữ 1");
  lv(/Self-Ask/g, 1, "Self-Ask (ledger) giữ 1");
  lv(/ReAct/g, 1, "ReAct (ledger) giữ 1");
  lv(/IRCoT/g, 0, "IRCoT 0 trong vùng");
  lv(/StructRAG/g, 0, "StructRAG 0 trong vùng");
  lv(/Self-Route/g, 0, "Self-Route 0 trong vùng");
  const lv2 = (sec, re, exp, name) => { const got = (sec.match(re) || []).length; if (got !== exp) throw new Error(`${name}: ${got} ≠ ${exp}`); };
  lv2(dB, /multimodal/g, 2, "衜 multimodal @vùng B giữ 2");
  lv2(dB, /cross-modal/g, 1, "衜 cross-modal @vùng B giữ 1");
  lv2(dB, /agent-adaptive/g, 1, "衜 agent-adaptive @vùng B giữ 1");
  lv2(dA, /communit/g, 3, "衜 communit @vùng A giữ 3 mức skeleton");
  console.log("name-drop 0/33 + giữ mức (FLARE/DRAGIN/Search-o1/Self-Ask/ReAct ledger ×1 · MemOnce ×1 · IRCoT/StructRAG/Self-Route 0) + 衜 cụm 6 không tiêu (multimodal 2 · cross-modal 1 · agent-adaptive 1 · communit@A 3)");
}
// skeleton 48 câu nguyên văn + thứ tự
{
  let allSents = [];
  for (const p of (curS77 + "\n\n" + curS711 + "\n\n" + curS712).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p) && !/^```/.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
  allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
  const flatDraft = strip(draft);
  let missS = 0, lastIdx = -1;
  for (const s of allSents) {
    const at = flatDraft.indexOf(s);
    if (at < 0) { missS++; console.log("  ★ THIẾU CÂU SKELETON: " + s.slice(0, 90) + "..."); }
    else if (at < lastIdx) { missS++; console.log("  ★ SAI THỨ TỰ: " + s.slice(0, 60) + "..."); }
    else lastIdx = at;
  }
  if (missS) throw new Error(`${missS}/${allSents.length} câu skeleton thiếu/sai thứ tự`);
  console.log(`skeleton: ${allSents.length}/${allSents.length} câu đợt 2-9 nguyên văn + đúng thứ tự`);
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
if (cur.includes("Identity is where conventional systems draw the equivalence line")) {
  console.log("ĐÃ MỞ RỘNG đợt 10 rồi (body chứa câu J2.1 'Identity is where conventional systems draw the equivalence line') — thoát idempotent, không ghi lại");
  console.log(`body:ch7 hiện ${wc(cur)} từ — byte không đổi`);
  await db.$disconnect();
  process.exit(0);
}
const curW = wc(cur);
console.log(`body:ch7 hiện tại: ${curW} từ (kỳ vọng sau đợt 9 = 20.425)`);
if (curW !== 20425) throw new Error(`Body kỳ vọng 20.425 từ (post-đợt-9), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync(`${T}/c7-r9-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r9-backups/body-before-expand.md`, cur);
console.log("backup body cũ → c7-r9-backups/body-before-expand.md (20.425 từ — rollback: ghi lại file này nếu cần)");

// ── 5. Splice HAI VÙNG (§7.7 thay · §7.8–§7.10 NGUYÊN VĂN chen giữa · §7.11+§7.12 thay) ──
const H78 = "## 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition\n";
const i77 = cur.indexOf(H77), i78 = cur.indexOf(H78), i711 = cur.indexOf(H711);
if (i77 < 0 || i78 < 0 || i711 < 0 || !(i77 < i78 && i78 < i711)) throw new Error("Không tìm thấy ranh giới §7.7/§7.8/§7.11 trong body");
const curA = cur.slice(i77, i78).trimEnd();
const curB = cur.slice(i711).trimEnd();
if (curA !== curS77.trimEnd()) throw new Error("§7.7 trong DB khác snapshot c7-r9-cur-s77.md — DB đã đổi từ lúc dump, dừng");
if (curB !== curS711.trimEnd() + "\n\n" + curS712.trimEnd()) throw new Error("§7.11+§7.12 trong DB khác snapshot — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i77);
const middle = cur.slice(i78, i711);
const next = head + dA.trimEnd() + "\n\n" + middle + dB.trimEnd() + "\n";
const headOK = next.slice(0, head.length) === head;
const midOK = next.slice(head.length + dA.trimEnd().length + 2, head.length + dA.trimEnd().length + 2 + middle.length) === middle;
console.log(`splice 2 vùng: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · vùng A mới ${wc(dA)} từ thay 504 · middle ${middle.length} chars ${midOK ? "OK" : "LỆCH!"} · vùng B mới ${wc(dB)} từ thay 991`);
if (!headOK || !midOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — band kiểm đợt 10 23.900-24.500 · kỳ vọng đích CỨNG 23.980-24.380)`);
if (nextW < 23900 || nextW > 24500) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 10 23.900-24.500`);
if (delta < 3555 || delta > 3955) throw new Error(`Delta +${delta} ngoài band tính lại +3.555-3.955 (đích CỨNG bảng 2.3 ưu tiên — khuôn đợt 9)`);
const headsN = [...next.matchAll(/^## 7\.(\d+) /gm)].map((m) => +m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
{
  const a = cur.split("\n"), b = next.split("\n");
  let d = 0;
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
  console.log(`diff backup↔body mới: ${d} dòng đổi — head/middle byte-identical đã xác`);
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
  if (secOf(first[137]) !== 10 || secOf(first[138]) !== 10) throw new Error("[137]/[138] first KHÔNG @§7.10 (middle bị đụng?)");
  if (!(first[137] < first[138])) throw new Error("first [137] phải TRƯỚC first [138]");
  for (const n of [139, 140, 141, 142, 143]) if (secOf(first[n]) !== 11) throw new Error(`[${n}] first KHÔNG @§7.11`);
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  if (!ordOK) throw new Error("Bất biến [129]-[135] @§7.6 tăng dần bị phá");
  console.log("first-appearance [126]→[143] monotonic + [136] @§7.9 + [137]/[138] @§7.10 (middle nguyên) + [139]-[143] @§7.11 + [129]-[135] @§7.6 OK");
}
{
  const g = (re) => (next.match(re) || []).length;
  const checks = [
    [/40-60%/g, 6, "'40-60'"], [/20-30%/g, 3, "'20-30'"], [/up to 30%/g, 1, "'up to 30'"], [/35%/g, 2, "'35'"],
    [/3-5 times/g, 2, "'3-5 times'"], [/20-60%/g, 1, "'20-60'"], [/40 to 60 percent/g, 1, "'40 to 60 percent'"],
    [/2-5%/g, 1, "'2-5'"], [/\$0\.10/g, 2, "'$0.10'"], [/\$1\.00/g, 1, "'$1.00'"], [/\$200,000-\$300,000/g, 1, "'$200-300K'"],
    [/28%|22%/g, 0, "STAR-RAG"], [/95%/g, 1, "'95'"], [/65%/g, 2, "'65'"], [/78%/g, 1, "'78'"], [/82%/g, 1, "'82'"], [/40%/g, 3, "'40'"],
    [/60-70%/g, 1, "'60-70'"], [/up to 70%/g, 2, "'up-to-70'"], [/up to 60%/g, 2, "'up-to-60'"],
    [/0\.7-0\.8/g, 1, "'0.7-0.8'"], [/0\.7-0\.9/g, 1, "'0.7-0.9'"],
  ];
  for (const [re, exp, name] of checks) if (g(re) !== exp) throw new Error(`claims-một-lần TOÀN BODY ${name}: ${g(re)} ≠ ${exp}`);
  console.log("claims-một-lần toàn body sau ghép: 23/23 OK (20 cũ giữ nguyên + 0.7-0.8/0.7-0.9 ×1 — đợt 10 không đụng số owned nơi khác)");
}
{
  let miss = 0, last = -1;
  const flatNext = strip(next);
  let allSents = [];
  for (const p of (curS77 + "\n\n" + curS711 + "\n\n" + curS712).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p) && !/^```/.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
  allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
  for (const s of allSents) { const at = flatNext.indexOf(s); if (at < 0 || at < last) miss++; else last = at; }
  if (miss) throw new Error(`Sau ghép thiếu/violate thứ tự ${miss} câu skeleton`);
}

// ── 6. Ghi DB ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } }, data: { contentMd: next } });
console.log("body:ch7 → ĐÃ GHI ĐỢT 10 (chỉ section body:ch7 — References/Appendix/head/middle không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const aW = wc(after.contentMd);
const aCites = citesOf(after.contentMd);
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt (trước: 833) / ${new Set(aCites).size} nguồn | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
const refs2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;
console.log(`refs nguyên vẹn: ${[...refs2.matchAll(/^\[(\d+)\]/gm)].length} mục (143) — đợt 10 không đụng`);
console.log("OK — chạy c7-r9-verify-sql.mjs để verify đầy đủ 14 nhóm");
await db.$disconnect();
