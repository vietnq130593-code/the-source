// ĐỢT 4 CH6 (18/12/2026) — VÁ 19 LƯỢT TRÍCH DẪN BODY + 1 ĐỒNG BỘ CHÚ GIẢI APPENDIX (P1–P20, xem c6-r3-review.md phần E).
// KHÔNG đụng đánh số: mọi lượt vá đổi/thêm/bỏ trích vào số ĐÃ CÓ [1]–[125]; KHÔNG đụng
// references. Guard idempotent + backup + verify byte-khớp sau ghi (khuôn c5-r3-patch.mjs).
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const T = "/home/z/my-project/scripts/tmp";

// ── 1. Đọc body + appendix hiện tại ──
const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
if (!sec) throw new Error("không tìm thấy body:ch6");
const body0 = sec.contentMd;
const apxSec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "appendix" } } });
if (!apxSec) throw new Error("không tìm thấy appendix");
const apx0 = apxSec.contentMd;
const words0 = (body0.match(/\S+/g) || []).length;

// ── 2. Guard idempotent: nếu cả 20 vá đã áp thì thoát ──
const BODY_PATCHES = [
  // [tên, chuỗi-tìm-ĐÚNG-1-lần, chuỗi-thay, lý do ngắn]
  ["P1 §6.1 waste thêm [49]",
   "burning computation without proportional accuracy [110].",
   "burning computation without proportional accuracy [110, 49].",
   "b1 dòng 17: without proportional gains in accuracy [4]→[49] — câu gộp đủ 2 nguồn"],
  ["P2 §6.1 high-stakes [112]→[1]",
   "and the rigorous validation those domains demand does not move inside the model [112].",
   "and the rigorous validation those domains demand does not move inside the model [1].",
   "b1 dòng 41: rigorous validation high-stakes [8]→[1]; [112] chỉ neo traceability/protocols"],
  ["P3 §6.1 domain-specific [112]→[1]",
   "domain-specific reflection [112], and the standardised evaluation protocols",
   "domain-specific reflection [1], and the standardised evaluation protocols",
   "b1 dòng 154: domain-specific reflection [8]→[1]"],
  ["P4 §6.2 components bỏ [11]",
   "cross-referencing web sources when rewriting cannot rescue the retrieval [11]. The evaluator scores four dimensions",
   "cross-referencing web sources when rewriting cannot rescue the retrieval. The evaluator scores four dimensions",
   "b5 dòng 450-455 component list KHÔNG trích (kiến trúc riêng b5); [2]→[11] chỉ neo công thức"],
  ["P5 §6.2 clause-1 thêm [18]",
   "The overheads are structural: every failure trigger adds processing steps; threshold tuning cuts both ways",
   "The overheads are structural: every failure trigger adds processing steps [18]; threshold tuning cuts both ways",
   "b5 dòng 535: failure trigger overhead [6]→[18] — clause 2 đã có [115] riêng"],
  ["P6 §6.2 applications thêm [116]",
   "current treatment protocols, live regulations, evolving telecom standards [40, 115]",
   "current treatment protocols, live regulations, evolving telecom standards [40, 116, 115]",
   "b5 dòng 551: legal current regulations [8]→[116]"],
  ["P7 §6.2 future thêm [40]",
   "edge deployments verifying locally before going outside [15].",
   "edge deployments verifying locally before going outside [15, 40].",
   "b5 dòng 557: adaptive thresholds [7]→[40]"],
  ["P8 §6.3 explainable thêm [37]",
   "explainable paths showing why a strategy was chosen [38].",
   "explainable paths showing why a strategy was chosen [38, 37].",
   "b2 dòng 276: Explainable AI [7]→[37]; [38] chỉ neo error-detection dòng 274"],
  ["P9 §6.4 temporal thêm [117]",
   "because information currency changes which intervention is worth its price [21, 28, 18, 41].",
   "because information currency changes which intervention is worth its price [21, 28, 18, 41, 117].",
   "b9 dòng 886: temporal reasoning / information currency [13,14]→[28],[117]"],
  ["P10 §6.6 binary [15]→[14]",
   "retrieved or not, ignoring quality, completeness, relevance [15].",
   "retrieved or not, ignoring quality, completeness, relevance [14].",
   "b7 dòng 655: binary treatment + failure modes [2]→[14]"],
  ["P11 §6.6 distribution thêm [119]",
   "or a distribution [3, 120].",
   "or a distribution [3, 120, 119].",
   "b7 dòng 707: distribution [6]→[119]"],
  ["P12 §6.6 applications bỏ [121]",
   "clinical decision support, scientific synthesis, legal research [65, 121].",
   "clinical decision support, scientific synthesis, legal research [65].",
   "b7 dòng 723 không trích; neo gần nhất [5]→[65]; [121]=robotics không neo 3 ứng dụng này"],
  ["P13 §6.7 tie [37]→[8]",
   "tie, each scoring high on a different metric [37].",
   "tie, each scoring high on a different metric [8].",
   "b8 dòng 747: tie claim [1]→[8]; [37] đã neo methods đầu câu"],
  ["P14 §6.7 pre/post [37,12]→[37,8]",
   "while correcting after preserves everything but prevents less [37, 12].",
   "while correcting after preserves everything but prevents less [37, 8].",
   "b8 dòng 789: keeps-reliable [1]→[8]; [12] không được trích trong mảng pre/post"],
  ["P15 §6.7 methods thêm [12]",
   "the ranking needs domain-specific evaluation methods it may not have [38].",
   "the ranking needs domain-specific evaluation methods it may not have [38, 12].",
   "b8 dòng 791: domain-specific evaluation methods [3]→[12]"],
  ["P16 §6.7 bias [37]→[8]",
   "A biased layer penalising novel-but-valid information is its own hallucination source [37].",
   "A biased layer penalising novel-but-valid information is its own hallucination source [8].",
   "b8 dòng 793: penalize novel-but-valid [1]→[8]"],
  ["P17 §6.8 soften bỏ 'with full confidence'",
   "returns an incomplete answer with full confidence [37, 17].",
   "returns an incomplete answer [37, 17].",
   "b4 dòng 378: 'incomplete or incorrect' — KHÔNG nói confidence"],
  ["P18 §6.9 approximate thêm [124]",
   "approximate reasoning for latency-bound deployments [18]; and expert override interfaces",
   "approximate reasoning for latency-bound deployments [124, 18]; and expert override interfaces",
   "b3 dòng 356: efficient algorithms + approximate reasoning [4,5]→[124],[18]"],
  ["P19 §6.10 ledger 60% đảo nghĩa",
   "reflection tokens moved basic error detection inside the model, priced at up to 60% of the tokens;",
   "reflection tokens moved basic error detection inside the model, at savings of up to 60% of the tokens;",
   "b1[11]→[21]: 60% là SAVINGS không phải bill — 'priced at' đọc thành chi phí, đảo nghĩa con số"],
];

const APX_PATCHES = [
  ["P20 appendix [112] đồng bộ sau P2/P3",
   "The agentic-survey citation: high-stakes domains — medical diagnosis, legal analysis, financial planning — where small errors carry outsized consequences and rigorous validation does not move inside the model, the traceability those domains demand from otherwise capable systems, domain-specific reflection, and the standardised evaluation protocols the field still lacks.",
   "The agentic-survey citation: the traceability high-stakes domains — medical diagnosis, legal analysis, financial planning — demand from otherwise capable systems, and the standardised evaluation protocols the field still lacks.",
   "2 mảng giờ trích [1] (P2/P3); [112] giữ traceability + protocols đúng b1[5] dòng 70/76/156"],
];

const allApplied = (text, patches) => patches.every(([, find]) => !text.includes(find));
if (allApplied(body0, BODY_PATCHES) && allApplied(apx0, APX_PATCHES)) {
  console.log("ĐÃ VÁ đợt 4 rồi (không còn chuỗi-tìm nào) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 3. Áp từng vá: chuỗi-tìm phải có mặt ĐÚNG 1 LẦN ──
function applyPatches(text, patches, label) {
  let out = text;
  for (const [name, find, repl, why] of patches) {
    const nFind = out.split(find).length - 1;
    if (nFind === 0 && out.includes(repl)) { console.log(`   ${name}: đã vá trước đó — bỏ qua`); continue; }
    if (nFind !== 1) throw new Error(`${label} ${name}: chuỗi-tìm xuất hiện ${nFind} lần (kỳ vọng 1) — dừng an toàn`);
    if (out.includes(repl)) throw new Error(`${label} ${name}: chuỗi-thay đã có mặt trước khi vá — double-check`);
    out = out.replace(find, repl);
    console.log(`   ${name}: VÁ OK — ${why}`);
  }
  return out;
}
const body1 = applyPatches(body0, BODY_PATCHES, "[body]");
const apx1 = applyPatches(apx0, APX_PATCHES, "[appendix]");
if (body1 === body0 && apx1 === apx0) throw new Error("không có thay đổi nào được áp — logic lỗi");

// ── 4. Kiểm băng + không đụng cấu trúc ──
const words1 = (body1.match(/\S+/g) || []).length;
if (Math.abs(words1 - words0) > 10) throw new Error(`body đổi độ dài bất thường: ${words0} → ${words1} (kỳ vọng ±≤10)`);
const cites1 = [...body1.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const dang = [...new Set(cites1)].filter((n) => n < 1 || n > 125);
if (dang.length) throw new Error("trích ngoài [1]-[125] sau vá: " + dang.join(","));
const heads = [...body1.matchAll(/^## 6\.(\d+)/gm)].map((m) => +m[1]);
if (heads.join(",") !== "1,2,3,4,5,6,7,8,9,10") throw new Error("10 heading sai sau vá: " + heads.join(","));
const cjk = body1.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (cjk) throw new Error("ký tự Việt/CJK sau vá: " + cjk.join(""));
if (/\{\{ch6-/.test(body1)) throw new Error("placeholder {{ch6- còn sót");
if (body1.includes("TODO") || body1.includes("XXX")) throw new Error("TODO/XXX xuất hiện");
console.log(`body sau vá: ${words0} → ${words1} từ (±${Math.abs(words1 - words0)}) | trích ${cites1.length} lượt / ${new Set(cites1).size} nguồn | 10 heading OK | 0 Việt/CJK | 0 placeholder`);

// ── 5. Backup ──
fs.mkdirSync(`${T}/c6-r3-backups`, { recursive: true });
fs.writeFileSync(`${T}/c6-r3-backups/body-before-patch.md`, body0);
fs.writeFileSync(`${T}/c6-r3-backups/appendix-before-patch.md`, apx0);
console.log("backup → c6-r3-backups/body-before-patch.md + appendix-before-patch.md (rollback: ghi lại file này nếu cần)");

// ── 6. GHI 1 lần cả 2 section ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } }, data: { contentMd: body1 } });
console.log("GHI body:ch6 xong (P1–P19)");
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: "appendix" } }, data: { contentMd: apx1 } });
console.log("GHI appendix xong (P20 — đồng bộ chú giải [112])");

// ── 7. Verify byte-khớp sau ghi ──
const afterBody = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const afterApx = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "appendix" } } });
console.log(`byte-khớp body sau ghi: ${afterBody.contentMd === body1 ? "ĐÚNG" : "LỆCH!"}`);
console.log(`byte-khớp appendix sau ghi: ${afterApx.contentMd === apx1 ? "ĐÚNG" : "LỆCH!"}`);
// không đụng references
const refs = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: "references" } } });
const rNums = [...refs.contentMd.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log(`refs nguyên vẹn: ${rNums.length} mục (kỳ vọng 125) — ${rNums.length === 125 ? "ĐẠT" : "LỆCH!"} (đợt 4 không đụng)`);
await db.$disconnect();
