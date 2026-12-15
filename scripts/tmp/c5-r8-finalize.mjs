// ĐỢT 8 CH5 (15/12/2026) — MỞ RỘNG CỤM D: §5.7 SiReRAG (b11).
// Khuôn c5-r7-finalize.mjs (guard idempotent + backup + verify sau ghi).
// Nội dung: giãn §5.7 641→~2.945 từ theo worklist c5-r0-worklist.md cụm D (12 khối D.1–D.12);
// KHÔNG đụng đánh số (refs nguyên vẹn 108, 0 nguồn mới — trích thẳng pool đã map:
// b11[1]→[106] SiReRAG · [2]→[13] · [3]→[5] · [4]→[15] · [5]→[8] · [6]→[43] · [7]→[28]
// · [8]→[88] RAPTOR · [9]→[105] Zhang · [10]→[87]).
// Ràng buộc đặc thù §5.7 (nơi [105]/[106] first-appear): được trích [105]/[106] nhưng
// [105] phải first TRƯỚC [106]; KHÔNG trích [97]–[104] (first @§5.3) và [107]/[108]
// (first @§5.10/§5.11) — giữ nguyên thứ tự first-appearance [97]→[108] đợt 3.
// HỒI QUY trong vùng thay thế: P6 đợt 4 ("The static hierarchy compounds the loss ... [105].")
// + câu mở khớp transition §5.6 ("The summary tree's own measurement is its indictment.")
// GIỮ NGUYÊN VĂN. 34% đúng 1 lượt @§5.7 (đúng 2 toàn chương cùng §5.3). 28%/42%/35% cấm @§5.7.
// RAG-Fus = đối chứng non-tree (đúng 1 name-drop, KHÔNG phải "3 pipeline").
// Splice 1 VÙNG: §5.7→trước §5.8 — head (intro+§5.1–§5.6) + tail (§5.8–§5.12) byte-identical.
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
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r8-draft.md", "utf-8");

// ── 1. Kiểm tra draft trước khi ghi ──
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
if (headsD.join(",") !== "5.7") throw new Error("Draft phải có đúng 1 heading 5.7: " + headsD.join(","));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
if (/\b28%/.test(draft)) throw new Error("Draft chứa 28% — số cấm ch2 §3.2");
if (/\b42%/.test(draft)) throw new Error("Draft chứa 42% — 42% chỉ được 1 lượt @§5.3");
if (/\b35%/.test(draft)) throw new Error("Draft chứa 35% — 35% chỉ được 1 lượt @§5.3");
if ((draft.match(/34%/g) || []).length !== 1) throw new Error("34% phải đúng 1 lượt @§5.7 (factual conflicts)");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const w57 = wc(draft);
console.log(`draft: §5.7 ${w57} từ (đích bảng 2.3: 2.900–3.100)`);
if (w57 < 2900 || w57 > 3100) throw new Error(`§5.7 ${w57} ngoài band 2.900–3.100`);
const cites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
const over = uniq.filter((n) => n > 108);
if (over.length) throw new Error("Số vượt [108] — cấm thêm nguồn mới: " + over.join(","));
// pool b11 đã map (bảng B key-map + [5]→[8] theo body đợt 2): chỉ 10 nguồn này
const pool = new Set([5, 8, 13, 15, 28, 43, 87, 88, 105, 106]);
const off = uniq.filter((n) => !pool.has(n));
if (off.length) throw new Error("§5.7 trích ngoài pool b11 đã map: " + off.join(","));
// [97]+ trong vùng: chỉ [105]/[106] — cấm [97]–[104] (first @§5.3) và [107]/[108] (first @§5.10/§5.11)
const hi97 = uniq.filter((n) => n >= 97);
const off97 = hi97.filter((n) => n !== 105 && n !== 106);
if (off97.length) throw new Error("§5.7 KHÔNG được trích [97]–[104]/[107]/[108]: " + off97.join(","));
const f105 = draft.indexOf("[105]"), f106 = draft.indexOf("[106]");
if (f105 < 0 || f106 < 0 || f105 >= f106) throw new Error("Thứ tự first [105] TRƯỚC [106] bị phá");
console.log(`trích: ${cites.length} lượt/${uniq.length} nguồn — trong pool b11; [105] first @${f105} < [106] first @${f106} OK`);
// HỒI QUY P6 đợt 4 (vá [88]→[105] — nằm trong vùng thay thế): giữ nguyên văn
const P6 = "The static hierarchy compounds the loss by forcing one predetermined structure onto every query, mismatching broad questions and specific ones alike [105].";
if (!draft.includes(P6)) throw new Error("Draft thiếu hồi quy P6 đợt 4 (static hierarchy [105])");
// Câu mở khớp transition đợt 7 (§5.6 kết nối §5.7)
if (!draft.includes("The summary tree\u0027s own measurement is its indictment.")) throw new Error("Draft thiếu câu mở §5.7 (transition §5.6)");
// N-cấm không name-drop
for (const banned of ["RAG-Star", "O1Replicant", "KARP", "GRAG"]) {
  if (new RegExp(`\\b${banned}\\b`).test(draft)) throw new Error(`N-cấm "${banned}" xuất hiện trong draft`);
}
// RAG-Fus: đối chứng non-tree đúng 1 name-drop; KHÔNG dùng "3 pipeline"
const rf = (draft.match(/RAG-Fus/g) || []).length;
if (rf !== 1) throw new Error(`RAG-Fus phải đúng 1 name-drop (thực ${rf})`);
if (/3 pipeline/.test(draft)) throw new Error("Không dùng '3 pipeline' — đối chứng non-tree là RAG-Fus");

// ── 2. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH5}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(rNums);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 108)`);
if (rNums.length !== 108) throw new Error("Refs phải nguyên vẹn 108 — thực " + rNums.length);
const dangling = uniq.filter((n) => !refSet.has(n));
if (dangling.length) throw new Error("Trích treo: " + dangling.join(","));

const cur = byKey[`body:${CH5}`];
if (!cur) throw new Error("body:ch5 không tồn tại");
const curW = wc(cur);
console.log(`body:ch5 hiện tại: ${curW} từ (kỳ vọng sau đợt 7 = 14.028)`);

// ── 3. Guard idempotent ──
if (cur.includes("Where a summary asserts, a triple records")) {
  console.log("ĐÃ GHI đợt 8 rồi (body chứa câu D.2 'Where a summary asserts, a triple records') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curW < 13950 || curW > 14100) throw new Error(`Body kỳ vọng 13.950–14.100 từ (post-đợt-7), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c5-r8-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r8-backups/body-before-expand.md", cur);
console.log("backup body cũ → c5-r8-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice 1 vùng (§5.7→trước §5.8) ──
const i57 = cur.indexOf("## 5.7 ");
const i58 = cur.indexOf("## 5.8 ");
if (i57 < 0 || i58 < 0 || i57 >= i58) throw new Error("Không tìm thấy ranh giới §5.7/§5.8 trong body");
const head = cur.slice(0, i57);            // intro + §5.1–§5.6
const tail = cur.slice(i58);              // §5.8–§5.12
const next = head + draft.trimEnd() + "\n\n" + tail;
const headOK = next.slice(0, i57) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: đầu ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · đuôi ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm D band worklist +1.900–2.400; band đợt 8 15.928–16.428 theo đúng số)`);
if (delta < 1900 - 60 || delta > 2400 + 60) throw new Error(`Cụm D +${delta} lệch band ước +1.900–2.400 (dung sai ±60)`);
if (nextW < 15600 || nextW > 16800) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 8 15.600–16.800`);
// kiểm 12 mục còn nguyên
const headsN = [...next.matchAll(/^## 5\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
// trích + treo sau ghép
const nCites = [...next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// first-appearance [97]+ giữ thứ tự
const first = new Map();
for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 97 && !first.has(n)) first.set(n, m.index);
const order = [...first.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]);
if (order.join(",") !== "97,98,99,100,101,102,103,104,105,106,107,108")
  throw new Error("Thứ tự xuất hiện đầu [97]→[108] bị phá: " + order.join(","));
// [105]/[106] first vẫn @§5.7; [100]–[104] first vẫn @§5.3
const i105 = next.indexOf("[105]"), i106 = next.indexOf("[106]");
if (!(i57 <= i105 && i105 < i58) || !(i57 <= i106 && i106 < i58)) throw new Error("[105]/[106] first phải nằm trong §5.7");
if (i105 >= i106) throw new Error("[105] phải first trước [106] trong §5.7");
// P6 + câu mở sau ghép
if (!next.includes(P6)) throw new Error("Sau ghép thiếu hồi quy P6");
if (!next.includes("The summary tree\u0027s own measurement is its indictment.")) throw new Error("Sau ghép thiếu câu mở §5.7");
// 34% toàn chương: đúng 2 lượt (§5.3 + §5.7)
const n34 = (next.match(/34%/g) || []).length;
if (n34 !== 2) throw new Error(`34% toàn chương phải đúng 2 lượt (§5.3 + §5.7), thực ${n34}`);

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ GHI ĐỢT 8 (chỉ section body:ch5 — References/Appendix/head+tail không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệp với nội dung ghép — cần rollback!");
console.log("OK — chạy c5-r8-verify.mjs để verify đầy đủ");
await db.$disconnect();
