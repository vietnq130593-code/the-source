// ĐỢT 11 CH7 (19/12/2026) — CỔNG SÀN (bước 1 đợt 11 c7-rounds-plan.md §5, khuôn c6-r10-gate.mjs).
// Đo body:ch7 từ DUMP CỤC BỘ c7-r10-body-dump.md (= DB 19/12 — dump 1 lần, kỷ luật egress:
// CHỈ ĐỌC, không ghi DB, 0 egress). Khoán ch7: SÀN 22.000 CỨNG (cao nhất sách — ch5/ch6: 18.000)
// · đích thiết kế 23.300–24.900 · TRẦN 25.000 MỀM.
//   <22.000 → đợt 11b 衜 BẮT BUỘC (1 phiên riêng, chèn khối dự trữ worklist §10, đích ≥22.500)
//   22.000–23.000 → 衜 nhẹ về đích thiết kế
//   ≥23.000 → "CHỈ CHỐT CHỨC NĂNG" — khoán dự trữ 衜 GIỮ NGUYÊN không tiêu
// Đối chiếu độc lập 12 mục bảng 2.3 (không tin số liệu đợt 10 — đo lại từ đầu).
import fs from "node:fs";

const T = "/home/z/my-project/scripts/tmp";
const body = fs.readFileSync(`${T}/c7-r10-body-dump.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const SAN = 22000, BAND_LO = 23300, BAND_HI = 24900, TRAN = 25000, MUC_23000 = 23000;

console.log("════ ĐỢT 11 — CỔNG SÀN CH7 ROUTERS, ACTIVE RETRIEVAL & AGENTIC RAG ════");
console.log(`body:ch7 đo từ dump (= DB 19/12): ${words} từ · ${body.length} chars`);
console.log(`sàn khoán cứng 22.000          : ${words >= SAN ? "ĐẠT" : "TRƯỢT"} (${words >= SAN ? "+" + (words - SAN) : words - SAN})`);
console.log(`băng đích thiết kế 23.300–24.900: ${words >= BAND_LO && words <= BAND_HI ? "ĐẠT" : words < BAND_LO ? "dưới băng" : "vượt băng trên"}`);
console.log(`trần khoán mềm 25.000          : ${words <= TRAN ? "trong trần" : "vượt +" + (words - TRAN) + " (mềm — cho phép)"}`);
let decision;
if (words < SAN) decision = "ĐỢT 11b 衜 BẮT BUỘC — body dưới sàn, chèn khối dự trữ worklist §10 (1 phiên riêng, đích ≥22.500)";
else if (words < MUC_23000) decision = "衜 NHẸ về đích thiết kế — giãn khối dự trữ đưa body về ≥23.300";
else decision = "CHỈ CHỐT CHỨC NĂNG — body ≥23.000, KHÔNG cần đợt 11b 衜; khoán dự trữ 6 cụm GIỮ NGUYÊN không tiêu (4 khối 衜 cụm 6 còn nguyên cho đợt sau)";
console.log(`\nQUYẾT ĐỊNH CỔNG: ${decision}`);

// đối chiếu khối đích/đạt từng mục bảng 2.3 (đo lại độc lập — không tin số liệu đợt 10)
const heads = [...body.matchAll(/^## 7\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const DEST = { 1: [1800, 1900], 2: [1100, 1200], 3: [1400, 1500], 4: [2200, 2350], 5: [3100, 3300], 6: [1900, 2000], 7: [1800, 1900], 8: [2000, 2100], 9: [1450, 1550], 10: [3050, 3250], 11: [2700, 2900], 12: [550, 650] };
let inBand = 0; const outBand = [];
const secW = (hs, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : body.length; return wc(body.slice(hs[i].i, to)); };
for (const s of Object.keys(DEST)) {
  const w = secW(heads, s); const [lo, hi] = DEST[s];
  const st = w >= lo && w <= hi ? "ĐẠT" : "LỆCH";
  if (st === "ĐẠT") inBand++; else outBand.push(`§7.${s} ${w} (đích ${lo}–${hi})`);
  console.log(`  §7.${s}: ${w} từ — đích ${lo}–${hi} — ${st}`);
}
const intro = wc(body.slice(0, heads[0].i));
console.log(`  intro: ${intro} từ (đích ~280 — skeleton đợt 2)`);
console.log(`\nbảng đích/đạt 12 mục: ${inBand}/12 trong band${outBand.length ? " — LỆCH: " + outBand.join(" · ") : ""}`);
if (heads.length !== 12) { console.error(`★ 12 heading: thực ${heads.length}`); process.exit(1); }
const pass = words >= SAN && outBand.length === 0 && heads.length === 12;
console.log(`\nCỔNG SÀN KẾT LUẬN: ${pass ? "PASS" : "XEM LẠI"} (sàn 22.000 + 12 mục bảng 2.3 — đo độc lập từ dump)`);
process.exit(pass ? 0 : 1);
