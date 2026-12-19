// ĐỢT 10 CH7 (19/12/2026) — DUMP BODY:CH7 POST-ĐỢT-9 (input cho mở rộng cụm 6 efficiency §7.7 + §7.11 + §7.12 chốt).
// CHỈ ĐỌC — khuôn c7-r8-dump.mjs (đợt 9) mở rộng HAI VÙNG splice (khuôn đợt 6 c7-r5 hai vùng §7.4+§7.6):
//   vùng A = §7.7 (giữa chương) · vùng B = §7.11+§7.12 (cuối chương) — §7.8–§7.10 giữa 2 vùng NGUYÊN VĂN.
// Biến thể SQL-qua-MGMT-API (api.supabase.com control plane): project Supabase đang restrict 402
// exceed_egress_quota (lần 2 — 19/12) + sandbox chặn TCP 5432/6543 → makeDb từ c7-r8-sql-db.mjs (khuôn đợt 9).
// Outputs:
//   c7-r9-body.md             (toàn body hiện tại 20.425 — đối chiếu + rollback tham chiếu)
//   c7-r9-backups/body-before-expand.md  (backup trước ghi)
//   c7-r9-cur-s77.md           (snapshot vùng A — VÙNG THAY 1)
//   c7-r9-cur-s711-s712.md     (snapshot vùng B — VÙNG THAY 2)
//   c7-r9-b10-source.md / c7-r9-b11-source.md / c7-r9-b12-source.md  (slice toàn văn 3 bài nuôi cụm)
// Console: baseline tổng + từng mục, trích/pool 2 vùng, first-appearance [136]–[143],
// ranh giới splice 2 vùng, đếm tên hệ + keep-level, 衜 probe vùng mức câu.
// Ràng buộc cụm 6: vùng A §7.7 pool {3,5,6,8,9,44,81,108,115} — CẤM [139]+ trong vùng A (first @§7.11);
//   vùng B §7.11 pool {1,5,6,8,15,18,23,139,140,141,142,143}; §7.12 0 trích (tổng hợp ch7).
//   Bất biến toàn body: [137]/[138] first @§7.10 (giữ — head giữa 2 vùng); [139]–[143] first @§7.11
//   (vùng B giữ thứ tự 139→143); chuỗi first-appearance [126]→[143] monotonic KHÔNG đổi.
// Band đợt 10: §7.7 504 → 1.800–1.900 (CỨNG bảng 2.3) · §7.11 730 → 2.700–2.900 · §7.12 261 → 550–650
//   · delta cụm +3.555–3.955 (đích CỨNG ưu tiên; band kế hoạch +3.100–3.500 dựng trên ước skeleton) ·
//   body sau đợt 10 kỳ vọng 23.980–24.380 (band kiểm 23.900–24.500 · sàn 22.000 giữ cho cổng đợt 11).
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
const db = makeDb(env); // SQL-through-MGMT-API shim — đợt 10 (TCP 5432 chặn + REST 402 restrict)
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const T = "/home/z/my-project/scripts/tmp";

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const t = r.contentMd;
fs.writeFileSync(`${T}/c7-r9-body.md`, t);
fs.mkdirSync(`${T}/c7-r9-backups`, { recursive: true });
fs.writeFileSync(`${T}/c7-r9-backups/body-before-expand.md`, t);
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

console.log(`body:ch7 post-đợt-9: ${wc(t)} từ (kỳ vọng 20.425) · ${t.length} chars · updatedAt ${r.updatedAt}`);
if (wc(t) !== 20425) { console.error("★ Sai baseline — dừng điều tra"); process.exit(1); }
const idx = [...t.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], h: m[0].slice(3), i: m.index }));
if (idx.length !== 12) { console.error("★ Sai số mục — dừng"); process.exit(1); }
console.log("12 heading:", idx.map((x) => x.h.slice(0, 26)).join(" | "));

const g = (n) => idx.find((x) => x.s === n);
const s77 = t.slice(g(7).i, g(8).i);
const s711 = t.slice(g(11).i, g(12).i);
const s712 = t.slice(g(12).i);
fs.writeFileSync(`${T}/c7-r9-cur-s77.md`, s77.trimEnd() + "\n");
fs.writeFileSync(`${T}/c7-r9-cur-s711-s712.md`, s711.trimEnd() + "\n\n" + s712.trimEnd() + "\n");
// khớp snapshot cục bộ đã dùng soạn draft (extract từ c7-r8-body.md)
const local77 = fs.readFileSync(`${T}/c7-r9-cur-s77.md`, "utf-8").trimEnd();
const local711 = fs.readFileSync(`${T}/c7-r9-cur-s711.md`, "utf-8").trimEnd();
const local712 = fs.readFileSync(`${T}/c7-r9-cur-s712.md`, "utf-8").trimEnd();
const db711 = s711.trimEnd();
if (local77 !== s77.trimEnd() || local711 !== db711 || local712 !== s712.trimEnd()) {
  console.error("★ Snapshot cục bộ lệch DB — DB đổi từ lúc extract, dừng");
  process.exit(1);
}
console.log("snapshot vùng A/B khớp DB byte-identical với bản extract cục bộ (draft soạn trên đúng baseline)");

// slice 3 bài nuôi từ c7-r0-bodies.txt (khuôn đợt 8/9)
const bodies = fs.readFileSync(`${T}/c7-r0-bodies.txt`, "utf-8");
const mark = (n) => bodies.indexOf(`@@@@ [${String(n).padStart(2, "0")}]`);
const m10 = mark(10), m11 = mark(11), m12 = mark(12), mEnd = bodies.length;
fs.writeFileSync(`${T}/c7-r9-b10-source.md`, bodies.slice(m10, m11));
fs.writeFileSync(`${T}/c7-r9-b11-source.md`, bodies.slice(m11, m12));
fs.writeFileSync(`${T}/c7-r9-b12-source.md`, bodies.slice(m12, mEnd));
console.log(`slice nguồn: b10 ${((m11 - m10) / 1024).toFixed(1)}KB · b11 ${((m12 - m11) / 1024).toFixed(1)}KB · b12 ${((mEnd - m12) / 1024).toFixed(1)}KB`);

// ── baseline vùng A §7.7 ──
const POOL_A = [3, 5, 6, 8, 9, 44, 81, 108, 115];
{
  const c = citesOf(s77);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL_A.includes(x));
  const paras = s77.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`\nvùng A §7.7 hiện tại: ${wc(s77)} từ (kỳ vọng 504) · ${c.length} trích / ${uniq.length} nguồn · ${paras.length} đoạn (${paras.map(wc).join("/")})`);
  if (wc(s77) !== 504) { console.error("★ §7.7 ≠ 504 từ — dừng điều tra"); process.exit(1); }
  console.log(`  pool A hợp lệ {3,5,6,8,9,44,81,108,115}: ${off.length === 0 ? "ĐÚNG" : "★ LỆ: " + off.join(",")} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
  const hi = uniq.filter((x) => x >= 139);
  if (hi.length) { console.error(`  ★ [139]+ trong §7.7: ${hi.join(",")} — vùng A cấm`); process.exit(1); }
}
// ── baseline vùng B §7.11+§7.12 ──
const POOL_B = [1, 5, 6, 8, 15, 18, 23, 139, 140, 141, 142, 143];
{
  const c = citesOf(s711);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL_B.includes(x));
  console.log(`vùng B §7.11 hiện tại: ${wc(s711)} từ (kỳ vọng 730) · ${c.length} trích / ${uniq.length} nguồn`);
  if (wc(s711) !== 730) { console.error("★ §7.11 ≠ 730 từ — dừng điều tra"); process.exit(1); }
  console.log(`  pool B hợp lệ: ${off.length === 0 ? "ĐÚNG" : "★ LỆ: " + off.join(",")} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
  if (citesOf(s712).length !== 0) { console.error("★ §7.12 có trích — phải 0 (tổng hợp)"); process.exit(1); }
  console.log(`§7.12 hiện tại: ${wc(s712)} từ (kỳ vọng 261) · 0 trích`);
  if (wc(s712) !== 261) { console.error("★ §7.12 ≠ 261 — dừng điều tra"); process.exit(1); }
}
console.log(`\nvùng mở rộng: §7.7 504 → 1.800–1.900 · §7.11 730 → 2.700–2.900 · §7.12 261 → 550–650 (đích CỨNG bảng 2.3)`);
console.log(`giữa 2 vùng (intro+§7.1–§7.6 + §7.8–§7.10): ${wc(t) - wc(s77) - wc(s711) - wc(s712)} từ — NGUYÊN VĂN sau splice (2 đầu vùng)`);
console.log(`body sau đợt 10 kỳ vọng: 20.425 − 1.495 + vùng mới = 23.980–24.380 (band kiểm 23.900–24.500 · sàn cổng 22.000)`);
console.log(`delta cụm tính từ skeleton thực: +3.555–3.955 (band kế hoạch +3.100–3.500 dựng trên ước skeleton 1.220–1.360; đích CỨNG ưu tiên — khuôn đợt 9)`);

// first-appearance [126]–[143] — bất biến monotonic, đợt 10 KHÔNG đổi (chỉ giữ vùng B cho [139]–[143])
const first = {};
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const x of m[1].split(/, ?/).map(Number)) if (x >= 126 && x <= 143 && !(x in first)) first[x] = m.index;
const secOf = (i) => { let s = 0; for (const h of idx) if (h.i <= i) s = h.s; return s; };
const faOrder = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
console.log(`\nfirst-appearance [126]→[143] hiện tại (bất biến monotonic): ${faOrder.join(",")}`);
if (faOrder.join(",") !== Array.from({ length: 18 }, (_, i) => 126 + i).join(",")) { console.error("★ first-appearance lệch monotonic trước đợt 10 — dừng điều tra"); process.exit(1); }
if (secOf(first[137]) !== 10 || secOf(first[138]) !== 10) { console.error(`★ [137]/[138] first KHÔNG @§7.10 (${secOf(first[137])}/${secOf(first[138])})`); process.exit(1); }
for (const n of [139, 140, 141, 142, 143]) console.log(`  [${n}] first @§${secOf(first[n])} (vùng B phải GIỮ — draft §7.11 giữ thứ tự 139→143)`);
if (secOf(first[136]) !== 9) { console.error(`★ [136] first KHÔNG @§7.9 — vùng giữa giữ nguyên`); process.exit(1); }

// đếm tên hệ / cờ ownership vùng + toàn body
console.log("\nđếm tên hệ (vùng A · vùng B · toàn body):");
for (const nm of ["Adaptive", "adaptive", "community-based", "communit", "bandit", "semantic caching", "Semantic caching", "threshold", "MemOnce", "ESSI", "BitDecoding-FP4", "quantisation", "multimodal", "agent-adaptive", "FLARE", "DRAGIN", "Search-o1", "Self-Ask", "ReAct", "IRCoT", "StructRAG", "Self-Route", "token savings", "3-5", "40-60%", "40%"]) {
  const re = new RegExp(nm.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g");
  console.log(`  '${nm}': A ${(s77.match(re) || []).length} · B ${(s711.match(re) || []).length} · toàn body ${(t.match(re) || []).length}`);
}

// ranh giới splice HAI VÙNG
console.log(`\ncuối §7.6 (đầu giữ byte vùng A): ${JSON.stringify(t.slice(g(7).i - 60, g(7).i))}`);
console.log(`đầu §7.7 (heading vùng A): ${JSON.stringify(s77.slice(0, 52))}`);
console.log(`cuối §7.7 (kết vùng A): ${JSON.stringify(s77.slice(-70))}`);
console.log(`mở §7.8 (giữ nguyên sau vùng A): ${JSON.stringify(t.slice(g(8).i, g(8).i + 50))}`);
console.log(`cuối §7.10 (đầu giữ byte vùng B): ${JSON.stringify(t.slice(g(11).i - 60, g(11).i))}`);
console.log(`đầu §7.11 (heading vùng B): ${JSON.stringify(s711.slice(0, 62))}`);

// 衜 dự trữ cụm 6 — mức hiện tại PHẢI GIỮ SAU MỞ RỘNG (không tiêu — để dành đợt 11b)
console.log("\n衜 dự trữ cụm 6 — mức hiện tại PHẢI GIỮ SAU MỞ RỘNG:");
for (const w of ["multimodal", "cross-modal", "agent-adaptive"]) {
  const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c), "g");
  console.log(`  '${w}': §7.11 ${(s711.match(re) || []).length} (giữ đúng mức — không mở rộng 50-70 từ)`);
}
console.log(`  'communit' @§7.7: ${(s77.match(/communit/g) || []).length} (mức skeleton — không mở rộng 60-80)`);

// số card chốt cụm 6 — mức baseline
console.log("\nsố card chốt cụm 6 (mức baseline, giữ đúng sau mở rộng):");
for (const w of ["40%", "40-60%", "0.7-0.8", "0.7-0.9", "3-5", "60-70%", "up to 70%", "up to 60%", "95%", "65%", "78%", "82%"]) {
  const re = new RegExp(w.replace(/[-\/%]/g, (c) => "\\" + c), "g");
  console.log(`  '${w}': §7.7 ${(s77.match(re) || []).length} · §7.11 ${((s711 + s712).match(re) || []).length} · toàn body ${(t.match(re) || []).length}`);
}

// câu skeleton 2 vùng (đầu vào bắt buộc của draft)
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
let allSents = [];
for (const p of (s77 + "\n\n" + s711 + "\n\n" + s712).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p) && !/^```/.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
console.log(`\ncâu skeleton vùng (§7.7+§7.11+§7.12; >45 ký tự, strip trích): ${allSents.length} câu — draft phải giữ nguyên văn + đúng thứ tự`);
for (const s of allSents) console.log(`  - ${s.slice(0, 86)}${s.length > 86 ? "..." : ""}`);
await db.$disconnect();
