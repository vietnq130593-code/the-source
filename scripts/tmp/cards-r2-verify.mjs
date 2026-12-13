// PHASE 2 CH1 — KIỂM CHỨNG SAU GHI DB (13/12/2026):
// 1) refs liên tục 1-96 · 2) khối ch1 trong refs · 3) body không trích treo/vượt [96]
// 4) tái dùng không thêm nguồn mới · 5) appendix chú giải khớp refs · 6) render marked sạch
// 7) không ký tự Việt/CJK · 8) 9 mục §2.1-§2.9 + bằng chứng CHỈ CHÈN (reconstruct =
// backup + 6 chèn → byte-identical với DB) · 9) số liệu trước/sau · 10) CARD-CHECK 6 hệ.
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
const CH1 = "a558759c-d86b-44e0-88d2-3e1d21184537";
const TMP = "/home/z/my-project/the-source/scripts/tmp";

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
const body = byKey[`body:${CH1}`];
const backup = fs.readFileSync(`${TMP}/cards-r2-body-backup.md`, "utf-8");
let fail = 0;

// 1) liên tục 1-96
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
const cont = refNums.length === 96 && refSet.size === 96 && Math.min(...refNums) === 1 && Math.max(...refNums) === 96;
console.log(cont ? "1) ✓ References: 96 mục liên tục [1]-[96]" : "1) ✗ LỖI đánh số refs");
if (!cont) fail++;

// 2) khối ch1 trong refs (## Chapter 2 — Query Transformation → hết/cụm kế)
const ch1Block = refs.split("## Chapter 2 —")[1] ?? "";
const ns1 = [...ch1Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const ok1 = ns1.length > 0 && new Set(ns1).size === ns1.length;
console.log(`2) ${ok1 ? "✓" : "✗"} khối ch1 trong refs: ${ns1.length} mục [${Math.min(...ns1)}-${Math.max(...ns1)}] (không trùng)`);
if (!ok1) fail++;

// 3) body ch1: không treo, không vượt 96
const cites = [...body.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const uniq = [...new Set(cites)];
const dangling = uniq.filter((n) => !refSet.has(n));
const over = uniq.filter((n) => n > 96);
console.log(`3) ${dangling.length === 0 && over.length === 0 ? "✓" : "✗"} body ch1: ${cites.length} trích (gộp nhóm), ${uniq.length} nguồn duy nhất${dangling.length ? " TREO " + dangling : ""}${over.length ? " VƯỢT " + over : ""}`);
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
for (const k of [`body:${CH1}`, "references", "appendix"]) {
  const html = marked.parse(byKey[k], { async: false, gfm: true, breaks: false });
  const ph = /\{\{|undefined|NaN/.test(html);
  console.log(`6) render ${k.slice(0, 14)}: ${ph ? "CÓ PLACEHOLDER!" : "sạch"} | paras=${(html.match(/<p>/g) || []).length}`);
  if (ph) fail++;
}

// 7) không ký tự Việt/CJK trong body ch1
const bad = [...body.matchAll(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g)].map((m) => m[0]);
console.log(`7) body ch1 ký tự Việt/CJK: ${bad.length ? bad.join("") : "sạch"}`);
if (bad.length) fail++;

// 8) 9 mục §2.1-§2.9 + BẰNG CHỨNG CHỈ-CHÈN: reconstruct = backup + 6 chèn → so DB
const secs = [...body.matchAll(/^## 2\.(\d) /gm)].map((m) => +m[1]);
const okSecs = secs.join("") === "123456789";
const INSERTS = JSON.parse(fs.readFileSync(`${TMP}/cards-r2-inserts.json`, "utf-8"));
let recon = backup;
for (const ins of INSERTS) {
  const n = recon.split(ins.after).length - 1;
  if (n !== 1) { console.error(`   RECON anchor ${ins.w} lệch ${n}`); fail++; }
  recon = recon.replace(ins.after, ins.after + " " + ins.text);
}
const onlyInsert = recon === body;
console.log(`8) ${okSecs && onlyInsert ? "✓" : "✗"} 9 mục §2.1-§2.9: ${secs.join(",")} | reconstruct(backup+6 chèn) === DB body: ${onlyInsert ? "ĐẠT — không câu nào di chuyển/sửa ngoài 6 chèn" : "LỆCH!"}`);
if (!okSecs || !onlyInsert) fail++;

// 9) số liệu trước/sau
const wc = (s) => (s.match(/\S+/g) || []).length;
const cOld = (backup.match(/\[(\d+(?:, \d+)*)\]/g) || []).length;
console.log(`9) body ch1: ${wc(backup)} → ${wc(body)} từ (+${wc(body) - wc(backup)}) | trích ${cOld} → ${cites.length} (+${cites.length - cOld}) | band Phase 2 (6 mục) 545-645 → lệch +${wc(body) - wc(backup) - 595} so giữa band — nội dung quyết định (mọi ô F lấp, không cắt xén)`);

// 10) CARD-CHECK 6 hệ — mỗi chèn có mặt đúng 1 lần + từ khóa hệ trong phạm vi ±1200 ký tự quanh chèn
const systems = [
  { w: "W1", name: "HyDE", probe: "What deploying it actually buys is worth spelling out" },
  { w: "W2", name: "rewrit", probe: "The repair's economics are also its lineage" },
  { w: "W3", name: "Step-back", probe: "The mechanics that produce the alignment are almost disarmingly simple" },
  { w: "W4", name: "sub-question", probe: "The split is entirely query-time work" },
  { w: "W5", name: "HybridRAG", probe: "The sweet spot it was built for is financial information extraction" },
  { w: "W6", name: "CobbleAI", probe: "The system's own constraints give that variant its shape" },
];
for (const s of systems) {
  const ins = INSERTS.find((i) => i.w === s.w);
  const cnt = body.split(s.probe).length - 1;
  const p = body.indexOf(s.probe);
  // cửa sổ quanh VÙNG chèn (trước + sau): §2.2 ch1 nêu tên HyDE ở câu kế sau chèn —
  // hệ r1 ch0 tên đều trước chèn, ch1 thì W1 tên nằm sau (khuôn anchor là câu mở mục)
  const around = body.slice(Math.max(0, p - 1200), p + (ins ? ins.text.length : 0) + 1200);
  const near = around.includes(s.name);
  console.log(`   ${cnt === 1 && near ? "✓" : "✗"} ${s.w} (${s.name}): chèn 1 lần, từ khóa hệ cách ${near ? "≤" : ">"}1200 ký tự quanh VÙNG chèn`);
  if (cnt !== 1 || !near) fail++;
}
// names chưa bị biến thể: 4 hệ chính phải có tên đúng chuẩn xuất hiện đúng 1 lần trong chèn mới
for (const [w, name] of [["W1", "pure query-side intervention"], ["W2", "terminology-mismatched question"], ["W3", "one abstraction call and one retrieval pass"], ["W4", "N retrievals and N intermediate generations"]]) {
  const cnt = body.split(name).length - 1;
  console.log(`   ${cnt === 1 ? "✓" : "✗"} ${w} mảnh đặc thù "${name.slice(0, 40)}…": ${cnt} lần`);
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
