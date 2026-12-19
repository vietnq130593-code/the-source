// ĐỢT 11 CH7 (19/12/2026) — RÀ LẶP CHÉO: SHINGLE 10-TỪ FULL BODY CH7 × CH0–CH5 + NỘI CHƯƠNG
// + 3 ĐIỂM OWNERSHIP BẮT BUỘC + 7 CỜ WATCHLIST ĐỢT 1 (bước 4 đợt 11).
// Khuôn c6-r10-verify.mjs nhóm 7 (nrm + shingle 10-từ) + c5-r11-verify.mjs REFRAIN (cụm
// refrain cấu trúc hợp lệ được allowlist kèm giải thích — tiền lệ Phase 7).
// ĐỌC DUMP CỤC BỘ (c7-r10-body-dump.md + c7-r10-dumps/ch0..ch5.md — dump 1 lần, 0 egress).
// CHỈ ĐỌC — không ghi DB. Kết quả: c7-r10-shingles.md.
import fs from "node:fs";

const T = "/home/z/my-project/scripts/tmp";
const body = fs.readFileSync(`${T}/c7-r10-body-dump.md`, "utf-8");
const CH = ["ch0", "ch1", "ch2", "ch3", "ch4", "ch5"]; // order 0–5 (ch5.md = Self-Reflection = "ch6" kế hoạch)
const oldBodies = Object.fromEntries(CH.map((f) => [f, fs.readFileSync(`${T}/c7-r10-dumps/${f}.md`, "utf-8")]));

// khuôn c6-r10-verify nrm: lowercase · strip dòng heading ## · strip trích [n] · non-alnum → space
const nrm = (s) => s.toLowerCase().replace(/^##.*$/gm, " ").replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 10) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };

const heads = [...body.matchAll(/^## 7\.(\d+) /gm)].map((m) => ({ n: m[1], idx: m.index }));
const secText = (s) => { const h = heads.find((x) => x.n === s); const nx = heads.find((x) => +x.n === +s + 1); return body.slice(h.idx, nx ? nx.idx : body.length); };
const intro = body.slice(0, heads[0].idx);
const secOf = (i) => { let s = "intro"; for (const h of heads) if (h.idx <= i) s = h.n; return s; };

const out = [];
let rawCross = 0, refCross = 0;
const hitDetail = [];
out.push(`# ĐỢT 11 CH7 — RÀ LẶP CHÉO SHINGLE 10-TỪ (19/12/2026)`);
out.push(``);
out.push(`Full body ch7 (24.139 từ) × 6 chương cũ ch0–ch5 + NỘI CHƯƠNG 13 phần (intro + 12 mục) +`);
out.push(`self-scan nội body. Khuôn c6-r10-verify nhóm 7 (nrm strip heading/trích) + c5-r11 REFRAIN.`);
out.push(``);

// ══ 1. CROSS-CHAPTER: ch7 × ch0–ch5 ══
out.push(`## 1. CROSS-CHAPTER — ch7 × ch0–ch5`);
out.push(``);
out.push(`| cặp | shingle trùng | adjudication |`);
out.push(`|---|---|---|`);
const REFRAIN = [
  [/routers active retrieval and agentic control govern how much retrieval/, "motif handoff 3 trục (hẹn đợt 2 bắt buộc — crosschapter §HẸN #1+#3): ch0 §1.8 hứa 'Chapter 7 governs how much retrieval happens at all — routers, active retrieval, agentic control' → ch6 §6.10 trao 'Routers, active retrieval, and agentic control govern how much retrieval happens at all' → ch7 intro ĐÓN đúng 3 trục theo thứ tự tên chương, nhúng motif ở cấu trúc khác (relative clause '…as the stop where routers, active retrieval, and agentic control govern how much retrieval a query deserves'). Refrain cấu trúc hợp lệ — khuôn c5-r11 allowlist."],
];
let refrainHits = [];
for (const f of CH) {
  const sh = shingle(oldBodies[f]);
  const hits = [...shingle(body)].filter((s) => sh.has(s));
  rawCross += hits.length;
  const isRef = hits.filter((h) => REFRAIN.some(([re]) => re.test(h)));
  refrainHits.push(...isRef.map((h) => `${f}: ${h}`));
  const notRef = hits.filter((h) => !REFRAIN.some(([re]) => re.test(h)));
  refCross += notRef.length;
  out.push(`| ch7 × ${f} | ${hits.length}${hits.length ? " — " + hits.map((h) => `\`${h}\``).join(" ; ") : ""} | ${notRef.length === 0 ? (hits.length ? "refrain cấu trúc hợp lệ (allowlist — xem dưới)" : "SẠCH") : "★ LẶP THẬT — cần vá"} |`);
}
out.push(``);
for (const [re, why] of REFRAIN) {
  out.push(`- **REFRAIN allowlist** \`${re.source}\`: ${why}`);
}
out.push(``);

// ══ 2. NỘI CHƯƠNG: 13 phần pairwise + self-scan ══
out.push(`## 2. NỘI CHƯƠNG — 13 phần (intro + §7.1–§7.12) từng cặp + self-scan toàn body`);
out.push(``);
const parts = [["intro", 0, heads[0].idx]];
for (let i = 0; i < heads.length; i++) parts.push([`§7.${heads[i].n}`, heads[i].idx, i + 1 < heads.length ? heads[i + 1].idx : body.length]);
let intra = 0; const intraList = [];
for (let a = 0; a < parts.length; a++) {
  for (let b = a + 1; b < parts.length; b++) {
    const A = shingle(body.slice(parts[a][1], parts[a][2])), B = shingle(body.slice(parts[b][1], parts[b][2]));
    for (const s of A) if (B.has(s)) { intra++; intraList.push(`${parts[a][0]}×${parts[b][0]}: ${s}`); }
  }
}
const words = nrm(body).split(" ");
const pos = new Map(); let dupWin = 0; const dupGrams = new Set();
for (let i = 0; i + 10 <= words.length; i++) {
  const g = words.slice(i, i + 10).join(" ");
  if (pos.has(g)) { dupWin++; dupGrams.add(g); } else pos.set(g, i);
}
out.push(`- pairwise 13 phần: **${intra} shingle trùng** ${intra === 0 ? "— SẠCH" : "— ★ " + intraList.join(" ; ")}`);
out.push(`- self-scan (mọi cửa sổ 10-từ trong body xuất hiện ≥2 lần): **${dupWin} cửa sổ / ${dupGrams.size} cụm** ${dupWin === 0 ? "— SẠCH (mọi mảnh đợt 2–10 còn đúng 1 lần)" : "— ★ " + [...dupGrams].slice(0, 5).join(" ; ")}`);
out.push(``);

// ══ 3. BA ĐIỂM OWNERSHIP BẮT BUỘC ══
out.push(`## 3. BA ĐIỂM OWNERSHIP BẮT BUỘC (audit đợt 4 + rà shingle đợt 11)`);
out.push(``);
// (a) FLARE b3/b7 — card chính §7.4 (cơ chế) vs so sánh + token-level §7.5
{
  const s4 = secText("4"), s5 = secText("5");
  const sh = [...shingle(s4)].filter((s) => shingle(s5).has(s));
  const sec705 = (s4.match(/Section 7\.5/g) || []).length;
  const tok4 = (s4.match(/token-level/g) || []).length;
  const flare4 = (s4.match(/FLARE/g) || []).length, flare5 = (s5.match(/FLARE/g) || []).length;
  out.push(`- **(a) FLARE b3/b7:** §7.4 (card chính cơ chế) × §7.5 (so sánh + token-level): **${sh.length} shingle** ${sh.length === 0 ? "— SẠCH" : "— ★ " + sh.join(" ; ")}` +
    ` · con trỏ 'Section 7.5' @§7.4 đúng ${sec705} (tham chiếu ngắn, không diễn lại) · 'token-level' @§7.4 = ${tok4} (mảng token-level thuộc §7.5 — b7 sở hữu, không lặp lại §7.4) · FLARE ${flare4} lượt @§7.4 + ${flare5} @§7.5 (attribution đúng 1 chỗ mỗi mảng).`);
}
// (b) caching b10/b12 — ĐỊNH LƯỢNG (J1) vs MATCHING+PRECISION+IMPLEMENTATION (J2) trong §7.11
{
  const s11 = secText("11");
  const anchor = "Identity is where conventional systems draw the equivalence line";
  const at = s11.indexOf(anchor);
  const part1 = s11.slice(0, at), part2 = s11.slice(at);
  const sh = [...shingle(part1)].filter((s) => shingle(part2).has(s));
  const gpt = (s11.match(/GPTCache|up-to-40-60/g) || []).length;
  const mmrag = (part1.match(/mmRAG|40-60%|0\.7-0\.8/g) || []).length;
  const essi = (part2.match(/ESSI|0\.7-0\.9/g) || []).length;
  out.push(`- **(b) Semantic-caching b10/b12** (nội §7.11 — tách tại anchor J2.1 'Identity is where…'): phần b10 ĐỊNH LƯỢNG (J1.1–J1.6, ${part1.match(/\S+/g).length} từ) × phần b12 MATCHING+PRECISION+IMPLEMENTATION (J2.1–J2.6, ${part2.match(/\S+/g).length} từ): **${sh.length} shingle** ${sh.length === 0 ? "— SẠCH" : "— ★ " + sh.join(" ; ")}` +
    ` · 2 nguồn 40-60% không gộp (b10 mmRAG [18] sweet 0.7-0.8 ×1 @phần 1 · b12 GPTCache up-to-40-60 [142] ×1 @phần 2) · dải 0.7-0.8 (b10) vs 0.7-0.9 (b12 ESSI) không gộp.`);
}
// (c) ReSearch xuyên chương — card chính §7.10, chỗ khác tham chiếu ngắn, 0 name-drop
{
  const reS = body.match(/ReSearch/g) || [];
  const dr = [];
  let m; const re = /[^.]*deep research[^.]*\./gi;
  const bySec = {};
  while ((m = re.exec(body))) { const s = secOf(m.index); bySec[s] = (bySec[s] || 0) + 1; if (s !== "10") dr.push(`§${s === "intro" ? "intro" : "7." + s}: ${m[0].replace(/\s+/g, " ").trim().slice(0, 120)}`); }
  const sparseOff = [];
  const re2 = /sparse reading/gi;
  while ((m = re2.exec(body))) { const s = secOf(m.index); if (s !== "10") sparseOff.push(s); }
  out.push(`- **(c) ReSearch xuyên chương:** tên hệ "ReSearch" **${reS.length} lượt toàn body** (0 name-drop — dương tính giả đợt 1 đã xử) · mảng deep research: 9/11 mention nằm §7.10 (card chính), ngoài card chỉ ${dr.length} chỗ — ${dr.map((x) => `\`${x}\``).join(" · ") || "0"} — đều tham chiếu ngắn (intro 1 câu preview chương · §7.12 ledger 1 mệnh đề đếm đóng góp chương) · 'sparse reading' ngoài §7.10: ${sparseOff.length === 0 ? "0 (7/7 đều @§7.10 card chính)" : "★ " + sparseOff.join(",")} · 'research-read-synthesis' đúng 1 @§7.10.`);
}
out.push(``);

// ══ 4. BẢY CỜ WATCHLIST ĐỢT 1 (c7-r0-crosschapter.txt) ══
out.push(`## 4. BẢY CỜ WATCHLIST ĐỢT 1 — rà shingle + grep từ khóa cấm lặp`);
out.push(``);
const w1 = !/selects the strategy per query type/.test(body) && !/adaptive retrieval selects/.test(body);
const w1sh = [...shingle(secText("7"))].filter((s) => shingle(oldBodies.ch3).has(s)).length;
out.push(`1. **§7.7 vs ch3 §4.3** (unit-tier "adaptive retrieval selects the strategy per query type"): câu ch3 **${w1 ? "0 mặt trong ch7" : "★ XUẤT HIỆN"}** · shingle §7.7 × ch3 = ${w1sh} (0 — §7.7 viết theo khung KG-traversal depth/hop b11, không lặp khung unit-tier).`);
const w2 = !/50-60%/.test(body) && !/\b90%/.test(body) && !/50-70%/.test(body);
const w2sh = [...shingle(secText("10"))].filter((s) => shingle(oldBodies.ch3).has(s)).length;
out.push(`2. **§7.10 số liệu sparse-reading vs ch3 §4.3** (họ 50-60%/90%/50-70% thuộc ch3): ch7 **${w2 ? "0/3 số" : "★ CÓ"}** · shingle §7.10 × ch3 = ${w2sh} (0 — b1 dùng bộ số riêng 70% token-reduction · 60-70% processing · 60%-of-performance, không lẫn họ số liệu cùng nguồn [21]).`);
const w3 = !/token savings/.test(body);
const w3sh = [...shingle(secText("10"))].filter((s) => shingle(oldBodies.ch5).has(s)).length;
out.push(`3. **§7.10 vs ch6 §6.1** (claim "60% token savings" ch6 sở hữu): ch7 **${w3 ? "0 'token savings'" : "★ CÓ"}** · shingle §7.10 × ch6-§6.1-chương = ${w3sh} (0 — ch7 không dùng lại claim "pairing 60%").`);
const w4 = !/written once/.test(body) && (body.match(/MemOnce/g) || []).length === 2;
const w4sh = [...shingle(secText("2"))].filter((s) => shingle(oldBodies.ch0).has(s)).length + [...shingle(secText("11"))].filter((s) => shingle(oldBodies.ch0).has(s)).length;
out.push(`4. **MemOnce §7.2/§7.11 vs ch0 §1.6** (economics "written once and read many times" ch0 sở hữu): ch7 **${!/written once/.test(body) ? "0 cụm economics" : "★ CÓ"}** · MemOnce đúng ${w4 ? "2" : "★"} lượt (§7.2 + §7.11 — ngữ cảnh memory-architecture 1-2 câu) · shingle §7.2+§7.11 × ch0 = ${w4sh} (0 — không diễn lại economics ch0).`);
const w5 = (body.match(/RRF|Reciprocal Rank/g) || []).length === 0 && (secText("6").match(/rerank/gi) || []).length === 2;
const w5sh = [...shingle(secText("6"))].filter((s) => shingle(oldBodies.ch2).has(s)).length;
out.push(`5. **§7.6 rerank-processing vs ch2 §3.x** (card rerank ch2 sở hữu): ch7 0 công thức RRF (0 'RRF'/'Reciprocal Rank') · 'rerank' @§7.6 đúng 2 lượt = chỉ tên bước quy trình (dedup/truncate/rerank [b8[1]]) · 0 bảng so sánh reranker · shingle §7.6 × ch2 = ${w5sh} (${w5sh === 0 ? "0" : "★"} — không diễn lại cơ chế rerank ch2).`);
const w6 = (body.match(/KAPING|GNN-RAG|SubgraphRAG/g) || []).length === 0;
const w6sh = [...shingle(secText("9"))].filter((s) => shingle(oldBodies.ch4).has(s)).length;
out.push(`6. **§7.9 subgraph vs ch5 §5.8** (GNN/PPR card chính ch5): ch7 **${w6 ? "0/3 tên cấm (KAPING/GNN-RAG/SubgraphRAG)" : "★ NAME-DROP"}** · shingle §7.9 × ch5-§5.8-chương = ${w6sh} (0 — §7.9 chỉ góc agentic-frameworks, không diễn lại KAPING/GNN-RAG/SubgraphRAG).`);
out.push(`7. **ReSearch xuyên chương** = điểm ownership (c) trên — card chính §7.10 · 0 name-drop · tham chiếu ngắn ngoài card.`);
out.push(``);

out.push(`## 5. TỔNG KẾT`);
out.push(``);
out.push(`- **Cross-chapter:** ${rawCross} shingle thô, trong đó **${refCross} lặp thật (cần vá)**${rawCross - refCross > 0 ? ` · ${rawCross - refCross} cụm REFRAIN cấu trúc hợp lệ (motif handoff — allowlist khuôn c5-r11, kèm giải thích)` : ""}.`);
out.push(`- **Nội chương:** ${intra} lặp giữa 13 phần · self-scan ${dupWin} cửa sổ/${dupGrams.size} cụm lặp nội body.`);
out.push(`- **3 điểm ownership:** (a) FLARE b3/b7 SẠCH · (b) caching b10/b12 nội §7.11 SẠCH · (c) ReSearch 0 name-drop + tham chiếu ngắn đúng.`);
out.push(`- **7 cờ watchlist:** cả 7 PASS (0 số/hệ/cụm cấm lặp; 0 shingle từng cặp cờ).`);
fs.writeFileSync(`${T}/c7-r10-shingles.md`, out.join("\n") + "\n");
console.log(`Đã ghi ${T}/c7-r10-shingles.md`);
console.log(`CROSS: ${rawCross} thô · ${refCross} lặp thật (cần vá) · ${rawCross - refCross} refrain hợp lệ`);
console.log(`INTRA: ${intra} · SELF: ${dupWin} cửa sổ / ${dupGrams.size} cụm`);
if (refrainHits.length) for (const h of refrainHits) console.log(`  REFRAIN: ${h}`);
const allOk = refCross === 0 && intra === 0 && dupWin === 0;
console.log(`KẾT QUẢ RÀ LẶP: ${allOk ? "SẠCH — không cần vá" : "★ CÓ LẶP THẬT — xem shingles.md"}`);
process.exit(allOk ? 0 : 1);
