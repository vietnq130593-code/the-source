// ĐỢT 10 CH6 (18/12/2026) — DUMP BODY:CH6 POST-ĐỢT-9 (input cho mở rộng cụm F §6.9+§6.10).
// CHỈ ĐỌC — khuôn c6-r8-dump.mjs. §6.9+§6.10 là 2 MỤC CUỐI body nên splice sau này 1 MỐI
// (head = intro+§6.1–§6.8, KHÔNG có tail). Outputs: c6-r9-body-backup.md (rollback) +
// c6-r9-cur-s69.md + c6-r9-cur-s610.md + c6-r9-b3-body.md (slice bài gốc b3 từ
// c6-r0-bodies.txt) + console: tổng từ, lượt trích pool từng vùng, FA_SEC, ranh giới splice,
// SkinMind/guard/衜 counts, đối chiếu dump vs skeleton TB cho sẵn (khác → DỪNG).
// Ràng buộc cụm F: §6.9 pool b3 = ĐÚNG {5,13,15,18,28,65,124,125} ([124] WebArena-Pro +
// [125] Auditable Financial first @§6.9 — chỉ cụm F được dùng) · §6.10 = 0 trích.
// SkinMind tên đúng 1 lượt toàn body (§6.9). Guard đợt 10 "routing decision in miniature" kỳ 0.
// 衜 dự trữ 4 chuỗi kiểm 0 lượt: "From RAG to Memory" · "non-parametric" · "schema-driven" ·
// "fact-checking" (nếu ≠0 → thay "community structures" + ghi chú key-map).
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

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const t = r.contentMd;
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r9-body-backup.md", t);
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const idx = [...t.matchAll(/^## 6\.(\d+) /gm)].map((m) => ({ s: m[1], i: m.index }));
console.log(`body:ch6 post-đợt-9: ${wc(t)} từ (kỳ vọng 18.693) · ${idx.length} mục · ${t.length} chars`);
if (wc(t) < 18640 || wc(t) > 18745) { console.error("★ Sai số từ — dừng điều tra"); process.exit(1); }
if (idx.length !== 10) { console.error("★ Sai số mục — dừng"); process.exit(1); }
const g = (n) => idx.find((x) => x.s === String(n));
const s69 = t.slice(g(9).i, g(10).i);
const s610 = t.slice(g(10).i);
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s69.md", s69.trimEnd() + "\n");
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s610.md", s610.trimEnd() + "\n");
console.log(`§6.9 hiện tại: ${wc(s69)} từ (đích cụm F 2.250–2.450 · actual 657)`);
console.log(`§6.10 hiện tại: ${wc(s610)} từ (đích 500–650 · actual 451)`);
// ── đối chiếu dump vs skeleton TB cho sẵn (khác → DỪNG) ──
const EXP69 = `## 6.9 TruthfulRAG: When Modalities Disagree

Multimodal retrieval adds a failure mode the text-only pipeline never meets: the sources disagree. Text, images, tables, and audio describing the same entity can contradict — a textual note calling a lesion benign while the image suggests malignancy — and each modality encodes information in a different paradigm, sequential and symbolic, spatial, relational, temporal, so even detecting the conflict is non-trivial [15, 18]. Current systems resolve them crudely: majority voting across modalities, or arbitrary prioritisation of one modality without explicit justification [15, 124]. The domains where this bites worst are where it matters most: SkinMind's dermatology stack reconciling textual clinical notes with visual evidence where contradictions affect patients [65], and financial analysis aligning narrative reports with tabular data and charts, where unresolved conflicts become wrong recommendations and compliance violations [125].

TruthfulRAG's answer is structural: a knowledge graph represents the relationships between facts, entities, and concepts explicitly, so retrieved information arrives contextualised in a network rather than isolated fragments [13]. Conflict detection runs graph traversal and constraint checking: one retrieved fact says Entity A has Property X, another says it does not — the graph's logical constraints make the contradiction visible, including contradictions surfacing through complex relationships rather than direct opposition [13]. Resolution is multi-criteria: source credibility weighs provenance and reliability, temporal consistency favours information matching the domain's current state, contextual relevance scores fit to the query [13, 28]. Relational understanding handles the subtle cases: a general guideline and a specific patient case conflict until the hierarchy between general principle and particular instance is read correctly, and the system can prioritise the specific while acknowledging the general [13, 5]. A feedback loop closes the design — resolved conflicts and their outcomes update the graph's evaluation criteria, so the mechanism learns from its own history [13].

What integration buys is coherence across modalities: a unified knowledge graph links image regions to textual descriptions and table values, so the modalities stop being parallel channels and become one connected representation [13, 18]. Temporal consistency reconciles the financial case: narrative, tabular, and chart data about the same entity at different time points resolve to the most current, temporally coherent reading [28, 125]. The dermatology case gets its fix: when textual notes describe a lesion as asymmetrical while the image appears symmetrical, mapping both onto a graph with domain constraints identifies the visual evidence as the one to prioritise, for its direct observational nature [65]. Explainability arrives with the structure — conflicts resolved through a graph can be traced, showing which modalities disagreed and why the resolution went as it did [13, 18]. Cross-modal knowledge discovery is the unanticipated dividend: explicit links between textual descriptions of experimental conditions and image patterns reveal correlations neither modality shows alone [13, 5].

The integration bill is heavy: modal alignment — one schema accommodating symbolic text, spatial images, relational tables, temporal audio while preserving each — remains open [15, 18]. The computation is expensive, and in real-time medical or financial applications the latency of graph construction plus conflict resolution can disqualify [18, 124]. Benchmarks do not yet measure the capability — standard evaluations score end-task performance, not conflict detection or resolution quality, and ground-truthed conflict benchmarks are missing [18]. Construction itself is demanding: linking an image region to its textual description requires multimodal understanding current systems only partially have [15, 18]. Bias propagates: a system consistently favouring text over images entrenches the diagnostic biases in its training material [124]. The criteria need per-domain weighting — medicine may lead with visual evidence where finance leads with tabular data [13, 125]. The research agenda follows the gaps: multimodal graph construction connecting pixel-level features with symbolic tokens [15, 5]; hybrid resolution — semantic analysis between texts, visual similarity between images, numerical consistency between tables [13, 65]; benchmarks with ground-truthed conflicts and correct resolutions [124, 18]; approximate reasoning for latency-bound deployments [124, 18]; and expert override interfaces letting humans audit and overturn automated resolutions [65].`;
const EXP610 = `## 6.10 The Rest of the Mirror: Closing the Self-Reflection Loop

The ledger of this chapter reads like the others: nine purchases, nine bills. The purchases — reflection tokens moved basic error detection inside the model, at savings of up to 60% of the tokens; CRAG built the detect-rewrite-verify loop that turns a failed retrieval into a corrected answer; the error map split retrieval failure into three types with a cost on every layer of remedy; the sequence analysis ordered the remedies so the cheap effective answer comes first; Speculative RAG split drafting from verification and asked the diminishing-returns question out loud; calibration built the confidence instrument and abstention gave it a voice; reranking turned the candidate pool from a trusted source into a questioned one; RAFT trained the model to survive the imperfect retrieval production systems actually have; TruthfulRAG made modalities negotiate instead of vote. The bills — multi-objective training datasets; audit opacity, a correction indistinguishable from an abandonment; prestige bias quietly overruling correct answers; loop overhead and threshold tuning as standing costs; the 2.3 times processing and 3.2 times API multipliers of correction; labelling cost for noise training; bias flowing through conflict resolution wherever criteria are weighted carelessly. The line audit underneath is the chapter's real finding: the errors did not disappear, they moved. Hallucinations traded into omissions at the calibration threshold, omissions traded back where missing knowledge costs more than wrong knowledge, unreliability moved out of the answer and into the overhead, and every resolution layer introduced a bias of its own. A system that grades its own outputs has not eliminated its failure modes — it has taken ownership of them.

What self-reflection cannot decide is who should handle the question in the first place. This chapter built better corrections for a pipeline that runs the same way every time: retrieve, grade, repair, answer. But the instruments assembled here — confidence scores, relation probing, the stopping point where another retrieval round costs more than it returns — are all, from one step back, routing signals: they say what the system should do next, not only whether the last step went wrong. The next chapter takes that step. Routers, active retrieval, and agentic control govern how much retrieval happens at all — which query deserves the deep path, which can be answered from what is in hand, when the system should act on its own judgment and when to stop and ask. The mirror showed the system its own errors; routing is what lets it act before the errors happen. That handoff — from correcting retrieval to deciding retrieval — is the intervention Chapter 1 promised next, and the one this chapter's confidence instruments were quietly building toward.`;
if (s69.trimEnd() !== EXP69) {
  console.error("★ §6.9 trong DB KHÁC skeleton TB cho sẵn — DỪNG, không ghi DB");
  for (let i = 0; i < Math.max(s69.trimEnd().length, EXP69.length); i++)
    if (s69.trimEnd()[i] !== EXP69[i]) { console.error(`   lệch đầu tại ${i}: DB ${JSON.stringify(s69.trimEnd().slice(Math.max(0, i - 40), i + 40))} vs TB ${JSON.stringify(EXP69.slice(Math.max(0, i - 40), i + 40))}`); break; }
  process.exit(1);
}
if (s610.trimEnd() !== EXP610) {
  console.error("★ §6.10 trong DB KHÁC skeleton TB cho sẵn — DỪNG, không ghi DB");
  for (let i = 0; i < Math.max(s610.trimEnd().length, EXP610.length); i++)
    if (s610.trimEnd()[i] !== EXP610[i]) { console.error(`   lệch đầu tại ${i}`); break; }
  process.exit(1);
}
console.log("✓ §6.9 + §6.10 khớp skeleton TB NGUYÊN VĂN (byte) — tiếp tục");
// ── trích dẫn pool từng vùng ──
const cite = (x) => [...x.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
for (const [name, sec, poolArr] of [["§6.9", s69, [5, 13, 15, 18, 28, 65, 124, 125]], ["§6.10", s610, []]]) {
  const c = cite(sec);
  const per = {};
  for (const n of c) per[n] = (per[n] || 0) + 1;
  console.log(`${name} trích: ${c.length} lượt / ${new Set(c).size} nguồn → ${name === "§6.9" ? "pool b3: " + [...new Set(c)].sort((a, b) => a - b).join(",") + " (kỳ 5,13,15,18,28,65,124,125)" : "PHẢI 0 trích"}`);
  console.log(`   lượt từng nguồn: ` + Object.entries(per).map(([k, v]) => `[${k}]:${v}`).join(" "));
  const pool = new Set(poolArr);
  const off = [...new Set(c)].filter((n) => !pool.has(n));
  if (off.length) console.log(`★ ${name} có nguồn NGOÀI pool: ` + off.join(",") + " — DỪNG");
  if (name === "§6.10" && c.length) { console.error("★ §6.10 có trích — phải 0"); process.exit(1); }
  if (name === "§6.9" && [...new Set(c)].sort((a, b) => a - b).join(",") !== "5,13,15,18,28,65,124,125") { console.error("★ §6.9 pool sai 8 nguồn — DỪNG"); process.exit(1); }
}
// first-appearance [109]+ toàn body theo mục (FA_SEC bất biến — [124]/[125] first @§6.9)
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g))
  for (const n of m[1].split(/, ?/).map(Number)) if (n >= 109 && !first.has(n)) first.set(n, m.index);
const secOf = (i) => { let s = "intro"; for (const x of idx) if (x.i <= i) s = x.s; return s; };
console.log("first-appearance [109]+ theo mục (FA_SEC đợt 3 phải bất biến):");
for (const [n, i] of [...first.entries()].sort((a, b) => a[1] - b[1])) console.log(`  [${n}] first @ §6.${secOf(i)}`);
if (secOf(first.get(124)) !== "9" || secOf(first.get(125)) !== "9") { console.error("★ [124]/[125] phải first @§6.9 — DỪNG"); process.exit(1); }
// ── ranh giới splice 1 mối (head = intro+§6.1–§6.8; §6.9+§6.10 là mục cuối) ──
const i69 = t.indexOf("## 6.9 ");
console.log(`mở §6.9: ${JSON.stringify(t.slice(i69, i69 + 130))}`);
console.log(`đuôi §6.8 (head giữ nguyên): ${JSON.stringify(t.slice(i69 - 110, i69))}`);
console.log(`head (intro + §6.1–§6.8): ${i69} chars`);
console.log(`cuối body 60 chars: ${JSON.stringify(t.slice(t.length - 60))}`);
// ── khối + từ từng đoạn ──
for (const [name, sec] of [["§6.9", s69], ["§6.10", s610]]) {
  const paras = sec.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  console.log(`${name} hiện có ${paras.length} khối — từng khối ${paras.map((p) => wc(p)).join("/")} từ`);
}
// ── counts kiểm soát ──
console.log(`'SkinMind' toàn body: ${(t.match(/SkinMind/g) || []).length} lượt (kỳ 1)`);
console.log(`guard 'routing decision in miniature': ${t.split("routing decision in miniature").length - 1} lượt (kỳ 0)`);
for (const s of ["From RAG to Memory", "non-parametric", "schema-driven", "fact-checking", "community structures"])
  console.log(`衜 '${s}': ${t.split(s).length - 1} lượt (kỳ 0 — 'fact-checking' ≠0 → thay probe bằng 'community structures')`);
// probe vùng mở mới — kỳ 0 trong backup
for (const s of ["straightforward verification", "authoritative or frequently verified sources", "maintains records of conflict resolutions", "quarterly metrics", "professionals who must ultimately take responsibility", "favouring certain demographic groups", "emergency medicine or algorithmic trading", "satellite imagery", "refuse rather than repair"])
  console.log(`probe mới '${s}': ${t.split(s).length - 1} lượt (kỳ 0)`);
// ── slice b3 → c6-r9-b3-body.md ──
const all = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r0-bodies.txt", "utf-8");
const lines = all.split("\n");
const a3 = lines.findIndex((l) => l.startsWith("@@@@ [03] TruthfulRAG"));
const a4 = lines.findIndex((l) => l.startsWith("@@@@ [04]"));
if (a3 < 0 || a4 < 0 || a4 <= a3) { console.error("★ Không tìm thấy biên b3 trong c6-r0-bodies.txt"); process.exit(1); }
const title3 = lines.findIndex((l, i) => i > a3 && l.startsWith("# TruthfulRAG for Multimodal"));
let b3 = lines.slice(title3, a4).join("\n").replace(/\n+$/, "") + "\n";
fs.writeFileSync("/home/z/my-project/scripts/tmp/c6-r9-b3-body.md", b3);
console.log(`c6-r9-b3-body.md: ${wc(b3)} từ (kỳ ~2.664) · ${b3.split("\n").length} dòng`);
await db.$disconnect();
