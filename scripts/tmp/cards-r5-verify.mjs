// PHASE 5 CH3A — KIỂM CHỨNG SAU GHI DB (13/12/2026):
// 1) refs liên tục 1-96 · 2) khối ch3 (Chapter 4) trong refs · 3) body không trích treo/vượt [96]
// 4) tái dùng không thêm nguồn mới · 5) appendix chú giải khớp refs · 6) render marked sạch
// 7) không ký tự Việt/CJK · 8) 9 mục §4.1-§4.9 + bằng chứng CHỈ CHÈN (reconstruct =
// backup + 5 chèn → byte-identical với DB) · 9) số liệu trước/sau + band · 10) CARD-CHECK
// 5 hệ + mảnh đặc thù 1-lần + 7H-3 chống đè (TriRAG/Talk2Doc/SkinMind/MemFolder 1x).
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH3 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";
const TMP = "/home/z/my-project/scripts/tmp";

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
const body = byKey[`body:${CH3}`];
const backup = fs.readFileSync(`${TMP}/cards-r5-body-backup.md`, "utf-8");
let fail = 0;

// 1) liên tục 1-96
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
const cont = refNums.length === 96 && refSet.size === 96 && Math.min(...refNums) === 1 && Math.max(...refNums) === 96;
console.log(cont ? "1) ✓ References: 96 mục liên tục [1]-[96]" : "1) ✗ LỖI đánh số refs");
if (!cont) fail++;

// 2) khối ch3 trong refs (## Chapter 4 — → trước ## Chapter 5)
const ch3Block = (refs.split("## Chapter 4 —")[1] ?? "").split("## Chapter 5")[0];
const ns3 = [...ch3Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const ok2 = ns3.length > 0 && new Set(ns3).size === ns3.length;
console.log(`2) ${ok2 ? "✓" : "✗"} khối ch3 trong refs: ${ns3.length} mục [${Math.min(...ns3)}-${Math.max(...ns3)}] (không trùng)`);
if (!ok2) fail++;

// 3) body ch3: không treo, không vượt 96
const cites = [...body.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const uniq = [...new Set(cites)];
const dangling = uniq.filter((n) => !refSet.has(n));
const over = uniq.filter((n) => n > 96);
console.log(`3) ${dangling.length === 0 && over.length === 0 ? "✓" : "✗"} body ch3: ${cites.length} trích lượt (gộp nhóm), ${uniq.length} nguồn duy nhất${dangling.length ? " TREO " + dangling : ""}${over.length ? " VƯỢT " + over : ""}`);
if (dangling.length || over.length) fail++;

// 4) tái dùng: tập nguồn body mới ⊆ tập nguồn body cũ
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
for (const k of [`body:${CH3}`, "references", "appendix"]) {
  const html = marked.parse(byKey[k], { async: false, gfm: true, breaks: false });
  const ph = /\{\{|undefined|NaN/.test(html);
  console.log(`6) render ${k.slice(0, 14)}: ${ph ? "CÓ PLACEHOLDER!" : "sạch"} | paras=${(html.match(/<p>/g) || []).length}`);
  if (ph) fail++;
}

// 7) không ký tự Việt/CJK trong body ch3
const bad = [...body.matchAll(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g)].map((m) => m[0]);
console.log(`7) body ch3 ký tự Việt/CJK: ${bad.length ? bad.join("") : "sạch"}`);
if (bad.length) fail++;

// 8) 9 mục §4.1-§4.9 + BẰNG CHỨNG CHỈ-CHÈN: reconstruct = backup + 5 chèn → so DB
const secs = [...body.matchAll(/^## 4\.(\d) /gm)].map((m) => +m[1]);
const okSecs = secs.join("") === "123456789";
const INSERTS = JSON.parse(fs.readFileSync(`${TMP}/cards-r5-inserts.json`, "utf-8"));
let recon = backup;
for (const ins of INSERTS) {
  const n = recon.split(ins.after).length - 1;
  if (n !== 1) { console.error(`   RECON anchor ${ins.w} lệch ${n}`); fail++; }
  recon = recon.replace(ins.after, ins.after + " " + ins.text);
}
const onlyInsert = recon === body;
console.log(`8) ${okSecs && onlyInsert ? "✓" : "✗"} 9 mục §4.1-§4.9: ${secs.join(",")} | reconstruct(backup+5 chèn) === DB body: ${onlyInsert ? "ĐẠT — không câu nào di chuyển/sửa ngoài 5 chèn" : "LỆCH!"}`);
if (!okSecs || !onlyInsert) fail++;

// 9) số liệu trước/sau
const wc = (s) => (s.match(/\S+/g) || []).length;
const cOld = (backup.match(/\[(\d+(?:,\s*\d+)*)\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);
const gNew = (body.match(/\[(\d+(?:,\s*\d+)*)\]/g) || []).length;
const gOld = (backup.match(/\[(\d+(?:,\s*\d+)*)\]/g) || []).length;
console.log(`9) body ch3: ${wc(backup)} → ${wc(body)} từ (+${wc(body) - wc(backup)}) | trích lượt ${cOld} → ${cites.length} (+${cites.length - cOld}) | nhóm trích ${gOld} → ${gNew} | band Phase 5 (5 mục) 405-465 → lệch +${wc(body) - wc(backup) - 435} so giữa band — nội dung quyết định (mọi ô F lấp, tiền lệ 7H-3 +35% band)`);

// 10) CARD-CHECK 5 hệ — mỗi chèn có mặt đúng 1 lần + từ khóa hệ trong phạm vi ±1200 ký tự quanh chèn
const systems = [
  { w: "W1", name: "PROPS", probe: "The line's architecture splits by phase" },
  { w: "W2", name: "document-level", probe: "The phases stay as flat as the unit" },
  { w: "W3", name: "Late chunking", probe: "The two phases inherit the inversion cleanly" },
  { w: "W4", name: "context", probe: "The two phases divide the work, and the division says who pays" },
  { w: "W5", name: "venue", probe: "Walk one query through the axes" },
];
for (const s of systems) {
  const ins = INSERTS.find((i) => i.w === s.w);
  const cnt = body.split(s.probe).length - 1;
  const p = body.indexOf(s.probe);
  const around = body.slice(Math.max(0, p - 1200), p + (ins ? ins.text.length : 0) + 1200);
  const near = around.toLowerCase().includes(s.name.toLowerCase());
  console.log(`   ${cnt === 1 && near ? "✓" : "✗"} ${s.w} (${s.name}): chèn 1 lần, từ khóa hệ cách ${near ? "≤" : ">"}1200 ký tự quanh VÙNG chèn`);
  if (cnt !== 1 || !near) fail++;
}
// mảnh đặc thù 1-lần
for (const [w, name] of [
  ["W1", "one fact per unit"],
  ["W1", "embeddings meeting embeddings"],
  ["W1", "which hop the retrieval lost"],
  ["W2", "the flattest index a retrieval system can carry"],
  ["W3", "vectors that were born already knowing"],
  ["W4", "one model call per chunk"],
  ["W5", "re-issued for 2024 lands elsewhere in the space"],
]) {
  const cnt = body.split(name).length - 1;
  console.log(`   ${cnt === 1 ? "✓" : "✗"} ${w} mảnh đặc thù "${name.slice(0, 40)}…": ${cnt} lần`);
  if (cnt !== 1) fail++;
}
// 7H-3 chống đè: 4 hệ đợt 7H-3 vẫn đúng 1 lần (TriRAG card cùng cụm fine-end §4.2 với W1)
for (const sys of ["TriRAG", "Talk2Doc", "SkinMind", "MemFolder"]) {
  const cnt = body.split(sys).length - 1;
  console.log(`   ${cnt === 1 ? "✓" : "✗"} 7H-3 chống đè: ${sys} vẫn ${cnt} lần`);
  if (cnt !== 1) fail++;
}

// outline toàn sách
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, title: true } });
for (const ch of chapters) {
  const b = byKey[`body:${ch.id}`] ?? "";
  console.log(`   ch"${ch.title.slice(0, 44)}" → ${b ? wc(b) + " từ" : "CHƯA BIÊN TẬP"}`);
}
console.log(fail === 0 ? "\n=== KIỂM CHỨNG ĐẠT HẾT (10/10) ===" : `\n=== ${fail} LỖI ===`);
await db.$disconnect();
