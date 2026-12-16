// ĐỢT 5 CH6 (18/12/2026) — MỞ RỘNG CỤM A: §6.1 Reflection Tokens (b1 · core 3.999).
// Khuôn c5-r8-finalize.mjs (guard idempotent + backup + verify sau ghi).
// Nội dung: giãn §6.1 904→~3.448 từ theo worklist c6-r0-worklist.md cụm A (8 khối A1.1–A1.8);
// KHÔNG đụng đánh số (refs nguyên vẹn 125, 0 nguồn mới — trích thẳng pool đã map đợt 3:
// b1[1]→[109] · b1[2]→[110] · b1[7]→[111] · b1[5]→[112] · b1[14]→[113] · b1[3]→[114]
// · b1[8]→[1] · b1[11]→[21] · b1[9]→[42] · b1[4]→[49]).
// Ràng buộc đặc thù §6.1 (nơi [109]–[114] first-appear): pool cứng 10 nguồn; KHÔNG trích
// [115]–[125] (first @§6.2+ theo FA_SEC đợt 3); first [113] TRƯỚC first [112] (bất biến
// P2/P3 đợt 4 — hậu quả có chủ đích, numbering khoá). 26 câu skeleton đợt 2–4 GIỮ NGUYÊN
// VĂN (probe P1–P3 + 4 probe hệ b1 nằm trong đó). 60% đúng 1 lượt @§6.1 (probe) — §6.10
// "at savings of up to 60% of the tokens" nằm vùng đuôi KHÔNG đụng.
// Splice 1 VÙNG: §6.1→trước §6.2 — head (intro) + tail (§6.2–§6.10) byte-identical.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r4-draft.md", "utf-8");
const curS61File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r4-cur-s61.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();

// ── 1. Kiểm tra draft trước khi ghi ──
const headsD = [...draft.matchAll(/^## (6\.1 .+)$/gm)].map((m) => m[1]);
if (headsD.join("|") !== "6.1 Reflection Tokens: Thinking in the Latent Space") throw new Error("Draft phải có đúng 1 heading 6.1 đúng tên: " + headsD.join("|"));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
if (/\b28%/.test(draft)) throw new Error("Draft chứa 28% — số ch2/cấm bare");
if (/\b22%/.test(draft)) throw new Error("Draft chứa 22% — STAR-RAG ch2 sở hữu");
if (/\b34%/.test(draft)) throw new Error("Draft chứa 34% — chỉ §6.2");
if (/40–60%/.test(draft)) throw new Error("Draft chứa 40–60% — chỉ §6.3");
if (/40 to 60%/.test(draft)) throw new Error("Draft chứa '40 to 60%' — chỉ §6.4");
if ((draft.match(/60%/g) || []).length !== 1) throw new Error("60% phải đúng 1 lượt @§6.1 (probe b1[11]→[21])");
const parasD = draft.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
if (parasD.length !== 8) throw new Error("Draft phải có đúng 8 khối A1.1–A1.8 (1 khối = 1 đoạn), thực " + parasD.length);
const w61 = wc(draft);
console.log(`draft: §6.1 ${w61} từ (đích bảng 2.3: 3.400–3.600) · 8 khối ${parasD.map(wc).join("/")}`);
if (w61 < 3400 || w61 > 3600) throw new Error(`§6.1 ${w61} ngoài band đích 3.400–3.600`);
for (const w of parasD.map(wc)) if (w < 370 || w > 480) throw new Error(`Khối ${w} từ ngoài biên khối 370–480`);
const cites = [...draft.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(cites)];
const pool = new Set([1, 21, 42, 49, 109, 110, 111, 112, 113, 114]);
const off = uniq.filter((n) => !pool.has(n));
if (off.length) throw new Error("§6.1 trích ngoài pool b1 đã map: " + off.join(","));
const missing = [...pool].filter((n) => !uniq.includes(n));
if (missing.length) throw new Error("Pool b1 thiếu nguồn (draft phải dùng đủ 10): " + missing.join(","));
const f113 = draft.indexOf("[113]"), f112 = draft.indexOf("[112]");
if (f113 < 0 || f112 < 0 || f113 >= f112) throw new Error("Bất biến P2/P3: first [113] phải TRƯỚC first [112] trong §6.1");
console.log(`trích: ${cites.length} lượt/${uniq.length} nguồn — pool b1 đủ 10; first [113]@${f113} < [112]@${f112} OK`);
// probe chốt phải đúng 1 lần
const probes = [
  ["P1", "burning computation without proportional accuracy [110, 49]."],
  ["P2", "and the rigorous validation those domains demand does not move inside the model [1]."],
  ["P3", "domain-specific reflection [1], and the standardised evaluation protocols"],
  ["b1 zero-or-T", "answer immediately or think deeper"],
  ["b1 corr-vs-abandon", "nothing distinguishes the correction of a genuine error from the abandonment of a correct answer"],
  ["b1 prestige", "prestige bias: models overvalue reasoning pathways that sound authoritative"],
  ["b1 60%", "token savings of up to 60% in complex tasks at comparable accuracy"],
];
for (const [n, s] of probes) if (draft.split(s).length - 1 !== 1) throw new Error(`Probe "${n}" phải đúng 1 lần trong draft`);
// 26 câu skeleton đợt 2–4 còn nguyên văn
const flatDraft = strip(draft);
const curParas = curS61File.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
let sents = [];
for (const p of curParas) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
sents = sents.map((s) => s.trim()).filter((s) => s.length > 45);
let missS = 0;
for (const s of sents) if (!flatDraft.includes(s)) { missS++; console.log("  ★ THIẾU CÂU SKELETON: " + s.slice(0, 80) + "..."); }
if (missS) throw new Error(`${missS}/${sents.length} câu skeleton thiếu — cấm mất nội dung đợt 2–4`);
console.log(`skeleton: ${sents.length}/${sents.length} câu đợt 2–4 còn nguyên văn`);

// ── 2. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(rNums);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 125)`);
if (rNums.length !== 125) throw new Error("Refs phải nguyên vẹn 125 — thực " + rNums.length);
const dangling = uniq.filter((n) => !refSet.has(n));
if (dangling.length) throw new Error("Trích treo: " + dangling.join(","));

const cur = byKey[`body:${CH6}`];
if (!cur) throw new Error("body:ch6 không tồn tại");
const curW = wc(cur);
console.log(`body:ch6 hiện tại: ${curW} từ (kỳ vọng sau đợt 4 = 6.495)`);
if (curW < 6480 || curW > 6510) throw new Error(`Body kỳ vọng 6.480–6.510 từ (post-đợt-4), thực ${curW} — dừng điều tra`);

// ── 3. Guard idempotent ──
if (cur.includes("holding a working memory of the thought process")) {
  console.log("ĐÃ GHI đợt 5 rồi (body chứa câu A1.1 'holding a working memory of the thought process') — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 4. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c6-r4-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r4-backups/body-before-expand.md", cur);
console.log("backup body cũ → c6-r4-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 5. Splice 1 vùng (§6.1→trước §6.2) ──
const i61 = cur.indexOf("## 6.1 ");
const i62 = cur.indexOf("## 6.2 ");
if (i61 < 0 || i62 < 0 || i61 >= i62) throw new Error("Không tìm thấy ranh giới §6.1/§6.2 trong body");
const curS61 = cur.slice(i61, i62).trimEnd();
if (curS61 !== curS61File) throw new Error("§6.1 trong DB khác với dump c6-r4-cur-s61.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i61);            // intro
const tail = cur.slice(i62);              // §6.2–§6.10
const next = head + draft.trimEnd() + "\n\n" + tail;
const headOK = next.slice(0, i61) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: đầu ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · đuôi ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm A đích bảng 2.3 đạt ${w61}/3.400–3.600; ước band +2.700–3.000 tính từ skeleton floor 750–830, skeleton thực 904)`);
if (nextW < 8950 || nextW > 9300) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 5 8.950–9.300`);
// kiểm 10 mục còn nguyên
const headsN = [...next.matchAll(/^## 6\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10") throw new Error("10 mục không còn nguyên: " + headsN.join(","));
// trích + treo sau ghép
const nCites = [...next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// FA_SEC bất biến đợt 3 (mọi nguồn mới first đúng MỤC)
const FA_SEC = { 109: 1, 110: 1, 111: 1, 112: 1, 113: 1, 114: 1, 115: 2, 116: 2, 117: 4, 118: 5, 119: 6, 120: 6, 121: 6, 122: 6, 123: 6, 124: 9, 125: 9 };
const hs = [...next.matchAll(/^## 6\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secOf = (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
const firstIdx = {};
for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 109 && !(t in firstIdx)) firstIdx[t] = m.index;
for (const [n, sec] of Object.entries(FA_SEC)) {
  const got = firstIdx[+n] !== undefined ? secOf(firstIdx[+n]) : -1;
  if (got !== sec) throw new Error(`FA_SEC bị phá: [${n}] first-appear §6.${got}, kỳ vọng §6.${sec}`);
}
if (!(firstIdx[112] > firstIdx[113])) throw new Error("Bất biến P2/P3 bị phá sau ghép: first [112] phải sau first [113]");
// probe + skeleton sau ghép
for (const [n, s] of probes) if (next.split(s).length - 1 !== 1) throw new Error(`Sau ghép probe "${n}" lệch 1 lần`);
const flatNext = strip(next);
let missN = 0;
for (const s of sents) if (!flatNext.includes(s)) missN++;
if (missN) throw new Error(`Sau ghép thiếu ${missN} câu skeleton`);
// 60% toàn body: 4 lượt thô = §6.1 probe 1 + §6.10 savings 1 + chuỗi con trong "40–60%" §6.3
// + "40 to 60%" §6.4 (2 claim khác nguồn — đếm thô giữ nguyên vì head/tail không đổi)
const raw60 = [...next.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => next[m.index - 1] !== "–" && next.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
if (raw60.length !== 4) throw new Error(`60% thô toàn chương phải đúng 4 lượt (như trước ghép), thực ${raw60.length}`);
if (standalone60.length !== 2) throw new Error(`60% đứng riêng phải đúng 2 lượt (§6.1 probe 'up to 60%' + §6.10 savings), thực ${standalone60.length}`);
const sub60 = raw60.filter((m) => next[m.index - 1] === "–" || next.slice(Math.max(0, m.index - 6), m.index) === "40 to ");
if (sub60.length !== 2 || !next.includes("40–60%") || !next.includes("40 to 60%")) throw new Error("2 lượt '60%' trong chuỗi 40–60%/40 to 60% phải nguyên vẹn §6.3/§6.4");

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } },
  data: { contentMd: next },
});
console.log("body:ch6 → ĐÃ GHI ĐỢT 5 (chỉ section body:ch6 — References/Appendix/intro/§6.2-§6.10 không đổi)");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
console.log("OK — chạy c6-r4-verify.mjs để verify đầy đủ");
await db.$disconnect();
