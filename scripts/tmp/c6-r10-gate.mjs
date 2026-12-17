// ĐỢT 11 CH6 (18/12/2026) — CỔNG SÀN (bước 1 đợt 11 c6-rounds-plan.md).
// Đo body:ch6 từ DB → so khoán ch6: SÀN 18.000 CỨNG · đích thiết kế 19.450–21.350 (tâm 20.400)
// · trần 21.000 MỀM. <18.000 → đợt 11b 衜 BẮT BUỘC · 18.000–18.900 → 衜 nhẹ về đích ·
// ≥18.900 → CHỈ CHỐT CHỨC NĂNG. Đối chiếu độc lập 10 mục bảng 2.3 (không tin số liệu đợt 10).
// CHỈ ĐỌC — không ghi DB. Exit 0 khi sàn + 10 mục đạt.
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
if (!sec) { console.log("FAIL — không tìm thấy body:ch6 trong DB"); process.exit(1); }
const body = sec.contentMd;
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const SAN = 18000, BAND_LO = 19450, BAND_HI = 21350, TRAN = 21000, MUC_18900 = 18900;

console.log("════ ĐỢT 11 — CỔNG SÀN CH6 SELF-REFLECTION & RETRIEVAL ERROR CORRECTION ════");
console.log(`body:ch6 đo từ DB: ${words} từ`);
console.log(`sàn khoán cứng 18.000         : ${words >= SAN ? "ĐẠT" : "TRƯỢT"} (${words >= SAN ? "+" + (words - SAN) : words - SAN})`);
console.log(`băng đích thiết kế 19.450–21.350: ${words >= BAND_LO && words <= BAND_HI ? "ĐẠT" : words < BAND_LO ? "dưới băng" : "vượt băng trên"}`);
console.log(`trần khoán mềm 21.000         : ${words <= TRAN ? "trong trần" : "vượt +" + (words - TRAN) + " (mềm — cho phép)"}`);
let decision;
if (words < SAN) decision = "ĐỢT 11b 衜 BẮT BUỘC — body dưới sàn, chèn khối dự trữ worklist (1 phiên riêng, đích ≥19.000)";
else if (words < MUC_18900) decision = "衜 NHẸ về đích thiết kế — giãn khối dự trữ đưa body về ≥18.900";
else decision = "CHỈ CHỐT CHỨC NĂNG — body vượt 18.900, KHÔNG cần đợt 11b 衜; khoán dự trữ 6 cụm GIỮ NGUYÊN không tiêu";
console.log(`\nQUYẾT ĐỊNH CỔNG: ${decision}`);

// đối chiếu khối đích/đạt từng mục bảng 2.3 (đo lại độc lập — không tin số liệu đợt 10)
const heads = [...body.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const DEST = { 1: [3400, 3600], 2: [1550, 1750], 3: [2700, 2900], 4: [1450, 1650], 5: [1150, 1350], 6: [3000, 3200], 7: [2200, 2400], 8: [1250, 1400], 9: [2250, 2450], 10: [500, 650] };
let inBand = 0; const outBand = [];
const secW = (hs, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : body.length; return wc(body.slice(hs[i].i, to)); };
for (const s of Object.keys(DEST)) {
  const w = secW(heads, s); const [lo, hi] = DEST[s];
  const st = w >= lo && w <= hi ? "ĐẠT" : "LỆCH";
  if (st === "ĐẠT") inBand++; else outBand.push(`§6.${s} ${w} (đích ${lo}–${hi})`);
  console.log(`  §6.${s}: ${w} từ — đích ${lo}–${hi} — ${st}`);
}
const intro = wc(body.slice(0, heads[0].i));
console.log(`  intro: ${intro} từ`);
console.log(`\nbảng đích/đạt 10 mục: ${inBand}/10 trong band${outBand.length ? " — LỆCH: " + outBand.join(" · ") : ""}`);
const pass = words >= SAN && outBand.length === 0;
console.log(`\nCỔNG SÀN KẾT LUẬN: ${pass ? "PASS" : "XEM LẠI"} (sàn + 10 mục bảng 2.3)`);
await db.$disconnect();
process.exit(pass ? 0 : 1);
