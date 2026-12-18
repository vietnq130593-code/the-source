// ĐỢT 8 CH7 — DRAFTCHECK OFFLINE (không cần DB): kiểm draft trước khi finalize.
// Band §7.8/§7.9/vùng TÍNH GỒM heading (verify convention: sec() cắt từ heading này tới heading kế).
const fs = require("node:fs");
const T = "/home/z/my-project/scripts/tmp";
const draft = fs.readFileSync(`${T}/c7-r7-draft.md`, "utf-8");
const body = fs.readFileSync(`${T}/c7-r6-body.md`, "utf-8");
let PASS = 0, FAIL = 0;
const ck = (n, c, e = "") => { console.log(`  ${c ? "PASS" : "★FAIL"}  ${n}${e ? " — " + e : ""}`); c ? PASS++ : FAIL++; };
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (x) => { const out = []; for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const y of m[1].split(",")) out.push(Number(y.trim())); } return out; };

const H78 = "## 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition\n";
const H79 = "## 7.9 Agentic Frameworks and Subgraph Retrieval\n";
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";
ck("draft mở đúng heading §7.8", draft.startsWith(H78));
const i79 = draft.indexOf(H79);
ck("draft chứa heading §7.9 đúng vị trí", i79 > H78.length);
const s78 = draft.slice(H78.length, i79), s79 = draft.slice(i79 + H79.length);
ck("draft có đúng 2 heading ## (7.8 + 7.9)", [...draft.matchAll(/^## /gm)].length === 2);
ck("0 heading ###", !/^###/m.test(draft));
ck("0 placeholder {{", !/\{\{/.test(draft));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(draft));
const bad = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
ck("0 ký tự Việt/CJK", !bad, bad ? bad.join("") : "");
ck("0 ký tự ngoài Latin (ngoài — × · ’)", !/[\u0400-\u04FF\u0600-\u06FF]/.test(draft));
ck("style apostrophe đồng nhất (body dùng straight ')", !body.includes("\u2019") && !draft.includes("\u2019"));

const p78 = s78.trim().split(/\n\n+/).filter(Boolean), p79 = s79.trim().split(/\n\n+/).filter(Boolean);
ck("§7.8 đúng 5 khối G1.1-G1.5", p78.length === 5, p78.map(wc).join("/"));
ck("§7.9 đúng 5 khối H1.1-H1.5", p79.length === 5, p79.map(wc).join("/"));
ck("per-block §7.8 trong 369-450", p78.every((p) => wc(p) >= 369 && wc(p) <= 450), p78.map(wc).join("/"));
ck("per-block §7.9 trong 270-330", p79.every((p) => wc(p) >= 270 && wc(p) <= 330), p79.map(wc).join("/"));
const w78 = wc(s78) + 9, w79 = wc(s79) + 7; // + token heading (verify convention)
ck("§7.8 band 2000-2100 (gồm heading)", w78 >= 2000 && w78 <= 2100, `${w78}`);
ck("§7.9 band 1450-1550 (gồm heading)", w79 >= 1450 && w79 <= 1550, `${w79}`);
const regionW = w78 + w79;
ck("vùng 3450-3650 (gồm 2 heading)", regionW >= 3450 && regionW <= 3650, `${regionW}`);
ck("delta cụm +2500-2900 (từ 885)", regionW - 885 >= 2500 && regionW - 885 <= 2900, `+${regionW - 885}`);
ck("body sau đợt 8 trong 17800-18200", 15344 - 885 + regionW >= 17800 && 15344 - 885 + regionW <= 18200, `${15344 - 885 + regionW}`);

const POOL78 = [24, 95], POOL79 = [3, 12, 14, 15, 28, 37, 61, 65, 84, 136];
{
  const c78 = citesOf(s78), c79 = citesOf(s79);
  const u78 = [...new Set(c78)], u79 = [...new Set(c79)];
  ck("§7.8 pool {24,95}", u78.every((n) => POOL78.includes(n)), `${c78.length} lượt/${u78.length} nguồn: ${u78.sort((a, b) => a - b).join(",")}`);
  ck("§7.9 pool 10 nguồn cụm", u79.every((n) => POOL79.includes(n)), `${c79.length} lượt/${u79.length} nguồn: ${u79.sort((a, b) => a - b).join(",")}`);
  ck("0 bracket [137]+ trong vùng", [...u78, ...u79].every((n) => n < 137), `max ${Math.max(...u78, ...u79)}`);
  ck("[136] có trong §7.9 (first-appearance giữ)", u79.includes(136));
  ck("[95] có trong §7.8 (b9[4] refs — G1.4 skeleton)", u78.includes(95));
}

const cl = (re, exp, n) => ck(n, (draft.match(re) || []).length === exp, `thực ${(draft.match(re) || []).length}`);
cl(/40-60%/g, 0, "'40-60%' 0 trong vùng");
cl(/20-30%/g, 0, "'20-30%' 0 trong vùng");
cl(/up to 30%/g, 0, "'up to 30%' 0 trong vùng");
cl(/35%/g, 0, "'35%' 0 trong vùng");
cl(/3-5/g, 0, "'3-5' 0 trong vùng");
cl(/20-60%/g, 0, "'20-60%' 0 trong vùng");
cl(/28%|22%/g, 0, "STAR-RAG 28%/22% 0 (ch2 cấm)");
cl(/50-60%|90%|50-70%/g, 0, "ch3 §4.3 cấm 0");
cl(/token savings/gi, 0, "ch6 §6.1 cấm 0");
cl(/95%/g, 1, "'95%' đúng 1 (skeleton)");
cl(/65%/g, 2, "'65%' đúng 2 (skeleton)");
cl(/78%/g, 1, "'78%' đúng 1 (skeleton)");
cl(/82%/g, 1, "'82%' đúng 1 (skeleton)");
cl(/40%/g, 1, "'40%' đúng 1 vùng (ngoài vùng còn 2 @§7.1/§7.7)");

const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) if ((draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length) { nb++; console.log("  ★ " + w); }
ck("0/32 name-drop cấm", nb === 0);
for (const w of ["SkinMind", "CommunityKG", "ReCAP", "ReSearch", "FLARE", "DRAGIN", "Search-o1"]) ck(`'${w}' 0 trong vùng`, !draft.includes(w));

ck("IRCoT đúng 5 trong vùng (toàn body giữ 15)", (draft.match(/IRCoT/g) || []).length === 5, `${(draft.match(/IRCoT/g) || []).length}`);
ck("MegaRAG đúng 1", (draft.match(/MegaRAG/g) || []).length === 1);
ck("Talk2Doc đúng 1", (draft.match(/Talk2Doc/g) || []).length === 1);
ck("'scene-graph' đúng 1", (draft.match(/scene-graph/g) || []).length === 1);
ck("'Section 7.4' đúng 1 (crossref skeleton)", (draft.match(/Section 7\.4/g) || []).length === 1);
ck("'Section 7.5' 0 trong vùng", (draft.match(/Section 7\.5/g) || []).length === 0);
ck("衜 'robotics' đúng 1", (draft.match(/robotics/g) || []).length === 1);
ck("衜 'physical environments' đúng 1", (draft.match(/physical environments/g) || []).length === 1);
ck("衜 SG2/embodied/Evidence-Governed = 0", !/SG2|embodied|[Ee]vidence-[Gg]overned/.test(draft));
ck("衜 'grounding' 1 · 'grounded' 0 · 'grounds' 3 (mức skeleton — prose mới 0)", (draft.match(/grounding/g) || []).length === 1 && (draft.match(/grounded/g) || []).length === 0 && (draft.match(/grounds/g) || []).length === 3, `grounding ${(draft.match(/grounding/g) || []).length} · grounds ${(draft.match(/grounds/g) || []).length}`);
console.log(`  INFO Self-Ask trong vùng: ${(draft.match(/Self-Ask/g) || []).length} (kỳ vọng 18 = skeleton 12 + mới 6)`);
console.log(`  INFO ReAct trong vùng: ${(draft.match(/ReAct/g) || []).length} (kỳ vọng 16 = skeleton 11 + mới 5)`);
console.log(`  INFO 'Subgraph' hoa: ${(draft.match(/Subgraph/g) || []).length} (kỳ vọng 2) · 'subgraph' thường: ${(draft.match(/subgraph/g) || []).length} (kỳ vọng 2)`);

{
  const stripped = draft.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/Section §?\s?7\.4/g, "X");
  const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => (m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")).replace(/,$/, "")))].filter((n) => !/^7\.[89]$/.test(n));
  console.log(`  INFO con số vùng: ${nums.join(" · ")}`);
  ck("con số vùng chỉ từ b9 (2022/95%/65%/78%/82%/40%) + Talk2Doc '2' artifact §7.9", nums.every((n) => ["2022", "95%", "65%", "78%", "82%", "40%", "2"].includes(n)), nums.join(","));
}

const b78 = body.slice(body.indexOf(H78) + H78.length, body.indexOf(H79)).trim();
const b79 = body.slice(body.indexOf(H79) + H79.length, body.indexOf(H710)).trim();
let allSents = [];
for (const p of b78.split(/\n\n+/)) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
for (const p of b79.split(/\n\n+/)) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
const flatDraft = strip(draft);
let miss = 0, last = -1;
for (const s of allSents) { const at = flatDraft.indexOf(s); if (at < 0) { miss++; console.log("  ★ THIẾU CÂU SKELETON: " + s.slice(0, 90)); } else if (at < last) { miss++; console.log("  ★ SAI THỨ TỰ: " + s.slice(0, 60)); } else last = at; }
ck(`${allSents.length - miss}/${allSents.length} câu skeleton nguyên văn + đúng thứ tự`, miss === 0);

const anchors = [
  ["G1.1 reliability", "What rides on the choice is reliability."],
  ["G1.2 ba-đọc-là", "The three readings of the problem — reductionist, scientific, engineering — are not rhetorical labels; they encode what each method assumes reasoning is [24]."],
  ["G1.3 sau-số", "Behind the numbers sit mechanisms."],
  ["G1.4 case-cụ-thể", "The structural case is concrete: when each step is clearly delineated and can be examined independently, debugging becomes inspection rather than archaeology, which is why the purity school keeps pointing at domains where a regulator or a clinician must be able to open the reasoning and read it [24]."],
  ["G1.5 walkthrough", "The application walkthroughs make the failure-mode logic specific."],
  ["H1.1 sâu-hơn-matching", "The diagnosis runs deeper than matching."],
  ["H1.2 static-sang-dynamic", "The shift is from static to dynamic knowledge processing, and the difference shows up as precision and relevance: adapting the retrieval strategy to each query's specific requirements, rather than executing a fixed mechanism, is what lets the same system serve straightforward factual lookups and multi-hop reasoning without being mis-shaped for either [14]."],
  ["H1.3 kết-quả-tốt", "The structural read also changes what counts as a good result."],
  ["H1.4 phân-công", "The division of labour is what makes the combination more than additive: the agentic side provides adaptive, task-driven navigation; the subgraph side supplies the structural understanding that makes the navigation land somewhere meaningful [12, 136]."],
  ["H1.5 gương-của-scale", "The update problem is the mirror of the scale problem: knowledge bases must evolve without disrupting the relationships that make them useful, and the adaptive side of the combination is what could manage that evolution while coherence holds — evolution as a managed process rather than a corruption risk [37]."],
];
let lastA = -1, orda = 0;
for (const [nm, s] of anchors) { const at = flatDraft.indexOf(strip(s)); const ok = at >= 0 && at > lastA; if (at >= 0 && at <= lastA) orda++; if (at > lastA) lastA = at; ck(`anchor ${nm} nguyên văn + đúng thứ tự`, ok); }
ck("10 anchor tăng dần (1 anchor = 1 khối)", orda === 0);

const shingle = (a, b) => { const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []); const wa = W(a), wbArr = W(b); const wb = new Set(); for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" ")); const out = new Set(); for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); } return [...out]; };
{
  const i71 = body.indexOf("## 7.1 ");
  const head = body.slice(0, i71);
  const mid = body.slice(i71, body.indexOf(H78));
  const tail = body.slice(body.indexOf(H710));
  const s75new = fs.readFileSync(`${T}/c7-r6-draft.md`, "utf-8");
  let shTot = 0;
  for (const [nm, txt] of [["intro", head], ["§7.1-§7.7 (post-đợt-6)", mid], ["§7.10-§7.12", tail], ["§7.5 post-đợt-7", s75new]]) {
    const sh = shingle(draft, txt);
    shTot += sh.length;
    ck(`0 shingle vùng ↔ ${nm}`, sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 2)) : "");
  }
  ck("TỔNG 0 shingle offline", shTot === 0);
  ck("0 shingle §7.8 ↔ §7.9 (nội vùng)", shingle(s78, s79).length === 0);
}

console.log(`\n════ DRAFTCHECK ĐỢT 8: ${PASS} PASS / ${FAIL} FAIL ════`);
process.exit(FAIL ? 1 : 0);
