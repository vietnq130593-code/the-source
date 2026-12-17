// PRE-CHECK c6-r8-draft.md trước khi viết finalize (CHỈ ĐỌC file, không DB).
import fs from "node:fs";
const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r8-draft.md", "utf-8").trimEnd();
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const i67 = draft.indexOf("## 6.7 "), i68 = draft.indexOf("## 6.8 ");
const s67D = draft.slice(i67, i68).trimEnd(), s68D = draft.slice(i68).trimEnd();
console.log(`§6.7 draft: ${wc(s67D)} từ (đích 2.200–2.400) · §6.8 draft: ${wc(s68D)} từ (đích 1.250–1.400)`);
const paras67 = s67D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const paras68 = s68D.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
console.log(`khối E1.1–E1.6: ${paras67.length} đoạn — ${paras67.map(wc).join(" / ")} từ`);
console.log(`khối E2.1–E2.5: ${paras68.length} đoạn — ${paras68.map(wc).join(" / ")} từ`);
console.log(`worklist band §6.7: [350-390][320-360][380-420][400-440][380-420][350-390]`);
console.log(`worklist band §6.8: [230-260][250-280][250-280][230-260][230-260]`);
// trích
const citesOf = (s) => [...s.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
for (const [n, s] of [["§6.7", s67D], ["§6.8", s68D]]) {
  const c = citesOf(s); const per = {};
  for (const x of c) per[x] = (per[x] || 0) + 1;
  console.log(`${n}: ${c.length} lượt / ${new Set(c).size} nguồn — ` + Object.entries(per).map(([k, v]) => `[${k}]:${v}`).join(" "));
}
// skeleton nguyên văn
const sentsOf = (file) => {
  const cur = file.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
  let sents = [];
  for (const p of cur) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
  return sents.map((s) => s.trim()).filter((s) => s.length > 45);
};
const flat = strip(draft);
for (const [n, f] of [["§6.7", "c6-r8-cur-s67.md"], ["§6.8", "c6-r8-cur-s68.md"]]) {
  const sents = sentsOf(fs.readFileSync("/home/z/my-project/scripts/tmp/" + f, "utf-8"));
  let miss = 0;
  for (const s of sents) if (!flat.includes(s)) { miss++; console.log(`  ★ THIẾU ${n}: ${s.slice(0, 75)}...`); }
  console.log(`skeleton ${n}: ${sents.length - miss}/${sents.length} câu còn nguyên văn`);
}
// chuỗi kiểm soát
for (const s of ['"Paris is the capital of Germany"', "quadratically or worse", "Reciprocal Rank Fusion", "40%", "30%-distractor-to-70%-relevant", "UC Berkeley", "will not clean itself"]) 
  console.log(`${JSON.stringify(s)}: ${draft.split(s).length - 1} lượt`);
for (const s of ["28%", "22%", "34%", "40–60%", "40 to 60%", "60%", "90%", "###", "{{", "HyDE", "RankGPT", "RankZephyr", "RankLLaMA", "SkinMind", "TRIO", "Self-RAG", "CoVe", "FLARE", "DRAGIN", "Search-o1", "GPTCache", "adaptive reranking strategies", "consistently relevant across multiple documents", "evaluate the relevance and accuracy of retrieved information"])
  if (draft.includes(s)) console.log(`★ CÓ chuỗi cấm/kiểm: ${JSON.stringify(s)}: ${draft.split(s).length - 1} lượt`);
console.log("ký tự Việt/CJK:", (draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).join(""));
// tổng body mô phỏng
console.log(`mô phỏng body sau ghép: 16085 - 633 - 371 + ${wc(s67D)} + ${wc(s68D)} = ${16085 - 633 - 371 + wc(s67D) + wc(s68D)} (band đợt 9 ≥18.300 · sàn 18.000)`);
