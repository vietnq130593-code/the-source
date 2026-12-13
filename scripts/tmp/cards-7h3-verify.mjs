// ĐỢT 7H-3 — KIỂM CHỨNG (13/12/2026, bản đúng kế hoạch cards-7sys-plan.md).
// Phạm vi ch3 (book Chapter 4) + hồi cứu toàn thư (7H-1 ch1 · 7H-2 ch2 đã có verify
// 25/25 · 78/78 trên remote — đợt này kiểm lại độc lập):
// 1) 9 mục 4.1-4.9 · 2) 4 mảng chèn đúng 1 lần + phần còn lại byte-identical backup ·
// 3) 331 trích lượt giữ nguyên, 0 treo/vượt [96] · 4) refs 96 liên tục · 4b) 0 trích treo
// mọi chương · 5) appendix chú giải khớp · 6) render marked sạch · 7) 0 ký tự Việt/CJK +
// 0 placeholder · 8) card-check 4 mảng 7H-3 đủ mảnh sự kiện theo kế hoạch + 7 hệ đủ tên
// đúng chương gán · 9) chuyển tiếp ch3→ch4→ch5 còn nguyên · 10) 0 thương hiệu The Source.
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
const CH_QUERY = "a558759c-d86b-44e0-88d2-3e1d21184537"; // book Chapter 2 (7H-ch1)
const CH_FUSION = "da3926a2-b18c-4be0-938e-ad0a3c7010e0"; // book Chapter 3 (7H-ch2)
const CH_UNITS = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555"; // book Chapter 4 (7H-ch3)

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
const b4 = byKey[`body:${CH_UNITS}`];
const b2 = byKey[`body:${CH_QUERY}`];
const b3 = byKey[`body:${CH_FUSION}`];
let fail = 0;
const T = (ok, msg) => { console.log(`${ok ? "✓" : "✗"} ${msg}`); if (!ok) fail++; };

// 1) cấu trúc ch3
const secs = [...b4.matchAll(/^## 4\.(\d) /gm)].map((m) => +m[1]);
T(new Set(secs).size === 9 && secs.join("") === "123456789", `1) 9 mục 4.1-4.9 liền mạch (${secs.join("")})`);

// 2) 4 mảng chèn đúng 1 lần + phần còn lại byte-identical
const INSERTS = [
  " The graph side of the spectrum has its own atomic unit — the triple — and TriRAG, Hongzhi Zhang and Omair Shafiq's design from the 2025 International Conference on Semantic Computing, with a journal extension that October, indexes it directly: the minimal viable shape of graph-RAG, no community summarisation and no summary trees, just subject-predicate-object relations embedded and stored like documents. Offline, triples are extracted from the corpus into the graph and each one embedded — a vector store over facts rather than passages; online, the embedded query meets the triple vectors and the top relations are serialised as evidence, the extension even swapping triples at runtime per query. The precision argument is unit-level: a chunk that mentions three concepts matches questions about all three, while a triple asserts exactly one relation — minimal evidence, and the model reads less. Walk a textbook multiple-choice question that turns on distinguishing two related concepts: the triple carrying the distinguishing relation is retrieved first-class rather than a sentence buried mid-passage. On TQA the improvement holds across the Gemma, Llama and ChatGPT model families, and ablations that swap the retrieval side confirm the gain belongs to retrieval rather than the generator. The sweet spot is predicate-shaped domains — Ayurveda's herb-treatment-property relations are the working example — while questions that need a coherent passage walkthrough sit outside it: atomicity is not coverage, and extraction quality gates the whole pipeline.",
  " In Talk2Doc those historical issues are exactly the inter-issue structure the weighted graph holds in its index — the subgraph, not the chunk, is the retrieval unit the generation side reads.",
  " SkinMind takes both evidence classes through that one multimodal graph — its probing loop treats the image atlas and the guideline text as first-class graph evidence, with no separate text and vision pipelines to reconcile.",
  " MemFolder, from Xuyang Liu, Chenwen Lu and colleagues including Linfeng Zhang and Honggang Chen in November 2026, is that folding discipline built — two components sharing memory groups. RecordFolder grounds entity mentions across the accumulated records, selects anchors that are representative and complementary, and folds compatible records together by semantic and entity affinity plus temporal chaining — fewer retrieval units, with the ordered event sequences that affinity alone would flatten preserved. ContextFolder compacts each group into a compact encoding under a verification loop: the encoding is accepted only when the key facts remain recoverable, the guard against silent evidence loss that pruning has to accept. The costs are deliberately front-loaded — folding, compaction and verification paid once per record at write time, while the read side collects a leaner index and shorter contexts ever after, a trade that suits read-heavy long-term agents rather than write-once archives. The measured exchange keeps 99.0 percent of Mem0's average performance at 50 percent fewer records, 1.9 points above the strongest baseline, across LoCoMo, PersonaMem and LongMemEval with the multimodal M3-Bench-web and -robot traces.",
];
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h3-body-backup.md", "utf-8");
let b4minus = b4;
let okIns = true;
for (const ins of INSERTS) {
  if ((b4minus.split(ins).length - 1) !== 1) { okIns = false; console.log("   mảng sai số lần: " + ins.slice(0, 60)); }
  b4minus = b4minus.replace(ins, "");
}
T(okIns, `2) 4 mảng chèn đúng 1 lần; phần còn lại ${b4minus === backup ? "byte-identical backup" : "CÒN LỆCH!"} (10.984 → ${(b4.match(/\S+/g) || []).length} từ, +${(b4.match(/\S+/g) || []).length - (backup.match(/\S+/g) || []).length})`);

// 3) trích ch3: 331 lượt giữ nguyên, không treo
const nums4 = [...b4.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const refNums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
const dang4 = [...new Set(nums4)].filter((n) => !refSet.has(n) || n > 96);
T(nums4.length === 331 && dang4.length === 0, `3) ch3 trích ${nums4.length} lượt (331 giữ nguyên), 0 treo/vượt`);

// 4) refs toàn sách liên tục
T(refNums.length === 96 && refSet.size === 96 && Math.min(...refNums) === 1 && Math.max(...refNums) === 96, `4) References: 96 mục liên tục [1]-[96]`);

// 4b) không trích treo MỌI chương (hồi cứu độc lập 7H-1/7H-2)
let dangAll = 0;
for (const [k, b] of [["ch0", byKey["body:e34477c1-4c33-474f-83f1-84854b8bf911"] || ""], ["ch1", b2], ["ch2", b3], ["ch3", b4]]) {
  if (!b) continue;
  const cs = [...b.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
  const d = [...new Set(cs)].filter((n) => !refSet.has(n) || n > 96);
  dangAll += d.length;
  if (d.length) console.log(`   ${k} TREO: ${d.join(",")}`);
}
T(dangAll === 0, `4b) ch0/ch1/ch2/ch3: 0 trích treo (hồi cứu độc lập cả 7H-1/7H-2)`);

// 5) appendix chú giải khớp refs
const annos = [...appx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mismatch = 0;
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref || !ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) mismatch++;
}
T(mismatch === 0, `5) appendix: ${annos.length} chú giải khớp mục References`);

// 6) render marked sạch
const { marked } = require("marked");
let renderBad = 0;
for (const [k, b] of [["ch1", b2], ["ch2", b3], ["ch3", b4]]) {
  const html = marked.parse(b, { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { renderBad++; console.log(`   ${k} CÓ PLACEHOLDER`); }
}
const refsHtml = marked.parse(refs, { async: false, gfm: true, breaks: false });
const appxHtml = marked.parse(appx, { async: false, gfm: true, breaks: false });
if (/\{\{|undefined|NaN/.test(refsHtml + appxHtml)) renderBad++;
T(renderBad === 0, `6) render marked sạch: 3 body + refs (${(refsHtml.match(/<p>/g) || []).length} paras) + appendix (${(appxHtml.match(/<p>/g) || []).length} paras)`);

// 7) 0 ký tự Việt/CJK + 0 placeholder toàn 5 phần
const re = /[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/;
const ph = /\{\{|\}\}|TODO|XXX/;
let bad = 0;
for (const [k, b] of [["ch1", b2], ["ch2", b3], ["ch3", b4], ["refs", refs], ["appendix", appx]]) {
  if (re.test(b)) { bad++; console.log(`   ${k} CÓ ký tự Việt/CJK`); }
  if (ph.test(b)) { bad++; console.log(`   ${k} CÓ placeholder`); }
}
T(bad === 0, `7) 0 ký tự Việt/CJK · 0 placeholder toàn 5 phần`);

// 8) card-check: 4 mảng 7H-3 đủ mảnh sự kiện theo kế hoạch + 7 hệ đủ tên đúng chương
const facts = {
  "TriRAG §4.2": ["Hongzhi Zhang and Omair Shafiq", "International Conference on Semantic Computing", "journal extension that October", "minimal viable shape of graph-RAG", "vector store over facts", "asserts exactly one relation", "first-class rather than a sentence buried", "TQA the improvement holds across the Gemma, Llama and ChatGPT", "ablations that swap the retrieval side", "Ayurveda's herb-treatment-property", "atomicity is not coverage", "extraction quality gates"],
  "Talk2Doc §4.5": ["inter-issue structure the weighted graph holds in its index", "the subgraph, not the chunk"],
  "SkinMind §4.8": ["probing loop", "first-class graph evidence", "no separate text and vision pipelines"],
  "MemFolder §4.9": ["Xuyang Liu, Chenwen Lu and colleagues including Linfeng Zhang and Honggang Chen", "two components sharing memory groups", "RecordFolder grounds entity mentions", "anchors that are representative and complementary", "temporal chaining", "ContextFolder compacts each group", "verification loop", "99.0 percent of Mem0's average performance at 50 percent fewer records", "1.9 points above the strongest baseline", "LoCoMo, PersonaMem and LongMemEval", "M3-Bench-web and -robot", "read-heavy long-term agents rather than write-once archives"],
};
let miss = [];
for (const [k, arr] of Object.entries(facts)) for (const f of arr) if (!b4.includes(f)) miss.push(`${k}: ${f}`);
const names = { ch1: ["KG-Anchored", "PseudoAct"], ch2: ["Talk2Doc", "TriRAG", "SkinMind", "InfraRSI", "KG-Anchored"], ch3: ["Talk2Doc", "TriRAG", "SkinMind", "MemFolder"] };
let cc = 0;
for (const [ch, arr] of Object.entries(names)) {
  const b = { ch1: b2, ch2: b3, ch3: b4 }[ch];
  for (const n of arr) if (!(b.match(new RegExp(n, "g")) || []).length) { cc++; console.log(`   ${ch} THIẾU tên ${n}`); }
}
T(cc === 0 && miss.length === 0, `8) card-check: 7 hệ đủ tên đúng chương (ch1 2 · ch2 5 · ch3 4) + 4 mảng 7H-3 đủ ${Object.values(facts).flat().length} mảnh sự kiện${miss.length ? " · THIẾU: " + miss.join(" ; ") : ""}`);

// 9) chuyển tiếp chương còn nguyên + TriRAG không đệ §4.4 (đúng kế hoạch, bản cũ đã rollback)
T(b4.includes("Chapter 3 closed") && /summary trees and knowledge graphs/.test(b4.slice(-600)), `9) chuyển tiếp ch3→ch4 + ch4→ch5 còn nguyên`);
T(!b4.includes("still favor deliberate pre-segmentation for the granular control it gives over what gets retrieved [1, 63]. TriRAG"), `9b) bản nháp sai TriRAG-§4.4 đã rollback sạch (không còn đệ §4.4)`);

// 10) 0 thương hiệu The Source
const brand = [...b2.matchAll(/The Source/g), ...b3.matchAll(/The Source/g), ...b4.matchAll(/The Source/g), ...refs.matchAll(/The Source/g), ...appx.matchAll(/The Source/g)];
T(brand.length === 0, `10) 0 thương hiệu "The Source" toàn 5 phần`);

console.log(fail === 0 ? "\n=== VERIFY 7H-3 ĐẠT HẾT (10/10 + 9b) ===" : `\n=== VERIFY 7H-3 LỖI ${fail} BƯỚC ===`);
await db.$disconnect();
process.exit(fail === 0 ? 0 : 1);
