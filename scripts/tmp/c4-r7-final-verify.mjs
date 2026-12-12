// ĐỢT 7 CH4 — KIỂM CHỨNG TỔNG THỂ CUỐI (chốt chương, 12/12/2026):
// Khuôn 8 bước kế hoạch c4-rounds-plan.md đợt 7, mở rộng theo khuôn c3 đợt 6:
// 1) đánh số toàn sách liên tục 1-96 không trùng/thiếu · 2) không trích treo MỌI CHƯƠNG
// 3) mọi chú giải appendix khớp mục refs · 4) render marked sạch mọi phần đã biên tập
// 5) không ký tự Việt/CJK · 6) 9 mục 4.1-4.9 liền mạch + heading ## không trùng/thiếu
// 7) placeholder/định dạng sót toàn body ch4 + 3 chuỗi vá đợt 4 còn nguyên
// 8) chuyển tiếp ch3→ch4→ch5 · 9) đo tỷ lệ giữ nguyên liệu lần cuối · 10) outline toàn sách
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
const CH5_TITLE = "Summary Trees";

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
const body4 = byKey[`body:${CH4}`];
let fail = 0;
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true } });
const editedChs = chapters.filter((ch) => (byKey[`body:${ch.id}`] ?? "").trim());

// 1) liên tục 1-96, không trùng/thiếu
const nums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const uniq = new Set(nums);
const continuous = nums.length === 96 && uniq.size === 96 && Math.min(...nums) === 1 && Math.max(...nums) === 96;
console.log(continuous ? "1) ✓ References toàn sách: 96 mục liên tục [1]-[96], không trùng/thiếu" : "1) ✗ LỖI đánh số refs");
if (!continuous) fail++;

// 2) không trích treo MỌI CHƯƠNG đã biên tập
let danglingAll = 0;
for (const ch of editedChs) {
  const b = byKey[`body:${ch.id}`];
  const cites = [...b.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
  const dangling = [...new Set(cites)].filter((n) => !uniq.has(n));
  const over = [...new Set(cites)].filter((n) => n > 96);
  danglingAll += dangling.length + over.length;
  console.log(`2) ch "${ch.title.slice(0, 34)}": ${cites.length} trích — ${dangling.length + over.length === 0 ? "✓ không treo" : "✗ TREO/VƯỢT: " + [...dangling, ...over].join(",")}`);
}
if (danglingAll) fail++;

// 3) mọi chú giải appendix khớp mục refs
const annos = [...appx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mismatch = 0;
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref) { console.log("   THIẾU ref", n); mismatch++; continue; }
  if (!ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) {
    console.log(`   KHÔNG KHỚP [${n}]`);
    mismatch++;
  }
}
console.log(`3) ${mismatch === 0 ? "✓" : "✗"} appendix: ${annos.length} chú giải khớp ${annos.length}/96 mục References`);
if (mismatch) fail++;

// 4) render marked sạch mọi phần đã biên tập
const { marked } = require("marked");
for (const ch of editedChs) {
  const html = marked.parse(byKey[`body:${ch.id}`], { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { console.log(`4) ✗ body ch"${ch.title.slice(0, 20)}" CÓ PLACEHOLDER`); fail++; }
}
const refsHtml = marked.parse(refs, { async: false, gfm: true, breaks: false });
const appxHtml = marked.parse(appx, { async: false, gfm: true, breaks: false });
const renderOk = !/\{\{|undefined|NaN/.test(refsHtml + appxHtml);
console.log(`4) ${renderOk ? "✓" : "✗"} render marked sạch: ${editedChs.length} body + references (${(refsHtml.match(/<p>/g) || []).length} paras) + appendix (${(appxHtml.match(/<p>/g) || []).length} paras)`);
if (!renderOk) fail++;

// 5) không ký tự Việt/CJK mọi phần
const badRe = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/;
let badCount = 0;
for (const ch of editedChs) if (badRe.test(byKey[`body:${ch.id}`])) { console.log(`5) ✗ ký tự Việt/CJK trong ch"${ch.title.slice(0, 24)}"`); badCount++; }
if (badRe.test(refs)) { console.log("5) ✗ refs"); badCount++; }
if (badRe.test(appx)) { console.log("5) ✗ appendix"); badCount++; }
console.log(`5) ${badCount === 0 ? "✓" : "✗"} toàn phần sạch ký tự Việt/CJK`);
if (badCount) fail++;

// 6) heading ch4: 9 mục 4.1-4.9 liền mạch, ## không trùng
const hs = [...body4.matchAll(/^## (.+)$/gm)].map((m) => m[0]);
const secs = [...body4.matchAll(/^## 4\.(\d) /gm)].map((m) => +m[1]);
const dupH = hs.length !== new Set(hs).size;
console.log(`6) ${secs.join("") === "123456789" && !dupH ? "✓" : "✗"} 9 mục 4.1-4.9 liền mạch | ${hs.length} heading ##, không trùng: ${!dupH}`);
if (secs.join("") !== "123456789" || dupH) fail++;

// 7) placeholder sót + định dạng trích + 3 chuỗi vá đợt 4
const ph = (body4.match(/\{\{[^}]+\}\}/g) || []).length;
const phx = (body4.match(/TODO|TBD|XXX|【|undefined|NaN/g) || []).length;
const groups = [...body4.matchAll(/\[\d+(?:, \d+)+\]/g)].length;
const badGroup = [...body4.matchAll(/\[\d+,\d+\]/g)].length; // thiếu space sau dấu phẩy
const fix4 = [
  ["clinical 22%", "On clinical reasoning in healthcare the document advantage reaches up to 22%"],
  ["procedural 30%", "on procedural, step-based questions the gap reaches up to 30%, because sequences map naturally onto graph paths"],
  ["TCM 30%", "graph-based units outperform document retrieval by up to 30%"],
];
let fixOk = 0;
for (const [, s] of fix4) { if (body4.includes(s)) fixOk++; }
console.log(`7) ${ph === 0 && phx === 0 && badGroup === 0 && fixOk === 3 ? "✓" : "✗"} placeholder {{}}: ${ph} · TODO/XXX/【: ${phx} · nhóm gộp [n, n]: ${groups} (đúng format: ${badGroup === 0}) · 3 chuỗi vá đợt 4 còn nguyên: ${fixOk}/3`);
if (ph || phx || badGroup || fixOk !== 3) fail++;

// 8) chuyển tiếp ch3→ch4 + ch4→ch5
const head4 = body4.slice(0, body4.indexOf("## 4.1 "));
const ch3to4 = /Chapter 3 closed with the merged stream/i.test(head4);
const tail4 = body4.slice(body4.lastIndexOf("## 4.9 "));
const ch4to5 = /summary trees and knowledge graphs/i.test(tail4);
console.log(`8) ${ch3to4 && ch4to5 ? "✓" : "✗"} chuyển tiếp: ch3→ch4 mở đầu §4.1 ${ch3to4 ? "khớp" : "LỆCH"} · ch4→ch5 "${CH5_TITLE}" cuối §4.9 ${ch4to5 ? "khớp" : "LỆCH"}`);
if (!ch3to4 || !ch4to5) fail++;

// 9) đo tỷ lệ giữ nguyên liệu lần cuối
const wc4 = (body4.match(/\S+/g) || []).length;
const cites4 = [...body4.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
console.log(`9) body ch4: ${wc4} từ | giữ nguyên liệu: ${(100 * wc4 / 26933).toFixed(1)}% thước toàn bộ (26.933) / ${(100 * wc4 / 21434).toFixed(1)}% thước core (21.434) | ${cites4.length} trích lượt, ${new Set(cites4).size} nguồn duy nhất, ${[...body4.matchAll(/\[\d+(?:, \d+)+\]/g)].length} nhóm gộp`);

// 10) outline toàn sách + tổng từ biên tập
let total = 0;
for (const ch of chapters) {
  const b = byKey[`body:${ch.id}`] ?? "";
  const w = (b.match(/\S+/g) || []).length;
  if (w) total += w;
  console.log(`   ch "${ch.title.slice(0, 46)}" → ${b ? w + " từ" : "CHƯA BIÊN TẬP"}`);
}
console.log(`   TỔNG body 4 chương đã biên tập: ${total} từ`);
console.log(fail === 0 ? "\n=== KIỂM CHỨNG ĐỢT 7 ĐẠT HẾT (10/10) — CHƯƠNG 4 SẴN SÀNG CHỐT ===" : `\n=== ${fail} LỖI ===`);
await db.$disconnect();
