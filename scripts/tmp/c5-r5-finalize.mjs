// ĐỢT 5 CH5 (15/12/2026) — MỞ RỘNG CỤM A: §5.1 (b1) + §5.2 (b8).
// Khuôn c5-r1-finalize.mjs (guard idempotent + backup + verify sau ghi).
// Nội dung: giãn §5.1 538→~1.922 từ (8 khối A1.1–A1.8) + §5.2 417→~1.116 từ (6 khối A2.1–A2.6)
// theo worklist c5-r0-worklist.md cụm A; KHÔNG đụng đánh số (refs nguyên vẹn 108,
// không thêm nguồn mới — trích thẳng [1]–[108]); xử 2 mục deferred đợt 4:
// (1) A2.6 câu RAPTOR ô11 Scal "may limit scalability for extremely large corpora" trích [88];
// (2) A1.6 mệnh đề multi-agent viết lại theo phương án (a) — scope [68], bỏ chi tiết LRPLAN.
// Splice: thay đoạn từ "## 5.1 " đến trước "## 5.3 " — phần còn lại byte-identical.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r5-draft.md", "utf-8");

// ── 1. Kiểm tra draft trước khi ghi ──
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
if (headsD.join(",") !== "5.1,5.2") throw new Error("Draft phải có đúng 2 heading 5.1,5.2: " + headsD.join(","));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const h51 = draft.indexOf("## 5.1 "), h52 = draft.indexOf("## 5.2 ");
const w51 = wc(draft.slice(h51, h52)), w52 = wc(draft.slice(h52));
console.log(`draft: §5.1 ${w51} từ (đích 1.900–2.100) · §5.2 ${w52} từ (đích 1.100–1.300)`);
if (w51 < 1900 || w51 > 2100) throw new Error(`§5.1 ${w51} ngoài band 1.900–2.100`);
if (w52 < 1100 || w52 > 1300) throw new Error(`§5.2 ${w52} ngoài band 1.100–1.300`);
const cites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
const over = uniq.filter((n) => n > 108);
if (over.length) throw new Error("Số vượt [108] — cấm thêm nguồn mới: " + over.join(","));
// pool trích cụm A theo worklist (b1: [10,6,90,41,79,65,68,85,97,98,22,99] · b8: [88,10,5,6,1,15])
const c51 = [...draft.slice(h51, h52).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c52 = [...draft.slice(h52).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const pool51 = new Set([10, 6, 90, 41, 79, 65, 68, 85, 97, 98, 22, 99]);
const pool52 = new Set([88, 10, 5, 6, 1, 15]);
const off51 = [...new Set(c51)].filter((n) => !pool51.has(n));
const off52 = [...new Set(c52)].filter((n) => !pool52.has(n));
if (off51.length) throw new Error("§5.1 trích ngoài pool cụm A: " + off51.join(","));
if (off52.length) throw new Error("§5.2 trích ngoài pool cụm A: " + off52.join(","));
console.log(`trích: §5.1 ${c51.length} lượt/${new Set(c51).size} nguồn · §5.2 ${c52.length} lượt/${new Set(c52).size} nguồn — trong pool`);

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
console.log(`body:ch5 hiện tại: ${curW} từ (kỳ vọng skeleton đợt 4 = 6.375)`);

// ── 3. Guard idempotent ──
if (cur.includes("extremely large corpora")) {
  console.log("ĐÃ GHI đợt 5 rồi (body chứa câu Scal 'extremely large corpora') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (curW < 6300 || curW > 6450) throw new Error(`Body kỳ vọng 6.300–6.450 từ (post-đợt-4), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c5-r5-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r5-backups/body-before-expand.md", cur);
console.log("backup body cũ → c5-r5-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice ──
const i51 = cur.indexOf("## 5.1 The Structure Problem");
const i53 = cur.indexOf("## 5.3 HippoRAG");
if (i51 < 0 || i53 < 0 || i51 >= i53) throw new Error("Không tìm thấy ranh giới §5.1/§5.3 trong body");
const head = cur.slice(0, i51);
const tail = cur.slice(i53);
const next = head + draft.trimEnd() + "\n\n" + tail;
const tailOK = next.slice(next.indexOf("## 5.3 HippoRAG")) === tail;
console.log(`splice: đầu ${head.length} chars giữ nguyên · đuôi ${tail.length} chars giữ nguyên: ${tailOK ? "ĐÚNG" : "LỆCH!"}`);
if (!tailOK) throw new Error("Đuôi body lệch — dừng");
const nextW = wc(next);
console.log(`body sau ghép: ${nextW} từ (band đợt 5 kế hoạch 7.700–9.400)`);
if (nextW < 7700 || nextW > 9400) throw new Error(`Tổng ${nextW} ngoài band kế hoạch 7.700–9.400`);
// kiểm intro + 12 mục còn nguyên
const headsN = [...next.matchAll(/^## 5\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ GHI ĐỢT 5 (chỉ section body:ch5 — References/Appendix/đuôi không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
const a51 = after.contentMd.indexOf("## 5.1 "), a52 = after.contentMd.indexOf("## 5.2 "), a53 = after.contentMd.indexOf("## 5.3 ");
console.log(`SAU GHI: ${aW} từ | §5.1 ${wc(after.contentMd.slice(a51, a52))} · §5.2 ${wc(after.contentMd.slice(a52, a53))} | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
console.log("OK — chạy c5-r5-verify.mjs để verify đầy đủ");
await db.$disconnect();
