// ĐỢT 9 CH7 (19/12/2026) — DUMP BODY:CH7 POST-ĐỢT-8 (input cho mở rộng cụm 5 deep research §7.10).
// CHỈ ĐỌC — khuôn c7-r7-dump.mjs (đợt 8) thu về MỘT vùng đơn §7.10 (đợt 9 splice 1 vùng, khuôn đợt 7 §7.5).
// Outputs:
//   c7-r8-body.md        (toàn body hiện tại 18.052 — đối chiếu + rollback tham chiếu)
//   c7-r8-cur-s710.md    (snapshot §7.10 — VÙNG THAY của đợt 9)
//   c7-r8-b1-source.md   (slice toàn văn bài b1 — nguyên liệu card cụm 5)
// Console: baseline tổng + từng mục, trích/pool §7.10, first-appearance [136]–[143],
// ranh giới splice, đếm tên hệ + keep-level, 衜 probe vùng mức câu.
// Ràng buộc cụm 5: MỘT vùng splice §7.10→§7.11 (head intro+§7.1–§7.9 + tail §7.11–§7.12 byte-identical);
//   pool trích cứng §7.10 {12, 16, 21, 24, 130, 137, 138} — CẤM [139]+ trong vùng (first @§7.11).
//   Bất biến toàn body: [137]/[138] first @§7.10 (draft giữ ≥1 lượt mỗi số, [137] trước [138]);
//   chuỗi first-appearance [126]→[143] monotonic KHÔNG đổi; KHÔNG name-drop "ReSearch".
// Band đợt 9: §7.10 766 → 3.050–3.250 (CỨNG bảng 2.3); delta tính lại +2.284–2.484
//   (band kế hoạch +2.500–2.800 dựng trên ước skeleton 680–750 — skeleton thực 766; đích CỨNG ưu tiên).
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

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const t = r.contentMd;
fs.writeFileSync(`${T}/c7-r8-body.md`, t);
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

console.log(`body:ch7 post-đợt-8: ${wc(t)} từ (kỳ vọng 18.052) · ${t.length} chars`);
if (wc(t) !== 18052) { console.error("★ Sai baseline — dừng điều tra"); process.exit(1); }
const idx = [...t.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], h: m[0].slice(3), i: m.index }));
if (idx.length !== 12) { console.error("★ Sai số mục — dừng"); process.exit(1); }
console.log("12 heading:", idx.map((x) => x.h.slice(0, 28)).join(" | "));

const g = (n) => idx.find((x) => x.s === n);
const s710 = t.slice(g(10).i, g(11).i);
fs.writeFileSync(`${T}/c7-r8-cur-s710.md`, s710.trimEnd() + "\n");

// slice b1 từ c7-r0-bodies.txt (khuôn đợt 8 b9/b4)
const bodies = fs.readFileSync(`${T}/c7-r0-bodies.txt`, "utf-8");
const mB1 = bodies.indexOf("@@@@ [01]"), mB2 = bodies.indexOf("@@@@ [02]");
if (mB1 < 0 || mB2 < 0) { console.error("★ Không tìm thấy slice b1/b2 trong c7-r0-bodies.txt"); process.exit(1); }
fs.writeFileSync(`${T}/c7-r8-b1-source.md`, bodies.slice(mB1, mB2));
console.log(`b1 slice: ${((mB2 - mB1) / 1024).toFixed(1)} KB → c7-r8-b1-source.md`);

// ── baseline vùng §7.10 ──
const POOL = [12, 16, 21, 24, 130, 137, 138];
{
  const c = citesOf(s710);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL.includes(x));
  const paras = s710.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`\n§7.10 hiện tại: ${wc(s710)} từ (kỳ vọng 766) · ${c.length} trích / ${uniq.length} nguồn · ${paras.length} đoạn (${paras.map(wc).join("/")})`);
  if (wc(s710) !== 766) { console.error("★ §7.10 ≠ 766 từ — dừng điều tra"); process.exit(1); }
  console.log(`  pool hợp lệ {12,16,21,24,130,137,138}: ${off.length === 0 ? "ĐÚNG" : "★ LỆ: " + off.join(",")} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
  const hi = uniq.filter((x) => x >= 139);
  if (hi.length) { console.error(`  ★ [139]+ trong §7.10: ${hi.join(",")} — phải bỏ`); process.exit(1); }
  const cnt = (n) => c.filter((x) => x === n).length;
  console.log(`  lượt từng nguồn: [12] ${cnt(12)} · [16] ${cnt(16)} · [21] ${cnt(21)} · [24] ${cnt(24)} · [130] ${cnt(130)} · [137] ${cnt(137)} · [138] ${cnt(138)} — tổng ${c.length}`);
}
console.log(`\nvùng mở rộng (§7.10) hiện: 766 từ → đích 3.050–3.250 (band CỨNG bảng 2.3 — 10 khối I1.1–I1.10, per-block 305–324)`);
console.log(`head (intro+§7.1–§7.9) + tail (§7.11–§7.12): ${wc(t) - 766} từ — nguyên vẹn sau splice`);
console.log(`body sau đợt 9 kỳ vọng: ${18052 - 766} + vùng mới ≈ 20.336–20.536 (band kiểm đợt 9 20.300–20.580 · băng kế hoạch 19.000–21.800)`);
console.log(`delta tính lại từ số thực: +2.284–2.484 (band kế hoạch +2.500–2.800 dựng trên ước skeleton 680–750; đích CỨNG bảng 2.3 ưu tiên)`);

// first-appearance [126]–[143] hiện tại — bất biến monotonic, đợt 9 KHÔNG đổi
const first = {};
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const x of m[1].split(/, ?/).map(Number)) if (x >= 126 && x <= 143 && !(x in first)) first[x] = m.index;
const secOf = (i) => { let s = 0; for (const h of idx) if (h.i <= i) s = h.s; return s; };
const faOrder = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
console.log(`\nfirst-appearance [126]→[143] hiện tại (bất biến monotonic): ${faOrder.join(",")}`);
if (faOrder.join(",") !== Array.from({ length: 18 }, (_, i) => 126 + i).join(",")) { console.error("★ first-appearance lệch monotonic trước đợt 9 — dừng điều tra"); process.exit(1); }
if (secOf(first[137]) !== 10 || secOf(first[138]) !== 10) { console.error(`★ [137]/[138] first KHÔNG @§7.10 (${secOf(first[137])}/${secOf(first[138])})`); process.exit(1); }
if (!(first[137] < first[138])) { console.error("★ first[137] ≥ first[138] — thứ tự trong §7.10 bị ngược"); process.exit(1); }
console.log("  [137]/[138] first @§7.10 (TRONG vùng — draft §7.10 phải giữ ≥1 lượt mỗi số, [137] trước [138])");
if (secOf(first[136]) !== 9) { console.error(`★ [136] first KHÔNG @§7.9 (${secOf(first[136])}) — head giữ nguyên`); process.exit(1); }
for (const n of [139, 140, 141, 142, 143]) console.log(`  [${n}] first @§${secOf(first[n])} (giữ nguyên mục — vùng cấm [${n}])`);

// đếm tên hệ / cờ ownership trong vùng + toàn body
console.log("\nđếm tên hệ (vùng §7.10 · toàn body):");
for (const nm of ["research-read-synthesis", "sparse reading", "Sparse reading", "over-reading", "single-agent", "single agent", "multi-agent", "Multi-agent", "knowledge-guided", "knowledge graph", "knowledge-graph", "deep research", "Deep Research", "web-facing", "democratise", "hybrid", "role allocation", "collaborative reasoning", "hypothesis", "frameworks", "embodied", "Inner Monologue", "ReSearch", "FLARE", "DRAGIN", "Search-o1", "IRCoT", "Self-Ask", "ReAct", "StructRAG", "Self-Route", "token savings"]) {
  const re = new RegExp(nm.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g");
  console.log(`  '${nm}': §7.10 ${(s710.match(re) || []).length} · toàn body ${(t.match(re) || []).length}`);
}

// ranh giới splice MỘT vùng
console.log(`\ncuối §7.9 (đầu vùng head giữ byte): ${JSON.stringify(t.slice(g(10).i - 80, g(10).i))}`);
console.log(`đầu §7.10 (heading vùng): ${JSON.stringify(s710.slice(0, 62))}`);
console.log(`cuối §7.10 (kết vùng): ${JSON.stringify(s710.slice(-80))}`);
console.log(`mở §7.11 (đầu tail giữ byte): ${JSON.stringify(t.slice(g(11).i, g(11).i + 55))}`);

// 衜 probe mức câu vùng hiện tại (đợt 9 GIỮ NGUYÊN — không tiêu dự trữ 11b)
console.log("\n衜 dự trữ cụm 5 — mức hiện tại PHẢI GIỮ SAU MỞ RỘNG:");
for (const w of ["role allocation", "collaborative reasoning", "hypothesis", "frameworks", "taxonomy", "embodied", "Theory", "Inner"]) {
  const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c), "g");
  console.log(`  '${w}': §7.10 ${(s710.match(re) || []).length} (giữ đúng mức này trong bản mới — không mở rộng 50-80 từ)`);
}

// số liệu card chốt cụm 5 (b1 60-70/70/60) — mức baseline
console.log("\nsố card chốt §7.10 (b1 — mức baseline, giữ đúng sau mở rộng):");
for (const w of ["60-70%", "up to 70%", "up to 60%", "40-60%", "20-30%", "3-5", "35%", "50-60%", "90%", "50-70%", "token savings", "95%", "65%", "78%", "82%", "40%"]) {
  console.log(`  '${w}': §7.10 ${(s710.match(new RegExp(w.replace(/[-\/%]/g, (c) => "\\" + c), "g")) || []).length} · toàn body ${(t.match(new RegExp(w.replace(/[-\/%]/g, (c) => "\\" + c), "g")) || []).length}`);
}

// câu skeleton vùng (đầu vào bắt buộc của draft)
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
let allSents = [];
for (const p of s710.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
console.log(`\ncâu skeleton §7.10 (>45 ký tự, strip trích): ${allSents.length} câu — draft phải giữ nguyên văn + đúng thứ tự:`);
for (const s of allSents) console.log(`  - ${s.slice(0, 88)}${s.length > 88 ? "..." : ""}`);
await db.$disconnect();
