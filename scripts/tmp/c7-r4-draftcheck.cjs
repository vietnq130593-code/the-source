// ĐỢT 5 CH7 — DRAFTCHECK cục bộ (KHÔNG đụng DB): đo draft + đối chiếu skeleton + pool + số.
import fs from "node:fs";
const T = "/home/z/my-project/scripts/tmp";
const draft = fs.readFileSync(`${T}/c7-r4-draft.md`, "utf-8");
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const y of m[1].split(",")) out.push(Number(y.trim()));
  }
  return out;
};

// 3 section
const heads = [...draft.matchAll(/^## (7\.\d+) .*$/gm)].map((m) => ({ h: m[0], i: m.index }));
console.log("headings:", heads.map((h) => h.h).join(" | "));
const s = [];
for (let i = 0; i < heads.length; i++) s[i] = draft.slice(heads[i].i, i + 1 < heads.length ? heads[i + 1].i : draft.length);
const names = ["§7.1", "§7.2", "§7.3"];
const POOL = [
  [3, 5, 8, 14, 18, 22, 29, 37, 41, 44, 65, 97, 126],
  [3, 20, 23, 24, 39, 83, 95, 127, 128],
  [4, 5, 6, 13, 15, 18, 28, 40, 75, 115],
];
let total = 0;
s.forEach((secTxt, i) => {
  const paras = secTxt.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  const c = citesOf(secTxt);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL[i].includes(x));
  const hi = uniq.filter((x) => x >= 129);
  console.log(`\n${names[i]}: ${wc(secTxt)} từ · ${paras.length} đoạn (${paras.map(wc).join("/")}) · ${c.length} trích/${uniq.length} nguồn · pool-lệ: ${off.join(",") || "0"} · [129]+: ${hi.join(",") || "0"}`);
  total += wc(secTxt);
  // first [126] trong §7.1 / [127] vs [128] trong §7.2
  if (i === 1) {
    const pos = (n) => { for (const m of secTxt.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) if (m[1].split(/, ?/).map(Number).includes(n)) return m.index; return -1; };
    const f127 = pos(127), f128 = pos(128);
    console.log(`  first [127]@${f127} < first [128]@${f128}: ${f127 >= 0 && f128 > f127 ? "OK" : "★LỆ"}`);
  }
});
console.log(`\nvùng mới tổng: ${total} từ (đích 4.300–4.600) · body sau: ${5187 + total} (đích 9.400–9.800) · delta +${total - 1237} (band +3.000–3.400)`);

// số claims-once trong draft
const nums = [
  ["40-60%", (draft.match(/40-60%/g) || []).length, "đúng 1"],
  ["20-30%", (draft.match(/20-30%/g) || []).length, "đúng 2 (1×§7.1 + 1×§7.3)"],
  ["35%", (draft.match(/35%/g) || []).length, "đúng 2 (enterprise + IoT)"],
  ["up to 40%", (draft.match(/up to 40%/g) || []).length, "đúng 1 (CobbleAI)"],
  ["40%", (draft.match(/\b40%/g) || []).length, "≈1 (con 40-60% không chứa 40%)"],
  ["3-5", (draft.match(/3-5/g) || []).length, "đúng 1"],
  ["20-60%", (draft.match(/20-60%/g) || []).length, "đúng 1"],
  ["K=1, 3, 5, and 10", (draft.match(/K=1, 3, 5, and 10/g) || []).length, "đúng 1"],
  ["10,000+", (draft.match(/10,000\+/g) || []).length, "đúng 1"],
  ["28%|22%", (draft.match(/28%|22%/g) || []).length, "đúng 0"],
  ["L×L", (draft.match(/L×L/g) || []).length, "đúng 1"],
];
for (const [n, got, exp] of nums) console.log(`  ${n}: ${got} (${exp})`);
// số liệu digit mới trong draft (mọi số → đối chiếu b2/b5/b6)
const digitNums = [...new Set([...draft.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×)?/g)].map((m) => m[0]))];
console.log("\nsố digit trong draft:", digitNums.join(" · "));

// skeleton: mọi câu >45 ký tự của 3 mục hiện tại phải có nguyên văn trong draft, đúng thứ tự
const curFiles = ["c7-r4-cur-s71.md", "c7-r4-cur-s72.md", "c7-r4-cur-s73.md"];
const flatDraft = strip(draft);
let allSents = [];
for (const f of curFiles) {
  const paras = fs.readFileSync(`${T}/${f}`, "utf-8").split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  for (const p of paras) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
}
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
let miss = 0, lastIdx = -1, orderOK = true;
for (const sent of allSents) {
  const at = flatDraft.indexOf(sent);
  if (at < 0) { miss++; console.log(`  ★ THIẾU: ${sent.slice(0, 90)}...`); }
  else if (at < lastIdx) { orderOK = false; console.log(`  ★ SAI THỨ TỰ @${at}: ${sent.slice(0, 60)}...`); }
  else lastIdx = at;
}
console.log(`\nskeleton: ${allSents.length - miss}/${allSents.length} câu nguyên văn · thứ tự: ${orderOK ? "OK" : "★LỆ"}`);

// shingle nội bộ 3 cặp
const shingle = (a, b) => {
  const W = (x) => (x.toLowerCase().match(/[a-z0-9]+/g) || []);
  const wa = W(a), wb = new Set();
  for (let i = 0; i + 10 <= W(b).length; i++) wb.add(W(b).slice(i, i + 10).join(" "));
  const out = new Set();
  for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); }
  return [...out];
};
for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) {
  const sh = shingle(s[i], s[j]);
  console.log(`shingle ${names[i]}↔${names[j]}: ${sh.length}${sh.length ? " — " + sh.slice(0, 2).join(" / ") : ""}`);
}
// name-drop
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { const n = (draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length; if (n) { nb++; console.log(`  ★ name-drop ${w}: ${n}`); } }
console.log(`name-drop cấm: ${nb}/32 · SkinMind: ${(draft.match(/SkinMind/g) || []).length} (0) · CommunityKG: ${(draft.match(/CommunityKG/g) || []).length} (0) · ReCAP: ${(draft.match(/ReCAP/g) || []).length} (0)`);
for (const nm of ["TRIO", "FRAG", "MemOnce", "CobbleAI", "StructRAG"]) console.log(`  '${nm}': ${(draft.match(new RegExp(nm, "g")) || []).length} lượt trong vùng`);
// CJK/Việt + placeholder + ###
console.log(`Việt/CJK: ${/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(draft) ? "★CÓ" : "0"} · ###: ${/^###/m.test(draft) ? "★CÓ" : "0"} · placeholder: ${/\{\{/.test(draft) ? "★CÓ" : "0"}`);
