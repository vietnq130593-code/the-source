// ĐỢT 4 CH7 (18/12/2026) — AUDIT OWNERSHIP 3 ĐIỂM + TRANSITION 2 ĐẦU (CHỈ ĐỌC, độc lập).
// Tái dùng probe verify đợt 2 (c7-r1-verify.mjs phần 4+5+6 name-drop) trên body hiện tại.
const { PrismaClient } = require("/home/z/my-project/node_modules/@prisma/client");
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";
const CH0 = "e34477c1-4c33-474f-83f1-84854b8bf911";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const get = async (key) => (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key } } }))?.contentMd || "";
const body = await get(`body:${CH7}`);
const body0 = await get(`body:${CH0}`);
const body6 = await get(`body:${CH6}`);
const sec = (n) => body.slice(body.indexOf(`## 7.${n} `), n < 12 ? body.indexOf(`## 7.${n + 1} `) : body.length);
const intro = body.slice(0, body.indexOf("## 7.1 "));
let pass = 0, fail = 0;
const P = (name, cond, extra = "") => { if (cond) { pass++; console.log(`  PASS  ${name}${extra ? " — " + extra : ""}`); } else { fail++; console.log(`  ★FAIL ${name}${extra ? " — " + extra : ""}`); } };
const N = (name, bad) => P(name, !bad);
const shingle = (a, b) => {
  const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []);
  const wa = W(a), wb = new Set();
  for (let i = 0; i + 10 <= W(b).length; i++) wb.add(W(b).slice(i, i + 10).join(" "));
  const out = new Set();
  for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); }
  return [...out];
};
const b10Half = sec(11).slice(0, sec(11).indexOf("The matching half"));
const b12Half = sec(11).slice(sec(11).indexOf("The matching half"));

console.log("══ 1. CẶP FLARE b3/b7 ══");
P("§7.4 KHÔNG nhắc DRAGIN", !/DRAGIN/.test(sec(4)));
P("§7.4 KHÔNG dùng 'Forward-Looking'", !/Forward-Looking/.test(sec(4)));
P("§7.4 'token-level' đúng 1 lần", (sec(4).match(/token-level/g) || []).length === 1);
P("§7.4 tham chiếu ngắn §7.5 đúng 1 câu", (sec(4).match(/Section 7\.5/g) || []).length === 1);
P("§7.5 có 'Forward-Looking Active Retrieval'", sec(5).includes("Forward-Looking Active Retrieval"));
P("§7.5 sở hữu token-level sâu", sec(5).includes("token by token") && sec(5).includes("token-level"));
N("§7.4 KHÔNG lặp cost b7 (0 'generation time' + 0 '20-30%')", /generation time/.test(sec(4)) || /20-30%/.test(sec(4)));
N("§7.5 KHÔNG lặp cost b3 (0 $0.10 / 2-5% / $200,000)", /\$0\.10/.test(sec(5)) || /2-5%/.test(sec(5)) || /\$200,000/.test(sec(5)));
const s45 = shingle(sec(4), sec(5));
P(`0 shingle 10-từ §7.4 ↔ §7.5 (thực ${s45.length})`, s45.length === 0);
console.log("══ 2. CẶP CACHING b10/b12 §7.11 ══");
P("b10 (định lượng) trước: sweet spot 0.7-0.8 + calibrated", b10Half.includes("0.7-0.8") && b10Half.includes("properly calibrated"));
P("b12 (matching/precision) sau: công thức + dải 0.7-0.9", b12Half.includes("similarity = (A · B)") && b12Half.includes("0.7-0.9"));
P("2 mảng phân rõ (0.7-0.8 chỉ b10 · 0.7-0.9 chỉ b12)", !b12Half.includes("0.7-0.8") && !b10Half.includes("0.7-0.9"));
P("2 con 40-60% đúng 2 nguồn riêng: [18] (b10) + [142] (b12)", b10Half.includes("properly calibrated") && b10Half.includes("[18]") && b12Half.includes("high query similarity [142]"));
const s1012 = shingle(b10Half, b12Half);
P(`0 shingle 10-từ giữa 2 mảng b10/b12 (thực ${s1012.length})`, s1012.length === 0);
console.log("══ 3. ReSearch XUYÊN ══");
N("'ReSearch' literal = 0 toàn body", /\bReSearch\b/.test(body));
P("'research-read-synthesis' chỉ §7.10 (1 lần)", (body.match(/research-read-synthesis/g) || []).length === 1 && sec(10).includes("research-read-synthesis"));
P("các mục khác 0 cơ chế lặp (0 'research-read-synthesis' ngoài §7.10)", ![1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12].some((n) => sec(n).includes("research-read-synthesis")));
console.log("══ 4. TRANSITION 2 ĐẦU ══");
P("mầm 1: ch0 §1.8 — 'routers, active retrieval, and agentic control' đúng 1 lần intro", (intro.match(/routers, active retrieval, and agentic control/g) || []).length === 1);
P("mầm 2: ch6 §6.10 — 'from correcting retrieval to deciding retrieval' đúng 1 lần intro", (body.match(/from correcting retrieval to deciding retrieval/g) || []).length === 1 && intro.includes("from correcting retrieval to deciding retrieval"));
P("mầm 3: ch6 §6.5 stopping point — 'how much retrieval to attempt before the loop even starts' đúng 1 lần", (body.match(/how much retrieval to attempt before the loop even starts/g) || []).length === 1);
P("ch6 §6.10 (DB) kết bằng lời hứa routers/active/agentic", body6.includes("Routers, active retrieval, and agentic control govern how much retrieval happens at all"));
P("ch0 §1.8 (DB) hứa ch7 đúng nguyên văn", body0.includes("Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control"));
P("§7.12 transition ch8 đúng 1 hướng 'measuring RAG'", sec(12).includes("measuring RAG") && sec(12).includes("Chapter 8"));
P("0 'measuring RAG' ngoài §7.12", ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].some((n) => sec(n).includes("measuring RAG")) && !intro.includes("measuring RAG"));
console.log("══ 5. NAME-DROP CẤM (20+ tên 0-bằng-chứng) ══");
let nb = 0;
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
for (const w of banned) {
  const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g");
  const n = (body.match(re) || []).length;
  if (n > 0) { nb++; console.log(`     ★ ${w}: ${n} lượt`); }
}
P(`0/${banned.length} name-drop cấm`, nb === 0);
P("3 ngoại lệ được phép nêu tên: BitDecoding-FP4 + QuantStream3D? + ESSI", body.includes("BitDecoding-FP4") && body.includes("ESSI"));
console.log(`   (QuantStream3D: ${body.includes("QuantStream3D") ? "có nêu" : "KHÔNG nêu — mô tả 'geometry-aligned quantisation' kèm [140], hợp lệ"})`);
P("MegaRAG nêu đúng 1 lượt §7.9 (name-evidence [84])", (body.match(/MegaRAG/g) || []).length === 1 && sec(9).includes("MegaRAG"));
P("Talk2Doc nêu đúng 1 lượt §7.9 (trích thuần [61])", (body.match(/Talk2Doc/g) || []).length === 1);
P("TRIO: tên 1 lượt §7.1 + trích thuần [14] §7.9 (0 name thừa)", (body.match(/TRIO/g) || []).length === 1 && sec(1).includes("TRIO framework") && sec(9).includes("[14]"));
console.log(`\n════ AUDIT: ${pass} PASS / ${fail} FAIL ════`);
await db.$disconnect();
process.exit(fail ? 1 : 0);
