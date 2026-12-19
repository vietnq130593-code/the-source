// ĐỢT 9 CH7 — BIẾN THỂ SQL-QUA-MGMT-API (api.supabase.com control plane — dùng khi CẢ TCP 5432 LẪN REST :443 đều bị restrict 402 exceed_egress_quota). Gốc: c7-r8-finalize.mjs — MỞ RỘNG CỤM 5 DEEP RESEARCH: §7.10 (b1 Sparse Reading — bài trục, đợt riêng).
// Khuôn c7-r7-finalize.mjs (đợt 8) thu về MỘT vùng splice đơn §7.10 (như đợt 7 §7.5): head (intro+§7.1–§7.9)
// + draft + tail (§7.11–§7.12) — head/tail BYTE-IDENTICAL. KHÔNG đụng đánh số (refs 143 nguyên vẹn, 0 nguồn mới).
// Pool trích cứng: §7.10 {12, 16, 21, 24, 130, 137, 138} — CẤM [139]+ (first @§7.11).
// Bất biến: [136] first @§7.9 (head giữ nguyên); [137]/[138] first @§7.10 với [137] TRƯỚC [138];
// first-appearance [126]→[143] monotonic. Skeleton 24 câu nguyên văn + thứ tự; 10 anchor 1-câu/khối.
// Band đợt 9: §7.10 766 → 3.050–3.250 CỨNG (bảng 2.3); delta tính lại +2.284–2.484 (band kế hoạch
// +2.500–2.800 dựng trên ước skeleton 680–750 — skeleton thực 766; đích CỨNG bảng 2.3 ưu tiên).
// Claims-một-lần vùng (số owned nơi khác = 0): 40-60%/20-30%/up to 30%/35%/3-5/20-60%/40 to 60 percent/
// 2-5%/$0.10/$1.00/$200-300K/28%/22%/50-60%/90%/50-70%/token savings/95%/65%/78%/82%/40% = 0;
// 60-70% ×1 · up to 70% ×2 · up to 60% ×2 (b1 sở hữu). 衜 cụm 5 KHÔNG TIÊU: role allocation ×1 ·
// collaborative reasoning ×1 · hypothesis ×1 · frameworks ×3 · taxonomy/embodied/Theory/Inner = 0.
// Trích thiết kế: [130] 1→2 · [137] 3→10 · [138] 2→7 trong vùng (I1.7 đúc từ b1[4]/b1[7] + I1.10 chốt).
// Guard idempotent: câu I1.10 "The section's ledger looks solved until each line is inspected" có trong
// body → thoát không ghi.
import { createRequire } from "module";
import { makeDb } from "./c7-r8-sql-db.mjs";
const require = createRequire("/home/z/my-project/package.json");
const _prisma_unused = null; // SQL mode: PrismaClient không dùng — project endpoint bị restrict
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
const db = makeDb(env); // SQL-through-MGMT-API shim — đợt 9
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp";

const draft = fs.readFileSync(`${T}/c7-r8-draft.md`, "utf-8");
const curS710 = fs.readFileSync(`${T}/c7-r8-cur-s710.md`, "utf-8").trimEnd();
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (x) => { const out = []; for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const y of m[1].split(",")) out.push(Number(y.trim())); } return out; };

// ── 1. Pre-check draft ──
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";
if (!draft.startsWith(H710)) throw new Error("Draft phải mở đầu đúng heading §7.10");
if ([...draft.matchAll(/^## /gm)].length !== 1) throw new Error("Draft phải có đúng 1 heading §7.10");
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
const blocks = draft.slice(H710.length).trim().split(/\n\n+/).filter(Boolean);
if (blocks.length !== 10) throw new Error(`Draft phải 10 khối I1.1-I1.10, thực ${blocks.length}`);
if (!blocks.every((p) => wc(p) >= 305 && wc(p) <= 324)) throw new Error("Per-block ngoài 305-324: " + blocks.map(wc).join("/"));
const secW = wc(draft.trim());
if (secW < 3050 || secW > 3250) throw new Error(`§7.10 ${secW} từ ngoài band CỨNG 3.050-3.250`);
const regionW = secW;
if (regionW - 766 < 2284 || regionW - 766 > 2484) throw new Error(`Delta +${regionW - 766} ngoài band tính lại +2.284-2.484`);
const POOL = [12, 16, 21, 24, 130, 137, 138];
{
  const c = citesOf(draft);
  const u = [...new Set(c)];
  const off = u.filter((n) => !POOL.includes(n));
  if (off.length) throw new Error("§7.10 trích ngoài pool cụm 5: " + off.join(","));
  const hi = u.filter((n) => n >= 139);
  if (hi.length) throw new Error("Bracket [139]+ cấm trong vùng: " + hi.join(","));
  if (!(u.includes(137) && u.includes(138))) throw new Error("Draft thiếu [137]/[138] — first @§7.10 bị phá");
  const f137 = draft.indexOf("[137"), f138 = draft.indexOf("[138");
  if (!(f137 >= 0 && f138 > f137)) throw new Error("first [137] phải trước first [138] trong draft");
  const per = {};
  for (const n of POOL) per[n] = c.filter((x) => x === n).length;
  if (per[130] !== 2 || per[137] !== 10 || per[138] !== 7) throw new Error(`Thiết kế trích lệch: [130] ${per[130]}≠2 · [137] ${per[137]}≠10 · [138] ${per[138]}≠7`);
  console.log(`draft: §7.10 ${secW} từ (10 khối ${blocks.map(wc).join("/")}) · vùng ${regionW} (+${regionW - 766})`);
  console.log(`pool: ${c.length} lượt/${u.length} nguồn — ${Object.entries(per).map(([k, v]) => `[${k}] ${v}`).join(" · ")} · 0 bracket [139]+`);
}
const CLAIMS = [
  [/40-60%/g, 0, "40-60%"], [/20-30%/g, 0, "20-30%"], [/up to 30%/g, 0, "up to 30%"], [/35%/g, 0, "35%"],
  [/3-5/g, 0, "3-5"], [/20-60%/g, 0, "20-60%"], [/40 to 60 percent/g, 0, "40 to 60 percent"], [/2-5%/g, 0, "2-5%"],
  [/\$0\.10/g, 0, "$0.10"], [/\$1\.00/g, 0, "$1.00"], [/\$200,000-\$300,000/g, 0, "$200-300K"],
  [/28%|22%/g, 0, "STAR-RAG 28%/22%"], [/50-60%|90%|50-70%/g, 0, "ch3 cấm"], [/token savings/gi, 0, "ch6 cấm"],
  [/95%/g, 0, "95%"], [/65%/g, 0, "65%"], [/78%/g, 0, "78%"], [/82%/g, 0, "82%"], [/40%/g, 0, "40%"],
  [/60-70%/g, 1, "60-70%"], [/up to 70%/g, 2, "up to 70%"], [/up to 60%/g, 2, "up to 60%"],
];
for (const [re, exp, name] of CLAIMS) {
  const got = (draft.match(re) || []).length;
  if (got !== exp) throw new Error(`Claims-một-lần vùng ${name}: ${got} ≠ ${exp}`);
}
console.log("claims-một-lần vùng: 22/22 OK (19 số = 0 · 60-70% ×1 · up to 70% ×2 · up to 60% ×2 — b1 sở hữu)");
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic", "SparseRead"];
let nb = 0;
for (const w of banned) { if ((draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length) { nb++; console.log(`  ★ ${w}`); } }
if (nb) throw new Error(`${nb} name-drop cấm trong draft`);
for (const w of ["FLARE", "DRAGIN", "Search-o1", "IRCoT", "Self-Ask", "ReAct", "StructRAG", "Self-Route", "ReSearch", "MegaRAG", "Talk2Doc", "SkinMind", "CommunityKG", "ReCAP"]) if (draft.includes(w)) throw new Error(`'${w}' không được named trong vùng`);
const lv = (s) => (draft.match(new RegExp(s.replace(/[-]/g, "\\-").replace(/ /g, "\\s"), "g")) || []).length;
if (lv("role allocation") !== 1) throw new Error("衜 'role allocation' phải đúng 1");
if (lv("collaborative reasoning") !== 1) throw new Error("衜 'collaborative reasoning' phải đúng 1");
if (lv("hypothesis") !== 1) throw new Error("衜 'hypothesis' phải đúng 1");
if (lv("frameworks") !== 3) throw new Error("衜 'frameworks' phải đúng 3 mức skeleton");
if (lv("taxonomy") !== 0 || lv("embodied") !== 0 || lv("Theory") !== 0 || lv("Inner") !== 0) throw new Error("衜 taxonomy/embodied/Theory/Inner phải 0");
console.log("name-drop 0/34 + 衜 cụm 5 giữ mức (role allocation 1 · collaborative reasoning 1 · hypothesis 1 · frameworks 3 · taxonomy/embodied/Theory/Inner 0)");
let allSents = [];
for (const p of curS710.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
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
if (cur.includes("The section's ledger looks solved until each line is inspected")) {
  console.log("ĐÃ MỞ RỘNG đợt 9 rồi (body chứa câu I1.10 'The section's ledger looks solved until each line is inspected') — thoát idempotent, không ghi lại");
  console.log(`body:ch7 hiện ${wc(cur)} từ — byte không đổi`);
  await db.$disconnect();
  process.exit(0);
}
const curW = wc(cur);
console.log(`body:ch7 hiện tại: ${curW} từ (kỳ vọng sau đợt 8 = 18.052)`);
if (curW !== 18052) throw new Error(`Body kỳ vọng 18.052 từ (post-đợt-8), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync(`${T}/c7-r8-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r8-backups/body-before-expand.md`, cur);
console.log("backup body cũ → c7-r8-backups/body-before-expand.md (18.052 từ — rollback: ghi lại file này nếu cần)");

// ── 5. Splice MỘT vùng (§7.10 thay) ──
const H711 = "## 7.11 Semantic Caching: Reuse at the Right Threshold\n";
const i710 = cur.indexOf(H710), i711 = cur.indexOf(H711);
if (i710 < 0 || i711 < 0 || !(i710 < i711)) throw new Error("Không tìm thấy ranh giới §7.10/§7.11 trong body");
const cur710 = cur.slice(i710, i711).trimEnd();
if (cur710 !== curS710.trimEnd()) throw new Error("§7.10 trong DB khác snapshot c7-r8-cur-s710.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i710);
const tail = cur.slice(i711);
const next = head + draft.trimEnd() + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice 1 vùng: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · vùng mới ${regionW} từ thay 766 · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — band kiểm đợt 9 20.300-20.580 · băng kế hoạch 19.000-21.800)`);
if (nextW < 20300 || nextW > 20580) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 9 20.300-20.580`);
if (delta < 2284 || delta > 2484) throw new Error(`Delta +${delta} ngoài band tính lại +2.284-2.484 (band kế hoạch +2.500-2.800 dựng trên ước skeleton 680-750; đích CỨNG bảng 2.3 ưu tiên)`);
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
  if (!(first[137] < first[138])) throw new Error("first [137] phải TRƯỚC first [138]");
  for (const n of [139, 140, 141, 142, 143]) if (secOf(first[n]) !== 11) throw new Error(`[${n}] first KHÔNG @§7.11`);
  let ordOK = true;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) ordOK = false;
  for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) ordOK = false;
  if (!ordOK) throw new Error("Bất biến [129]-[135] @§7.6 tăng dần bị phá");
  console.log("first-appearance [126]→[143] monotonic + [136] @§7.9 + [137]/[138] @§7.10 (137 trước 138) + [139]-[143] @§7.11 + [129]-[135] @§7.6 OK");
}
{
  const g = (re) => (next.match(re) || []).length;
  const checks = [
    [/40-60%/g, 6, "'40-60'"], [/20-30%/g, 3, "'20-30'"], [/up to 30%/g, 1, "'up to 30'"], [/35%/g, 2, "'35'"],
    [/3-5 times/g, 2, "'3-5 times'"], [/20-60%/g, 1, "'20-60'"], [/40 to 60 percent/g, 1, "'40 to 60 percent'"],
    [/2-5%/g, 1, "'2-5'"], [/\$0\.10/g, 2, "'$0.10'"], [/\$1\.00/g, 1, "'$1.00'"], [/\$200,000-\$300,000/g, 1, "'$200-300K'"],
    [/28%|22%/g, 0, "STAR-RAG"], [/95%/g, 1, "'95'"], [/65%/g, 2, "'65'"], [/78%/g, 1, "'78'"], [/82%/g, 1, "'82'"], [/40%/g, 3, "'40'"],
    [/60-70%/g, 1, "'60-70'"], [/up to 70%/g, 2, "'up-to-70'"], [/up to 60%/g, 2, "'up-to-60'"],
  ];
  for (const [re, exp, name] of checks) if (g(re) !== exp) throw new Error(`claims-một-lần TOÀN BODY ${name}: ${g(re)} ≠ ${exp}`);
  console.log("claims-một-lần toàn body sau ghép: 20/20 OK (17 số cũ giữ nguyên + 60-70% ×1 · up to 70% ×2 · up to 60% ×2 — đều @§7.10)");
}
{
  let miss = 0, last = -1;
  const flatNext = strip(next);
  for (const s of allSents) { const at = flatNext.indexOf(s); if (at < 0 || at < last) miss++; else last = at; }
  if (miss) throw new Error(`Sau ghép thiếu/violate thứ tự ${miss} câu skeleton`);
}

// ── 6. Ghi DB ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } }, data: { contentMd: next } });
console.log("body:ch7 → ĐÃ GHI ĐỢT 9 (chỉ section body:ch7 — References/Appendix/head/tail không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const aW = wc(after.contentMd);
const aCites = citesOf(after.contentMd);
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt (trước: 748) / ${new Set(aCites).size} nguồn | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
const refs2 = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } })).contentMd;
console.log(`refs nguyên vẹn: ${[...refs2.matchAll(/^\[(\d+)\]/gm)].length} mục (143) — đợt 9 không đụng`);
console.log("OK — chạy c7-r8-verify.mjs để verify đầy đủ 14 nhóm");
await db.$disconnect();
