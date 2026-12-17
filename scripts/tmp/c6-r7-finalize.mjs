// ĐỢT 8 CH6 (18/12/2026) — MỞ RỘNG CỤM D: §6.6 CONFIDENCE CALIBRATION + ABSTENTION (b7).
// Khuôn c6-r6-finalize.mjs — vùng ĐƠN §6.6 nên splice 1 mối: head (intro+§6.1–§6.5) +
// [§6.6 mới] + tail (§6.7–§6.10). Nội dung: giãn §6.6 787→~3.117 từ theo worklist
// c6-r0-worklist.md cụm D (6 khối D1.1–D1.6, 1 khối = 1 đoạn).
// KHÔNG đụng đánh số (refs nguyên vẹn 125, 0 nguồn mới) — trích thẳng pool đã map:
// §6.6 = [3][12][14][15][65] (tái dùng) + [119][120][121][122][123] (MỚI b7, first @§6.6).
// Ràng buộc đặc thù cụm D: §6.6 KHÔNG trích [109]–[118]/[124]/[125] (FA_SEC đợt 3 bất
// biến) · KHÔNG lấn artifact §6.2 CRAG (retrieval evaluator/T5-large/Final Confidence) và
// §6.5 Speculative (diminishing-returns threshold) · prompt verbatim "How confident are
// you in this answer? (0-100%)" đúng 1 + TRIO [14] tái dùng KHÔNG diễn lại (tên ≤2, đều
// §6.6) · 90% đúng 1 lượt (medical abstention b7) · 0 chuỗi 28%/22%/34%/40–60%/"40 to
// 60%"/60% trong vùng mở rộng · SkinMind KHÔNG nêu tên (b7 viết "dermatology AI" — tên
// giữ §6.9) · ch0 brief confidence KHÔNG đụng (card chính ch6).
// 25 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN (substring phẳng sau strip trích).
// 衜 dự trữ cụm D KHÔNG dùng (b7[8] scaling-laws chi tiết 'fraud detection' · b7[9]
// robotics interface chi tiết 'additional clarification or resources' · b7[3] multi-dim
// model chi tiết 'computational feasibility') — giữ cho cổng sàn đợt 11b.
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
  console.error("DATABASE_URL không phải postgresql:// — restore từ /tmp/my-project/.env rồi chạy lại");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r7-draft.md", "utf-8").trimEnd();
const curS66File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r7-cur-s66.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();

// ── 1. Kiểm cấu trúc draft (1 heading đúng tên + 6 đoạn phẳng) ──
if (!draft.startsWith("## 6.6 Knowing When Not to Answer: Confidence Calibration and Abstention"))
  throw new Error("Draft phải mở đầu đúng heading §6.6");
if (draft.indexOf("## 6.6 ") !== draft.lastIndexOf("## 6.6 ")) throw new Error("Draft có 2 heading 6.6");
if (/^## (?!6\.6 )/m.test(draft)) throw new Error("Draft chứa heading khác 6.6");
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
const paras = draft.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
if (paras.length !== 6) throw new Error("Draft phải 6 đoạn (D1.1–D1.6), thực " + paras.length);

// ── 2. Số cấm / số kiểm soát trong vùng mở rộng ──
if (/\b22%/.test(draft)) throw new Error("Draft chứa 22% — STAR-RAG ch2 sở hữu");
if ((draft.match(/28%/g) || []).length !== 0) throw new Error("28% phải 0 lượt vùng mở rộng (claim CRAG §6.2)");
if ((draft.match(/34%/g) || []).length !== 0) throw new Error("34% phải 0 lượt vùng mở rộng (claim CRAG §6.2)");
if (/40–60%/.test(draft)) throw new Error("'40–60%' thuộc §6.3 — cấm vùng mở rộng");
if (/40 to 60%/.test(draft)) throw new Error("'40 to 60%' thuộc §6.4 — cấm vùng mở rộng");
if (/60%/.test(draft)) throw new Error("60% phải 0 lượt vùng mở rộng (2 standalone §6.1/§6.10 + 2 chuỗi §6.3/§6.4 giữ nguyên)");
if ((draft.match(/90%/g) || []).length !== 1) throw new Error("90% đúng 1 lượt (medical abstention b7 §Abstain)");
if ((draft.match(/How confident are you in this answer\? \(0-100%\)/g) || []).length !== 1)
  throw new Error("Prompt verbatim đúng 1 lượt (artifact đợt 2 — KHÔNG diễn lại)");
if ((draft.match(/TRIO/g) || []).length !== 2) throw new Error("TRIO đúng 2 lượt (skeleton + 1 phát triển debate, đều §6.6 — [14] tái dùng không diễn lại chú giải)");
if (/SkinMind/.test(draft)) throw new Error("SkinMind KHÔNG nêu tên §6.6 (b7 viết 'dermatology AI'; tên 1 lượt §6.9)");
// KHÔNG lấn artifact chương khác
for (const s of ["diminishing-returns threshold", "retrieval evaluator", "T5-large", "Final Confidence"])
  if (draft.includes(s)) throw new Error("Lấn artifact §6.2/§6.5: '" + s + "' — cấm trong §6.6");
// 衜 dự trữ cụm D KHÔNG dùng
for (const s of ["fraud detection", "additional clarification or resources", "computational feasibility"])
  if (draft.includes(s)) throw new Error("衜 dự trữ cụm D KHÔNG dùng: '" + s + "'");

// ── 3. Pool trích cứng theo key-map đợt 3 ──
const citesOf = (s) => [...s.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c66 = citesOf(draft);
const pool = new Set([3, 12, 14, 15, 65, 119, 120, 121, 122, 123]);
const off = [...new Set(c66)].filter((n) => !pool.has(n));
if (off.length) throw new Error("§6.6 trích ngoài pool b7: " + off.join(","));
const missing = [...pool].filter((n) => !c66.includes(n));
if (missing.length) throw new Error("Pool §6.6 thiếu nguồn: " + missing.join(","));
// FA_SEC: §6.6 cấm [109]–[118]/[124]/[125] ([119]–[123] first @§6.6 là của §6.6)
const faBan = c66.filter((n) => (n >= 109 && n <= 118) || n === 124 || n === 125);
if (faBan.length) throw new Error("§6.6 cấm trích [109]-[118]/[124]/[125] (FA_SEC)");
const per = {};
for (const n of c66) per[n] = (per[n] || 0) + 1;
console.log(`pool: §6.6 ${c66.length} lượt / 10 nguồn — [3]:${per[3]} [12]:${per[12]} [14]:${per[14]} [15]:${per[15]} [65]:${per[65]} [119]:${per[119]} [120]:${per[120]} [121]:${per[121]} [122]:${per[122]} [123]:${per[123]}`);
// trục card b7 (ngưỡng dưới thực đo draft −2)
const axis = { 3: 10, 12: 2, 14: 16, 15: 5, 65: 13, 119: 15, 120: 20, 121: 8, 122: 4, 123: 2 };
for (const [n, min] of Object.entries(axis)) if (per[n] < min) throw new Error(`Trục card [${n}] ${per[n]} < ngưỡng ${min}`);

// ── 4. Băng số từ + cấu trúc khối (worklist cụm D) ──
const w66 = wc(draft);
console.log(`draft §6.6: ${w66} từ (đích bảng 2.3 3.000–3.200)`);
if (w66 < 3000 || w66 > 3200) throw new Error(`§6.6 ${w66} ngoài băng đích bảng 2.3 3.000–3.200`);
if (w66 < 787 + 2300) throw new Error(`§6.6 ${w66} dưới floor band đợt +2.300 từ actual 787 (≥3.087)`);
const bands = [[420, 460], [520, 570], [500, 550], [490, 540], [500, 550], [480, 530]];
const bw = paras.map(wc);
console.log(`khối D1.1–D1.6: ${bw.join(" / ")} từ`);
bw.forEach((w, i) => { if (w < bands[i][0] || w > bands[i][1]) throw new Error(`D1.${i + 1} khối ${w} từ ngoài băng worklist ${bands[i].join("–")}`); });

// ── 5. Probe chốt đúng 1 lần trong draft ──
const probes = [
  ["D1.1a", "the price of a wrong answer and the price of a missing one rarely coincide"],
  ["D1.1b", "adapt their behaviour to the reliability of what is available"],
  ["D1.1c", "the grader gates of Section 6.3 measure some of them externally"],
  ["D1.1-guard", "calibration a pipeline problem rather than a scoring problem"],
  ["D1.1d", "largely unsolved rather than merely unimplemented"],
  ["D1.1e", "treated as a switch rather than a dial"],
  ["D1.2a", "the most intuitive instrument of the family"],
  ["D1.2b", "reads the model's metacognition directly"],
  ["D1.2c", "the pioneering result is precise about placement"],
  ["D1.2d", "an answer is a distribution of ways to say it"],
  ["D1.2e", "cannot budget differently for what it does not know"],
  ["D1.2f", "respect the distributional shape of each signal"],
  ["D1.2g", "the disagreement is itself signal"],
  ["D1.2h", "a self-assessment with an alibi"],
  ["D1.3a", "a capability most pipelines treat as an afterthought"],
  ["D1.3b", "nothing reliable left to correct toward"],
  ["D1.3c", "its own tuning problem"],
  ["D1.3d", "price the two failure modes in opposite orders"],
  ["D1.3e", "the anatomy of a number"],
  ["D1.3f", "the uncertainty located rather than merely announced"],
  ["D1.3g", "turns a limitation into a collaboration protocol"],
  ["D1.3h", "abstention in multimodal deployments still waits for"],
  ["D1.4a", "The two failure modes are different currencies"],
  ["D1.4b", "makes the trade designable"],
  ["D1.4c", "a constraint rather than a second opinion"],
  ["D1.4d", "exactly as good as the graph behind it"],
  ["D1.4e", "not just whether it is unsure but where"],
  ["D1.4f", "a dial with a domain label on it"],
  ["D1.4g", "an acceptable mix, not a clean sheet"],
  ["D1.5a", "the advances arrive with their dissent attached"],
  ["D1.5b", "an economics disagreement wearing an accuracy costume"],
  ["D1.5c", "The trade is between responsiveness and structure"],
  ["D1.5d", "the uncertainty about the uncertainty itself"],
  ["D1.5e", "both camps keep publishing"],
  ["D1.5f", "a deployment decision rather than a settled answer"],
  ["D1.5g", "its promotion to prerequisite"],
  ["D1.6a", "moved the approach from analogy to instrument"],
  ["D1.6b", "checking the chain, not just the conclusion"],
  ["D1.6c", "local and global uncertainty in the same pass"],
  ["D1.6d", "ground instrument design in principle rather than heuristic"],
  ["D1.6e", "a number without anatomy cannot be planned around"],
  ["D1.6f", "turns abstention from a dead end into a routing instruction"],
  ["D1.6g", "not a luxury feature in these deployments but the entry condition"],
  ["D1.6h", "honesty still has one station left upstream"],
  ["D1.6i", "the instrument copies a discipline that already existed"],
  ["SK1", "making the trade a decision rather than a setting"],
  ["SK2", "the movement is the design lever"],
  ["SK3", "how to calibrate, not whether"],
  ["SK4", "Applications accumulate where reliability is regulated"],
  ["SK5", "the calibrated refusal"],
];
for (const [n, s] of probes) if (draft.split(s).length - 1 !== 1) throw new Error(`Probe "${n}" phải đúng 1 lần trong draft`);
console.log(`probe: ${probes.length}/${probes.length} đúng 1 lần (45 block probe + guard + 5 skeleton)`);

// ── 6. 25 câu skeleton đợt 2–4 còn nguyên văn ──
const flat66 = strip(draft);
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const sents66 = sentsOf(curS66File);
let missS = 0;
for (const s of sents66) if (!flat66.includes(s)) { missS++; console.log("  ★ THIẾU CÂU §6.6: " + s.slice(0, 80) + "..."); }
if (missS) throw new Error(`${missS} câu skeleton thiếu — cấm mất nội dung đợt 2–4`);
console.log(`skeleton: ${sents66.length}/${sents66.length} câu §6.6 còn nguyên văn`);

// ── 7. Đọc DB + refs ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 125)`);
if (rNums.length !== 125) throw new Error("Refs phải nguyên vẹn 125 — thực " + rNums.length);
const refSet = new Set(rNums);
for (const n of new Set(c66)) if (!refSet.has(n)) throw new Error("Trích treo: [" + n + "]");

const cur = byKey[`body:${CH6}`];
if (!cur) throw new Error("body:ch6 không tồn tại");
const curW = wc(cur);
console.log(`body:ch6 hiện tại: ${curW} từ (kỳ vọng sau đợt 7 = 13.755)`);
if (curW < 13700 || curW > 13810) throw new Error(`Body kỳ vọng 13.700–13.810 từ (post-đợt-7), thực ${curW} — dừng điều tra`);

// ── 8. Guard idempotent ──
if (cur.includes("calibration a pipeline problem rather than a scoring problem")) {
  console.log("ĐÃ GHI đợt 8 rồi (body chứa guard câu D1.1) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 9. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c6-r7-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r7-backups/body-before-expand.md", cur);
console.log("backup body cũ → c6-r7-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 10. Splice 1 mối (vùng đơn §6.6) ──
const i66 = cur.indexOf("## 6.6 ");
const i67 = cur.indexOf("## 6.7 ");
if (i66 < 0 || i67 < 0 || i66 >= i67) throw new Error("Không tìm thấy ranh giới §6.6/§6.7 trong body");
const curS66 = cur.slice(i66, i67).trimEnd();
if (curS66 !== curS66File) throw new Error("§6.6 trong DB khác dump c6-r7-cur-s66.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i66);   // intro + §6.1–§6.5
const tail = cur.slice(i67);      // §6.7–§6.10
const next = head + draft + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm D band kế hoạch +2.300–2.550 theo actual, đích §6.6 ${wc(draft)})`);
if (nextW < 16050 || nextW > 16350) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 8 16.050–16.350 (= 13.755 − 787 + §6.6 mới, band kế hoạch body sau đợt 15.000–17.800)`);
const headsN = [...next.matchAll(/^## 6\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10") throw new Error("10 mục không còn nguyên: " + headsN.join(","));
const nCites = [...next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// FA_SEC bất biến đợt 3
const FA_SEC = { 109: 1, 110: 1, 111: 1, 112: 1, 113: 1, 114: 1, 115: 2, 116: 2, 117: 4, 118: 5, 119: 6, 120: 6, 121: 6, 122: 6, 123: 6, 124: 9, 125: 9 };
const hs = [...next.matchAll(/^## 6\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secOf = (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
const firstIdx = {};
for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 109 && !(t in firstIdx)) firstIdx[t] = m.index;
for (const [n, sec] of Object.entries(FA_SEC)) {
  const got = firstIdx[+n] !== undefined ? secOf(firstIdx[+n]) : -1;
  if (got !== sec) throw new Error(`FA_SEC bị phá: [${n}] first-appear §6.${got}, kỳ vọng §6.${sec}`);
}
if (!(firstIdx[112] > firstIdx[113])) throw new Error("Bất biến P2/P3 bị phá: first [112] phải sau first [113]");
// probe + skeleton sau ghép
for (const [n, s] of probes) if (next.split(s).length - 1 !== 1) throw new Error(`Sau ghép probe "${n}" lệch 1 lần`);
const flatNext = strip(next);
let missN = 0;
for (const s of sents66) if (!flatNext.includes(s)) missN++;
if (missN) throw new Error(`Sau ghép thiếu ${missN} câu skeleton`);
// 60% toàn body: 4 lượt thô (2 standalone §6.1/§6.10 + 2 lọt chuỗi §6.3/§6.4) — vùng mở rộng 0 standalone
const raw60 = [...next.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => next[m.index - 1] !== "–" && next.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
if (raw60.length !== 4) throw new Error(`60% thô toàn chương phải đúng 4 lượt, thực ${raw60.length}`);
if (standalone60.length !== 2) throw new Error(`60% đứng riêng phải đúng 2 lượt, thực ${standalone60.length}`);
// [11] 5 lượt giữ nguyên (không đụng §6.2)
const n11 = (next.match(/\[11\]/g) || []).length;
if (n11 !== 5) throw new Error(`[11] phải 5 lượt hợp lệ (đợt 2–6, cụm D không đụng), thực ${n11}`);
// prompt verbatim + 90% toàn body
if ((next.match(/How confident are you in this answer\? \(0-100%\)/g) || []).length !== 1) throw new Error("Prompt verbatim toàn body đúng 1");
// 90%: vùng mới đúng 1 (đã chốt bước 2); toàn body giữ nguyên count backup (old §6.6 cũng 1; '80–90%' §6.3 không đụng)
const n90 = (next.match(/90%/g) || []).length, b90 = (cur.match(/90%/g) || []).length;
if ((draft.match(/90%/g) || []).length !== 1) throw new Error("90% vùng mở rộng đúng 1 lượt");
if (n90 !== b90) throw new Error(`90% toàn body phải giữ nguyên ${b90} lượt như backup, thực ${n90}`);

// ── 11. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } },
  data: { contentMd: next },
});
console.log("body:ch6 → ĐÃ GHI ĐỢT 8 (chỉ section body:ch6 — References/Appendix/intro/§6.1–§6.5/§6.7–§6.10 không đổi)");

// ── 12. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
console.log("OK — chạy c6-r7-verify.mjs để verify đầy đủ");
await db.$disconnect();
