// ĐỢT 3 CH6 "Self-Reflection & Retrieval Error Correction" (18/12/2026) — CHỐT ĐÁNH SỐ [109]+ MAP MỘT LẦN.
// Khuôn c5-r2-finalize.mjs (map-một-lần): KHÔNG remap [1]-[108] (giữ số thật),
// map {{ch6-1..17}} → [109..125] theo thứ tự xuất hiện đầu (precheck verify: order 1→17 thẳng).
// GHI MỘT LẦN 3 section: body:ch6 + references + appendix (kế hoạch đợt 3: "đồng bộ
// References + Appendix + body trong MỘT lần ghi"). Body giữ nguyên độ dài ±0.
// Map group-based (an toàn hơn 4-pass vì body có dạng mid "[85, {{ch6-8}}, 41]" và
// pair "[{{ch6-11}}, {{ch6-12}}]" — precheck đếm: grpStart 5 · grpEnd 12 · mid 1 · pair 3 · bare 0).
// Idempotent: body không còn {{ch6- → thoát 'ĐÃ GHI'. Backup 3 section trước ghi.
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const T = "/home/z/my-project/scripts/tmp";
const refsBlock = fs.readFileSync(`${T}/c6-r2-refs-block.md`, "utf-8").trimEnd();
const appendixBlock = fs.readFileSync(`${T}/c6-r2-appendix-block.md`, "utf-8").trimEnd();

// ── 0. Kiểm tra khối chèn trước khi đụng DB ──
if (!/^## Chapter 6 — Self-Reflection & Retrieval Error Correction$/.test(refsBlock.split("\n")[0]))
  throw new Error("refs-block: heading dòng đầu sai");
const rb = [...refsBlock.matchAll(/^\[(\d+)\] /gm)].map((m) => +m[1]);
if (rb.join(",") !== "109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125")
  throw new Error("refs-block: 17 mục [109]-[125] sai: " + rb.join(","));
if (!/^## Chapter 6 — Self-Reflection & Retrieval Error Correction$/.test(appendixBlock.split("\n")[0]))
  throw new Error("appendix-block: heading dòng đầu sai");
if (!/### Annotated sources/.test(appendixBlock) || !/### Datasets and evaluation metrics/.test(appendixBlock))
  throw new Error("appendix-block: thiếu mục con chuẩn");
const annNums = [...appendixBlock.matchAll(/\*\*\[(\d+)\] /g)].map((m) => +m[1]);
if (annNums.join(",") !== rb.join(","))
  throw new Error("appendix-block: 17 chú giải không khớp [109]-[125]: " + annNums.join(","));
// title chú giải khớp chuỗi refs-block
const refTitle = (n) => {
  const line = (refsBlock.match(new RegExp(`^\\[${n}\\] (.+)$`, "m")) || [])[1] || "";
  return line.split(" — ")[0].replace(/\.$/, "").trim();
};
let annMismatch = [];
for (const n of rb) {
  const ann = (appendixBlock.match(new RegExp(`\\*\\*\\[${n}\\] (.+?)\\.\\*\\*`)) || [])[1] || "";
  if (ann.trim() !== refTitle(n)) annMismatch.push(`[${n}] "${ann.trim()}" ≠ "${refTitle(n)}"`);
}
if (annMismatch.length) throw new Error("appendix chú giải lệch title:\n" + annMismatch.join("\n"));
const cjk = (refsBlock + appendixBlock).match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (cjk) throw new Error("Khối chèn có ký tự Việt/CJK: " + cjk.join(""));
// DOI entry: đúng 7 entry có DOI — 9 Hugging Face + 1 arXiv không DOI
const doiNums = [...refsBlock.matchAll(/^\[(\d+)\].*DOI: /gm)].map((m) => +m[1]);
if (doiNums.join(",") !== "110,112,115,116,118,123,125")
  throw new Error("entry có DOI sai (kỳ vọng 110,112,115,116,118,123,125): " + doiNums.join(","));
console.log("khối chèn: refs 17 mục [109]-[125] + appendix (17 chú giải + datasets) — hợp lệ, 0 Việt/CJK, DOI 7 entry đúng");

// ── 1. Đọc DB: body ch6 + references + appendix ──
const keys = [`body:${CH6}`, "references", "appendix"];
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: keys } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
for (const k of keys) if (!byKey[k]) throw new Error(`Thiếu section ${k} trong DB`);

// ── 2. Guard idempotent ──
const body0 = byKey[`body:${CH6}`];
if (!/\{\{ch6-\d+\}\}/.test(body0)) {
  console.log("ĐÃ GHI đợt 3 rồi (body không còn {{ch6-n}}) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 3. Validate body trước map ──
const words0 = (body0.match(/\S+/g) || []).length;
const phNums = [...body0.matchAll(/\{\{ch6-(\d+)\}\}/g)].map((m) => +m[1]);
const phSet = [...new Set(phNums)].sort((a, b) => a - b);
if (phSet.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17")
  throw new Error("placeholder không đủ 1..17: " + phSet.join(","));
// thứ tự xuất hiện đầu phải 1→17 (precheck đã verify)
const firstIdx = new Map();
for (const m of body0.matchAll(/\{\{ch6-(\d+)\}\}/g)) if (!firstIdx.has(+m[1])) firstIdx.set(+m[1], m.index);
const firstOrder = [...firstIdx.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
if (firstOrder.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17")
  throw new Error("thứ tự xuất hiện đầu không phải 1→17: " + firstOrder.join(","));
const cites0 = [...body0.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const over0 = [...new Set(cites0)].filter((n) => n > 108);
if (over0.length) throw new Error("đã có trích >108 trước map (cấm đợt 2): " + over0.join(","));
console.log(`body trước map: ${words0} từ | placeholder ${phNums.length} lượt / 17 nguồn | trích tái dùng ${cites0.length} lượt`);

// refs hiện tại: 108 mục liên tục, kết thúc khối ch5
const refs0 = byKey.references;
const refNums0 = [...refs0.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet0 = new Set(refNums0);
if (refNums0.length !== 108 || refSet0.size !== 108)
  throw new Error(`refs kỳ vọng 108 mục duy nhất, thực tế ${refNums0.length}/${refSet0.size}`);
if (Math.max(...refNums0) !== 108 || Math.min(...refNums0) !== 1)
  throw new Error("refs không liên tục 1-108");
if (/## Chapter 6/.test(refs0)) throw new Error("refs ĐÃ có khối Chapter 6 — double-check trước khi chép");
const app0 = byKey.appendix;
if (/## Chapter 6/.test(app0)) throw new Error("appendix ĐÃ có khối Chapter 6 — double-check");
console.log(`refs trước: 108 mục liên tục | appendix ${app0.length} chars, chưa có khối ch6`);

// ── 4. Map MỘT LẦN: {{ch6-n}} → [108+n] — group-based (mọi dạng bracket) + bare ──
let grpCount = 0, grpPh = 0, bare = 0;
let body1 = body0.replace(/\[([^\]]*)\]/g, (m, inner) => {
  if (!inner.includes("{{ch6-")) return m;
  const parts = inner.split(",").map((p) => {
    const t = p.trim();
    const mm = t.match(/^\{\{ch6-(\d+)\}\}$/);
    if (mm) return String(108 + Number(mm[1]));
    if (/^\d+$/.test(t)) return t;
    throw new Error("Bracket chứa phần tử lạ: " + JSON.stringify(m));
  });
  grpCount++;
  grpPh += (inner.match(/\{\{ch6-\d+\}\}/g) || []).length;
  return "[" + parts.join(", ") + "]";
});
body1 = body1.replace(/\{\{ch6-(\d+)\}\}/g, (_m, d) => { bare++; return "[" + (108 + Number(d)) + "]"; });
if (/\{\{ch6-/.test(body1)) throw new Error("map xong vẫn còn placeholder — lỗi logic");
if (grpPh + bare !== phNums.length)
  throw new Error(`map được ${grpPh}(nhóm)+${bare}(trần)=${grpPh + bare} ≠ ${phNums.length} lượt placeholder`);
console.log(`map: ${grpCount} nhóm bracket (${grpPh} lượt) + ${bare} lượt trần = ${grpPh + bare}/88`);
const words1 = (body1.match(/\S+/g) || []).length;
if (words1 !== words0) throw new Error(`body đổi độ dài sau map: ${words0} → ${words1} (chuẩn ±0)`);
const cites1 = [...body1.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq1 = [...new Set(cites1)];
const dangling1 = uniq1.filter((n) => n < 1 || n > 125);
if (dangling1.length) throw new Error("trích ngoài [1]-[125] sau map: " + dangling1.join(","));
const newsCited = uniq1.filter((n) => n >= 109);
if (newsCited.length !== 17) throw new Error("17 nguồn mới thiếu mặt: " + newsCited.join(","));
const newCiteCount = cites1.filter((n) => n >= 109).length;
if (newCiteCount !== phNums.length) throw new Error(`trích mới sau map ${newCiteCount} ≠ ${phNums.length} lượt placeholder`);
console.log(`body sau map: ${words1} từ (±0) | trích mới [109]-[125]: ${newCiteCount} lượt / 17 nguồn | tổng trích ${cites1.length} lượt / ${uniq1.length} nguồn`);

// ── 5. Ghép refs + appendix mới ──
const refs1 = refs0.trimEnd() + "\n\n" + refsBlock + "\n";
const app1 = app0.trimEnd() + "\n\n" + appendixBlock + "\n";
const refNums1 = [...refs1.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
if (refNums1.length !== 125) throw new Error(`refs sau ghép kỳ vọng 125 mục, thực tế ${refNums1.length}`);
for (let i = 1; i <= 125; i++) if (!refNums1.includes(i)) throw new Error(`refs sau ghép thiếu [${i}]`);
if (new Set(refNums1).size !== 125) throw new Error("refs sau ghép có số trùng");
const cjk2 = (refs1.slice(refs0.length) + app1.slice(app0.length)).match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (cjk2) throw new Error("phần ghép có ký tự Việt/CJK: " + cjk2.join(""));

// ── 6. Backup 3 section cũ ──
fs.mkdirSync(`${T}/c6-r2-backups`, { recursive: true });
fs.writeFileSync(`${T}/c6-r2-backups/body-before-map.md`, body0);
fs.writeFileSync(`${T}/c6-r2-backups/references-108.md`, refs0);
fs.writeFileSync(`${T}/c6-r2-backups/appendix-5chuong.md`, app0);
console.log("backup 3 section → c6-r2-backups/ (rollback: ghi lại file tương ứng nếu cần)");

// ── 7. GHI MỘT LẦN 3 section ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } }, data: { contentMd: body1 } });
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: "references" } }, data: { contentMd: refs1 } });
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: "appendix" } }, data: { contentMd: app1 } });
console.log("GHI MỘT LẦN xong: body:ch6 (map [109]-[125]) + references (108→125 mục) + appendix (khối ch6)");

// ── 8. Verify nhanh sau ghi ──
const after = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: keys } } });
const ak = Object.fromEntries(after.map((r) => [r.key, r.contentMd]));
const bA = ak[`body:${CH6}`], rA = ak.references, aA = ak.appendix;
const wA = (bA.match(/\S+/g) || []).length;
const phA = [...bA.matchAll(/\{\{ch6-\d+\}\}/g)].length;
const rAnums = [...rA.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const rAset = new Set(rAnums);
const cA = [...bA.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const dA = [...new Set(cA)].filter((n) => !rAset.has(n));
console.log(`SAU GHI: body ${wA} từ (kỳ vọng ${words0}) | placeholder còn: ${phA} | refs ${rAnums.length} mục liên tục 1-125: ${rAnums.length === 125 && rAset.size === 125 ? "ĐẠT" : "LỖI"} | trích body ${cA.length} lượt, treo: ${dA.length ? dA.join(",") : "không"}`);
console.log(`byte-khớp: body ${bA === body1 ? "ĐÚNG" : "LỆCH!"} | refs ${rA === refs1 ? "ĐÚNG" : "LỆCH!"} | appendix ${aA === app1 ? "ĐÚNG" : "LỖI!"}`);
const ch = await db.chapter.findUnique({ where: { id: CH6 } });
console.log(`chapter #${ch.order} "${ch.title}" — khớp Self-Reflection: ${/Self-Reflection/i.test(ch.title) ? "ĐÚNG" : "LỆCH!"}`);
await db.$disconnect();
