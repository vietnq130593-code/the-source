// ĐỢT 9 CH6 (18/12/2026) — MỞ RỘNG CỤM E: §6.7 RERANKING AS A QUALITY GATE (b8) +
// §6.8 RAFT (b4) — cặp "phòng ngừa hai tầng" VIẾT CHUNG 1 PHIÊN.
// Khuôn c6-r6-finalize.mjs — 2 vùng liền kề nên splice 1 MỐI: head (intro+§6.1–§6.6) +
// [draft §6.7 mới + §6.8 mới] + tail (§6.9–§6.10). Giãn §6.7 633→~2.322 + §6.8 371→~1.290
// theo worklist c6-r0-worklist.md cụm E (6 khối E1.1–E1.6 + 5 khối E2.1–E2.5, 1 khối = 1 đoạn).
// KHÔNG đụng đánh số (refs nguyên vẹn 125, 0 nguồn mới) — trích thẳng pool đã map:
// §6.7 = [8][12][37][38] (tái dùng) + [116] (Bridging Legal b8[5], 4 bài 1 số, first @§6.2
// nên tái dùng hợp lệ) · §6.8 = [17][37] (tái dùng). Ràng buộc cụm E: KHÔNG trích
// [109]–[115]/[117]–[125] trong §6.7/§6.8 (FA_SEC đợt 3 bất biến) · card chính rerank giữ
// ch2: KHÔNG công thức RRF ('Reciprocal Rank Fusion' đúng 1 lượt role, KHÔNG công thức),
// KHÔNG bảng so sánh reranker, KHÔNG RankGPT/họ (0 bằng chứng b8) · HyDE nối 'hypothetical-
// document strategy of Chapter 2' KHÔNG diễn lại cơ chế · 'Paris is the capital of Germany'
// [38] đúng 1 + 'quadratically or worse' [37] đúng 1 · RAFT 40% drop + ratio 30/70 +
// over-cautious (card chính ch6) · 'UC Berkeley' đúng 1 · 0 chuỗi 28%/22%/34%/40–60%/
// '40 to 60%'/60%/90% vùng mở rộng. 30 câu skeleton đợt 2–4 GIỮ NGUYÊN VĂN (substring
// phẳng sau strip trích). 衜 dự trữ cụm E KHÔNG dùng (b8[5] legal/healthcare KG chi tiết
// 'evaluate the relevance and accuracy' · b4[1] attention chi tiết 'consistently relevant
// across multiple documents' · b8[3] adaptive chi tiết 'adaptive reranking strategies')
// — giữ cho cổng sàn đợt 11b.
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

const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-draft.md", "utf-8").trimEnd();
const curS67File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-cur-s67.md", "utf-8").trimEnd();
const curS68File = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-cur-s68.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();

// ── 1. Tách 2 vùng draft (liền kề: §6.7 + §6.8 = 1 mối splice) + kiểm cấu trúc ──
const i67d = draft.indexOf("## 6.7 ");
const i68d = draft.indexOf("## 6.8 ");
if (i67d < 0 || i68d < 0 || i67d >= i68d) throw new Error("Draft phải có 2 heading 6.7 trước 6.8");
const s67D = draft.slice(i67d, i68d).trimEnd();
const s68D = draft.slice(i68d).trimEnd();
const headsD = [...draft.matchAll(/^## (6\.\d+ .+)$/gm)].map((m) => m[1]);
if (headsD.join("|") !== "6.7 Reranking as a Quality Gate: Keeping Hallucinations Out of the Context|6.8 RAFT: Training the Model to Survive Imperfect Retrieval")
  throw new Error("Draft phải có đúng 2 heading đúng tên: " + headsD.join("|"));
if (/^###/m.test(draft)) throw new Error("Draft có ### — cấm (body phẳng)");
if (/\{\{/.test(draft)) throw new Error("Draft còn placeholder {{...}}");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));

// ── 2. Số cấm / artifact kiểm soát trong vùng mở rộng ──
if (/\b22%/.test(draft)) throw new Error("Draft chứa 22% — STAR-RAG ch2 sở hữu");
for (const s of ["28%", "34%", "40–60%", "40 to 60%", "60%", "90%"])
  if ((draft.match(new RegExp(s.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "g")) || []).length !== 0)
    throw new Error(`'${s}' phải 0 lượt vùng mở rộng (số thuộc mục khác)`);
if ((draft.match(/40%/g) || []).length !== 1) throw new Error("'40%' (RAFT drop b4[1]) đúng 1 lượt §6.8");
if ((draft.match(/30%-distractor-to-70%-relevant/g) || []).length !== 1) throw new Error("'30%-distractor-to-70%-relevant' đúng 1 lượt");
if ((draft.match(/Reciprocal Rank Fusion/g) || []).length !== 1) throw new Error("'Reciprocal Rank Fusion' đúng 1 lượt (2 câu role — công thức giữ ch2)");
if ((draft.match(/quadratically or worse/g) || []).length !== 1) throw new Error("'quadratically or worse' đúng 1 lượt [37]");
if (draft.split('"Paris is the capital of Germany"').length - 1 !== 1) throw new Error("'Paris is the capital of Germany' đúng 1 lượt [38]");
if ((draft.match(/UC Berkeley/g) || []).length !== 1) throw new Error("'UC Berkeley' đúng 1 lượt");
if (!draft.includes("hypothetical-document strategy of Chapter 2")) throw new Error("§6.7 phải nối ch1 'hypothetical-document strategy of Chapter 2' (KHÔNG diễn lại cơ chế HyDE)");
if (!draft.includes("the balance Chapter 3 details with its formula")) throw new Error("RRF phải trỏ công thức ch2 ('the balance Chapter 3 details with its formula')");
// 衜 dự trữ cụm E KHÔNG dùng
for (const s of ["adaptive reranking strategies", "consistently relevant across multiple documents", "evaluate the relevance and accuracy of retrieved information"])
  if (draft.includes(s)) throw new Error("衜 dự trữ cụm E KHÔNG dùng: '" + s + "'");
// name-drop cấm (N 0-bằng-chứng đợt 1 + reranker họ 0 bằng chứng b8 + HyDE không nêu tên)
const banned = ["Self-RAG", "SelfRAG", "CoVe", "Chain-of-Verification", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MIRIX", "MemFolder", "CobbleAI", "Document GraphRAG", "HiVe-Mem", "HybridRAG", "GNN-RAG", "KAPING", "SubgraphRAG", "Inner Monologue", "RankGPT", "RankZephyr", "RankLLaMA", "HyDE", "SkinMind", "TRIO"];
for (const w of banned) if (draft.includes(w)) throw new Error("Name-drop cấm trong vùng mở rộng: " + w);

// ── 3. Pool trích cứng theo key-map đợt 3 ──
const citesOf = (s) => [...s.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c67 = citesOf(s67D), c68 = citesOf(s68D);
const pool67 = new Set([8, 12, 37, 38, 116]);
const pool68 = new Set([17, 37]);
const off67 = [...new Set(c67)].filter((n) => !pool67.has(n));
const off68 = [...new Set(c68)].filter((n) => !pool68.has(n));
if (off67.length) throw new Error("§6.7 trích ngoài pool b8: " + off67.join(","));
if (off68.length) throw new Error("§6.8 trích ngoài pool b4: " + off68.join(","));
const miss67 = [...pool67].filter((n) => !c67.includes(n));
const miss68 = [...pool68].filter((n) => !c68.includes(n));
if (miss67.length) throw new Error("Pool §6.7 thiếu nguồn: " + miss67.join(","));
if (miss68.length) throw new Error("Pool §6.8 thiếu nguồn: " + miss68.join(","));
// FA_SEC: §6.7 chỉ [116] được phép trong [109]+ · §6.8 cấm toàn bộ [109]+
if (c67.some((n) => n >= 109 && n !== 116)) throw new Error("§6.7 cấm trích [109]-[115]/[117]+ (FA_SEC — [116] Bridging b8[5] hợp lệ, first @§6.2)");
if (c68.some((n) => n >= 109)) throw new Error("§6.8 cấm trích [109]+ (FA_SEC — pool b4 chỉ [17][37] tái dùng)");
const per67 = {}, per68 = {};
for (const n of c67) per67[n] = (per67[n] || 0) + 1;
for (const n of c68) per68[n] = (per68[n] || 0) + 1;
console.log(`pool: §6.7 ${c67.length} lượt/5 nguồn b8 [8]:${per67[8]} [12]:${per67[12]} [37]:${per67[37]} [38]:${per67[38]} [116]:${per67[116]} · §6.8 ${c68.length} lượt/2 nguồn b4 [17]:${per68[17]} [37]:${per68[37]}`);
// trục card (ngưỡng = actual draft − 2, khuôn đợt 8)
const axis67 = { 8: 29, 12: 16, 37: 18, 38: 6, 116: 1 };
const axis68 = { 37: 27, 17: 10 };
for (const [n, min] of Object.entries(axis67)) if (per67[n] < min) throw new Error(`Trục card §6.7 [${n}] ${per67[n]} < ngưỡng ${min}`);
for (const [n, min] of Object.entries(axis68)) if (per68[n] < min) throw new Error(`Trục card §6.8 [${n}] ${per68[n]} < ngưỡng ${min}`);

// ── 4. Băng số từ + cấu trúc khối (worklist cụm E) ──
const w67 = wc(s67D), w68 = wc(s68D);
console.log(`draft: §6.7 ${w67} từ (đích bảng 2.3 2.200–2.400) · §6.8 ${w68} từ (đích 1.250–1.400)`);
if (w67 < 2200 || w67 > 2400) throw new Error(`§6.7 ${w67} ngoài băng đích bảng 2.3 2.200–2.400`);
if (w68 < 1250 || w68 > 1400) throw new Error(`§6.8 ${w68} ngoài băng đích bảng 2.3 1.250–1.400`);
if (w67 + w68 < 633 + 371 + 2300) throw new Error(`Cụm E ${w67 + w68 - 1004} dưới floor band kế hoạch +2.300 theo actual`);
const paras67 = s67D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras68 = s68D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
if (paras67.length !== 6) throw new Error("§6.7 phải 6 đoạn (E1.1–E1.6), thực " + paras67.length);
if (paras68.length !== 5) throw new Error("§6.8 phải 5 đoạn (E2.1–E2.5), thực " + paras68.length);
const b7w = paras67.map(wc), b8w = paras68.map(wc);
console.log(`khối E1.1–E1.6: ${b7w.join(" / ")} từ · khối E2.1–E2.5: ${b8w.join(" / ")} từ`);
const band67 = [[350, 390], [320, 360], [380, 420], [400, 440], [380, 420], [350, 390]];
const band68 = [[230, 260], [250, 280], [250, 280], [230, 260], [230, 260]];
b7w.forEach((w, i) => { if (w < band67[i][0] || w > band67[i][1]) throw new Error(`E1.${i + 1} khối ${w} từ ngoài băng worklist ${band67[i].join("–")}`); });
b8w.forEach((w, i) => { if (w < band68[i][0] || w > band68[i][1]) throw new Error(`E2.${i + 1} khối ${w} từ ngoài băng worklist ${band68[i].join("–")}`); });

// ── 5. Probe chốt đúng 1 lần trong draft (block + skeleton + patch) ──
const probes = [
  // E1.1
  ["E1.1a", "RAG's whole evolution is a sequence of answers to the generation step's oldest tendency"],
  ["E1.1b", "the strategy's own instrument turned against it"],
  ["E1.1c", "gains access for the model's fabrications"],
  ["E1.1d", "the retrieval metrics were never asked about truth"],
  ["E1.1e", "likelihood and trustworthiness are different quantities, and only one of them was measured"],
  ["E1.1-guard", "The gate exists because the pool will not clean itself"],
  // E1.2
  ["E1.2a", "the pedigree is older than the hypothetical-document strategy that spread it"],
  ["E1.2b", "The correction presumes the external knowledge is external"],
  ["E1.2c", "bends the correction backward"],
  ["E1.2d", "the difficulty peaks exactly where the pool claims to help most"],
  ["E1.2e", "not merely the most similar, reaches the final generation"],
  // E1.3
  ["E1.3a", "keeps the answers separate"],
  ["E1.3b", "two properties a single similarity score never distinguishes"],
  ["E1.3c", "so the evaluation looks past topical fit"],
  ["E1.3d", "give the check something to check against"],
  ["E1.3e", "an explicit ledger, not a gestalt"],
  ["E1.3f", "the credibility pass is where the pipeline learns otherwise"],
  ["E1.3g", "a change of kind, not degree"],
  // E1.4
  ["E1.4a", "engineering rather than taste"],
  ["E1.4b", "In this role it is the equaliser"],
  ["E1.4c", "the interest here is what the reranking is for, not how one variant computes"],
  ["E1.4d", "the filter aimed straight at hallucinations"],
  ["E1.4e", "a second opinion with first-opinion problems"],
  ["E1.4f", "The logic is corroboration"],
  ["E1.4g", "divide the labour by source type"],
  ["E1.4h", "not any single scorer"],
  // E1.5
  ["E1.5a", "can price the mechanism out unless the algorithm is optimised for it"],
  ["E1.5b", "the dimensions do not share"],
  ["E1.5c", "the evaluation costs outrun the retrieval that produced them"],
  ["E1.5d", "The placement debate is genuine rather than rhetorical"],
  ["E1.5e", "Depth itself is not one-size"],
  ["E1.5f", "the same mechanism at very different reliability"],
  ["E1.5g", "The bias enters through the same door as the judgement"],
  // E1.6
  ["E1.6a", "The adaptive thread spends the budget where it pays"],
  ["E1.6b", "The graph thread is the deepest reach"],
  ["E1.6c", "Both domains are already structured this way"],
  ["E1.6d", "The efficiency thread scales the gate to enterprise repositories"],
  ["E1.6e", "The combination thread couples the gate to the chapter's other instruments"],
  ["E1.6f", "Metadata is the pool volunteering its provenance"],
  ["E1.6g", "carries the system's credibility"],
  // E2.1
  ["E2.1a", "The failure is ordinary rather than exceptional"],
  ["E2.1b", "leaving the model to reason without the facts it needs"],
  ["E2.1c", "the document that goes missing is often the one the answer turns on"],
  ["E2.1d", "stops being a stretch goal and becomes the specification of production"],
  // E2.2
  ["E2.2a", "a paradigm shift with a small diff"],
  ["E2.2b", "learns not to depend on perfect retrieval"],
  ["E2.2c", "noise with a purpose"],
  ["E2.2d", "the noise is curated rather than incidental"],
  ["E2.2e", "The demonstration matters as much as the design"],
  // E2.3
  ["E2.3a", "the exact case where an undiscriminating model repeats the noise"],
  ["E2.3b", "insurance in representation"],
  ["E2.3c", "The attention patterns are the trained tell"],
  ["E2.3d", "reading between the retrieved documents"],
  ["E2.3e", "the tolerance side of the chapter's ledger"],
  // E2.4
  ["E2.4a", "the mirror image of the robustness"],
  ["E2.4b", "quietly taxes good retrieval"],
  ["E2.4c", "The dismissiveness argument is sharper in specialised fields"],
  ["E2.4d", "roughly three distractors to every seven relevant documents"],
  ["E2.4e", "The labelling cost is the scalability ceiling"],
  ["E2.4f", "each is a parameter the deployment has to manage"],
  // E2.5
  ["E2.5a", "The healthcare case is the honest advertisement"],
  ["E2.5b", "automates the ratio debate"],
  ["E2.5c", "stacks the tolerance on structure"],
  ["E2.5d", "a loop the system runs on itself"],
  ["E2.5e", "Both of this chapter's prevention layers"],
  ["E2.5f", "where the sources themselves disagree"],
  // skeleton chốt
  ["SK1", "The quality gate opens on a poisoned pool"],
  ["SK2", "the grounding mechanism becomes the hallucination mechanism"],
  ["SK3", "a layer that scores what they are worth"],
  ["SK4", "a plausible mix of accurate and fabricated content"],
  ["SK5", "drops in rank the moment the graph disagrees"],
  ["SK6", "Four mechanisms carry the evaluation"],
  ["SK7", "grows quadratically or worse"],
  ["SK8", "its own hallucination source"],
  ["SK9", "trains the fragility out"],
  ["SK10", "have no defence"],
  ["SK11", "discriminating consumption"],
  ["SK12", "teach the wrong dismissiveness"],
  ["SK13", "the robustness is the product"],
  ["SK14", "tunes the recipe"],
  // patch-probes đợt 4 nằm trong vùng (P13-P17)
  ["P13", "tie, each scoring high on a different metric [8]."],
  ["P14", "while correcting after preserves everything but prevents less [37, 8]."],
  ["P15", "domain-specific evaluation methods it may not have [38, 12]."],
  ["P16", "A biased layer penalising novel-but-valid information is its own hallucination source [8]."],
  ["P17", "returns an incomplete answer [37, 17]."],
];
for (const [n, s] of probes) if (draft.split(s).length - 1 !== 1) throw new Error(`Probe "${n}" phải đúng 1 lần trong draft`);
console.log(`probe: ${probes.length}/${probes.length} đúng 1 lần (block + guard + skeleton + patch P13-P17)`);

// ── 6. 30 câu skeleton đợt 2–4 còn nguyên văn ──
const flatDraft = strip(draft);
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const sents67 = sentsOf(curS67File);
const sents68 = sentsOf(curS68File);
let missS = 0;
for (const s of [...sents67, ...sents68]) if (!flatDraft.includes(s)) { missS++; console.log("  ★ THIẾU CÂU skeleton: " + s.slice(0, 80) + "..."); }
if (missS) throw new Error(`${missS} câu skeleton thiếu — cấm mất nội dung đợt 2–4`);
console.log(`skeleton: ${sents67.length}/${sents67.length} câu §6.7 + ${sents68.length}/${sents68.length} câu §6.8 còn nguyên văn`);

// ── 7. Đọc DB + refs ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH6}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
if (!byKey.references) throw new Error("Thiếu section references");
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
console.log(`refs sách: ${rNums.length} mục (kỳ vọng 125)`);
if (rNums.length !== 125) throw new Error("Refs phải nguyên vẹn 125 — thực " + rNums.length);
const refSet = new Set(rNums);
for (const n of new Set([...c67, ...c68])) if (!refSet.has(n)) throw new Error("Trích treo: [" + n + "]");

const cur = byKey[`body:${CH6}`];
if (!cur) throw new Error("body:ch6 không tồn tại");
const curW = wc(cur);
console.log(`body:ch6 hiện tại: ${curW} từ (kỳ vọng sau đợt 8 = 16.085)`);
if (curW < 16030 || curW > 16140) throw new Error(`Body kỳ vọng 16.030–16.140 từ (post-đợt-8), thực ${curW} — dừng điều tra`);

// ── 8. Guard idempotent ──
if (cur.includes("will not clean itself")) {
  console.log("ĐÃ GHI đợt 9 rồi (body chứa guard câu E1.1) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}

// ── 9. Backup ──
fs.mkdirSync("/home/z/my-project/scripts/tmp/c6-r8-backups", { recursive: true });
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r8-backups/body-before-expand.md", cur);
console.log("backup body cũ → c6-r8-backups/body-before-expand.md (rollback: ghi lại file này nếu cần)");

// ── 10. Splice 1 mối (2 vùng liền kề §6.7+§6.8) ──
const i67 = cur.indexOf("## 6.7 ");
const i68 = cur.indexOf("## 6.8 ");
const i69 = cur.indexOf("## 6.9 ");
if (i67 < 0 || i68 < 0 || i69 < 0 || !(i67 < i68 && i68 < i69)) throw new Error("Không tìm thấy ranh giới §6.7/§6.8/§6.9 trong body");
const curS67 = cur.slice(i67, i68).trimEnd();
const curS68 = cur.slice(i68, i69).trimEnd();
if (curS67 !== curS67File) throw new Error("§6.7 trong DB khác dump c6-r8-cur-s67.md — DB đã đổi từ lúc dump, dừng");
if (curS68 !== curS68File) throw new Error("§6.8 trong DB khác dump c6-r8-cur-s68.md — DB đã đổi từ lúc dump, dừng");
const head = cur.slice(0, i67);   // intro + §6.1–§6.6
const tail = cur.slice(i69);      // §6.9–§6.10
const next = head + draft + "\n\n" + tail;
const headOK = next.slice(0, head.length) === head;
const tailOK = next.slice(next.length - tail.length) === tail;
console.log(`splice: head ${head.length} chars ${headOK ? "OK" : "LỆCH!"} · tail ${tail.length} chars ${tailOK ? "OK" : "LỆCH!"}`);
if (!headOK || !tailOK) throw new Error("Vùng giữ nguyên bị lệch — dừng");
const nextW = wc(next);
const delta = nextW - curW;
console.log(`body sau ghép: ${nextW} từ (+${delta} — cụm E band kế hoạch +2.300–2.700 theo actual; sau đợt 9 phải ≥18.300)`);
if (nextW < 18500 || nextW > 19300) throw new Error(`Tổng ${nextW} ngoài band kiểm đợt 9 18.500–19.300`);
if (nextW < 18300) throw new Error(`Sau đợt 9 body phải ≥18.300 (kế hoạch đợt 8 chốt), thực ${nextW}`);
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
for (const s of [...sents67, ...sents68]) if (!flatNext.includes(s)) missN++;
if (missN) throw new Error(`Sau ghép thiếu ${missN} câu skeleton`);
// 60% toàn body: 4 lượt thô (2 standalone §6.1/§6.10 + 2 lọt chuỗi §6.3/§6.4) — vùng mở rộng 0
const raw60 = [...next.matchAll(/60%/g)];
const standalone60 = raw60.filter((m) => next[m.index - 1] !== "–" && next.slice(Math.max(0, m.index - 6), m.index) !== "40 to ");
if (raw60.length !== 4) throw new Error(`60% thô toàn chương phải đúng 4 lượt, thực ${raw60.length}`);
if (standalone60.length !== 2) throw new Error(`60% đứng riêng phải đúng 2 lượt, thực ${standalone60.length}`);
// [11] 5 lượt giữ nguyên (không đụng §6.2)
const n11 = (next.match(/\[11\]/g) || []).length;
if (n11 !== 5) throw new Error(`[11] phải 5 lượt hợp lệ (đợt 2–6, cụm E không đụng), thực ${n11}`);
// 40% + 90% toàn body giữ nguyên count backup (vùng cũ 1 lượt '40%' → vùng mới 1 lượt; 90% không đụng)
const n40 = (next.match(/40%/g) || []).length, b40 = (cur.match(/40%/g) || []).length;
if (n40 !== b40) throw new Error(`40% toàn body phải giữ nguyên ${b40} lượt như backup, thực ${n40}`);
const n90 = (next.match(/90%/g) || []).length, b90 = (cur.match(/90%/g) || []).length;
if (n90 !== b90) throw new Error(`90% toàn body phải giữ nguyên ${b90} lượt như backup, thực ${n90}`);
// artifact ch2/ch1 không lặp
if ((next.match(/Reciprocal Rank Fusion/g) || []).length !== (cur.match(/Reciprocal Rank Fusion/g) || []).length)
  throw new Error("'Reciprocal Rank Fusion' toàn body phải giữ nguyên số lượt (cụm E không thêm lượt mới)");
if (next.split('"Paris is the capital of Germany"').length - 1 !== 1) throw new Error("'Paris is the capital of Germany' toàn body đúng 1");

// ── 11. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } },
  data: { contentMd: next },
});
console.log("body:ch6 → ĐÃ GHI ĐỢT 9 (chỉ section body:ch6 — References/Appendix/intro/§6.1–§6.6/§6.9–§6.10 không đổi)");

// ── 12. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const aW = wc(after.contentMd);
const aCites = [...after.contentMd.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const aDang = [...new Set(aCites)].filter((n) => !refSet.has(n));
console.log(`SAU GHI: ${aW} từ | trích ${aCites.length} lượt | treo: ${aDang.length ? aDang.join(",") : "không"} | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch với nội dung ghép — cần rollback!");
console.log("OK — chạy c6-r8-verify.mjs để verify đầy đủ");
await db.$disconnect();
