// ĐỢT 11 CH5 (15/12/2026) — CỔNG SÀN (bước 1 đợt 11 c5-rounds-plan.md v2).
// Đo body:ch5 từ DB → so khoán: SÀN 18.000 CỨNG · băng đích thiết kế 19.100–22.900 ·
// trần 21.000 MỀM. <18.000 → đợt 11b 补 BẮT BUỘC · 18.000–19.100 → 衜 nhẹ về đích ·
// ≥19.100 → chỉ chốt chức năng. CHỈ ĐỌC — không ghi DB.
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
if (!sec) { console.log("FAIL — không tìm thấy body:ch5 trong DB"); process.exit(1); }
const body = sec.contentMd;
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const words = wc(body);
const SAN = 18000, BAND_LO = 19100, BAND_HI = 22900, TRAN = 21000;

console.log("════ ĐỢT 11 — CỔNG SÀN CH5 SUMMARY TREES & KNOWLEDGE GRAPHS ════");
console.log(`body:ch5 đo từ DB: ${words} từ`);
console.log(`sàn khoán cứng 18.000      : ${words >= SAN ? "ĐẠT" : "TRƯỢT"} (${words - SAN >= 0 ? "+" + (words - SAN) : words - SAN})`);
console.log(`băng đích thiết kế 19.100–22.900: ${words >= BAND_LO && words <= BAND_HI ? "ĐẠT" : words < BAND_LO ? "dưới băng" : "vượt băng trên"}`);
console.log(`trần khoán mềm 21.000      : ${words <= TRAN ? "trong trần" : "vượt +" + (words - TRAN) + " (mềm — cho phép)"}`);
let decision;
if (words < SAN) decision = "ĐỢT 11b 补 BẮT BUỘC — body dưới sàn, phải chèn khối dự trữ worklist (1 phiên riêng, đích ≥19.000)";
else if (words < BAND_LO) decision = "补 NHẸ về đích thiết kế — giãn khối dự trữ để đưa body về ≥19.100";
else decision = "CHỈ CHỐT CHỨC NĂNG — sàn đạt vượt băng, KHÔNG cần đợt 11b 衜; khoán dự trữ cụm F GIỮ NGUYÊN không tiêu";
console.log(`\nQUYẾT ĐỊNH CỔNG: ${decision}`);

// đối chiếu khối đích/đạt từng mục bảng 2.3 (đo lại độc lập — không tin số liệu đợt 10)
const heads = [...body.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
const DEST = { 1: [1900, 2100], 2: [1100, 1300], 3: [1650, 1850], 4: [1650, 1850], 5: [1500, 1700], 6: [1500, 1700], 7: [2900, 3100], 8: [1200, 1400], 9: [1550, 1750], 10: [1250, 1450], 11: [3400, 3600], 12: [500, 700] };
let inBand = 0; const outBand = [];
const secW = (hs, s) => { const i = hs.findIndex((h) => h.s === s); if (i < 0) return -1; const to = i + 1 < hs.length ? hs[i + 1].i : body.length; return wc(body.slice(hs[i].i, to)); };
for (const s of Object.keys(DEST)) {
  const w = secW(heads, s); const [lo, hi] = DEST[s];
  const st = w >= lo && w <= hi ? "ĐẠT" : "LỆCH";
  if (st === "ĐẠT") inBand++; else outBand.push(`§5.${s} ${w} (đích ${lo}–${hi})`);
  console.log(`  §5.${s}: ${w} từ — đích ${lo}–${hi} — ${st}`);
}
const intro = wc(body.slice(0, heads[0].i));
console.log(`  intro: ${intro} từ`);
console.log(`\nbảng đích/đạt 12 mục: ${inBand}/12 trong band${outBand.length ? " — LỆCH: " + outBand.join(" · ") : ""}`);
const pass = words >= SAN && outBand.length === 0;
console.log(`\nCỔNG SÀN KẾT LUẬN: ${pass ? "PASS" : "XEM LẠI"} (sàn + 12 mục bảng 2.3)`);
await db.$disconnect();
process.exit(pass ? 0 : 1);
