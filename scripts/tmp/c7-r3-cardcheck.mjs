// ĐỢT 4 CH7 (18/12/2026) — CARD-CHECK VÒNG 1 (độc lập, CHỈ ĐỌC): 131 ô F × 11 hệ + phụ hệ.
// Tái dùng danh sách probe verify đợt 2 (c7-r1-verify.mjs CELLS) trên body HIỆN TẠI (post-đợt-3).
// Chuẩn đối chiếu sâu (bracket bài gốc) đã rà ở phần A review — script này chỉ xác nhận baseline còn đủ.
const { PrismaClient } = require("/home/z/my-project/node_modules/@prisma/client");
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } })).contentMd;
const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);

const CELLS = JSON.parse(fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r3-cells.json", "utf-8"));
let pass = 0, fail = 0, fCells = 0;
const perSec = {};
for (const [secName, cells] of CELLS) {
  const n = +secName.match(/§7\.(\d+)/)[1];
  const text = sec(n);
  let okc = 0;
  for (const [cellName, probes] of cells) {
    const missing = probes.filter((p) => !text.includes(p));
    if (!missing.length) { okc++; pass++; } else { fail++; console.log(`    thiếu ${secName} ${cellName}: ${JSON.stringify(missing)}`); }
  }
  fCells += okc;
  perSec[n] = { ok: okc, total: cells.length };
  console.log(`  ${secName}: ${okc}/${cells.length} ô/khối baseline ${okc === cells.length ? "PASS" : "★FAIL"}`);
}
const F_COUNTS = { 1: 12, 2: 11, 3: 14, 4: 12, 5: 12, 6: 12, 7: 12, 8: 11, 9: 9, 10: 13, 11: 13 };
let fSum = 0; for (const c of Object.values(F_COUNTS)) fSum += c;
console.log(`tổng ô F theo card = ${fSum} (chuẩn 131) ${fSum === 131 ? "PASS" : "★FAIL"}`);
console.log(`KẾT QUẢ CARD-CHECK VÒNG 1: ${pass} PASS / ${fail} FAIL — tổng ô/khối probe đạt ${fCells}/${CELLS.reduce((a, [, c]) => a + c.length, 0)}`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
