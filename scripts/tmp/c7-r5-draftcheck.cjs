// ĐỢT 6 CH7 — DRAFTCHECK cục bộ (KHÔNG đụng DB): đo draft + đối chiếu skeleton + pool + số + ownership.
// Khuôn c7-r4-draftcheck.cjs. Vùng = §7.4 (8 khối) + §7.6 (5 khối) — HAI vùng, §7.5 KHÔNG nằm trong draft.
import fs from "node:fs";
const T = "/home/z/my-project/scripts/tmp";
const draft = fs.readFileSync(`${T}/c7-r5-draft.md`, "utf-8");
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

// 2 section trong draft: §7.4 rồi §7.6 (không có §7.5 ở giữa — finalize chèn §7.5 DB nguyên văn)
const heads = [...draft.matchAll(/^## (7\.\d+) .*$/gm)].map((m) => ({ h: m[0], i: m.index }));
console.log("headings:", heads.map((h) => h.h).join(" | "));
if (heads.length !== 2 || heads[0].h !== "## 7.4 FLARE: Retrieval After Reasoning" || heads[1].h !== "## 7.6 Search-o1: Interrupting the Chain") {
  console.log("★ Draft phải có đúng 2 heading §7.4 + §7.6 đúng tên"); process.exit(1);
}
const s74 = draft.slice(heads[0].i, heads[1].i).trimEnd();
const s76 = draft.slice(heads[1].i).trimEnd();
const names = ["§7.4", "§7.6"];
const POOL = [
  [3, 12, 37],
  [16, 129, 130, 131, 132, 133, 134, 135],
];
const secs = [s74, s76];
let total = 0;
secs.forEach((secTxt, i) => {
  const paras = secTxt.split(/\n\n+/).filter((p) => p.trim() && !/^## /.test(p.trim()));
  const c = citesOf(secTxt);
  const uniq = [...new Set(c)];
  const off = uniq.filter((x) => !POOL[i].includes(x));
  const hi = uniq.filter((x) => x >= 136);
  console.log(`\n${names[i]}: ${wc(secTxt)} từ · ${paras.length} khối (${paras.map(wc).join("/")}) · ${c.length} trích/${uniq.length} nguồn · pool-lệ: ${off.join(",") || "0"} · [136]+: ${hi.join(",") || "0"}`);
  total += wc(secTxt);
});
console.log(`\nvùng mới tổng: ${total} từ (đích 4.100–4.350) · body sau: ${8551 + total} (band kiểm 12.550–12.950) · delta +${total - 1007} (band +3.000–3.400)`);

// first-appearance [129]→[135] trong §7.6 draft: đúng thứ tự tăng dần, đều present
{
  const posOf = (txt, n) => { for (const m of txt.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) if (m[1].split(/, ?/).map(Number).includes(n)) return m.index; return -1; };
  let ordOK = true, last = -1;
  for (const n of [129, 130, 131, 132, 133, 134, 135]) {
    const p = posOf(s76, n);
    if (p < 0 || p <= last) { ordOK = false; console.log(`  ★ first[${n}] @${p} vi phạm thứ tự`); }
    if (p >= 0) last = p;
  }
  console.log(`first-appearance [129]→[135] trong §7.6 draft: ${ordOK ? "OK tăng dần" : "★LỆ"}`);
}

// claims-một-lần vùng + số đặc thù
const cnt = (re) => (draft.match(re) || []).length;
const nums = [
  ["40-60%", cnt(/40-60%/g), "đúng 1 (ops §7.4)"],
  ["40 to 60 percent", cnt(/40 to 60 percent/g), "đúng 1 (resources §7.4 — dạng chữ giữ 1 string/claim)"],
  ["2-5%", cnt(/2-5%/g), "đúng 1 (§7.4)"],
  ["$200,000-$300,000", cnt(/\$200,000-\$300,000/g), "đúng 1"],
  ["$0.10", cnt(/\$0\.10/g), "đúng 2 (op + budget)"],
  ["$1.00", cnt(/\$1\.00/g), "đúng 1"],
  ["20-30%", cnt(/20-30%/g), "đúng 0 (§7.1/§7.3/§7.5 sở hữu)"],
  ["3-5", cnt(/3-5/g), "đúng 0 (§7.1 sở hữu)"],
  ["35%", cnt(/35%/g), "đúng 0 (§7.1)"],
  ["20-60%", cnt(/20-60%/g), "đúng 0 (§7.1)"],
  ["28%|22%", cnt(/28%|22%/g), "đúng 0 (STAR-RAG ch2 cấm)"],
  ["50-60%|90%|50-70%", cnt(/50-60%|90%|50-70%/g), "đúng 0 (ch3 §4.3 cấm)"],
  ["token savings", cnt(/token savings/gi), "đúng 0 (ch6 §6.1 cấm)"],
];
for (const [n, got, exp] of nums) console.log(`  ${n}: ${got} (${exp})`);

// số liệu digit mới trong draft (đối chiếu b3/b8)
const digitNums = [...new Set([...draft.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|\$)?/g)].map((m) => m[0]))];
console.log("\nsố digit trong draft:", digitNums.join(" · "));

// ownership cặp FLARE trong §7.4 draft
console.log(`\nOWNERSHIP §7.4 (cặp FLARE b3/b7):`);
console.log(`  'DRAGIN' trong §7.4: ${cnt2(s74, /DRAGIN/g)} (chuẩn 0 — §7.5 sở hữu)`);
console.log(`  'Forward-Looking' trong §7.4: ${cnt2(s74, /Forward-Looking/g)} (chuẩn 0)`);
console.log(`  'token-level' trong §7.4: ${cnt2(s74, /token-level/g)} (chuẩn 1 — liệt kê chỉ báo)`);
console.log(`  'Section 7.5' trong §7.4: ${cnt2(s74, /Section 7\.5/g)} (chuẩn 1 — tham chiếu ngắn)`);
function cnt2(txt, re) { return (txt.match(re) || []).length; }

// 衜 dự trữ cụm 2 KHÔNG TIÊU (3 chủ đề refs-only/planning: 0 từ khoá)
console.log(`\n衜 dự trữ cụm 2:`);
for (const w of ["time-varying", "Time-Varying", "risk-constrained", "operational graph", "hierarchical", "Hierarchical", "world model", "world-model", "repair"]) {
  const n = (draft.match(new RegExp(w.replace(/-/g, "\\-"), "g")) || []).length;
  console.log(`  '${w}': ${n} (chuẩn 0)`);
}

// skeleton: mọi câu >45 ký tự của §7.4 + §7.6 hiện tại phải có nguyên văn trong draft, đúng thứ tự
const curFiles = ["c7-r5-cur-s74.md", "c7-r5-cur-s76.md"];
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

// shingle: 3 cặp nội bộ + vs §7.5 (ownership) — 10-từ
const shingle = (a, b) => {
  const W = (x) => (x.toLowerCase().match(/[a-z0-9]+/g) || []);
  const wa = W(a), wbArr = W(b);
  const wb = new Set();
  for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" "));
  const out = new Set();
  for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); }
  return [...out];
};
const s75 = fs.readFileSync(`${T}/c7-r5-cur-s75.md`, "utf-8");
const sh45 = shingle(s74, s75), sh56 = shingle(s76, s75), sh46 = shingle(s74, s76);
console.log(`shingle §7.4↔§7.5 (OWNERSHIP): ${sh45.length}${sh45.length ? " — " + JSON.stringify(sh45.slice(0, 2)) : ""}`);
console.log(`shingle §7.6↔§7.5: ${sh56.length}${sh56.length ? " — " + JSON.stringify(sh56.slice(0, 2)) : ""}`);
console.log(`shingle §7.4↔§7.6: ${sh46.length}${sh46.length ? " — " + JSON.stringify(sh46.slice(0, 2)) : ""}`);

// name-drop 32 tên cấm + giữ mức
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { const n = (draft.match(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")) || []).length; if (n) { nb++; console.log(`  ★ name-drop ${w}: ${n}`); } }
console.log(`name-drop cấm: ${nb}/32 · SkinMind: ${(draft.match(/SkinMind/g) || []).length} (0) · CommunityKG: ${(draft.match(/CommunityKG/g) || []).length} (0) · ReCAP: ${(draft.match(/ReCAP/g) || []).length} (0) · ReSearch: ${(draft.match(/ReSearch/g) || []).length} (0)`);
console.log(`giữ mức: FLARE §7.4 ${cnt2(s74, /FLARE/g)} (6 skeleton + thêm) · IRCoT §7.4 ${cnt2(s74, /IRCoT/g)} (8 skeleton + thêm) · Search-o1 §7.6 ${cnt2(s76, /Search-o1/g)} (3 skeleton + thêm)`);

// CJK/Việt + placeholder + ###
console.log(`Việt/CJK: ${/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(draft) ? "★CÓ" : "0"} · ###: ${/^###/m.test(draft) ? "★CÓ" : "0"} · placeholder: ${/\{\{/.test(draft) ? "★CÓ" : "0"} · TODO/XXX/NaN: ${/TODO|XXX|undefined|NaN/.test(draft) ? "★CÓ" : "0"}`);
