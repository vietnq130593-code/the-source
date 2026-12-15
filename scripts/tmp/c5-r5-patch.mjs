// ĐỢT 5b CH5 (15/12/2026) — VÁ ÁP DRAFT V2: finalize đợt 5 đã ghi DB với draft v1,
// phiên trước chỉnh draft lên v2 (commit 3300cb2) rồi hết context TRƯỚC khi áp DB.
// 2 đoạn khác (đối chứng từng đoạn DB vs draft v2 — chỉ đúng 2 chỗ):
// (1) §5.2 A2.6 Scal: worklist mục 8 cụm A đòi câu baseline a08 "...may limit
//     scalability for extremely large corpora [1→88]" — trích [88] NGAY SAU CÂU
//     (a08 đặt trích ngay đó); v1 chỉ có [88] cuối câu ghép dài. V2 tách câu:
//     "...extremely large corpora [88]. As document collections grow,...".
// (2) §5.1 A1.5 multi-hop: v2 viết lại "joint support — an answer candidate backed
//     by both the question's semantics and the knowledge structure —" (appositive
//     = nguyên văn claim b1 "answer candidates supported by both question
//     semantics and knowledge structure"; a01 không có từ "joint" — appositive
//     định nghĩa tại chỗ nên claim vẫn đúng mức nguồn).
// KHÔNG ĐỤNG ĐÁNH SỐ: refs nguyên vẹn 108, [88] +1 lượt trong số ĐÃ CÓ, 0 nguồn mới,
// 0 placeholder. Splice NGUYÊN vùng §5.1→trước §5.3 từ c5-r5-draft.md (v2);
// intro + §5.3–§5.12 byte-identical.
// Guard idempotent + backup c5-r5-backups/body-before-p5patch.md + verify byte-khớp sau ghi.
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
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;

// ── 1. Kiểm tra draft v2 trước khi ghi ──
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
if (headsD.join(",") !== "5.1,5.2") throw new Error("Draft phải có đúng 2 heading 5.1,5.2: " + headsD.join(","));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
if (!draft.includes("may limit scalability for extremely large corpora [88]"))
  throw new Error("Draft thiếu câu Scal v2 '[88] ngay sau câu' — đây là điều kiện vá");
if (!draft.includes("joint support — an answer candidate backed by both"))
  throw new Error("Draft thiếu mệnh đề joint support v2");
const dCites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const dOver = [...new Set(dCites)].filter((n) => n > 108);
if (dOver.length) throw new Error("Draft có số vượt [108]: " + dOver.join(","));
console.log(`draft v2 OK: ${wc(draft)} từ · trích ${dCites.length} lượt/${new Set(dCites).size} nguồn · Scal [88] ngay sau câu có mặt`);

// ── 2. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH5}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
if (rNums.length !== 108) throw new Error("Refs phải nguyên vẹn 108 — thực " + rNums.length);
const refSet = new Set(rNums);
const cur = byKey[`body:${CH5}`];
if (!cur) throw new Error("body:ch5 không tồn tại");
const curW = wc(cur);
console.log(`body:ch5 hiện tại: ${curW} từ (đã ghi đợt 5 bản v1 = 8.458)`);

// ── 3. Guard idempotent ──
if (cur.includes("extremely large corpora [88]")) {
  console.log("ĐÃ VÁ đợt 5b rồi (body chứa 'extremely large corpora [88]') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
// trạng thái kỳ vọng = bản v1: Scal câu ghép không [88] ngay sau + multi-hop bản cũ
if (!cur.includes("may limit scalability for extremely large corpora — as document collections grow"))
  throw new Error("Body không khớp bản v1 kỳ vọng (Scal câu ghép) — dừng điều tra");
if (!cur.includes("identifying answer candidates supported by both question semantics and knowledge structure gets harder with every step"))
  throw new Error("Body không khớp bản v1 kỳ vọng (multi-hop câu cũ) — dừng điều tra");
if (curW < 8400 || curW > 8500) throw new Error(`Body kỳ vọng 8.400–8.500 (v1 sau đợt 5), thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r5-backups/body-before-p5patch.md", cur);
console.log("backup body v1 → c5-r5-backups/body-before-p5patch.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice nguyên vùng §5.1→trước §5.3 bằng draft v2 ──
const i51 = cur.indexOf("## 5.1 The Structure Problem");
const i53 = cur.indexOf("## 5.3 HippoRAG");
if (i51 < 0 || i53 < 0 || i51 >= i53) throw new Error("Không tìm thấy ranh giới §5.1/§5.3 trong body");
const head = cur.slice(0, i51);
const tail = cur.slice(i53);
const next = head + draft.trimEnd() + "\n\n" + tail;
const tailOK = next.slice(next.indexOf("## 5.3 HippoRAG")) === tail;
const headOK = next.slice(0, i51) === head;
console.log(`splice: đầu ${head.length} chars ${headOK ? "giữ nguyên" : "LỆCH!"} · đuôi ${tail.length} chars ${tailOK ? "giữ nguyên" : "LỆCH!"}`);
if (!tailOK || !headOK) throw new Error("Đầu/đuôi body lệch — dừng");
// diff vùng phải đúng 2 đoạn so với v1
const oldReg = cur.slice(i51, i53).split(/\n\n+/);
const newReg = (draft.trimEnd() + "\n\n").split(/\n\n+/);
if (oldReg.length !== newReg.length) throw new Error(`Số đoạn vùng đổi: v1 ${oldReg.length} vs v2 ${newReg.length}`);
let diffN = 0;
for (let i = 0; i < oldReg.length; i++) if (oldReg[i] !== newReg[i]) diffN++;
console.log(`đối chiếu từng đoạn: ${diffN} đoạn khác (kỳ vọng đúng 2: multi-hop A1.5 + Scal A2.6)`);
if (diffN !== 2) throw new Error("Kỳ vọng đúng 2 đoạn khác v1→v2 — thực " + diffN);
const nextW = wc(next);
console.log(`body sau vá: ${nextW} từ (band đợt 5 7.700–9.400)`);
if (nextW < 7700 || nextW > 9400) throw new Error(`Tổng ${nextW} ngoài band 7.700–9.400`);
const headsN = [...next.matchAll(/^## 5\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên: " + headsN.join(","));
// trích + treo sau ghép
const nCites = [...next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau vá: " + nDang.join(","));
const pool51 = new Set([10, 6, 90, 41, 79, 65, 68, 85, 97, 98, 22, 99]);
const pool52 = new Set([88, 10, 5, 6, 1, 15]);
const h51n = next.indexOf("## 5.1 "), h52n = next.indexOf("## 5.2 "), h53n = next.indexOf("## 5.3 ");
const c51n = [...next.slice(h51n, h52n).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c52n = [...next.slice(h52n, h53n).matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const off51 = [...new Set(c51n)].filter((n) => !pool51.has(n));
const off52 = [...new Set(c52n)].filter((n) => !pool52.has(n));
if (off51.length) throw new Error("§5.1 trích ngoài pool: " + off51.join(","));
if (off52.length) throw new Error("§5.2 trích ngoài pool: " + off52.join(","));
const c88old = (cur.match(/\[88\]/g) || []).length, c88new = (next.match(/\[88\]/g) || []).length;
console.log(`trích: §5.1 ${c51n.length} lượt/${new Set(c51n).size} nguồn · §5.2 ${c52n.length} lượt/${new Set(c52n).size} nguồn · [88] ${c88old}→${c88new} lượt (+1 trong số ĐÃ CÓ)`);
if (c88new !== c88old + 1) throw new Error(`[88] kỳ vọng +1 lượt, thực ${c88old}→${c88new}`);
if (!next.includes("may limit scalability for extremely large corpora [88]")) throw new Error("Vá xong vẫn thiếu Scal [88] ngay sau câu");
if (!next.includes("joint support — an answer candidate backed by both")) throw new Error("Vá xong vẫn thiếu joint support");

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ VÁ ĐỢT 5b (chỉ section body:ch5 — References/Appendix/đuôi không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const aW = wc(after.contentMd);
console.log(`SAU GHI: ${aW} từ | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch — cần rollback từ backup!");
console.log("OK — chạy c5-r5-verify.mjs để verify đầy đủ");
await db.$disconnect();
