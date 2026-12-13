// ĐỢT 7H-3 ch3 (book Chapter 4 "Retrieval Units") — thực thi ĐÚNG 4 mục [7H] kế hoạch
// cards-7sys-plan.md (TB duyệt 13/12): H1 ch3a TriRAG card chính §4.2 · H2 ch3a Talk2Doc
// tên §4.5 · H1 ch3b SkinMind tên §4.8 · H2 ch3b MemFolder card chính §4.9.
// Áp lên cards-7h3-body-backup.md (= body DB sau rollback, 10.984 từ) → cards-7h3-draft.md.
// Mỗi anchor khớp đúng 1 lần; 331 trích lượt giữ nguyên (không thêm marker trích mới).
import fs from "node:fs";

const SRC = "/home/z/my-project/the-source/scripts/tmp/cards-7h3-body-backup.md";
const DST = "/home/z/my-project/the-source/scripts/tmp/cards-7h3-draft.md";
let md = fs.readFileSync(SRC, "utf-8");
const before = { words: (md.match(/\S+/g) || []).length, cites: (md.match(/\[\d+(?:, \d+)*\]/g) || []).length };

// ── H1 ch3a: TriRAG CARD CHÍNH §4.2 — cuối cụm proposition fine-end ──
const A1 = "proposition-specific extraction is its own active line, the finest unit tuned to the finest commitments the domain makes [15].";
const I1 = A1 + " The graph side of the spectrum has its own atomic unit — the triple — and TriRAG, Hongzhi Zhang and Omair Shafiq's design from the 2025 International Conference on Semantic Computing, with a journal extension that October, indexes it directly: the minimal viable shape of graph-RAG, no community summarisation and no summary trees, just subject-predicate-object relations embedded and stored like documents. Offline, triples are extracted from the corpus into the graph and each one embedded — a vector store over facts rather than passages; online, the embedded query meets the triple vectors and the top relations are serialised as evidence, the extension even swapping triples at runtime per query. The precision argument is unit-level: a chunk that mentions three concepts matches questions about all three, while a triple asserts exactly one relation — minimal evidence, and the model reads less. Walk a textbook multiple-choice question that turns on distinguishing two related concepts: the triple carrying the distinguishing relation is retrieved first-class rather than a sentence buried mid-passage. On TQA the improvement holds across the Gemma, Llama and ChatGPT model families, and ablations that swap the retrieval side confirm the gain belongs to retrieval rather than the generator. The sweet spot is predicate-shaped domains — Ayurveda's herb-treatment-property relations are the working example — while questions that need a coherent passage walkthrough sit outside it: atomicity is not coverage, and extraction quality gates the whole pipeline.";

// ── H2 ch3a: Talk2Doc tên 1 câu §4.5 ──
const A2 = "matching historical issues and structured records to current inquiries [61], and at document scale in regulatory compliance, walking lengthy standards against device evidence [44].";
const I2 = A2 + " In Talk2Doc those historical issues are exactly the inter-issue structure the weighted graph holds in its index — the subgraph, not the chunk, is the retrieval unit the generation side reads.";

// ── H1 ch3b: SkinMind tên 1 câu §4.8 ──
const A3 = "is the argument that the page stays in the unit inventory [65, 36].";
const I3 = A3 + " SkinMind takes both evidence classes through that one multimodal graph — its probing loop treats the image atlas and the guideline text as first-class graph evidence, with no separate text and vision pipelines to reconcile.";

// ── H2 ch3b: MemFolder CARD CHÍNH §4.9 ──
const A4 = "the answer to the agent-system trade-off where memory stores grow continuously and both storage costs and retrieval accuracy are at stake [77].";
const I4 = A4 + " MemFolder, from Xuyang Liu, Chenwen Lu and colleagues including Linfeng Zhang and Honggang Chen in November 2026, is that folding discipline built — two components sharing memory groups. RecordFolder grounds entity mentions across the accumulated records, selects anchors that are representative and complementary, and folds compatible records together by semantic and entity affinity plus temporal chaining — fewer retrieval units, with the ordered event sequences that affinity alone would flatten preserved. ContextFolder compacts each group into a compact encoding under a verification loop: the encoding is accepted only when the key facts remain recoverable, the guard against silent evidence loss that pruning has to accept. The costs are deliberately front-loaded — folding, compaction and verification paid once per record at write time, while the read side collects a leaner index and shorter contexts ever after, a trade that suits read-heavy long-term agents rather than write-once archives. The measured exchange keeps 99.0 percent of Mem0's average performance at 50 percent fewer records, 1.9 points above the strongest baseline, across LoCoMo, PersonaMem and LongMemEval with the multimodal M3-Bench-web and -robot traces.";

const patches = [["H1-ch3a-TriRAG", A1, I1], ["H2-ch3a-Talk2Doc", A2, I2], ["H1-ch3b-SkinMind", A3, I3], ["H2-ch3b-MemFolder", A4, I4]];
for (const [id, a, b] of patches) {
  const n = md.split(a).length - 1;
  if (n !== 1) throw new Error(`${id}: anchor khớp ${n} lần (phải đúng 1)`);
  md = md.replace(a, b);
}
fs.writeFileSync(DST, md);
const after = { words: (md.match(/\S+/g) || []).length, cites: (md.match(/\[\d+(?:, \d+)*\]/g) || []).length };
console.log(`draft: ${before.words} → ${after.words} từ (+${after.words - before.words})`);
console.log(`trích lượt (nhóm): ${before.cites} → ${after.cites} (${after.cites === before.cites ? "ĐẠT — không thêm marker" : "LỖI"})`);
for (const nm of ["TriRAG", "Talk2Doc", "SkinMind", "MemFolder"]) {
  const c = (md.match(new RegExp(nm, "g")) || []).length;
  console.log(`tên ${nm}: ${c} lần ${c === 1 ? "OK" : "(kiểm lại)"}`);
}
