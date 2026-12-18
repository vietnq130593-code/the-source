// ĐỢT 8 CH7 (18/12/2026) — DUMP BODY:CH7 POST-ĐỢT-7 (input cho mở rộng cụm 4 agentic decomposition §7.8 + §7.9).
// CHỈ ĐỌC — khuôn c7-r5-dump.mjs (đợt 6 — 2-vùng) nhưng §7.8+§7.9 LIỀN NHAU → MỘT slice liền.
// Outputs:
//   c7-r7-body.md       (toàn body hiện tại 15.344 — đối chiếu + rollback tham chiếu)
//   c7-r7-cur-s78.md / c7-r7-cur-s79.md (snapshot 2 mục — VÙNG THAY của đợt 8)
// Console: baseline tổng + từng mục, trích/pool từng mục, first-appearance [136]–[143],
// ranh giới splice, đếm tên hệ + keep-level, 衜 probe vùng mức câu.
// Ràng buộc cụm 4: MỘT vùng splice §7.8→§7.10 (head intro+§7.1–§7.7 + tail §7.10–§7.12 byte-identical);
//   pool trích cứng: §7.8 {24, 95} · §7.9 {3, 12, 14, 15, 28, 37, 61, 65, 84, 136} — CẤM [137]+
//   trong vùng (first @§7.10+). Bất biến toàn body: [136] first @§7.9; chuỗi first-appearance
//   [126]→[143] monotonic KHÔNG đổi (vùng chỉ tái dùng nguồn cũ).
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

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const t = r.contentMd;
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r7-body.md", t);
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

console.log(`body:ch7 post-đợt-7: ${wc(t)} từ (kỳ vọng 15.344) · ${t.length} chars`);
if (wc(t) !== 15344) { console.error("★ Sai baseline — dừng điều tra"); process.exit(1); }
const idx = [...t.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], h: m[0].slice(3), i: m.index }));
if (idx.length !== 12) { console.error("★ Sai số mục — dừng"); process.exit(1); }
console.log("12 heading:", idx.map((x) => x.h.slice(0, 30)).join(" | "));

const g = (n) => idx.find((x) => x.s === n);
const s78 = t.slice(g(8).i, g(9).i);
const s79 = t.slice(g(9).i, g(10).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r7-cur-s78.md", s78.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r7-cur-s79.md", s79.trimEnd() + "\n");

const POOL = { 8: [24, 95], 9: [3, 12, 14, 15, 28, 37, 61, 65, 84, 136] };
const names = { 8: "§7.8", 9: "§7.9" };
const secs = { 8: s78, 9: s79 };
let regionW = 0;
for (const n of [8, 9]) {
  const secTxt = secs[n];
  regionW += wc(secTxt);
  const c = citesOf(secTxt);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL[n].includes(x));
  const paras = secTxt.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`\n${names[n]} hiện tại: ${wc(secTxt)} từ · ${c.length} trích / ${uniq.length} nguồn · ${paras.length} đoạn (${paras.map(wc).join("/")})`);
  console.log(`  pool hợp lệ: ${off.length === 0 ? "ĐÚNG" : "★ LỆ: " + off.join(",")} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
  const high = uniq.filter((x) => x >= 137);
  if (high.length) console.log(`  ★ [137]+ trong ${names[n]}: ${high.join(",")} — phải bỏ`);
}
console.log(`\nvùng mở rộng (§7.8+§7.9) hiện: ${regionW} từ → đích 3.450–3.650 (band cụm +2.500–2.900 từ ${regionW})`);
console.log(`§7.8: 536 → 2.000–2.100 (G1.1–G1.5 · b9) · §7.9: 349 → 1.450–1.550 (H1.1–H1.5 · b4)`);
console.log(`head (intro+§7.1–§7.7) + tail (§7.10–§7.12): ${wc(t) - regionW} từ — nguyên vẹn sau splice`);
console.log(`body sau đợt 8 kỳ vọng: ${15344 - regionW} + vùng mới ≈ 17.850–18.150 (band kế hoạch 16.500–19.000)`);

// first-appearance [126]–[143] hiện tại — bất biến monotonic, đợt 8 KHÔNG đổi
const first = {};
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const x of m[1].split(/, ?/).map(Number)) if (x >= 126 && x <= 143 && !(x in first)) first[x] = m.index;
const secOf = (i) => { let s = 0; for (const h of idx) if (h.i <= i) s = h.s; return s; };
const faOrder = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
console.log(`\nfirst-appearance [126]→[143] hiện tại (bất biến monotonic): ${faOrder.join(",")}`);
if (faOrder.join(",") !== Array.from({ length: 18 }, (_, i) => 126 + i).join(",")) { console.error("★ first-appearance lệch monotonic trước đợt 8 — dừng điều tra"); process.exit(1); }
if (secOf(first[136]) !== 9) { console.error(`★ [136] first KHÔNG @§7.9 (đang @§${secOf(first[136])})`); process.exit(1); }
console.log("  [136] first @§7.9 (TRONG vùng — §7.9 draft phải giữ ≥1 lượt [136]) · [137]/[138] first @§7.10 (SAU vùng — cấm bracket [137]+)");
for (const n of [137, 138, 139, 140, 141, 142, 143]) console.log(`  [${n}] first @§${secOf(first[n])} (giữ nguyên mục — vùng cấm [${n}])`);

// đếm tên hệ / cờ ownership trong vùng
console.log("");
for (const nm of ["Self-Ask", "ReAct", "IRCoT", "MegaRAG", "Talk2Doc", "scene-graph", "subgraph", "Subgraph", "Section 7\\.4", "Press", "Yao", "compositionality", "FLARE", "DRAGIN", "Search-o1", "ReSearch"]) {
  console.log(`'${nm}': §7.8 ${(s78.match(new RegExp(nm, "g")) || []).length} · §7.9 ${(s79.match(new RegExp(nm, "g")) || []).length} · toàn body ${(t.match(new RegExp(nm, "g")) || []).length}`);
}

// ranh giới splice MỘT vùng
console.log(`\ncuối §7.7 (đầu vùng head giữ byte): ${JSON.stringify(t.slice(g(8).i - 80, g(8).i))}`);
console.log(`đầu §7.8 (heading vùng): ${JSON.stringify(s78.slice(0, 62))}`);
console.log(`cuối §7.9 (kết vùng): ${JSON.stringify(s79.slice(-80))}`);
console.log(`mở §7.10 (đầu tail giữ byte): ${JSON.stringify(t.slice(g(10).i, g(10).i + 55))}`);

// 衜 probe mức câu vùng hiện tại (đợt 8 GIỮ NGUYÊN — không tiêu dự trữ 11b)
console.log("\n衜 dự trữ cụm 4 — mức hiện tại PHẢI GIỮ SAU MỞ RỘNG:");
for (const w of ["robotics", "physical environments", "scene-graph", "Evidence-Governed", "evidence-governed", "SG2", "embodied", "grounding", "grounded"]) {
  const n78 = (s78.match(new RegExp(w.replace(/-/g, "\\-"), "g")) || []).length;
  const n79 = (s79.match(new RegExp(w.replace(/-/g, "\\-"), "g")) || []).length;
  console.log(`  '${w}': §7.8 ${n78} · §7.9 ${n79} (giữ đúng mức này trong bản mới)`);
}

// số liệu card chốt cụm 4 (b9 95/65/78/65/82/40%) — mức baseline
console.log("\nsố card chốt §7.8 (b9 — mức baseline, giữ đúng sau mở rộng):");
for (const w of ["95%", "65%", "78%", "82%", "40%"]) {
  console.log(`  '${w}': §7.8 ${(s78.match(new RegExp(w.replace(/%/g, "%"), "g")) || []).length} · toàn body ${(t.match(new RegExp(w, "g")) || []).length}`);
}
await db.$disconnect();
