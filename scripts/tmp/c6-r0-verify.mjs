// ĐỢT 1 CH6 — VERIFY SẢN PHẨM ĐỢT 1 (17/12/2026): card 9 hệ + worklist đích + dump + 0 ghi DB
// Khuôn: c5-r0 (đợt 1 ch5 verify bằng review tay; ch6 nâng lên kiểm cơ khí + DB read-only).
// PASS/FAIL từng nhóm; KHÔNG ghi DB gì cả (chỉ đọc).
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const T = "/home/z/my-project/scripts/tmp/";
let pass = 0, fail = 0;
const ok = (name, cond, detail = "") => { if (cond) { pass++; console.log(`  PASS ${name}${detail ? " — " + detail : ""}`); } else { fail++; console.log(`  FAIL ${name}${detail ? " — " + detail : ""}`); } };

const wc = (s) => (s || "").trim() ? (s || "").trim().split(/\s+/).length : 0;

console.log("════ ĐỢT 1 CH6 — VERIFY (cards + worklist + dump + 0-ghi-DB) ════");

// ── 1. DB NGUYÊN VẸN (đợt 1 không ghi gì) ──
console.log("── 1. DB nguyên vẹn ──");
const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const bw = wc(bodySec?.contentMd);
ok("body:ch6 = 0 từ (đợt 1 KHÔNG ghi DB)", bw === 0, `thực tế ${bw}`);
const nArt = await db.article.count({ where: { chapterId: CH6, parentArticleId: null, status: { not: "rejected" } } });
ok("9 bài gốc nguyên vẹn", nArt === 9, `${nArt} bài`);
// refs/appendix không đổi (108 mục)
const refSec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
const nRefs = [...refSec.contentMd.matchAll(/^\[(\d+)\]/gm)].length;
ok("References sách 108 mục nguyên vẹn", nRefs === 108, `${nRefs} mục`);

// ── 2. DUMP ĐỦ ──
console.log("── 2. Dump 9 bài + book refs ──");
for (const f of ["c6-r0-bodies.txt", "c6-r0-refs.txt", "c6-r0-appendices.txt", "c6-r0-structure.txt", "c6-r0-book-refs.txt"]) {
  ok(`file ${f} tồn tại`, fs.existsSync(T + f));
}
const bodies = fs.readFileSync(T + "c6-r0-bodies.txt", "utf-8");
const tags = [...bodies.matchAll(/@@@@ \[(\d+)\]/g)].map(m => Number(m[1]));
ok("dump đủ 9 bài đúng thứ tự 1–9", JSON.stringify(tags) === JSON.stringify([1,2,3,4,5,6,7,8,9]), JSON.stringify(tags));
const struct = fs.readFileSync(T + "c6-r0-structure.txt", "utf-8");
const sumBody = Number((struct.match(/TỔNG body 9 bài: (\d+) từ/) || [])[1]);
ok("tổng body dump = 23.221 từ", sumBody === 23221, `${sumBody}`);

// ── 3. CARDS-INTERNAL PHẦN CH6: 9 hệ × 15 ô = 105 F + 30 N ──
console.log("── 3. Card 9 hệ ──");
const ci = fs.readFileSync(T + "cards-internal.md", "utf-8");
const ch6Idx = ci.indexOf("# CHƯƠNG 6 — SELF-REFLECTION");
ok("cards-internal có phần CHƯƠNG 6", ch6Idx > 0);
const ch6 = ci.slice(ch6Idx);
const sec = ch6.slice(0, ch6.indexOf("## ch6 — HỆ PHỤ"));
const rows = [...sec.matchAll(/^\| ([A-Za-z][^|()]*?)\s*\(§6\.\d\)\s*\| ?(?:[FN][*]?\|){14}[FN][*]?/gm)];
ok("9 hàng hệ chính trong bảng card", rows.length === 9, `${rows.length} hàng`);
let nF = 0, nN = 0;
for (const r of rows) {
  const cells = r[0].slice(r[0].indexOf("|", r[0].indexOf("§6."))).match(/[FN]\*?/g) || [];
  if (cells.length !== 15) { ok(`hàng 15 ô`, false, `${cells.length} ô`); continue; }
  for (const c of cells) { if (c === "N") nN++; else nF++; }
}
ok("tổng ô F = 105", nF === 105, `${nF}`);
ok("tổng ô N = 30", nN === 30, `${nN}`);
ok("105 + 30 = 135 = 9 hệ × 15 ô", nF + nN === 135);
// các bảng con
for (const h of ["## ch6 — HỆ PHỤ", "## ch6 — X CROSS-CHAPTER", "## ch6 — N 0 BẰNG CHỨNG", "## ch6 — CHÚ THÍCH Ô NẮNG", "## ch6 — QUYẾT ĐỊNH CROSS-CHAPTER"]) {
  ok(`mục "${h.slice(8)}" có mặt`, ch6.includes(h));
}
// bảng tái dùng có đủ các số khoá
for (const k of ["[13]", "[15]", "[37]", "[28]", "[12]", "[65]", "[49]", "[41]", "[21]", "[42]", "[6]", "[5]", "[4]", "[8]", "[18]", "[38]", "[1]", "[3]", "[40]", "[85]", "[82]"]) {
  ok(`bảng tái dùng chứa ${k}`, ch6.includes(k));
}
ok("17+ nguồn MỚI liệt kê (TRIO rút thành tái dùng)", (ch6.match(/MỚI/g) || []).length >= 17, `${(ch6.match(/MỚI/g) || []).length} lần MỚI`);
ok("TRIO = [14] TÁI DÙNG ghi trong cards", ch6.includes("TRIO = [14] TÁI DÙNG"));
ok("quy tắc N-cấm Self-RAG", /Self-RAG \| \*\*0 nhắc\*\*/.test(ch6));
ok("quy tắc CoVe dương tính giả", /dương tính giả.*coverage|coverage.*dương tính giả/.test(ch6));
ok("quy tắc 40–60% kép", ch6.includes("40–60% kép") || ch6.includes("40-60% kép") || ch6.includes("40–60% KÉP"));
ok("quy tắc STAR-RAG 28% cấm + CRAG 28% kèm ngữ cảnh", ch6.includes("28%") && ch6.includes("hallucination rates"));

// ── 4. WORKLIST: bảng phân bổ + 6 cụm + block sums trong band ──
console.log("── 4. Worklist ──");
const wl = fs.readFileSync(T + "c6-r0-worklist.md", "utf-8");
ok("worklist có bảng phân bổ 10 mục", wl.includes("## 0. BẢNG PHÂN BỔ ĐÍCH"));
for (const c of ["## 1. CỤM A", "## 2. CỤM B", "## 3. CỤM C", "## 4. CỤM D", "## 5. CỤM E", "## 6. CỤM F"]) ok(`cụm "${c.slice(4)}"`, wl.includes(c));
ok("ownership b2/b9 ghi rõ §6.3/§6.4", wl.includes("SỞ HỮU") && wl.includes("§6.3") && wl.includes("§6.4"));
ok("quy tắc ownership ở header", wl.includes("OWNERSHIP cặp b2+b9"));
ok("dự trữ 衜 từng cụm", (wl.match(/衜 dự trữ/g) || []).length >= 6, `${(wl.match(/衜 dự trữ/g) || []).length}`);
ok("tổng kiểm tra đích", wl.includes("## 7. TỔNG KIỂM TRA ĐÍCH"));
// skeleton + đích tổng khớp bảng 0
const skTarget = wl.match(/\*\*5\.120–5\.720\*\* \| \*\*19\.450–21\.350\*\*/);
ok("bảng 0 tổng skeleton 5.120–5.720 + đích 19.450–21.350", !!skTarget);
// block sums từng § đối chiếu đích (floor cho phép lệch ≤ 100 dưới band; high ≤ band + 100)
// region = từ heading "### §x" đến heading "### " KẾ TIẾP (tránh dính mục sau trong cùng cụm)
const secs = [
  ["§6.1", 3400, 3600], ["§6.2", 1550, 1750], ["§6.5", 1150, 1350], ["§6.3", 2700, 2900],
  ["§6.4", 1450, 1650], ["§6.6", 3000, 3200], ["§6.7", 2200, 2400], ["§6.8", 1250, 1400], ["§6.9", 2250, 2450],
];
let sumLo = 0, sumHi = 0;
for (const [h, lo, hi] of secs) {
  const start = wl.indexOf(`### ${h}`);
  const nextH = wl.indexOf("\n### ", start + 5);
  const region = wl.slice(start, nextH > 0 ? nextH : wl.length);
  const ranges = [...region.matchAll(/\| (\d{3})–(\d{3}) \| [CV/T/]+\s*\|/g)].map(m => [Number(m[1]), Number(m[2])]);
  const sLo = ranges.reduce((t, r) => t + r[0], 0), sHi = ranges.reduce((t, r) => t + r[1], 0);
  sumLo += sLo; sumHi += sHi;
  ok(`${h}: block sum ${sLo}–${sHi} trong band đích ${lo}–${hi} (dung sai floor −100/trần +100)`, sLo >= lo - 100 && sHi <= hi + 100);
}
ok("tổng block 9 mục ≈ 18.520–20.530 (cộng §6.10 → ≥ 19.020, khớp đích 19.450–21.350)", sumLo >= 18400 && sumLo <= 19000 && sumHi >= 20300 && sumHi <= 21000, `${sumLo}–${sumHi}`);
// §6.10 chốt
ok("§6.10 chốt + transition ch7 500–650", wl.includes("§6.10") && wl.includes("500–650"));
// quy tắc cấm number-collision trong worklist
ok("cấm lặp chuỗi 40-60% (ghi quy tắc)", /40–60%.*mỗi mục 1 lần|mỗi mục 1 lần.*40–60%/.test(wl) || wl.includes("40–60% kép"));
ok("CRAG −28% kèm hallucination rates", wl.includes("hallucination rates"));

// ── 5. TÁI DÙNG đối chiếu book refs thật (17 MỚI không trùng title đã có) ──
console.log("── 5. Nguồn mới vs book refs ──");
const bookRefs = fs.readFileSync(T + "c6-r0-book-refs.txt", "utf-8");
const newTitles = ["The Value of Thinking", "Uncertainty-Guided Adaptive", "When Expert Disagreement", "Agentic Large Language Models", "Experience-Handoff", "G-CAST", "Bridging Legal", "WebArena-Pro", "Auditable Financial", "Telecommunications using Knowledge Graphs", "police equipment", "Frequency-Aware Remasking", "Fisher Geometry", "Scaling Laws for Behavioral", "What Must a Model Tell", "Do Multimodal Models Decide", "FINCOSMOS"];
let nNew = 0;
for (const t of newTitles) {
  const inBook = new RegExp(`^\\[\\d+\\] [^.]*${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "im").test(bookRefs);
  if (!inBook) nNew++;
}
ok("17 nguồn mới đều CHƯA có trong book refs", nNew === 17, `${nNew}/17 xác nhận mới`);
ok("TRIO đã rút khỏi danh sách nguồn mới (tái dùng [14])", !newTitles.includes("TRIO"));
const reuseChecks = [["Read Less, Solve More", 21], ["TruthfulRAG", 13], ["mKG-RAG", 15], ["SkinMind", 65], ["PseudoAct", 49], ["KG-Anchored", 41], ["FRAG", 37], ["Respecting Temporal-Causal", 28], ["Think-on-Graph", 12], ["STAR-RAG", 6], ["From RAG to Memory", 87], ["TRIO", 14]];
for (const [t, num] of reuseChecks) {
  const re = new RegExp("^\\[" + num + "\\] ", "m");
  const mLine = bookRefs.match(re);
  const line = mLine ? bookRefs.slice(mLine.index, bookRefs.indexOf("\n", mLine.index) > 0 ? bookRefs.indexOf("\n", mLine.index) : bookRefs.length) : "";
  ok(`tái dùng [${num}] = ${t}`, line.toLowerCase().includes(t.toLowerCase().slice(0, 18)), line.slice(0, 60));
}

console.log(`\n════ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail > 0 ? 1 : 0);
