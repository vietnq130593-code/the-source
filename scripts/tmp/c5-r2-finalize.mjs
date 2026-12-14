// ĐỢT 3 CH5 "Summary Trees & Knowledge Graphs" (15/12/2026) — CHỐT ĐÁNH SỐ [97]+ MAP MỘT LẦN.
// Khuôn c3-r5-finalize (map-một-lần) thuần hóa cho ch5: KHÔNG remap [1]-[96] (giữ số thật),
// chỉ map {{ch5-1..12}} → [97..108] theo thứ tự xuất hiện đầu (verify đợt 2: order 1→12 thẳng).
// GHI MỘT LẦN 3 section: body:ch5 + references + appendix (đúng plan v2 đợt 3:
// "đồng bộ References + Appendix + body trong MỘT lần ghi"). Body giữ nguyên độ dài ±0.
// Idempotent: body không còn {{ch5- → thoát 'ĐÃ GHI'. Backup 3 section trước ghi.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");

// tự parse .env — sandbox có DATABASE_URL file: đè sẵn, --env-file không ghi đè được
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
  console.error("DATABASE_URL trong .env không phải postgresql:// — dừng");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const T = "/home/z/my-project/scripts/tmp";
const refsBlock = fs.readFileSync(`${T}/c5-r2-refs-block.md`, "utf-8").trimEnd();
const appendixBlock = fs.readFileSync(`${T}/c5-r2-appendix-block.md`, "utf-8").trimEnd();

// ── 0. Kiểm tra khối chèn trước khi đụng DB ──
if (!/^## Chapter 5 — Summary Trees & Knowledge Graphs$/.test(refsBlock.split("\n")[0]))
  throw new Error("refs-block: heading dòng đầu sai");
const rb = [...refsBlock.matchAll(/^\[(\d+)\] /gm)].map((m) => +m[1]);
if (rb.join(",") !== "97,98,99,100,101,102,103,104,105,106,107,108")
  throw new Error("refs-block: 12 mục [97]-[108] sai: " + rb.join(","));
if (!/^## Chapter 5 — Summary Trees & Knowledge Graphs$/.test(appendixBlock.split("\n")[0]))
  throw new Error("appendix-block: heading dòng đầu sai");
if (!/### Annotated sources/.test(appendixBlock) || !/### Datasets and evaluation metrics/.test(appendixBlock))
  throw new Error("appendix-block: thiếu mục con chuẩn");
const annNums = [...appendixBlock.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]);
if (annNums.join(",") !== rb.join(","))
  throw new Error("appendix-block: 12 chú giải không khớp [97]-[108]: " + annNums.join(","));
const cjk = (refsBlock + appendixBlock).match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (cjk) throw new Error("Khối chèn có ký tự Việt/CJK: " + cjk.join(""));
console.log("khối chẹp: refs 12 mục [97]-[108] + appendix (12 chú giải + datasets) — hợp lệ, 0 Việt/CJK");

// ── 1. Đọc DB: body ch5 + references + appendix ──
const keys = [`body:${CH5}`, "references", "appendix"];
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: keys } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
for (const k of keys) if (!byKey[k]) throw new Error(`Thiếu section ${k} trong DB`);

// ── 2. Guard idempotent ──
const body0 = byKey[`body:${CH5}`];
if (!/\{\{ch5-\d+\}\}/.test(body0)) {
  console.log("ĐÃ GHI đợt 3 rồi (body không còn {{ch5-n}}) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 3. Validate body trước map ──
const words0 = (body0.match(/\S+/g) || []).length;
const phNums = [...body0.matchAll(/\{\{ch5-(\d+)\}\}/g)].map((m) => +m[1]);
const phSet = [...new Set(phNums)].sort((a, b) => a - b);
if (phSet.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12")
  throw new Error("placeholder không đủ 1..12: " + phSet.join(","));
// thứ tự xuất hiện đầu phải 1→12 (map thẳng n+96 — đã verify r3-check)
const firstIdx = new Map();
for (const m of body0.matchAll(/\{\{ch5-(\d+)\}\}/g)) if (!firstIdx.has(+m[1])) firstIdx.set(+m[1], m.index);
const firstOrder = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
if (firstOrder.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12")
  throw new Error("thứ tự xuất hiện đầu không phải 1→12: " + firstOrder.join(","));
const cites0 = [...body0.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const over0 = [...new Set(cites0)].filter((n) => n > 96);
if (over0.length) throw new Error("đã có trích >96 trước map (cấm đợt 2): " + over0.join(","));
console.log(`body trước map: ${words0} từ | placeholder ${phNums.length} lượt / 12 nguồn | trích tái dùng ${cites0.length} lượt`);

// refs hiện tại: 96 mục liên tục, kết thúc khối ch4
const refs0 = byKey.references;
const refNums0 = [...refs0.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet0 = new Set(refNums0);
if (refNums0.length !== 96 || refSet0.size !== 96)
  throw new Error(`refs kỳ vọng 96 mục duy nhất, thực tế ${refNums0.length}/${refSet0.size}`);
if (Math.max(...refNums0) !== 96 || Math.min(...refNums0) !== 1)
  throw new Error("refs không liên tục 1-96");
if (/## Chapter 5/.test(refs0)) throw new Error("refs ĐÃ có khối Chapter 5 — double-check trước khi chép");
const app0 = byKey.appendix;
if (/## Chapter 5/.test(app0)) throw new Error("appendix ĐÃ có khối Chapter 5 — double-check");
console.log(`refs trước: 96 mục liên tục | appendix: ${refNums0.length && app0.length} chars, chưa có khối ch5`);

// ── 4. Map MỘT LẦN: {{ch5-n}} → [96+n] — 4 pass theo ngữ pháp bracket ──
// (đợt 2 viết 3 dạng: "[n, {{ch5-n}}]" cuối nhóm · "[{{ch5-n}}, n]" đầu nhóm ·
//  "[{{ch5-n}}]" bracket thuần — thay số trần giữ bracket; và 6 lượt TRẦN ở §5.1
//  "grow {{ch5-1}}." không có bracket — thay bằng cả bracket. Phân loại node:
//  6 trần + 25 bracket thuần + 5 cuối nhóm + 1 đầu nhóm = 37 lượt.)
let body1 = body0;
const passCount = { grpEnd: 0, grpStart: 0, solo: 0, bare: 0 };
body1 = body1.replace(/\[(\d+(?:, )*)\{\{ch5-(\d+)\}\}\]/g, (_m, g1, d) => { passCount.grpEnd++; return `[${g1}${96 + Number(d)}]`; });
body1 = body1.replace(/\[\{\{ch5-(\d+)\}\}(, \d+(?:, \d+)*)\]/g, (_m, d, g2) => { passCount.grpStart++; return `[${96 + Number(d)}${g2}]`; });
body1 = body1.replace(/\[\{\{ch5-(\d+)\}\}\]/g, (_m, d) => { passCount.solo++; return `[${96 + Number(d)}]`; });
body1 = body1.replace(/\{\{ch5-(\d+)\}\}/g, (_m, d) => { passCount.bare++; return `[${96 + Number(d)}]`; });
if (/\{\{ch5-/.test(body1)) throw new Error("map xong vẫn còn placeholder — lỗi logic");
const mappedTotal = passCount.grpEnd + passCount.grpStart + passCount.solo + passCount.bare;
if (mappedTotal !== phNums.length) throw new Error(`map được ${mappedTotal} lượt ≠ ${phNums.length} placeholder có trong body`);
console.log(`map: cuối nhóm ${passCount.grpEnd} · đầu nhóm ${passCount.grpStart} · bracket thuần ${passCount.solo} · trần ${passCount.bare} = ${mappedTotal}/37`);
const words1 = (body1.match(/\S+/g) || []).length;
if (words1 !== words0) throw new Error(`body đổi độ dài sau map: ${words0} → ${words1} (chuẩn ±0)`);
const cites1 = [...body1.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq1 = [...new Set(cites1)];
const dangling1 = uniq1.filter((n) => n < 1 || n > 108);
if (dangling1.length) throw new Error("trích ngoài [1]-[108] sau map: " + dangling1.join(","));
const newsCited = uniq1.filter((n) => n >= 97);
if (newsCited.length !== 12) throw new Error("12 nguồn mới thiếu mặt: " + newsCited.join(","));
const newCiteCount = cites1.filter((n) => n >= 97).length;
if (newCiteCount !== phNums.length) throw new Error(`trích mới sau map ${newCiteCount} ≠ ${phNums.length} lượt placeholder`);
console.log(`body sau map: ${words1} từ (±0) | trích mới [97]-[108]: ${newCiteCount} lượt / 12 nguồn | tổng trích ${cites1.length} lượt / ${uniq1.length} nguồn`);

// ── 5. Ghép refs + appendix mới ──
const refs1 = refs0.trimEnd() + "\n\n" + refsBlock + "\n";
const app1 = app0.trimEnd() + "\n\n" + appendixBlock + "\n";
const refNums1 = [...refs1.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
if (refNums1.length !== 108) throw new Error(`refs sau ghép kỳ vọng 108 mục, thực tế ${refNums1.length}`);
for (let i = 1; i <= 108; i++) if (!refNums1.includes(i)) throw new Error(`refs sau ghép thiếu [${i}]`);
if (new Set(refNums1).size !== 108) throw new Error("refs sau ghép có số trùng");
const cjk2 = (refs1.slice(refs0.length) + app1.slice(app0.length)).match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (cjk2) throw new Error("phần ghép có ký tự Việt/CJK: " + cjk2.join(""));

// ── 6. Backup 3 section cũ ──
fs.mkdirSync(`${T}/c5-r2-backups`, { recursive: true });
fs.writeFileSync(`${T}/c5-r2-backups/body-before-map.md`, body0);
fs.writeFileSync(`${T}/c5-r2-backups/references-96.md`, refs0);
fs.writeFileSync(`${T}/c5-r2-backups/appendix-4chuong.md`, app0);
console.log("backup 3 section → c5-r2-backups/ (rollback: ghi lại file tương ứng nếu cần)");

// ── 7. GHI MỘT LẦN 3 section ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } }, data: { contentMd: body1 } });
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: "references" } }, data: { contentMd: refs1 } });
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: "appendix" } }, data: { contentMd: app1 } });
console.log("GHI MỘT LẦN xong: body:ch5 (map [97]-[108]) + references (96→108 mục) + appendix (khối ch5)");

// ── 8. Verify nhanh sau ghi ──
const after = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: keys } } });
const ak = Object.fromEntries(after.map((r) => [r.key, r.contentMd]));
const bA = ak[`body:${CH5}`], rA = ak.references, aA = ak.appendix;
const wA = (bA.match(/\S+/g) || []).length;
const phA = [...bA.matchAll(/\{\{ch5-\d+\}\}/g)].length;
const rAnums = [...rA.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const cA = [...bA.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const rAset = new Set(rAnums);
const dA = [...new Set(cA)].filter((n) => !rAset.has(n));
console.log(`SAU GHI: body ${wA} từ (kỳ vọng ${words0}) | placeholder còn: ${phA} | refs ${rAnums.length} mục liên tục 1-108: ${rAnums.length === 108 && rAset.size === 108 ? "ĐẠT" : "LỖI"} | trích body ${cA.length} lượt, treo: ${dA.length ? dA.join(",") : "không"}`);
console.log(`byte-khớp: body ${bA === body1 ? "ĐÚNG" : "LỆCH!"} | refs ${rA === refs1 ? "ĐÚNG" : "LỆCH!"} | appendix ${aA === app1 ? "ĐÚNG" : "LỆCH!"}`);
const ch = await db.chapter.findUnique({ where: { id: CH5 } });
console.log(`chapter #${ch.order} "${ch.title}" — khớp Summary Trees: ${/Summary Trees/i.test(ch.title) ? "ĐÚNG" : "LỆCH!"}`);
await db.$disconnect();
