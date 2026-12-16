// Kiểm tra nhanh draft c6-r4 trước finalize — đo từ, trích, probe, câu skeleton.
const fs = require("fs");
const t = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r4-draft.md", "utf-8");
const wc = (p) => p.trim().split(/\s+/).filter(Boolean).length;
const paras = t.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
const heads = [...t.matchAll(/^## (6\.1 .+)$/gm)].map((m) => m[1]);
console.log("heading:", heads.join(" | "));
console.log(paras.length + " đoạn — từng đoạn: " + paras.map(wc).join(" / "));
const total = paras.reduce((s, p) => s + wc(p), 0);
console.log("TỔNG §6.1: " + total + " từ (đích 3.400–3.600)");
const cites = [...t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
console.log("trích: " + cites.length + " lượt / " + new Set(cites).size + " nguồn → " + [...new Set(cites)].sort((a, b) => a - b).join(","));
const probes = [
  ["P1", "burning computation without proportional accuracy [110, 49]."],
  ["P2", "and the rigorous validation those domains demand does not move inside the model [1]."],
  ["P3", "domain-specific reflection [1], and the standardised evaluation protocols"],
  ["b1 zero-or-T", "answer immediately or think deeper"],
  ["b1 corr-vs-abandon", "nothing distinguishes the correction of a genuine error from the abandonment of a correct answer"],
  ["b1 prestige", "prestige bias: models overvalue reasoning pathways that sound authoritative"],
  ["b1 60%", "token savings of up to 60% in complex tasks at comparable accuracy"],
];
for (const [n, s] of probes) console.log((t.includes(s) ? "OK   " : "★SAI ") + n);
// câu skeleton cũ còn nguyên? (so dạng phẳng: bỏ trích, gộp khoảng trắng)
const cur = fs.readFileSync("/home/z/my-project/scripts/tmp/c6-r4-cur-s61.md", "utf-8");
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const flatDraft = strip(t);
const curParas = cur.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p));
let sents = [];
for (const p of curParas) sents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z“"])/));
sents = sents.map((s) => s.trim()).filter((s) => s.length > 45);
let miss = 0;
for (const s of sents) {
  if (!flatDraft.includes(s)) { miss++; console.log("★ THIẾU CÂU: " + s.slice(0, 100) + "..."); }
}
console.log(miss === 0 ? "Mọi câu skeleton (" + sents.length + ") còn nguyên văn" : "★ THIẾU " + miss + "/" + sents.length + " câu");
const bad = t.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
console.log("ký tự Việt/CJK:", bad ? "★ " + bad.join("") : "0");
console.log("heading ###:", /^###/m.test(t) ? "★ CÓ" : "0");
for (const pat of [/\b28%/, /\b22%/, /\b34%/, /40–60%/, /40 to 60%/]) console.log("số cấm " + pat + ":", pat.test(t) ? "★ CÓ" : "0");
const first = new Map();
for (const m of t.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const n of m[1].split(/, ?/).map(Number)) if (n >= 109 && !first.has(n)) first.set(n, m.index);
console.log("first-order [109]+:", [...first.entries()].sort((a, b) => a[1] - b[1]).map((e) => e[0]).join(","), "— [113] trước [112]?", first.get(113) < first.get(112) ? "OK" : "★ SAI");
