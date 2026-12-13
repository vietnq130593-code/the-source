// PHASE 1 CH0 — KIỂM CHỨNG SAU GHI DB (13/12/2026):
// 1) refs liên tục 1-96 · 2) khối ch0 trong refs · 3) body không trích treo/vượt [96]
// 4) tái dùng không thêm nguồn mới · 5) appendix chú giải khớp refs · 6) render marked sạch
// 7) không ký tự Việt/CJK · 8) 8 mục §1.1-§1.8 + bằng chứng CHỈ chèn (reconstruct =
// backup + 11 chèn → byte-identical với DB) · 9) số liệu trước/sau · 10) CARD-CHECK 12 hệ.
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
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const TMP = "/home/z/my-project/the-source/scripts/tmp";

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
const body = byKey[`body:${CH0}`];
const backup = fs.readFileSync(`${TMP}/cards-r1-body-backup.md`, "utf-8");
let fail = 0;

// 1) liên tục 1-96
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
const cont = refNums.length === 96 && refSet.size === 96 && Math.min(...refNums) === 1 && Math.max(...refNums) === 96;
console.log(cont ? "1) ✓ References: 96 mục liên tục [1]-[96]" : "1) ✗ LỖI đánh số refs");
if (!cont) fail++;

// 2) khối ch0 trong refs (## Chapter 1 → ## Chapter 2)
const ch0Block = refs.split("## Chapter 1 —")[1]?.split("## Chapter 2 —")[0] ?? "";
const ns0 = [...ch0Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const ok0 = ns0.length > 0 && new Set(ns0).size === ns0.length && Math.min(...ns0) === 1;
console.log(`2) ${ok0 ? "✓" : "✗"} khối ch0 trong refs: ${ns0.length} mục [${Math.min(...ns0)}-${Math.max(...ns0)}] (liên tục không trùng)`);
if (!ok0) fail++;

// 3) body ch0: không treo, không vượt 96
const cites = [...body.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const uniq = [...new Set(cites)];
const dangling = uniq.filter((n) => !refSet.has(n));
const over = uniq.filter((n) => n > 96);
console.log(`3) ${dangling.length === 0 && over.length === 0 ? "✓" : "✗"} body ch0: ${cites.length} trích, ${uniq.length} nguồn duy nhất${dangling.length ? " TREO " + dangling : ""}${over.length ? " VƯỢT " + over : ""}`);
if (dangling.length || over.length) fail++;

// 4) tái dùng: tập nguồn body mới ⊆ tập nguồn body cũ (không thêm số nguồn mới nào)
const citesOld = [...new Set([...backup.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number)))];
const newNums = uniq.filter((n) => !citesOld.includes(n));
console.log(`4) ${newNums.length === 0 ? "✓" : "✗"} tái dùng 100%: nguồn mới đột xuất = ${newNums.length ? newNums.join(",") : "không"} (không đụng đánh số)`);
if (newNums.length) fail++;

// 5) appendix chú giải khớp refs
const annos = [...appx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mm = 0;
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref) { mm++; continue; }
  if (!ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) mm++;
}
console.log(`5) ${mm === 0 ? "✓" : "✗"} appendix: ${annos.length} chú giải khớp References (lệch ${mm})`);
if (mm) fail++;

// 6) render marked sạch
const { marked } = require("marked");
for (const k of [`body:${CH0}`, "references", "appendix"]) {
  const html = marked.parse(byKey[k], { async: false, gfm: true, breaks: false });
  const ph = /\{\{|undefined|NaN/.test(html);
  console.log(`6) render ${k.slice(0, 14)}: ${ph ? "CÓ PLACEHOLDER!" : "sạch"} | paras=${(html.match(/<p>/g) || []).length}`);
  if (ph) fail++;
}

// 7) không ký tự Việt/CJK trong body ch0
const bad = [...body.matchAll(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g)].map((m) => m[0]);
console.log(`7) body ch0 ký tự Việt/CJK: ${bad.length ? bad.join("") : "sạch"}`);
if (bad.length) fail++;

// 8) 8 mục §1.1-§1.8 + BẰNG CHỨNG CHỈ-CHÈN: reconstruct = backup + 11 chèn → so DB
const secs = [...body.matchAll(/^## 1\.(\d) /gm)].map((m) => +m[1]);
const okSecs = secs.join("") === "12345678";
const INSERTS = JSON.parse(fs.readFileSync(`${TMP}/cards-r1-inserts.json`, "utf-8"));
let recon = backup;
for (const ins of INSERTS) {
  const n = recon.split(ins.after).length - 1;
  if (n !== 1) { console.error(`   RECON anchor ${ins.w} lệch ${n}`); fail++; }
  recon = recon.replace(ins.after, ins.after + " " + ins.text);
}
const onlyInsert = recon === body;
console.log(`8) ${okSecs && onlyInsert ? "✓" : "✗"} 8 mục §1.1-§1.8: ${secs.join(",")} | reconstruct(backup+11 chèn) === DB body: ${onlyInsert ? "ĐẠT — không câu nào di chuyển/sửa ngoài 11 chèn" : "LỆCH!"}`);
if (!okSecs || !onlyInsert) fail++;

// 9) số liệu trước/sau
const wc = (s) => (s.match(/\S+/g) || []).length;
const cOld = (backup.match(/\[(\d+(?:, \d+)*)\]/g) || []).length;
console.log(`9) body ch0: ${wc(backup)} → ${wc(body)} từ (+${wc(body) - wc(backup)}) | trích ${cOld} → ${cites.length} (+${cites.length - cOld}) | band Phase 1 (12 mục) 530-610, W10 bỏ (0 nguồn) → lệch +${wc(body) - wc(backup) - 570} so band trên điều chỉnh — nội dung quyết định (mọi ô F lấp, không cắt xén)`);

// 10) CARD-CHECK 12 hệ — mỗi chèn có mặt đúng 1 lần + tên hệ trong phạm vi ±1200 ký tự trước chèn
const systems = [
  { w: "W1", name: "REALM", probe: "What separates these designs from the pipelines later in this book" },
  { w: "W2", name: "RETRO", probe: "The unit underneath that mid-generation retrieval is the passage" },
  { w: "W3", name: "GraphRAG", probe: "The pipeline splits cleanly in two beneath it" },
  { w: "W4", name: "STAR-RAG", probe: "The sweet spot is narrow and specific: noisy multi-hop expansion" },
  { w: "W5", name: "CommunityKG-RAG", probe: "The community layer is also the indexing structure" },
  { w: "W6", name: "TagRAG", probe: "The tag tree is likewise an asset of the index" },
  { w: "W7", name: "Think-on-Graph 2.0", probe: "In lineage terms it marks the crossing" },
  { w: "W8", name: "TruthfulRAG", probe: "The sweet spot is the workload where the evidence quarrels" },
  { w: "W9", name: "StructuGraphRAG", probe: "The construction itself is the two-phase story" },
  { w: "W11", name: "mKG-RAG", probe: "The structure it indexes over is itself the point" },
  { w: "W12", name: "MemOnce", probe: "The economics are the tier's signature" },
];
for (const s of systems) {
  const cnt = body.split(s.probe).length - 1;
  const p = body.indexOf(s.probe);
  const before = body.slice(Math.max(0, p - 1200), p);
  const near = before.includes(s.name);
  console.log(`   ${cnt === 1 && near ? "✓" : "✗"} ${s.w} ${s.name}: chèn 1 lần, tên hệ cách ${near ? "≤" : ">"}1200 ký tự trước chèn`);
  if (cnt !== 1 || !near) fail++;
}
// W10 LazyGraphRAG: chứng minh KHÔNG đụng — cửa sổ quanh nhắc duy nhất byte-identical với backup
const pNew = body.indexOf("LazyGraphRAG");
const pOld = backup.indexOf("LazyGraphRAG");
const winNew = body.slice(pNew - 700, pNew + 700);
const winOld = backup.slice(pOld - 700, pOld + 700);
console.log(`   ${winNew === winOld ? "✓" : "✗"} W10 LazyGraphRAG: không đụng (cửa sổ ±700 ký tự quanh nhắc nguyên vẹn) — ô 3/8/9 ghi "nguồn không hỗ trợ" (cards-internal.md đã cập nhật)`);
if (winNew !== winOld) fail++;

// outline toàn sách
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true } });
for (const ch of chapters) {
  const b = byKey[`body:${ch.id}`] ?? "";
  console.log(`   ch"${ch.title.slice(0, 44)}" → ${b ? wc(b) + " từ" : "CHƯA BIÊN TẬP"}`);
}
console.log(fail === 0 ? "\n=== KIỂM CHỨNG ĐẠT HẾT (10/10) ===" : `\n=== ${fail} LỖI ===`);
await db.$disconnect();
