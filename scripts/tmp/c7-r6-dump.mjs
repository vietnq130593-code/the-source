// ĐỢT 7 CH7 (18/12/2026) — DUMP BODY:CH7 POST-ĐỢT-6 (input cho mở rộng cụm 3 DRAGIN §7.5 · b7).
// CHỈ ĐỌC — khuôn c7-r5-dump.mjs thu về MỘT vùng. Outputs:
//   c7-r6-body.md       (toàn body hiện tại 12.820 — đối chiếu + rollback tham chiếu)
//   c7-r6-cur-s75.md    (snapshot §7.5 — VÙNG THAY của đợt 7; source skeleton 27 câu)
// Console: baseline tổng + từng mục, trích/pool §7.5, first-appearance [126]–[143],
// ranh giới splice, đếm tên hệ + keep-level, 衜 probe vùng mức câu.
// Ràng buộc cụm 3: MỘT vùng splice §7.5 (head intro+§7.1–§7.4 + tail §7.6–§7.12 byte-identical);
//   pool trích cứng §7.5 {3, 5, 12, 13, 15, 28} — CẤM [29]+... mọi bracket ngoài pool (mọi [126]+
//   đặc biệt cấm: [129]–[135] first @§7.6 sau vùng, [136]+ first @§7.9+). Bất biến toàn body:
//   chuỗi first-appearance [126]→[143] monotonic KHÔNG đổi (vùng chỉ tái dùng nguồn cũ).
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
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r6-body.md", t);
const wc = (s) => (s || "").match(/\S+/g)?.length || 0; // quy ước counter c7-key-map
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

console.log(`body:ch7 post-đợt-6: ${wc(t)} từ (kỳ vọng 12.820) · ${t.length} chars`);
if (wc(t) !== 12820) { console.error("★ Sai baseline — dừng điều tra"); process.exit(1); }
const idx = [...t.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], h: m[0].slice(3), i: m.index }));
if (idx.length !== 12) { console.error("★ Sai số mục — dừng"); process.exit(1); }
console.log("12 heading:", idx.map((x) => x.h.slice(0, 30)).join(" | "));

const g = (n) => idx.find((x) => x.s === n);
const s75 = t.slice(g(5).i, g(6).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r6-cur-s75.md", s75.trimEnd() + "\n");

const POOL75 = [3, 5, 12, 13, 15, 28];
{
  const c = citesOf(s75);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL75.includes(x));
  const paras = s75.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`\n§7.5 hiện tại (VÙNG THAY): ${wc(s75)} từ · ${c.length} trích / ${uniq.length} nguồn · ${paras.length} đoạn (${paras.map(wc).join("/")})`);
  console.log(`  pool hợp lệ {3,5,12,13,15,28}: ${off.length === 0 ? "ĐÚNG" : "★ LỆ: " + off.join(",")} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
  const high = uniq.filter((x) => x >= 126);
  if (high.length) console.log(`  ★ [126]+ trong §7.5: ${high.join(",")} — phải bỏ`);
}
console.log(`vùng mở rộng §7.5: 760 → đích 3.100–3.300 (band CỨNG) · delta cụm +2.500–2.800`);
console.log(`head (intro+§7.1–§7.4) + tail (§7.6–§7.12): ${wc(t) - wc(s75)} từ — nguyên vẹn sau splice`);
console.log(`body sau đợt 7 kỳ vọng: 12.060 + §7.5 mới ≈ 15.320–15.360 (band kế hoạch 14.000–16.100)`);

// first-appearance [126]–[143] hiện tại — bất biến monotonic, đợt 7 KHÔNG đổi
const first = {};
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const x of m[1].split(/, ?/).map(Number)) if (x >= 126 && x <= 143 && !(x in first)) first[x] = m.index;
const secOf = (i) => { let s = 0; for (const h of idx) if (h.i <= i) s = h.s; return s; };
const faOrder = Object.entries(first).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
console.log(`\nfirst-appearance [126]→[143] hiện tại (bất biến monotonic): ${faOrder.join(",")}`);
if (faOrder.join(",") !== Array.from({ length: 18 }, (_, i) => 126 + i).join(",")) { console.error("★ first-appearance lệch monotonic trước đợt 7 — dừng điều tra"); process.exit(1); }
for (const n of [129, 130, 131, 132, 133, 134, 135]) if (secOf(first[n]) !== 6) { console.error(`★ [${n}] first KHÔNG @§7.6`); process.exit(1); }
console.log("  [129]–[135] first ĐỀU @§7.6 (SAU vùng §7.5 — vùng cấm bracket [129]+) · [136]–[143] giữ mục");

// đếm tên hệ / cờ ownership / keep-level trong vùng
console.log("");
for (const nm of ["FLARE", "DRAGIN", "Forward-Looking", "token-level", "IRCoT", "Search-o1", "Section 7\\.4", "token by token"]) {
  console.log(`'${nm}': §7.5 ${(s75.match(new RegExp(nm, "g")) || []).length} · toàn body ${(t.match(new RegExp(nm, "g")) || []).length}`);
}

// ranh giới splice MỘT vùng
console.log(`\ncuối §7.4 (đầu vùng head giữ byte): ${JSON.stringify(t.slice(g(5).i - 80, g(5).i))}`);
console.log(`đầu §7.5 (heading vùng): ${JSON.stringify(s75.slice(0, 62))}`);
console.log(`cuối §7.5 (kết vùng): ${JSON.stringify(s75.slice(-80))}`);
console.log(`mở §7.6 (đầu tail giữ byte): ${JSON.stringify(t.slice(g(6).i, g(6).i + 55))}`);

// 衜 probe mức câu vùng hiện tại (đợt 7 GIỮ NGUYÊN — không tiêu dự trữ 11b)
console.log("\n衜 dự trữ cụm 3 — mức hiện tại PHẢI GIỮ SAU MỞ RỘNG:");
for (const w of ["mKG-RAG", "fairness-aware", "information manipulation", "bias amplification", "multimodal", "temporal and causal"]) {
  console.log(`  '${w}': §7.5 hiện ${((s75.match(new RegExp(w.replace(/-/g, "\\-"), "g")) || []).length)} (giữ đúng mức này trong bản mới)`);
}
await db.$disconnect();
