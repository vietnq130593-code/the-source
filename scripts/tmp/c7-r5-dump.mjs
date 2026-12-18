// ĐỢT 6 CH7 (18/12/2026) — DUMP BODY:CH7 POST-ĐỢT-5 (input cho mở rộng cụm 2 mid-chain §7.4 + §7.6).
// CHỈ ĐỌC — khuôn c7-r4-dump.mjs. Outputs:
//   c7-r5-body.md       (toàn body hiện tại 9.558 — đối chiếu + rollback tham chiếu)
//   c7-r5-cur-s74.md / c7-r5-cur-s75.md / c7-r5-cur-s76.md (snapshot 3 mục — §7.5 tham chiếu ownership,
//   KHÔNG đụng; §7.4/§7.6 = 2 vùng thay)
// Console: baseline tổng + từng mục, trích/pool từng mục, first-appearance [129]–[135], ranh giới
// splice, đếm tên hệ, câu mở §7.7 (đuôi byte-identical), 衜 probe vùng.
// Ràng buộc cụm 2: HAI vùng splice (§7.4 thay · §7.5 NGUYÊN VĂN giữa 2 vùng · §7.6 thay); pool trích cứng:
//   §7.4 {3, 12, 37} · §7.6 {16, 129, 130, 131, 132, 133, 134, 135} — CẤM [136]+ trong vùng
//   (first @§7.9+); CẤM mọi nguồn khác. Bất biến: [129]–[135] first @§7.6 đúng thứ tự tăng dần.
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r5-body.md", t);
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

console.log(`body:ch7 post-đợt-5: ${wc(t)} từ (kỳ vọng 9.558) · ${t.length} chars`);
if (wc(t) !== 9558) { console.error("★ Sai baseline — dừng điều tra"); process.exit(1); }
const idx = [...t.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], h: m[0].slice(3), i: m.index }));
if (idx.length !== 12) { console.error("★ Sai số mục — dừng"); process.exit(1); }
console.log("12 heading:", idx.map((x) => x.h.slice(0, 34)).join(" | "));

const g = (n) => idx.find((x) => x.s === n);
const s74 = t.slice(g(4).i, g(5).i);
const s75 = t.slice(g(5).i, g(6).i);
const s76 = t.slice(g(6).i, g(7).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r5-cur-s74.md", s74.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r5-cur-s75.md", s75.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r5-cur-s76.md", s76.trimEnd() + "\n");

const POOL = { 4: [3, 12, 37], 6: [16, 129, 130, 131, 132, 133, 134, 135] };
const names = { 4: "§7.4", 6: "§7.6" };
const secs = { 4: s74, 6: s76 };
let regionW = 0;
for (const n of [4, 6]) {
  const secTxt = secs[n];
  regionW += wc(secTxt);
  const c = citesOf(secTxt);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL[n].includes(x));
  const paras = secTxt.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`\n${names[n]} hiện tại: ${wc(secTxt)} từ · ${c.length} trích / ${uniq.length} nguồn · ${paras.length} đoạn (${paras.map(wc).join("/")})`);
  console.log(`  pool hợp lệ: ${off.length === 0 ? "ĐÚNG" : "★ LỆ: " + off.join(",")} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
  const high = uniq.filter((x) => x >= 136);
  if (high.length) console.log(`  ★ [136]+ trong ${names[n]}: ${high.join(",")} — phải bỏ`);
}
console.log(`\nvùng mở rộng (§7.4+§7.6) hiện: ${regionW} từ → đích 4.100–4.350 (band cụm +3.000–3.400 từ ${regionW})`);
console.log(`§7.5 (KHÔNG ĐỤNG — ownership b7): ${wc(s75)} từ byte-identical giữa 2 vùng splice`);
console.log(`head (intro+§7.1–§7.3) + §7.5 + tail (§7.7–§7.12): ${wc(t) - regionW} từ — nguyên vẹn sau splice`);

// first-appearance [129]–[135] @§7.6 đúng thứ tự + [136]+ không đổi mục
const first = {};
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const x of m[1].split(/, ?/).map(Number)) if (x >= 126 && x <= 143 && !(x in first)) first[x] = m.index;
const secOf = (i) => { let s = 0; for (const h of idx) if (h.i <= i) s = h.s; return s; };
const faOrder = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
console.log(`\nfirst-appearance [126]→[143] hiện tại (phải monotonic giữ nguyên): ${faOrder.join(",")}`);
let ordOK = true;
for (const n of [129, 130, 131, 132, 133, 134, 135]) {
  if (secOf(first[n]) !== 6) { ordOK = false; console.log(`  ★ [${n}] first KHÔNG @§7.6 (đang @§${secOf(first[n])})`); }
}
for (let i = 129; i < 135; i++) if (!(first[i] < first[i + 1])) { ordOK = false; console.log(`  ★ first[${i}] >= first[${i + 1}]`); }
console.log(`  [129]–[135] first @§7.6 + thứ tự tăng dần: ${ordOK ? "OK" : "★LỆ"}`);
for (const n of [136, 137, 138, 139, 140, 141, 142, 143]) console.log(`  [${n}] first @§${secOf(first[n])} (giữ nguyên mục — chỉ [${n}] được thêm lượt trong vùng cấm)`);

// đếm tên hệ / cờ ownership trong vùng
console.log("");
for (const nm of ["FLARE", "IRCoT", "Search-o1", "DRAGIN", "Forward-Looking", "token-level", "Section 7.5"]) {
  console.log(`'${nm}': §7.4 ${(s74.match(new RegExp(nm, "g")) || []).length} · §7.6 ${(s76.match(new RegExp(nm, "g")) || []).length} · toàn body ${(t.match(new RegExp(nm, "g")) || []).length}`);
}

// ranh giới splice
console.log(`\nmở §7.7 (đuôi — phải giữ byte): ${JSON.stringify(t.slice(g(7).i, g(7).i + 55))}`);
console.log(`cuối §7.3 (đầu vùng head): ${JSON.stringify(t.slice(g(4).i - 90, g(4).i))}`);
console.log(`cuối §7.6 hiện (kết vùng 2): ${JSON.stringify(s76.slice(-90))}`);
console.log(`đầu §7.5 (giữa — nguyên văn): ${JSON.stringify(s75.slice(0, 60))}`);

// 衜 probe vùng hiện tại (phải = 0 ngay từ trước)
const reserve = ["time-varying", "Time-Varying", "risk-constrained", "operational graph", "hierarchical", "Hierarchical", "world model", "world-model", "repair"];
console.log("");
for (const w of reserve) {
  const n = ((s74 + s76).match(new RegExp(w.replace(/-/g, "\\-"), "g")) || []).length;
  console.log(`衜 '${w}' trong vùng hiện tại: ${n} (chuẩn 0)`);
}
await db.$disconnect();
