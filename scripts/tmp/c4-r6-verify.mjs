// ĐỢT 6 CH4 — KIỂM CHỨNG TỔNG THỂ SAU GHI DB (12/12/2026):
// 1) đánh số toàn sách liên tục 1-96 · 2) khối ch4 refs [83]-[96] đủ 14 mục
// 3) body ch4 không trích treo, không vượt [96] · 4) [81]/[13]/[23] tái dùng hợp lệ
// 5) appendix chú giải khớp mục refs · 6) render marked sạch · 7) không ký tự Việt/CJK
// 8) 9 mục 4.1-4.9 + intro/§4.1-§4.3 nguyên vẹn so backup đợt 5
// 9) tỷ lệ giữ nguyên liệu · 10) outline toàn sách
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/the-source/.env", "utf-8").split(/\r?\n/);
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
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
const body4 = byKey[`body:${CH4}`];
let fail = 0;

// 1) liên tục 1-96
const nums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const uniq = new Set(nums);
const continuous = nums.length === 96 && uniq.size === 96 && Math.min(...nums) === 1 && Math.max(...nums) === 96;
console.log(continuous ? "1) ✓ References: 96 mục liên tục [1]-[96]" : "1) ✗ LỖI đánh số refs");
if (!continuous) fail++;

// 2) khối ch4: 14 mục [83]-[96]
const ch4Block = refs.split("## Chapter 4")[1] ?? "";
const ns4 = [...ch4Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const ok4 = ns4.length === 14 && new Set(ns4).size === 14 && Math.min(...ns4) === 83 && Math.max(...ns4) === 96;
console.log(`2) ${ok4 ? "✓" : "✗"} khối ch4: ${ns4.length} mục [${Math.min(...ns4)}-${Math.max(...ns4)}]`);
if (!ok4) fail++;

// 3) body ch4: không treo, không vượt 96
const cites = [...body4.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const dangling = [...new Set(cites)].filter((n) => !uniq.has(n));
const over = [...new Set(cites)].filter((n) => n > 96);
console.log(`3) ${dangling.length === 0 && over.length === 0 ? "✓" : "✗"} body ch4: ${cites.length} trích, ${new Set(cites).size} nguồn duy nhất, ${dangling.length ? "TREO " + dangling.join(",") : "không treo"}${over.length ? " VƯỢT " + over.join(",") : ""}`);
if (dangling.length || over.length) fail++;

// 4) các trích tái dùng: [81] bandit-rag (đợt 6) + [13]/[23] (đợt 5)
const has81 = cites.includes(81), has13 = cites.includes(13), has23 = cites.includes(23);
console.log(`4) ${has81 && has13 && has23 ? "✓" : "✗"} [81] bandit-rag ${has81 ? "có" : "THIẾU"} · [13] truthfulrag ${has13 ? "có" : "THIẾU"} · [23] memonce ${has23 ? "có" : "THIẾU"} — đều mục refs sẵn (không đụng đánh số)`);
if (!has81 || !has13 || !has23) fail++;

// 5) appendix chú giải khớp mục refs theo số
const annos = [...appx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mismatch = 0;
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref) { console.log("   THIẾU ref", n); mismatch++; continue; }
  if (!ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) {
    console.log(`   KHÔNG KHỚP [${n}]: "${ref[1].slice(0, 40)}" vs "${t.slice(0, 40)}"`);
    mismatch++;
  }
}
console.log(`5) ${mismatch === 0 ? "✓" : "✗"} appendix: ${annos.length} chú giải khớp mục References`);
if (mismatch) fail++;

// 6) render marked sạch (body ch4 + refs + appendix)
const { marked } = require("marked");
for (const k of [`body:${CH4}`, "references", "appendix"]) {
  const html = marked.parse(byKey[k], { async: false, gfm: true, breaks: false });
  const ph = /\{\{|undefined|NaN/.test(html);
  console.log(`6) render ${k.slice(0, 16)}: ${ph ? "CÓ PLACEHOLDER!" : "sạch"} | paras=${(html.match(/<p>/g) || []).length}`);
  if (ph) fail++;
}

// 7) không ký tự Việt/CJK trong body ch4
const bad = [...body4.matchAll(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g)].map((m) => m[0]);
console.log(`7) body ch4 ký tự Việt/CJK: ${bad.length ? bad.join("") : "sạch"}`);
if (bad.length) fail++;

// 8) 9 mục 4.1-4.9 liền mạch + intro/§4.1-§4.3 nguyên vẹn so backup đợt 5
const secs = [...body4.matchAll(/^## 4\.(\d) /gm)].map((m) => +m[1]);
const okSecs = secs.join("") === "123456789";
const backup5 = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r6-body-backup.md", "utf-8");
const headNew = body4.slice(0, body4.indexOf("## 4.4 "));
const headOld = backup5.slice(0, backup5.indexOf("## 4.4 "));
const headOk = headNew === headOld;
console.log(`8) ${okSecs && headOk ? "✓" : "✗"} 9 mục 4.1-4.9: ${secs.join(",")} | intro + §4.1-§4.3 byte-identical với trước ghi: ${headOk ? "ĐẠT" : "LỆCH"}`);
if (!okSecs || !headOk) fail++;

// 9) tỷ lệ giữ nguyên liệu (2 thước, khuôn c4-plan-measure)
const wc4 = (body4.match(/\S+/g) || []).length;
console.log(`9) body ch4: ${wc4} từ | thước toàn bộ: ${(100 * wc4 / 26933).toFixed(1)}% (đích kế hoạch đợt 6 ≈ 44-46%) | thước core: ${(100 * wc4 / 21434).toFixed(1)}% | đợt 6: +${wc4 - 7289} từ`);

// 10) outline toàn sách
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true } });
for (const ch of chapters) {
  const b = byKey[`body:${ch.id}`] ?? "";
  console.log(`   ch"${ch.title.slice(0, 46)}" → ${b ? (b.match(/\S+/g) || []).length + " từ" : "CHƯA BIÊN TẬP"}`);
}
console.log(fail === 0 ? "\n=== KIỂM CHỨNG ĐẠT HẾT (10/10) ===" : `\n=== ${fail} LỖI ===`);
await db.$disconnect();
