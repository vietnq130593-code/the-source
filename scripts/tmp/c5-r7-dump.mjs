// ĐỢT 7 CH5 (15/12/2026) — DUMP BODY:CH5 POST-ĐỢT-6 (input cho mở rộng cụm C).
// CHỈ ĐỌC — khuôn c5-r6-dump.mjs. Outputs: c5-r7-cur-s54.md + c5-r7-cur-s55.md
// + c5-r7-cur-s56.md + console: số từ, lượt trích, first-appearance order [97]+ toàn chương.
// Ràng buộc cụm C: mapping b4/b6/b5 toàn số ≤96 (key-map bảng B) — KHÔNG được trích [97]+
// trong vùng §5.4–§5.6 (giữ nguyên thứ tự first-appearance [97]→[108] đợt 3).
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const t = r.contentMd;
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 5\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch5 post-đợt-6: ${wc(t)} từ · ${idx.length} mục`);
const g = (n) => idx.find((x) => x.s === String(n));
const s4 = g(4), s5 = g(5), s6 = g(6), s7 = g(7);
const s54 = t.slice(s4.i, s5.i), s55 = t.slice(s5.i, s6.i), s56 = t.slice(s6.i, s7.i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r7-cur-s54.md", s54);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r7-cur-s55.md", s55);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r7-cur-s56.md", s56);
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
for (const [name, sec, lo, hi] of [
  ["§5.4", s54, "1.650", "1.850"],
  ["§5.5", s55, "1.500", "1.700"],
  ["§5.6", s56, "1.500", "1.700"],
]) {
  const c = cite(sec);
  const hi97 = c.filter((n) => n >= 97);
  console.log(`${name} hiện tại: ${wc(sec)} từ · ${c.length} lượt/${new Set(c).size} nguồn → đích ${lo}–${hi}`);
  console.log(`  pool:`, [...new Set(c)].sort((a, b) => a - b).join(",") || "(trống)");
  console.log(`  lượt [97]+ trong vùng: ${hi97.length} ${hi97.length === 0 ? "(SẠCH — giữ nguyên nguyên tắc cụm C)" : `(CHÚ Ý: ${hi97.join(",")})`}`);
}

// first-appearance order [97]+ toàn body + mục chứa first (giữ nguyên thứ tự đợt 3)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
const ord = [...first.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
console.log(`first-appearance [97]+: ${ord.join(",")} ${ord.join(",") === "97,98,99,100,101,102,103,104,105,106,107,108" ? "(ĐÚNG thứ tự đợt 3)" : "(LỆCH!)"}`);
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §5.${secOf(i)}`);
await db.$disconnect();
