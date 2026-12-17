// ĐỢT 10 CH6 (18/12/2026) — MỞ RỘNG CỤM F: §6.9 TRUTHFULRAG (b3) + §6.10 CHỐT CHƯƠNG 6,
// VIẾT CHUNG 1 PHIÊN. Khuôn c6-r8-finalize.mjs — §6.9+§6.10 là 2 MỤC CUỐI body nên splice
// 1 MỐI KHÔNG TAIL: head (intro+§6.1–§6.8) + draft (§6.9 mới + §6.10 mới). Giãn §6.9 657→~2.301
// (5 khối F1.1–F1.5 · skeleton 4 đoạn tách: 6 câu đầu → F1.4, câu research agenda → F1.5,
// probe P18 giữ nguyên chuỗi) + §6.10 451→~552 (ledger GIỮ NGUYÊN VĂN 100% + transition mở
// +100 từ 0 trích, guard 'routing decision in miniature'). KHÔNG đụng đánh số: refs 125
// nguyên vẹn. Pool §6.9 = ĐÚNG {5,13,15,18,28,65,124,125} (b3[1]→13 · b3[2]→15 · b3[3]→65 ·
// b3[4]→124 · b3[5]→18 · b3[6]→5 · b3[8]→28 · b3[10]→125) · §6.10 = 0 trích · [124]/[125]
// first @§6.9 (FA_SEC bất biến) · SkinMind tên đúng 1 lượt · b3 định tính: 0 con số mới
// (60% của ledger skeleton giữ nguyên) · 衜 dự trữ KHÔNG dùng ('fact-checking' đã 3 lượt
// trong body §6.8 → probe thay 'community structures', cũng 0 lượt — giữ cả 2 cho đợt 11b).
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-draft.md", "utf-8").trimEnd();
const curS69File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s69.md", "utf-8").trimEnd();
const curS610File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s610.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();

// ── 1. Tách 2 vùng draft + kiểm cấu trúc ──
const i69d = draft.indexOf("## 6.9 ");
const i610d = draft.indexOf("## 6.10 ");
if (i69d < 0 || i610d < 0 || i69d >= i610d) throw new Error("Draft phải có 2 heading 6.9 trước 6.10");
const s69D = draft.slice(i69d, i610d).trimEnd();
const s610D = draft.slice(i610d).trimEnd();
const headsD = [...draft.matchAll(/^## (6\.\d+ .+)$/gm)].map((m) => m[1]);
if (headsD.join("|") !== "6.9 TruthfulRAG: When Modalities Disagree|6.10 The Rest of the Mirror: Closing the Self-Reflection Loop")
  throw new Error("Draft phải có đúng 2 heading đúng tên: " + headsD.join("|"));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));

// ── 2. Số cấm trong vùng mở rộng (b3 định tính — 0 con số mới; số skeleton giữ nguyên đúng lượt) ──
for (const s of ["28%", "22%", "34%", "40–60%", "40 to 60%", "40%", "90%"])
  if (draft.includes(s)) throw new Error(`'${s}' phải 0 lượt vùng mở rộng (số thuộc mục khác)`);
if ((draft.match(/60%/g) || []).length !== 1) throw new Error("'60%' đúng 1 lượt trong draft (ledger skeleton 'at savings of up to 60% of the tokens')");
if (!draft.includes("at savings of up to 60% of the tokens")) throw new Error("P19 ledger 60% savings phải còn nguyên");
if ((draft.match(/2\.3 times/g) || []).length !== 1 || (draft.match(/3\.2 times/g) || []).length !== 1)
  throw new Error("'2.3 times'/'3.2 times' đúng 1 lượt mỗi cái trong draft (ledger skeleton)");
if (draft.includes("priced at up to 60%")) throw new Error("§6.10 KHÔNG dùng dạng cũ 'priced at up to 60%'");

// ── 3. Pool trích cứng cụm F + floors ──
const citesOf = (s) => [...s.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c69 = citesOf(s69D), c610 = citesOf(s610D);
const pool69 = new Set([5, 13, 15, 18, 28, 65, 124, 125]);
const off69 = [...new Set(c69)].filter((n) => !pool69.has(n));
if (off69.length) throw new Error("§6.9 trích ngoài pool b3: " + off69.join(","));
const missing69 = [...pool69].filter((n) => !c69.includes(n));
if (missing69.length) throw new Error("Pool §6.9 thiếu nguồn: " + missing69.join(","));
if (c610.length) throw new Error("§6.10 phải 0 trích, thực " + c610.length);
const per = {};
for (const n of c69) per[n] = (per[n] || 0) + 1;
const floors = { 13: 12, 15: 7, 18: 9, 65: 3, 28: 3, 5: 3, 124: 6, 125: 4 };
for (const [n, min] of Object.entries(floors)) if (per[n] < min) throw new Error(`Trục card §6.9 [${n}] ${per[n]} < ngưỡng ${min}`);
if (c69.length < 60) throw new Error(`Tổng lượt §6.9 phải ≥ 60, thực ${c69.length}`);
console.log(`pool: §6.9 ${c69.length} lượt/8 nguồn — ` + Object.entries(per).map(([k, v]) => `[${k}]:${v}`).join(" ") + " · §6.10 0 trích");

// ── 4. Băng số từ + cấu trúc khối (worklist cụm F) ──
const w69 = wc(s69D), w610 = wc(s610D);
console.log(`draft: §6.9 ${w69} từ (đích 2.250–2.450) · §6.10 ${w610} từ (đích 500–650)`);
if (w69 < 2250 || w69 > 2450) throw new Error(`§6.9 ${w69} ngoài băng 2.250–2.450`);
if (w610 < 500 || w610 > 650) throw new Error(`§6.10 ${w610} ngoài băng 500–650`);
const paras69 = s69D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras610 = s610D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
if (paras69.length !== 5) throw new Error("§6.9 phải 5 đoạn (F1.1–F1.5), thực " + paras69.length);
if (paras610.length !== 2) throw new Error("§6.10 phải 2 đoạn (ledger + transition), thực " + paras610.length);
const bw69 = paras69.map(wc), bw610 = paras610.map(wc);
console.log(`khối F1.1–F1.5: ${bw69.join(" / ")} từ · khối §6.10: ${bw610.join(" / ")} từ`);
const band69 = [[430, 470], [450, 500], [440, 490], [450, 500], [420, 470]];
const band610 = [[250, 330], [250, 320]];
bw69.forEach((w, i) => { if (w < band69[i][0] || w > band69[i][1]) throw new Error(`F1.${i + 1} khối ${w} từ ngoài băng worklist ${band69[i].join("–")}`); });
bw610.forEach((w, i) => { if (w < band610[i][0] || w > band610[i][1]) throw new Error(`§6.10 khối ${i + 1} ${w} từ ngoài băng ${band610[i].join("–")}`); });

// ── 5. Probe chốt đúng 1 lần trong draft (block + P18/P19 + guard) ──
const probes = [
  ["P18", "approximate reasoning for latency-bound deployments [124, 18]; and expert override interfaces"],
  ["P19", "moved basic error detection inside the model, at savings of up to 60% of the tokens;"],
  ["guard-đ10", "routing decision in miniature"],
  ["F1.1a", "straightforward verification"],
  ["F1.2a", "authoritative or frequently verified sources"],
  ["F1.2b", "maintains records of conflict resolutions"],
  ["F1.3a", "quarterly metrics"],
  ["F1.3b", "professionals who must ultimately take responsibility"],
  ["F1.4a", "favouring certain demographic groups"],
  ["F1.5a", "emergency medicine or algorithmic trading"],
  ["F1.5b", "satellite imagery"],
  ["F610a", "refuse rather than repair"],
];
for (const [n, s] of probes) if (draft.split(s).length - 1 !== 1) throw new Error(`Probe "${n}" phải đúng 1 lần trong draft`);
console.log(`probe: ${probes.length}/${probes.length} đúng 1 lần (P18/P19 + guard + 9 block)`);
// 衜 dự trữ KHÔNG dùng ('fact-checking' đã 3 lượt body → thay 'community structures' — giữ cả 2)
for (const s of ["From RAG to Memory", "non-parametric", "schema-driven", "fact-checking", "community structures"])
  if (draft.includes(s)) throw new Error("衜 dự trữ KHÔNG dùng trong vùng mở rộng: '" + s + "'");
// name-drop cấm (0 bằng chứng — SkinMind chỉ 1 lượt skeleton)
const banned = ["Self-RAG", "SelfRAG", "CoVe", "Chain-of-Verification", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MIRIX", "MemFolder", "CobbleAI", "Document GraphRAG", "HiVe-Mem", "HybridRAG", "GNN-RAG", "KAPING", "SubgraphRAG", "Inner Monologue", "RankGPT", "RankZephyr", "RankLLaMA", "HyDE"];
for (const w of banned) if (draft.includes(w)) throw new Error("Name-drop cấm trong vùng mở rộng: " + w);
if ((draft.match(/SkinMind/g) || []).length !== 1) throw new Error("'SkinMind' đúng 1 lượt trong draft (skeleton), thực " + (draft.match(/SkinMind/g) || []).length);
if (draft.includes("Section 6.6") && !s610D.includes("Section 6.6")) throw new Error("'Section 6.6' là quy ước §6.10 transition — kiểm tra vị trí");

// ── 6. Skeleton nguyên văn (mọi câu cur-s69/cur-s610 còn trong draft) ──
const flatDraft = strip(draft);
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const sents69 = sentsOf(curS69File);
const sents610 = sentsOf(curS610File);
let missS = 0;
for (const s of [...sents69, ...sents610]) if (!flatDraft.includes(s)) { missS++; console.log("  ★ THIẾU CÂU skeleton: " + s.slice(0, 80) + "..."); }
if (missS) throw new Error(`${missS} câu skeleton thiếu — cấm mất nội dung`);
console.log(`skeleton: ${sents69.length}/${sents69.length} câu §6.9 + ${sents610.length}/${sents610.length} câu §6.10 còn nguyên văn`);

// ── 7. Đọc DB + refs ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
if (rNums.length !== 125) throw new Error("Refs phải nguyên vẹn 125 — thực " + rNums.length);
const refSet = new Set(rNums);
for (const n of new Set(c69)) if (!refSet.has(n)) throw new Error("Trích treo: [" + n + "]");

const cur = byKey[`body:${CH6}`];
if (!cur) throw new Error("body:ch6 không tồn tại");

// ── 8. Guard idempotent (trước mọi kiểm window — exit sạch nếu đã ghi đợt 10) ──
if (cur.includes("routing decision in miniature")) {
  console.log("ĐÃ GHI đợt 10 rồi (body chứa guard transition §6.10) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
const curW = wc(cur);
console.log(`body:ch6 hiện tại: ${curW} từ (kỳ vọng sau đợt 9 = 18.693)`);
if (curW < 18640 || curW > 18745) throw new Error(`Body kỳ vọng 18.640–18.745 từ (post-đợt-9), thực ${curW} — dừng điều tra`);

// ── 9. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c6-r9-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r9-backups/body-before-expand.md", cur);
console.log("backup body cũ → c6-r9-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 10. Splice 1 mối KHÔNG TAIL (§6.9+§6.10 là 2 mục cuối body) ──
const i69 = cur.indexOf("## 6.9 ");
if (i69 < 0) throw new Error("Không tìm thấy ranh giới §6.9 trong body");
const curS69 = cur.slice(i69, cur.indexOf("## 6.10 ")).trimEnd();
const curS610 = cur.slice(cur.indexOf("## 6.10 ")).trimEnd();
if (curS69 !== curS69File) throw new Error("§6.9 trong DB khác dump c6-r9-cur-s69.md — DB đã đổi từ lúc dump, dừng");
if (curS610 !== curS610File) throw new Error("§6.10 trong DB khác dump c6-r9-cur-s610.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i69); // intro + §6.1–§6.8
const next = head + draft.trimEnd() + "\n";
const headOK = next.slice(0, head.length) === head;
console.log(`splice: head ${head.length} chars ${headOK ? "OK (byte-identical)" : "LỆCH!"} · draft thay §6.9+§6.10 (không tail)`);
if (!headOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm F band kế hoạch +1.750–2.150)`);
if (nextW < 20300 || nextW > 20700) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 10 20.300–20.700`);
if (nextW < 19200) throw new Error(`Sau đợt 10 body phải ≥19.200 (kế hoạch đợt 9 chốt), thực ${nextW}`);
const headsN = [...next.matchAll(/^## 6\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10") throw new Error("10 mục không còn nguyên: " + headsN.join(","));
const nCites = [...next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const nDang = [...new Set(nCites)].filter((n) => !refSet.has(n));
if (nDang.length) throw new Error("Trích treo sau ghép: " + nDang.join(","));
// FA_SEC bất biến đợt 3
const FA_SEC = { 109: 1, 110: 1, 111: 1, 112: 1, 113: 1, 114: 1, 115: 2, 116: 2, 117: 4, 118: 5, 119: 6, 120: 6, 121: 6, 122: 6, 123: 6, 124: 9, 125: 9 };
const hs = [...next.matchAll(/^## 6\.(\d+)/gm)].map((m) => ({ sec: +m[1], idx: m.index }));
const secOfN = (i) => { let s = 0; for (const h of hs) if (h.idx <= i) s = h.sec; return s; };
const firstIdx = {};
for (const m of next.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 109 && !(t in firstIdx)) firstIdx[t] = m.index;
for (const [n, sec] of Object.entries(FA_SEC)) {
  const got = firstIdx[+n] !== undefined ? secOfN(firstIdx[+n]) : -1;
  if (got !== sec) throw new Error(`FA_SEC bị phá: [${n}] first-appear §6.${got}, kỳ vọng §6.${sec}`);
}
// probe + skeleton sau ghép
for (const [n, s] of probes) if (next.split(s).length - 1 !== 1) throw new Error(`Sau ghép probe "${n}" lệch 1 lần`);
const flatNext = strip(next);
let missN = 0;
for (const s of [...sents69, ...sents610]) if (!flatNext.includes(s)) missN++;
if (missN) throw new Error(`Sau ghép thiếu ${missN} câu skeleton`);
// counts khớp backup (40%/90%/60% thô+standalone · [11]/[121]/[116])
const n40 = (next.match(/40%/g) || []).length, b40 = (cur.match(/40%/g) || []).length;
if (n40 !== b40) throw new Error(`40% toàn body phải giữ nguyên ${b40} lượt như backup, thực ${n40}`);
const n90 = (next.match(/90%/g) || []).length, b90 = (cur.match(/90%/g) || []).length;
if (n90 !== b90) throw new Error(`90% toàn body phải giữ nguyên ${b90} lượt như backup, thực ${n90}`);
const raw60n = [...next.matchAll(/60%/g)];
const raw60b = [...cur.matchAll(/60%/g)];
const sa60 = (ms, txt) => ms.filter((m) => txt[m.index - 1] !== "–" && txt.slice(Math.max(0, m.index - 6), m.index) !== "40 to ").length;
if (raw60n.length !== raw60b.length) throw new Error(`60% thô phải ${raw60b.length} lượt như backup, thực ${raw60n.length}`);
if (sa60(raw60n, next) !== sa60(raw60b, cur)) throw new Error(`60% đứng riêng phải ${sa60(raw60b, cur)} lượt như backup`);
const n11 = (next.match(/\[11\]/g) || []).length;
if (n11 !== 5) throw new Error(`[11] phải 5 lượt hợp lệ, thực ${n11}`);
const n121 = (next.match(/\[121\]/g) || []).length;
if (n121 !== 5) throw new Error(`[121] phải 5 lượt, thực ${n121}`);
const n116 = (next.match(/\[116/g) || []).length;
if (n116 < 6) throw new Error(`[116] phải ≥6 lượt, thực ${n116}`);
// SkinMind 1 · TRIO 2 (§6.6) · UC Berkeley 1 (§6.8) · 衜 4 chuỗi 0 lượt
if ((next.match(/SkinMind/g) || []).length !== 1) throw new Error("'SkinMind' đúng 1 lượt toàn body");
for (const m of next.matchAll(/TRIO/g)) if (secOfN(m.index) !== 6) throw new Error("TRIO phải nằm §6.6");
if ((next.match(/TRIO/g) || []).length !== 2) throw new Error("TRIO 2 lượt §6.6");
if ((next.match(/UC Berkeley/g) || []).length !== 1) throw new Error("'UC Berkeley' đúng 1 lượt");
for (const s of ["From RAG to Memory", "non-parametric", "schema-driven", "community structures"])
  if (next.includes(s)) throw new Error("衜 dự trữ phải 0 lượt sau ghi: '" + s + "'");
console.log(`counts khớp backup: 40% ${n40}/${b40} · 90% ${n90}/${b90} · 60% thô ${raw60n.length}/${raw60b.length} · [11] ${n11} · [121] ${n121} · [116] ${n116} · SkinMind 1 · TRIO 2 · UC Berkeley 1`);

// ── 11. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } },
  data: { contentMd: next },
});
console.log("body:ch6 → ĐÃ GHI ĐỢT 10 (chỉ section body:ch6 — References/Appendix/intro/§6.1–§6.8 không đổi)");

// ── 12. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
console.log("OK — chạy c6-r9-verify.mjs để verify đầy đủ");
await db.$disconnect();
