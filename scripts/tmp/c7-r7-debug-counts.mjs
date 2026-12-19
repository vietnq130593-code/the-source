// ĐỢT 8 DEBUG — đếm chính xác trích từng nguồn: old region vs draft region + per-section words
import fs from "node:fs";
const T = "/home/z/my-project/scripts/tmp";
const citesOf = (t) => {
  const out = [];
  for (const m of t.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s]+$/.test(m[1].trim())) continue;
    for (const x of m[1].split(",")) { const n = Number(x.trim()); if (n) out.push(n); }
  }
  return out;
};
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;

const post7 = fs.readFileSync(`${T}/c7-r7-post7-reconstructed.md`, "utf-8");
const draft = fs.readFileSync(`${T}/c7-r7-draft.md`, "utf-8");
const H78 = "## 7.8 Self-Ask and ReAct: Two Philosophies of Decomposition\n";
const H79 = "## 7.9 Agentic Frameworks and Subgraph Retrieval\n";
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";

const i78o = post7.indexOf(H78), i79o = post7.indexOf(H79), i710o = post7.indexOf(H710);
const oldRegion = post7.slice(i78o, i710o);
const oldC = citesOf(oldRegion);
const oldCnt = {};
for (const n of oldC) oldCnt[n] = (oldCnt[n] || 0) + 1;

const i79d = draft.indexOf(H79);
const draftRegion = draft;
const dC = citesOf(draftRegion);
const dCnt = {};
for (const n of dC) dCnt[n] = (dCnt[n] || 0) + 1;

console.log(`old region (§7.8+§7.9): ${oldC.length} lượt · draft region: ${dC.length} lượt (+${dC.length - oldC.length})`);
console.log("\nper-source old → draft (delta):");
const allSrc = [...new Set([...Object.keys(oldCnt), ...Object.keys(dCnt)].map(Number))].sort((a, b) => a - b);
for (const n of allSrc) {
  const o = oldCnt[n] || 0, d = dCnt[n] || 0;
  console.log(`  [${n}]: ${o} → ${d} (${d - o >= 0 ? "+" : ""}${d - o})`);
}

// Sim body per-section words (verify line 87 expectations)
const sim = fs.readFileSync(`${T}/c7-r7-sim-post8.md`, "utf-8");
const secIdx = [...sim.matchAll(/^## 7\.(\d+) /gm)].map((m) => ({ s: +m[1], i: m.index }));
const sec = (n) => {
  const a = secIdx.find((x) => x.s === n);
  const b = secIdx.find((x) => x.s === n + 1);
  return sim.slice(a.i, b ? b.i : sim.length);
};
console.log("\nper-section words (verify expects): §7.1 1833 · §7.2 1120 · §7.3 1418 · §7.4 2318 · §7.5 3284 · §7.6 1951 · §7.7 504 · §7.10 766 · §7.11 730 · §7.12 261");
console.log([1, 2, 3, 4, 5, 6, 7, 10, 11, 12].map((n) => `§7.${n} ${wc(sec(n))}`).join(" · "));
const allNow = citesOf(sim);
console.log(`\nsim post-8 toàn body: ${allNow.length} lượt / ${new Set(allNow).size} nguồn (verify expects 747/53)`);
const cnt = (arr, n) => arr.filter((x) => x === n).length;
const allOld = citesOf(post7);
const diffs = [];
for (let n = 126; n <= 143; n++) {
  const dd = cnt(allNow, n) - cnt(allOld, n);
  if (dd !== 0) diffs.push(`[${n}] ${dd > 0 ? "+" : ""}${dd}`);
}
console.log(`[126]-[143] deltas: ${diffs.join(" · ") || "±0"} (verify expects chỉ [136] +2)`);
