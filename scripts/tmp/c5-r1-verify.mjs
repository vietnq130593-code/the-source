// ĐỢT 2 CH5 — VERIFY SÂU (15/12/2026): cấu trúc + số từ + probes 11 hệ + numcheck chốt
// + chống lặp chéo (28% / RAG-Star / O1Replicant / KARP / GRAG) + phân bố trích từng mục.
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";

const body = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } })).contentMd;
let pass = 0, fail = 0;
const P = (name, cond) => { if (cond) { pass++; console.log(`  PASS — ${name}`); } else { fail++; console.log(`  FAIL — ${name}`); } };
const N = (name, cond) => { if (cond) { fail++; console.log(`  FAIL — ${name}`); } else { pass++; console.log(`  PASS — ${name}`); } };

console.log("══ 1. CẤU TRÚC ══");
const words = (body.match(/\S+/g) || []).length;
P(`tổng từ ${words} trong band 5.500-6.500`, words >= 5500 && words <= 6500);
const hs = [...body.matchAll(/^## (5\.\d+) /gm)].map((m) => m[1]);
P("12 heading 5.1→5.12 đúng thứ tự", hs.join(",") === "5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.9,5.10,5.11,5.12");
P("0 heading ### (chuẩn body sách)", !/^### /m.test(body));
P("0 ký tự Việt/CJK", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(body));

console.log("══ 2. TRÍCH DẪN ══");
const citeNums = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(citeNums)];
console.log(`  trích tái dùng: ${citeNums.length} lượt / ${uniq.length} nguồn: [${uniq.join(", ")}]`);
P("mọi trích ≤ 96 (không đụng [97]+)", uniq.every((n) => n <= 96));
const ph = [...body.matchAll(/\{\{ch5-(\d+)\}\}/g)].map((m) => +m[1]);
P(`placeholder {{ch5-n}} đủ 1..12 (${new Set(ph).size} nguồn, ${ph.length} lượt)`, new Set(ph).size === 12 && Math.min(...ph) === 1 && Math.max(...ph) === 12);
P("trích/placeholder ≥ 60 lượt (mức nguyên liệu)", citeNums.length + ph.length >= 60);
// tái dùng then chốt có mặt
for (const [n, tag] of [[88, "[88] RAPTOR"], [87, "[87] HippoRAG 2"], [6, "[6] STAR-RAG"], [10, "[10] TagRAG"], [13, "[13] TruthfulRAG"], [5, "[5] CommunityKG"], [15, "[15] mKG-RAG"], [37, "[37] FRAG"], [76, "[76] HiVe-Mem"], [42, "[42] Historical Text KG"]])
  P(`${tag} tái dùng trong body`, uniq.includes(n));

console.log("══ 3. PROBES 11 HỆ CHÍNH (ô F baseline — mức câu) ══");
const probes = [
  ["§5.1 RAPTOR-tree? không — bài 1 cấu trúc", ["1,300 sources", "3–4 layer band", "under 2%", "logarithmic curve", "specialty to condition to treatment", "components, operations and safety protocols", "schema alignment", "semantic filters at every level", "quiet epistemic risk", "standing team of knowledge engineers"]],
  ["§5.2 RAPTOR", ["Recursive Abstractive Processing for Tree-Organized Retrieval", "Gaussian-mixture-model soft-clustering threshold", "minimum cluster size", "level-matching"]],
  ["§5.3 HippoRAG 1", ["tripartite graph", "located_in relation", "random surfer", "memory-induced degradation", "34%", "42%", "35%", "quadratically in the worst case", "2–3 times the vector equivalent", "conflict-resolution machinery", "hypergraphs"]],
  ["§5.4 GraphRAG (CARD CHÍNH)", ["Leiden", "modularity", "community summaries", "market decline", "dual grounding", "one LLM pass per community", "quadratically", "connected components", "domain ontologies"]],
  ["§5.5 LightRAG", ["10,000 to 100,000", "80–90%", "30–40%", "local–global balance", "earnings-call transcripts"]],
  ["§5.6 LazyGraphRAG", ["query time", "summary cache", "structural proximity, semantic similarity and historical query patterns", "60–70%", "85–90%", "Early termination", "shorter cache expiration", "legal, technical and academic corpora"]],
  ["§5.7 SiReRAG", ["27%", "45%", "collapsing", "subject, predicate, object", "resolution levels", "50–100 triples", "0.81", "0.58", "0.79", "0.68", "knowledge elasticity", "bridge questions", "34%", "41%", "2.5 times", "about 3 times", "2.4 against 1.8 seconds", "RAG-Fus", "23%", "0.83", "0.85", "0.78", "A100", "50K tokens"]],
  ["§5.8 GNN-subgraph", ["100 million entities", "BioKG", "message passing", "KAPING", "Mavromatis and Karypis", "SubgraphRAG", "alignment gap", "one to five million nodes", "quadratically with neighborhood size", "FRAG-style modularity", "graph coarsening", "distillation"]],
  ["§5.9 HippoRAG 2", ["non-parametric continual learning", "structural importance", "semantic relevance", "unintended degradation", "two conditions", "connectivity and centrality", "structural integrity", "chronological structure"]],
  ["§5.10 Memory hierarchies", ["MemGPT/Letta, Mem0, Zep/Graphiti", "short-term, long-term and working layers", "Timestamping", "consolidation thresholds", "Mem0 integrates quickly", "Letta manages", "temporal knowledge anchoring", "exponentially with interaction count"]],
  ["§5.11 Silent Cascade", ["85–90%", "60–75%", "70–80%", "confidence gap", "2020 treatment protocols from 2024", "event B cannot follow event A", "Hybrid verification", "300–500%", "validation trap", "self-correcting", "source credibility", "human-verified sources"]],
  ["§5.12 chốt + transition", ["eleven systems", "verification surcharge", "self-reflection"]],
];
for (const [sec, arr] of probes) {
  const missing = arr.filter((p) => p === false || !body.includes(p));
  P(`${sec}: ${arr.length - missing.length}/${arr.length} probe`, missing.length === 0);
  if (missing.length) console.log("    thiếu:", JSON.stringify(missing));
}

console.log("══ 4. PHỤ HỆ TẦNG ĐOẠN + X CROSS-CHAPTER ══");
P("RAG-Fus 1 khối đối chứng §5.7 (fusion không giữ quan hệ)", body.includes("fuses multiple retrieval strategies") && !/\bRAG-Fus\b.*\bRAG-Fus\b/.test(body));
P("SimGRAG KHÔNG name-drop (chỉ trích thuần [9])", !/SimGRAG/.test(body) && uniq.includes(9));
P("HiVe-Mem nhắc đúng 1 lần kèm [76]", (body.match(/HiVe-Mem/g) || []).length === 1 && body.includes("HiVe-Mem explores [76]"));
P("MemFolder không name-drop", !/MemFolder/.test(body));
P("SkinMind không name-drop (trích thuần [65])", !/SkinMind/.test(body) && uniq.includes(65));
P("PPR/Personalized PageRank viết trong mạch cơ chế (không phải hệ)", /Personalized PageRank/.test(body));
P("Leiden trong mạch GraphRAG", /Leiden/.test(body));

console.log("══ 5. CHỐNG LẶP CHÉO + N 0 BẰNG CHỨNG ══");
N("28% KHÔNG xuất hiện (số của card chính ch2 §3.2)", /(^|[^0-9.])28%/.test(body));
N("RAG-Star 0 nhắc", /RAG-Star/.test(body));
N("O1Replicant 0 nhắc", /O1Replicant/.test(body));
N("KARP 0 nhắc (từ riêng)", /\bKARP\b/.test(body));
N('"GRAG" 0 nhắc (word boundary, không đụng TagRAG)', /\bGRAG\b/i.test(body));
N("\"Leiden system\" không xuất hiện (Leiden chỉ là thuật toán trong mạch GraphRAG)", /system Leiden|Leiden system/.test(body));
P("34% của STAR-RAG đúng 1 lần kèm [6] (§5.3)", /cuts irrelevant results by 34%[^.]*\[6\]/.test(body));
P("STAR-RAG không mang số % ngoài 34%", !/(STAR-RAG[^.]*%|kind[^.]*28%)/.test(body));

console.log("══ 6. NUMCHECK — con số mức log (đợt 4 numcheck mới khóa từng con) ══");
for (const s of ["1,300 sources", "42% fewer", "35% better", "60–70%", "85–90%", "80–90%", "30–40%", "300–500%", "41%", "23%", "27%", "45%"]) {
  const c = (body.split(s).length - 1);
  console.log(`  "${s}": ${c} lần`);
}

console.log("══ 7. PHÂN BỐ TỪ/TRÍCH TỪNG MỤC ══");
const heads = [...body.matchAll(/^## (5\.\d+ .*)$/gm)];
const band = { "5.1": [450, 560], "5.2": [340, 430], "5.3": [440, 570], "5.4": [440, 550], "5.5": [410, 490], "5.6": [410, 490], "5.7": [540, 660], "5.8": [370, 450], "5.9": [410, 500], "5.10": [390, 500], "5.11": [540, 720], "5.12": [340, 460] };
for (let i = 0; i < heads.length; i++) {
  const start = heads[i].index + heads[i][0].length;
  const end = i + 1 < heads.length ? heads[i + 1].index : body.length;
  const text = body.slice(start, end);
  const num = heads[i][1].split(" ")[0];
  const w = (heads[i][1].match(/\S+/g) || []).length + (text.match(/\S+/g) || []).length;
  const cites = ((text.match(/\[\d/g) || []).length) + ((text.match(/\{\{ch5/g) || []).length);
  const b = band[num] || [0, 9999];
  console.log(`  §${num}: ${w} từ (band ${b[0]}-${b[1]}) ${w >= b[0] && w <= b[1] ? "OK" : "+-"} · ${cites} lượt trích`);
}

console.log(`\n══ KẾT QUẢ: ${pass} PASS / ${fail} FAIL ══`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
