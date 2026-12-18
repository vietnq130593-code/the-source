// ĐỢT 5 CH7 (18/12/2026) — DUMP BODY:CH7 POST-ĐỢT-4 (input cho mở rộng cụm 1 Routing §7.1–§7.3).
// CHỈ ĐỌC — khuôn c6-r4-dump.mjs. Outputs:
//   c7-r4-body.md       (toàn body hiện tại — đối chiếu + rollback tham chiếu)
//   c7-r4-cur-s71.md / c7-r4-cur-s72.md / c7-r4-cur-s73.md (snapshot 3 mục hiện tại)
// Console: baseline tổng + từng mục + từng đoạn, trích/pool từng mục, first-appearance
// [126]/[127]/[128], ranh giới splice, đếm tên hệ được phép, câu mở §7.4 (đuôi byte-identical).
// Ràng buộc cụm 1: vùng mở rộng = §7.1→trước §7.4 splice MỘT vùng; pool trích cứng:
//   §7.1 {3,5,8,14,18,22,29,37,41,44,65,97,126} · §7.2 {3,20,23,24,39,83,95,127,128}
//   §7.3 {4,5,6,13,15,18,28,40,75,115} — CẤM [129]+ trong vùng (first @§7.6+).
// Bất biến: [126] first §7.1 · [127] first §7.2 · [128] first §7.2 SAU [127].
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r4-body.md", t);
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

console.log(`body:ch7 post-đợt-4: ${wc(t)} từ (kỳ vọng 6.424) · ${t.length} chars`);
if (wc(t) !== 6424) { console.error("★ Sai baseline — dừng điều tra"); process.exit(1); }
const idx = [...t.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], h: m[0].slice(3), i: m.index }));
if (idx.length !== 12) { console.error("★ Sai số mục — dừng"); process.exit(1); }
console.log("12 heading:", idx.map((x) => x.h.slice(0, 40)).join(" | "));

const g = (n) => idx.find((x) => x.s === n);
const s71 = t.slice(g(1).i, g(2).i);
const s72 = t.slice(g(2).i, g(3).i);
const s73 = t.slice(g(3).i, g(4).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r4-cur-s71.md", s71.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r4-cur-s72.md", s72.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r4-cur-s73.md", s73.trimEnd() + "\n");

const POOL = {
  1: [3, 5, 8, 14, 18, 22, 29, 37, 41, 44, 65, 97, 126],
  2: [3, 20, 23, 24, 39, 83, 95, 127, 128],
  3: [4, 5, 6, 13, 15, 18, 28, 40, 75, 115],
};
const names = { 1: "§7.1", 2: "§7.2", 3: "§7.3" };
const secs = { 1: s71, 2: s72, 3: s73 };
let regionW = 0;
for (const n of [1, 2, 3]) {
  const secTxt = secs[n];
  regionW += wc(secTxt);
  const c = citesOf(secTxt);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL[n].includes(x));
  const paras = secTxt.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`\n${names[n]} hiện tại: ${wc(secTxt)} từ · ${c.length} trích / ${uniq.length} nguồn · ${paras.length} đoạn (${paras.map(wc).join("/")})`);
  console.log(`  pool hợp lệ: ${off.length === 0 ? "ĐÚNG" : "★ LỆ: " + off.join(",")} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
  const high = uniq.filter((x) => x >= 129);
  if (high.length) console.log(`  ★ [129]+ trong ${names[n]}: ${high.join(",")} — phải bỏ`);
}
console.log(`\nvùng mở rộng (§7.1+§7.2+§7.3) hiện: ${regionW} từ → đích 4.300–4.600 (band cụm +3.000–3.400 từ 1.237)`);
console.log(`head (intro) + tail (§7.4–§7.12): ${wc(t) - regionW} từ — byte-identical sau splice`);

// first-appearance [126]/[127]/[128] hiện tại
const first = {};
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const x of m[1].split(/, ?/).map(Number)) if (x >= 126 && x <= 143 && !(x in first)) first[x] = m.index;
const faOrder = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
console.log(`first-appearance [126]→[143] hiện tại (phải monotonic giữ nguyên): ${faOrder.join(",")}`);
console.log(`  [126] first @§7.1 (${first[126] < g(2).i ? "OK" : "★LỆ"}) · [127] first @§7.2 · [128] first @§7.2 sau [127]: ${first[128] > first[127] ? "OK" : "★LỆ"}`);

// đếm tên hệ được phép (giữ mức hiện có)
for (const nm of ["TRIO", "FRAG", "MemOnce", "CobbleAI", "StructRAG", "ReCAP", "SkinMind", "CommunityKG", "MegaRAG"]) {
  const n = (t.match(new RegExp(nm, "g")) || []).length;
  const inRegion = [1, 2, 3].reduce((a, k) => a + (secs[k].match(new RegExp(nm, "g")) || []).length, 0);
  console.log(`tên '${nm}': toàn body ${n} lượt (trong vùng: ${inRegion})`);
}

// ranh giới splice
console.log(`\nmở §7.4 (đuôi — phải giữ byte): ${JSON.stringify(t.slice(g(4).i, g(4).i + 60))}`);
console.log(`đuôi intro (đầu — phải giữ byte): ${JSON.stringify(t.slice(g(1).i - 100, g(1).i))}`);
console.log(`cuối §7.3 hiện (kết vùng): ${JSON.stringify(s73.slice(-90))}`);
await db.$disconnect();
