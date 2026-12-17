// PRE-CHECK c6-r9-draft.md trước khi viết finalize (CHỈ ĐỌC file, không DB).
// Đợt 10 cụm F: §6.9 5 khối F1.1–F1.5 + §6.10 2 khối (ledger nguyên bản + transition mở).
import fs from "node:fs";
const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-draft.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const i69 = draft.indexOf("## 6.9 "), i610 = draft.indexOf("## 6.10 ");
const s69D = draft.slice(i69, i610).trimEnd(), s610D = draft.slice(i610).trimEnd();
console.log(`§6.9 draft: ${wc(s69D)} từ (đích 2.250–2.450) · §6.10 draft: ${wc(s610D)} từ (đích 500–650 · 0 trích)`);
const paras69 = s69D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras610 = s610D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
console.log(`khối F1.1–F1.5: ${paras69.length} đoạn — ${paras69.map(wc).join(" / ")} từ`);
console.log(`khối §6.10: ${paras610.length} đoạn — ${paras610.map(wc).join(" / ")} từ (ledger 250–330 · transition 250–320)`);
console.log(`worklist band §6.9: [430-470][450-500][440-490][450-500][420-470]`);
// trích
const citesOf = (s) => [...s.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c69 = citesOf(s69D), c610 = citesOf(s610D);
const per = {};
for (const x of c69) per[x] = (per[x] || 0) + 1;
console.log(`§6.9: ${c69.length} lượt / ${new Set(c69).size} nguồn — ` + Object.entries(per).map(([k, v]) => `[${k}]:${v}`).join(" "));
const poolOK = [...new Set(c69)].sort((a, b) => a - b).join(",") === "5,13,15,18,28,65,124,125";
console.log(`pool §6.9 đúng 8 nguồn b3: ${poolOK ? "ĐÚNG" : "★SAI: " + [...new Set(c69)].sort((a, b) => a - b).join(",")}`);
if (c610.length) console.log(`★ §6.10 có ${c610.length} trích — PHẢI 0`);
else console.log(`§6.10: 0 trích ✓`);
const floors = { 13: 12, 15: 7, 18: 9, 65: 3, 28: 3, 5: 3, 124: 6, 125: 4 };
const floorOK = Object.entries(floors).every(([n, min]) => (per[n] || 0) >= min);
console.log(`trục card floors [13]≥12 [15]≥7 [18]≥9 [65]≥3 [28]≥3 [5]≥3 [124]≥6 [125]≥4 · tổng ≥60: ${floorOK ? "ĐẠT" : "★THIẾU: " + Object.entries(floors).filter(([n, m]) => (per[n] || 0) < m).map(([n]) => `[${n}]`).join(" ")} (tổng ${c69.length})`);
// băng khối
const band69 = [[430, 470], [450, 500], [440, 490], [450, 500], [420, 470]];
const band610 = [[250, 330], [250, 320]];
const bw69 = paras69.map(wc), bw610 = paras610.map(wc);
let blkOK = true;
bw69.forEach((w, i) => { if (w < band69[i][0] || w > band69[i][1]) { blkOK = false; console.log(`  ★ F1.${i + 1}: ${w} ngoài băng ${band69[i].join("–")}`); } });
bw610.forEach((w, i) => { if (w < band610[i][0] || w > band610[i][1]) { blkOK = false; console.log(`  ★ §6.10 khối ${i + 1}: ${w} ngoài băng ${band610[i].join("–")}`); } });
console.log(`mọi khối trong băng worklist: ${blkOK ? "ĐÚNG" : "★SAI"}`);
// skeleton nguyên văn
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const flat = strip(draft);
let miss69 = 0, miss610 = 0, n69 = 0, n610 = 0;
for (const s of sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s69.md", "utf-8"))) { n69++; if (!flat.includes(s)) { miss69++; console.log(`  ★ THIẾU §6.9: ${s.slice(0, 75)}...`); } }
for (const s of sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r9-cur-s610.md", "utf-8"))) { n610++; if (!flat.includes(s)) { miss610++; console.log(`  ★ THIẾU §6.10: ${s.slice(0, 75)}...`); } }
console.log(`skeleton §6.9: ${n69 - miss69}/${n69} câu · §6.10: ${n610 - miss610}/${n610} câu còn nguyên văn`);
// probe P18/P19 + guard + probes mới
for (const [n, s] of [["P18", "approximate reasoning for latency-bound deployments [124, 18]; and expert override interfaces"], ["P19", "moved basic error detection inside the model, at savings of up to 60% of the tokens;"], ["guard", "routing decision in miniature"]])
  console.log(`${n}: ${draft.split(s).length - 1} lượt (kỳ 1)`);
for (const s of ["straightforward verification", "authoritative or frequently verified sources", "maintains records of conflict resolutions", "quarterly metrics", "professionals who must ultimately take responsibility", "favouring certain demographic groups", "emergency medicine or algorithmic trading", "satellite imagery", "refuse rather than repair"])
  console.log(`probe mới '${s}': ${draft.split(s).length - 1} lượt (kỳ 1)`);
// chuỗi kiểm soát
for (const s of ["SkinMind", "60%", "2.3 times", "3.2 times", "TRIO", "UC Berkeley"])
  console.log(`${JSON.stringify(s)}: ${draft.split(s).length - 1} lượt (SkinMind kỳ 1 · 60%/2.3/3.2 kỳ 1 · TRIO/UC Berkeley kỳ 0)`);
for (const s of ["28%", "22%", "34%", "40–60%", "40 to 60%", "40%", "90%", "###", "{{"])
  if (draft.includes(s)) console.log(`★ CÓ chuỗi cấm/kiểm: ${JSON.stringify(s)}: ${draft.split(s).length - 1} lượt`);
for (const s of ["From RAG to Memory", "non-parametric", "schema-driven", "fact-checking", "community structures"])
  if (draft.includes(s)) console.log(`★ 衜 dự trữ đụng chuỗi: ${JSON.stringify(s)}: ${draft.split(s).length - 1} lượt (kỳ 0)`);
const banned = ["Self-RAG", "SelfRAG", "CoVe", "Chain-of-Verification", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "Adaptive-RAG", "Self-Route", "PseudoAct", "ToR-RAG", "mmRAG", "StructuGraphRAG", "KA-RAG", "MIRIX", "MemFolder", "CobbleAI", "Document GraphRAG", "HiVe-Mem", "HybridRAG", "GNN-RAG", "KAPING", "SubgraphRAG", "Inner Monologue", "RankGPT", "RankZephyr", "RankLLaMA", "HyDE"];
for (const w of banned) if (draft.includes(w)) console.log(`★ name-drop cấm: ${w}`);
console.log("ký tự Việt/CJK:", (draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).join("") || "0");
if (/TODO|XXX|undefined|NaN/.test(draft)) console.log("★ draft có TODO/XXX/undefined/NaN");
// tổng body mô phỏng
const total = 18693 - 657 - 451 + wc(s69D) + wc(s610D);
console.log(`mô phỏng body sau ghép: 18693 − 657 − 451 + ${wc(s69D)} + ${wc(s610D)} = ${total} (band đợt 10 20.300–20.700 · mốc ≥19.200 · tâm thiết kế 20.400)`);
