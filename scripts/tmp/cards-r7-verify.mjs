// PHASE 7 VERIFY — RÀ CHÉO & CHỐT CHƯƠNG TRÌNH (13/12/2026)
// A. Khuôn chốt toàn cục (refs · trích treo · 96 chú giải · render · ký tự · heading · số từ)
// B. Hồi cứu Phase 3 ch2a (tư liệu r3 mất sau recycle — chứng cứ cards-r4-phase3-diff.md)
// C. Chống tụt: probes MỌI đợt 7H-1/2/3 + Phase 1/2/4/5/6 còn đúng 1 lần
// D. Đối chiếu 4 ô F hoãn Phase 7 (ColBERT 8/11 · RankGPT 8/9 · Context-augmented 3)
// E. Rà lặp chéo chương (shingle 10-từ qua ≥2 chương · STAR-RAG 28%/22% · bandit · mmRAG)
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const TMP = "/home/z/my-project/scripts/tmp";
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
const wc = (s) => (s.match(/\S+/g) || []).length;

let pass = 0, fail = 0;
const T = (ok, label, extra = "") => { if (ok) pass++; else fail++; console.log(`   ${ok ? "✓" : "✗"} ${label}${extra ? " — " + extra : ""}`); };

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const chapters = await db.chapter.findMany({ where: { bookId: BOOK }, orderBy: { order: "asc" }, select: { id: true, order: true } });
const chId = Object.fromEntries(chapters.map((c) => [c.order, c.id]));
const B = [0, 1, 2, 3].map((n) => byKey[`body:${chId[n]}`]);
const refs = byKey["references"];
const appx = byKey["appendix"];
const pre = byKey["preface"];
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);

// ============ A. KHUÔN CHỐT TOÀN CỤC ============
console.log("A. KHUÔN CHỐT TOÀN CỰC");
T(refNums.length === 96 && refSet.size === 96 && Math.min(...refNums) === 1 && Math.max(...refNums) === 96, "A1. References 96 mục liên tục [1]-[96]");
let dang = 0;
const perChCites = [];
for (let i = 0; i < 4; i++) {
  const cites = [...B[i].matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
  perChCites.push(cites);
  const dd = [...new Set(cites)].filter((n) => !refSet.has(n) || n > 96);
  dang += dd.length;
}
T(dang === 0, "A2. 0 trích treo/vượt [96] cả 4 chương", `lượt trích: ${perChCites.map((c) => c.length).join(" · ")}`);
const annos = [...appx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mm = 0;
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref) { mm++; continue; }
  if (!ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) mm++;
}
T(annos.length === 96 && mm === 0, "A3. Appendix 96 chú giải khớp References", `léch ${mm}`);
const { marked } = require("marked");
let ph = 0;
for (const [k, txt] of [["ch0", B[0]], ["ch1", B[1]], ["ch2", B[2]], ["ch3", B[3]], ["refs", refs], ["appx", appx], ["preface", pre]]) {
  const html = marked.parse(txt, { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { ph++; console.log(`   ✗ A4 render ${k} CÓ PLACEHOLDER`); }
}
T(ph === 0, "A4. render marked sạch 7 section");
let badB = 0;
const BADCHAR = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g;
for (const b of B) if (BADCHAR.test(b.replace(BADCHAR, (m) => (m ? m : m)))) badB += 0; // placeholder — đếm bằng vòng dưới
let nBad = 0;
for (const b of B) nBad += (b.match(BADCHAR) || []).length;
// preface: chỉ cho phép chữ ký tác giả (proper noun — không phải nội dung body)
const preBad = [...pre.matchAll(BADCHAR)];
const sigOk = preBad.length > 0 && preBad.every((m) => m.index > pre.indexOf("has done its job"));
T(nBad === 0 && (preBad.length === 0 || sigOk), "A5. 0 ký tự Việt/CJK trong 4 body; preface chỉ chữ ký tác giả", `${nBad} body · preface ${preBad.length} (chữ ký)`);
const secOk = [
  [B[0], /^## 1\.(\d) /gm, "12345678"],
  [B[1], /^## 2\.(\d) /gm, "123456789"],
  [B[2], /^## 3\.(\d) /gm, "123456789"],
  [B[3], /^## 4\.(\d) /gm, "123456789"],
];
let okSec = true;
for (const [b, re, want] of secOk) { const s = [...b.matchAll(re)].map((m) => m[1]).join(""); if (s !== want) { okSec = false; console.log(`   ✗ A6 heading lệch: ${s}`); } }
T(okSec, "A6. heading: ch0 8 mục §1.1-1.8 · ch1-3 9 mục §x.1-§x.9");
const want = [7184, 6357, 11321, 12346];
T(want.every((w, i) => wc(B[i]) === w), "A7. số từ body khớp báo cáo các Phase", `${want.map((w, i) => wc(B[i]) === w ? "" : wc(B[i])).filter(Boolean)}`);
T(!/The Source/.test(pre), "A8. preface sạch thương hiệu The Source");

// ============ B. HỒI CỨU PHASE 3 ch2a ============
console.log("B. HỒI CỨU PHASE 3 ch2a (tư liệu r3 thất lạc — chứng cứ cards-r4-phase3-diff.md)");
const p3 = [
  "Reciprocal Rank Fusion (RRF) is that operator, and its entire mechanism fits in one l",
  "The empirical record is broad and a little startling in its range. In clinical knowle",
  "The operator's honesty about its own limits is part of the record too. RRF is deliber",
  "The border of the operator's territory is also worth drawing, because it is where RRF",
  "RRF has exactly one assumption, and it is false in production: that all streams deser",
  "The gains from weighting are not decorative. In a patient question-answering system b",
  "The failure modes of the weighting line are as well documented as its gains. Overfitt",
  "Everything above assumed the streams were all text. The two-phase shape survives the ",
  "The forward edge of the field is recognisable from every earlier section: it moves th",
  "The conditions under which hybrid does *not* win are the honest half of the finding. ",
  "The costs are the costs of language models everywhere, plus one specific to ranking. ",
];
for (const p of p3) T(B[2].includes(p), `B1. đoạn Phase 3 "${p.slice(0, 52)}…"`);
const names2 = { "KG-Anchored": 1, "Talk2Doc": 1, "TriRAG": 1, "SkinMind": 2, "SkinMind-KG": 1, "InfraRSI": 1 };
for (const [n, want2] of Object.entries(names2)) T(B[2].split(n).length - 1 === want2, `B2. 7H-2 ${n} đúng ${want2} lần trong ch2`, `hiện ${B[2].split(n).length - 1}`);

// ============ C. CHỐNG TỤT — PROBES MỌI ĐỢT ============
console.log("C. CHỐNG TỤT: probes mọi đợt còn đúng 1 lần");
const c1 = (body, list, label) => { for (const p of list) T(body.split(p).length - 1 === 1, `${label} "${p.slice(0, 46)}…"`, `${body.split(p).length - 1} lần`); };
c1(B[0], ["What separates these designs from the pipelines later in this book", "The unit underneath that mid-generation retrieval is the passage", "The pipeline splits cleanly in two beneath it", "The sweet spot is narrow and specific: noisy multi-hop expansion", "The community layer is also the indexing structure", "The tag tree is likewise an asset of the index", "In lineage terms it marks the crossing", "The sweet spot is the workload where the evidence quarrels", "The construction itself is the two-phase story", "The structure it indexes over is itself the point", "The economics are the tier's signature"], "C1. r1 ch0");
c1(B[1], ["What deploying it actually buys is worth spelling out", "The repair's economics are also its lineage", "The mechanics that produce the alignment are almost disarmingly simple", "The split is entirely query-time work", "The sweet spot it was built for is financial information extraction", "The system's own constraints give that variant its shape", "pure query-side intervention", "terminology-mismatched question", "one abstraction call and one retrieval pass", "N retrievals and N intermediate generations"], "C2. r2 ch1");
c1(B[1], ["drops exactly the technical nuance a specialist document would have matched on", "preserving domain terminology while connecting it to the wider principles it instantiates"], "C3a. 7H-1 anchor ch1");
for (const n of ["20.93", "sequencing", "conditionals", "loops", "parallel composition", "redundant tool calls", "compounding token costs", "South China University of Technology", "skeleton of anchor nodes", "topic structure"]) T(B[1].includes(n), `C3b. 7H-1 mảnh "${n}"`);
T(B[1].split("PseudoAct").length - 1 === 1, "C3c. PseudoAct 1 lần ch1");
T(B[1].split("KG-Anchored").length - 1 === 1, "C3d. KG-Anchored 1 lần ch1");
c1(B[2], ["the split is what makes the pair a cascade rather than a comparison", "The two-phase shape is explicit in the mechanics", "Nothing is built offline for this rung", "The travel is paid for offline", "The sweet spot is narrow and specific: structured stores", "What the attention change buys the rerank rung specifically", "harvests precision", "with the document never collapsing to a single point", "writes back the same list in a better order", "fall through to the more expensive retrieval beneath", "structure-walking match survives", "rather than splitting it into windows"], "C4. r4 ch2");
c1(B[3], ["The line's architecture splits by phase", "The phases stay as flat as the unit", "The two phases inherit the inversion cleanly", "The two phases divide the work", "Walk one query through the axes", "which hop the retrieval lost", "the flattest index a retrieval system can carry", "vectors that were born already knowing", "one model call per chunk", "re-issued for 2024 lands elsewhere in the space"], "C5. r5 ch3");
for (const sys of ["TriRAG", "Talk2Doc", "SkinMind", "MemFolder"]) T(B[3].split(sys).length - 1 === 1, `C5b. 7H-3 chống đè ${sys} 1 lần ch3`, `${B[3].split(sys).length - 1}`);
c1(B[3], ["The unit's work splits by phase", "A record's life divides the same way", "The phasing is the page's own economy", "Manufacturing is the sweet spot for a reason", "The lineage is the long-unit family's memory-centric branch", "when the corpus is laid in", "the cheap pointer tier first", "the cost settled at recording time", "the retrieval doing the work the write side already paid for", "the image never detoured through text", "dense with the mixed-content pages", "field logic rather than general language logic", "the organization of memory itself"], "C6. r6 ch3");
c1(B[3], ["The graph side of the spectrum has its own atomic unit — the triple — and TriRAG", "In Talk2Doc those historical issues are exactly the inter-issue structure", "SkinMind takes both evidence classes through that one multimodal graph", "MemFolder, from Xuyang Liu, Chenwen Lu and colleagues"], "C6b. 7H-3 mảng chèn ch3");

// ============ D. 4 Ô F HOÃN PHASE 7 — ĐỐI CHIẾU MỨC NGUỒN ============
console.log("D. ĐỐI CHIẾU 4 Ô F HOÃN (ColBERT 8/11 · RankGPT 8/9 · Context-augmented 3)");
T(B[2].includes("late-interaction models reach 0.352 MRR at ~85ms") && B[2].includes("0.385 MRR at ~450ms per query"), "D1. ColBERT ô8 Latency: ~85ms/~450ms tại §3.6 (ngoài cửa sổ ±700 — nội dung có, K)");
T(B[2].includes("larger than the bi-encoder's single-point store by the token count of the corpus") && B[2].includes("memory grows with collection and interaction history"), "D2. ColBERT ô11 Scaling: storage bội token + memory grows with collection tại §3.7 (K)");
T(B[2].includes("Latency and energy: large-model reranking is heavy enough that real-time applications still route around it") && B[2].includes("the expensive listwise pass reranks only the survivors"), "D3. RankGPT ô8/9: Latency and energy + cascade survivors tại §3.8 (K)");
T(B[3].includes("The bill arrives first and once") && B[3].includes("The premium is partially recovered at query time"), "D4. Context-augmented ô3 2-pha: bill first-and-once (offline 1 lần) / recovered at query time (online) tại §4.6 (K)");

// ============ E. RÀ LẶP CHÉO CHƯƠNG ============
console.log("E. RÀ LẶP CHÉO CHƯƠNG (STAR-RAG · mmRAG · bandit · shingle 10-từ)");
// E2. shingle 10-từ trùng qua ≥2 chương — trừ 2 refrain cấu trúc có chủ đích của sách:
//     (a) heading "The Rest of the Intervention Map" + mở đoạn "The chapter's own ledger" (ch1×ch2)
//     (b) công thức mở chương "closes the ledger the way every chapter does: what to deploy, at
//         what cost, and where each … quietly breaks" (ch2×ch3 — sách tự loan báo là công thức)
const shingle = (txt) => { const w = txt.split(/\s+/); const m = new Map(); for (let i = 0; i + 10 <= w.length; i++) { const s = w.slice(i, i + 10).join(" "); if (!m.has(s)) m.set(s, []); m.get(s).push(i); } return m; };
const maps = B.map(shingle);
const cross = [];
for (let a = 0; a < 4; a++) for (let b2 = a + 1; b2 < 4; b2++) for (const [s] of maps[a]) if (maps[b2].has(s)) cross.push(`ch${a}×ch${b2}: "${s.slice(0, 60)}"`);
const REFRAIN = [
  "The Rest of the Intervention Map The chapter's own ledger, closed out.",
  "Rest of the Intervention Map The chapter's own ledger, closed",
  "of the Intervention Map The chapter's own ledger, closed out.",
];
const isRefrain = (s) => REFRAIN.some((r) => r.includes(s)) || /what to deploy, at what cost, and where/.test(s) || /every chapter does: what to deploy/.test(s) || /chapter does: what to deploy/.test(s);
const content = cross.filter((c) => !isRefrain(c.split('"')[1]));
T(content.length === 0, "E1. 0 shingle 10-từ lặp NỘI DUNG chéo chương (2 refrain cấu trúc sách loại trừ hợp lệ)", content.length ? content.slice(0, 3).join(" | ") : `refrain cấu trúc: ${cross.length} cụm — không lặp nội dung hệ`);
// E2. STAR-RAG cặp số card chính chỉ 1 lần (28%/22% trần tru là số liệu khác — kiểm cụm nguyên)
const all = B.join("\n");
const starPair = "28% gain in answer accuracy while cutting computational overhead by 22%";
T((all.split(starPair).length - 1) === 1 && B[2].includes(starPair), "E2. STAR-RAG 28%/22% (cụm nguyên) đúng 1 lần toàn sách — card chính ch2 §3.2 [6]");
// E0. mảnh vá lặp TriRAG (Phase 7) — 1 lần ch2; attribution tác giả chỉ còn ở card chính ch3
T(B[2].split("a 2025 Semantic Computing design Chapter 4 treats in full").length - 1 === 1, "E0. vá lặp TriRAG ch2: mảnh tham chiếu mới đúng 1 lần");
T(B[2].split("Hongzhi Zhang and Omair Shafiq").length - 1 === 0 && B[3].split("Hongzhi Zhang and Omair Shafiq").length - 1 === 1, "E0b. attribution tác giả TriRAG chỉ còn ở card chính ch3 §4.2");
// E3. bandit: cụm card §3.2 + §3.3 chỉ tham chiếu ngắn
T(B[2].includes("the last section's bandit work"), "E3. bandit §3.3 tham chiếu ngắn (không lặp card §3.2)");
T((all.match(/multi-armed/g) || []).length === 1, "E3b. multi-armed-bandit chỉ 1 lần (card chính §3.2)");
// E4. mmRAG golden slice 1 lần
T(B[2].split("source-aware benchmarking").length - 1 === 1 && B[1].split("mmRAG").length - 1 === 1, "E4. mmRAG golden slice 1 lần ch2 §3.7; ch1 chỉ forward-ref 1 tên");
// E5. counts đa chương hệ lặp
const multi = { "STAR-RAG": /STAR-RAG/g, "mmRAG": /\bmmRAG\b/g, "bandit": /bandit/gi, "CommunityKG-RAG": /CommunityKG-RAG/g, "HybridRAG": /HybridRAG/g, "TagRAG": /TagRAG/g, "ToR-RAG": /ToR-RAG/g, "Think-on-Graph": /Think-on-Graph/g };
for (const [n, re] of Object.entries(multi)) {
  const counts = B.map((b) => (b.match(re) || []).length);
  console.log(`   · ${n}: ch0 ${counts[0]} · ch1 ${counts[1]} · ch2 ${counts[2]} · ch3 ${counts[3]}`);
}
// E6. Talk2Doc/SkinMind/TriRAG chéo chương: card chính + 1 tên tham chiếu
T(B[3].split("Talk2Doc").length - 1 === 1 && B[3].split("SkinMind").length - 1 === 1 && B[3].split("TriRAG").length - 1 === 1, "E6. Talk2Doc/SkinMind/TriRAG ch3 chỉ 1 tên tham chiếu (card chính ch2)");

console.log(`\n=== PHASE 7 VERIFY: ${pass} PASS / ${fail} FAIL ===`);
await db.$disconnect();
