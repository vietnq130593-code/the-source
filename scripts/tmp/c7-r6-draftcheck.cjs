// ĐỢT 7 CH7 — DRAFTCHECK cục bộ (KHÔNG đụng DB): đo draft §7.5 + đối chiếu skeleton + pool + số +
// ownership + 衜 + shingle (vs §7.1–§7.4/§7.6–§7.12 từ dump + 6 chương cũ từ c7-r0-edited-chapters.txt).
// Khuôn c7-r5-draftcheck.cjs. Vùng = §7.5 (6 khối D1.1–D1.6 worklist cụm 3).
import fs from "node:fs";
const T = "/home/z/my-project/scripts/tmp";
const draft = fs.readFileSync(`${T}/c7-r6-draft.md`, "utf-8");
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

// 1 section trong draft: §7.5 (heading + 6 khối)
const heads = [...draft.matchAll(/^## (7\.\d+) .*$/gm)].map((m) => ({ h: m[0], i: m.index }));
console.log("headings:", heads.map((h) => h.h).join(" | "));
if (heads.length !== 1 || heads[0].h !== "## 7.5 DRAGIN: Self-Reflection Against Token Confidence") {
  console.log("★ Draft phải có đúng 1 heading §7.5 đúng tên"); process.exit(1);
}
const s75 = draft.trimEnd();
const POOL = [3, 5, 12, 13, 15, 28];
const paras = s75.slice(heads[0].i).split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
console.log(`\n§7.5 draft: ${wc(s75)} từ · ${paras.length} khối (${paras.map(wc).join("/")}) · trích ${citesOf(s75).length} lượt / ${new Set(citesOf(s75)).size} nguồn`);
const c = citesOf(s75);
const uniq = [...new Set(c)];
console.log(`pool-lệ: ${uniq.filter((x) => !POOL.includes(x)).join(",") || "0"} · [126]+: ${uniq.filter((x) => x >= 126).join(",") || "0"} · nguồn: ${uniq.sort((a, b) => a - b).join(",")}`);
const bodyProj = 12060 + wc(s75);
console.log(`body sau: ${bodyProj} (band kiểm 15.300–15.400) · delta +${wc(s75) - 760} (band +2.500–2.800) · band CỨNG 3.100–3.300`);

// per-block ±10% ước worklist 517–549 → [465, 604]
const lim = [465, 604];
const bad = paras.map(wc).filter((w) => w < lim[0] || w > lim[1]);
console.log(`per-block ${paras.map(wc).join("/")} trong ±10% ước 517–549 (465–604): ${bad.length === 0 ? "OK" : "★LỆ " + bad.join(",")}`);

// claims-một-lần vùng + số đặc thù
const cnt = (re, txt = draft) => (txt.match(re) || []).length;
const nums = [
  ["40-60%", cnt(/40-60%/g), "đúng 1 (DRAGIN gen-time §7.5)"],
  ["20-30%", cnt(/20-30%/g), "đúng 1 (FLARE gen-time §7.5)"],
  ["up to 30%", cnt(/up to 30%/g), "đúng 1 (hybrid §7.5)"],
  ["/30%/g tổng", cnt(/30%/g), "đúng 2 (trong 20-30% + up to 30%)"],
  ["2-5%", cnt(/2-5%/g), "đúng 0 (§7.4 sở hữu)"],
  ["40 to 60 percent", cnt(/40 to 60 percent/g), "đúng 0 (§7.4 sở hữu)"],
  ["$0.10/$1.00/$200,000-$300,000", cnt(/\$0\.10|\$1\.00|\$200,000-\$300,000/g), "đúng 0 (§7.4 sở hữu)"],
  ["35%", cnt(/35%/g), "đúng 0 (§7.1)"],
  ["3-5", cnt(/3-5/g), "đúng 0 (§7.1)"],
  ["20-60%", cnt(/20-60%/g), "đúng 0 (§7.1)"],
  ["28%|22%", cnt(/28%|22%/g), "đúng 0 (STAR-RAG ch2 cấm)"],
  ["50-60%|90%|50-70%", cnt(/50-60%|90%|50-70%/g), "đúng 0 (ch3 §4.3 cấm)"],
  ["token savings", cnt(/token savings/gi), "đúng 0 (ch6 §6.1 cấm)"],
];
for (const [n, got, exp] of nums) console.log(`  ${n}: ${got} (${exp})`);

// số digit trong draft (ngoài claims) — đối chiếu b7
const stripped = s75.slice(heads[0].i).replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/Section §?\s?7\.4/g, "X");
const digitNums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")))].filter((n) => n !== "7.5");
console.log("\nsố digit trong draft (sau lọc heading/crossref):", digitNums.join(" · "));

// name-drop 32 tên cấm + SkinMind/CommunityKG/ReCAP/ReSearch + giữ mức
const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic"];
let nb = 0;
for (const w of banned) { const n = cnt(new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g")); if (n) { nb++; console.log(`  ★ name-drop ${w}: ${n}`); } }
console.log(`name-drop cấm: ${nb}/32`);
console.log(`SkinMind/CommunityKG/ReCAP/ReSearch trong vùng: ${cnt(/SkinMind|CommunityKG|ReCAP|ReSearch/g)} (chuẩn 0)`);

// ownership + giữ mức trong vùng §7.5
console.log(`\nOWNERSHIP + GIỮ MỨC §7.5:`);
console.log(`  IRCoT: ${cnt(/IRCoT/g)} (chuẩn 0 — §7.4 sở hữu)`);
console.log(`  Search-o1: ${cnt(/Search-o1/g)} (chuẩn 0 — §7.6 sở hữu)`);
console.log(`  'Section 7.4': ${cnt(/Section 7\.4/g)} (chuẩn 1 — skeleton s11)`);
console.log(`  'Forward-Looking': ${cnt(/Forward-Looking/g)} (chuẩn 1 — skeleton s11)`);
console.log(`  'token by token': ${cnt(/token by token/g)} (chuẩn 1 — skeleton s11)`);
console.log(`  FLARE: ${cnt(/FLARE/g)} (skeleton 6 + prose mới) · DRAGIN: ${cnt(/DRAGIN/g)} (skeleton 8 gồm heading + prose mới)`);
console.log(`  'token-level': ${cnt(/token-level/g)} (skeleton 1 + prose mới tự do — §7.5 sở hữu sâu)`);

// 衜 dự trữ cụm 3 KHÔNG TIÊU — giữ mức câu skeleton
console.log(`\n衜 dự trữ cụm 3 (giữ cho đợt 11b):`);
for (const w of ["mKG-RAG", "fairness-aware", "information manipulation", "bias amplification", "multimodal", "temporal and causal"]) {
  const exp = { "mKG-RAG": 0, "fairness-aware": 1, "information manipulation": 1, "bias amplification": 1, multimodal: 1, "temporal and causal": 1 }[w];
  const n = cnt(new RegExp(w.replace(/-/g, "\\-"), "g"));
  console.log(`  '${w}': ${n} (chuẩn giữ ${exp}) ${n === exp ? "" : "★LỆ"}`);
}

// skeleton: mọi câu >45 ký tự của §7.5 hiện tại phải có nguyên văn trong draft, đúng thứ tự
const curS75 = fs.readFileSync(`${T}/c7-r6-cur-s75.md`, "utf-8");
const flatDraft = strip(draft);
let allSents = [];
for (const p of curS75.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
let miss = 0, lastIdx = -1, orderOK = true;
for (const sent of allSents) {
  const at = flatDraft.indexOf(sent);
  if (at < 0) { miss++; console.log(`  ★ THIẾU: ${sent.slice(0, 95)}...`); }
  else if (at < lastIdx) { orderOK = false; console.log(`  ★ SAI THỨ TỰ @${at}: ${sent.slice(0, 60)}...`); }
  else lastIdx = at;
}
console.log(`\nskeleton: ${allSents.length - miss}/${allSents.length} câu nguyên văn · thứ tự: ${orderOK ? "OK" : "★LỆ"}`);

// anchors 6 (1/khối — nguyên văn + tăng dần)
const anchors = [
  ["D1.1 khi-hỏi", "The question the older architectures never asked is when — at which moment of a live generation — the next piece of knowledge should be summoned [12]."],
  ["D1.2 năm-moves", "Five moves, cycled until the output stands complete — and every move after the first is the model interrogating what it has just written [12]."],
  ["D1.3 đơn-vị-token", "The unit of observation is the smallest thing the model produces — one token, weighed as it leaves the probability distribution [13]."],
  ["D1.4 cỡ-cửa-sổ", "The dispute, reduced to one line, is over the size of the window each system watches — a whole passage against a single token [12, 3, 13]."],
  ["D1.5 giá-audit", "The bill is not an engineering accident; it is the price of the audit itself — the machinery that makes retrieval dynamic is the machinery that spends the time [12]."],
  ["D1.6 phân-công-hybrid", "The division of labour inside a hybrid is concrete rather than decorative: watch every token cheaply, and audit the whole passage only when the cheap watch gives cause [12, 3]."],
];
let lastA = -1, ordA = 0, aOK = 0;
for (const [name, s] of anchors) {
  const at = draft.indexOf(s);
  if (at >= 0 && at > lastA) { aOK++; lastA = at; } else { ordA++; console.log(`  ★ anchor '${name}' @${at}`); }
}
console.log(`anchors 6/6 nguyên văn + tăng dần: ${aOK === 6 && ordA === 0 ? "OK" : "★LỆ"}`);

// shingle 10-từ: draft §7.5 vs các mục ch7 khác (từ dump body) + 6 chương cũ (từ edited-chapters dump)
const shingle = (a, b) => {
  const W = (x) => (x.toLowerCase().match(/[a-z0-9]+/g) || []);
  const wa = W(a), wbArr = W(b);
  const wb = new Set();
  for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" "));
  const out = new Set();
  for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); }
  return [...out];
};
const body = fs.readFileSync(`${T}/c7-r6-body.md`, "utf-8");
const bi = [...body.matchAll(/^## (7\.\d+) ?.*$/gm)].map((m) => ({ s: +m[1].split(".")[1], i: m.index }));
const g = (n) => bi.find((x) => x.s === n);
let tot = 0;
for (const n of [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12]) {
  const a = g(n).i, b = n < 12 ? g(n + 1).i : body.length;
  const sh = shingle(draft, body.slice(a, b));
  tot += sh.length;
  console.log(`shingle draft ↔ §7.${n}: ${sh.length}${sh.length ? " — " + JSON.stringify(sh.slice(0, 1)) : ""}`);
}
const introSh = shingle(draft, body.slice(0, g(1).i));
tot += introSh.length;
console.log(`shingle draft ↔ intro: ${introSh.length}`);
// 6 chương cũ
const oldTxt = fs.readFileSync(`${T}/c7-r0-edited-chapters.txt`, "utf-8");
const marks = [...oldTxt.matchAll(/@@@@ CH(\d) \[order \d+\]/g)].map((m) => ({ ch: +m[1], i: m.index }));
for (let i = 0; i < marks.length; i++) {
  const seg = oldTxt.slice(marks[i].i, i + 1 < marks.length ? marks[i + 1].i : oldTxt.length);
  const sh = shingle(draft, seg);
  tot += sh.length;
  console.log(`shingle draft ↔ ch${marks[i].ch}: ${sh.length}${sh.length ? " — " + JSON.stringify(sh.slice(0, 1)) : ""}`);
}
console.log(`TỔNG shingle draft↔ngoài vùng: ${tot} (chuẩn 0)`);

// Việt/CJK + placeholder + ###
console.log(`Việt/CJK: ${/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(draft) ? "★CÓ" : "0"} · ###: ${/^###/m.test(draft) ? "★CÓ" : "0"} · placeholder: ${/\{\{/.test(draft) ? "★CÓ" : "0"} · TODO/XXX/NaN: ${/TODO|XXX|undefined|NaN/.test(draft) ? "★CÓ" : "0"}`);
