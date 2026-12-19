// ĐỢT 9 CH7 — DRAFTCHECK OFFLINE trước khi ghi DB (khuôn c7-r7-draftcheck.cjs).
// Kiểm draft c7-r8-draft.md đối chiếu: cấu trúc · band kép (per-block ±10% ước 305-324 + §7.10
// CỨNG 3.050-3.250 + body chiếu 20.300-20.580 + delta +2.284-2.484) · pool {12,16,21,24,130,137,138}
// + 0 [139]+ + [137] trước [138] · skeleton 24 câu + 10 anchor nguyên văn/thứ tự · claims-một-lần
// vùng · name-drop 0 · 衜 cụm 5 không tiêu · số vùng có nguồn b1 (FEED) · shingle head/tail/6 chương
// cũ/intro = 0 · ngôn ngữ. KHÔNG ĐỤNG DB (offline hoàn toàn — đọc c7-r8-body.md + c7-r8-b1-source.md
// + c7-r0-edited-chapters.txt).
import fs from "node:fs";
const T = "/home/z/my-project/scripts/tmp";
let PASS = 0, FAIL = 0;
const ck = (name, cond, extra = "") => { console.log(`  ${cond ? "PASS" : "★FAIL"}  ${name}${extra ? " — " + extra : ""}`); if (cond) PASS++; else FAIL++; };
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const strip = (s) => s.replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/\s+/g, " ").trim();
const citesOf = (x) => { const out = []; for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) { if (!/^[\d,\s]+$/.test(m[1].trim())) continue; for (const y of m[1].split(",")) out.push(Number(y.trim())); } return out; };
const shingle = (a, b) => { const W = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []); const wa = W(a), wbArr = W(b); const wb = new Set(); for (let i = 0; i + 10 <= wbArr.length; i++) wb.add(wbArr.slice(i, i + 10).join(" ")); const out = new Set(); for (let i = 0; i + 10 <= wa.length; i++) { const g = wa.slice(i, i + 10).join(" "); if (wb.has(g)) out.add(g); } return [...out]; };

const draft = fs.readFileSync(`${T}/c7-r8-draft.md`, "utf-8");
const curBody = fs.readFileSync(`${T}/c7-r8-body.md`, "utf-8");
const curS710 = fs.readFileSync(`${T}/c7-r8-cur-s710.md`, "utf-8").trimEnd();
const b1 = fs.readFileSync(`${T}/c7-r8-b1-source.md`, "utf-8");
const H710 = "## 7.10 Deep Research and the Cost of Reading\n";
const H711 = "## 7.11 Semantic Caching: Reuse at the Right Threshold\n";

console.log("══ 1. CẤU TRÚC DRAFT ══");
ck("draft mở đúng heading §7.10", draft.startsWith(H710));
ck("draft có đúng 1 heading (## 7.10) — không thừa ##", [...draft.matchAll(/^## /gm)].length === 1);
ck("0 heading ###", !/^###/m.test(draft));
ck("0 placeholder {{", !/\{\{/.test(draft));
ck("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(draft));
{
  const bad = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
  ck("0 ký tự Việt/CJK", !bad, bad ? bad.join("") : "");
}
const blocks = draft.slice(H710.length).trim().split(/\n\n+/).filter(Boolean);
ck("đúng 10 khối I1.1-I1.10", blocks.length === 10, `${blocks.length} khối`);

console.log("══ 2. BAND KÉP ══");
const bws = blocks.map(wc);
bws.forEach((w, i) => console.log(`     khối I1.${i + 1}: ${w} từ`));
ck("per-block trong 275-356 (±10% ước 305-324)", bws.every((w) => w >= 275 && w <= 356), bws.join("/"));
ck("per-block chặt 305-324 (mục tiêu worklist)", bws.every((w) => w >= 305 && w <= 324), bws.join("/"));
const secW = wc(draft.trim());
ck("§7.10 draft (gồm heading 9 từ) band CỨNG 3.050-3.250", secW >= 3050 && secW <= 3250, `${secW}`);
const bodyW = 17286 + secW;
ck("body chiếu sau đợt 9 trong 20.300-20.580 (band kiểm)", bodyW >= 20300 && bodyW <= 20580, `${bodyW}`);
ck("delta cụm +2.284-2.484 (tính lại từ skeleton thực 766; band kế hoạch +2.500-2.800 dựng trên ước 680-750)", secW - 766 >= 2284 && secW - 766 <= 2484, `+${secW - 766}`);

console.log("══ 3. POOL TRÍCH + 0 [139]+ + THỨ TỰ [137]→[138] ══");
const POOL = [12, 16, 21, 24, 130, 137, 138];
{
  const c = citesOf(draft);
  const u = [...new Set(c)];
  ck(`pool ⊆ {12,16,21,24,130,137,138} — ${c.length} lượt/${u.length} nguồn`, u.every((n) => POOL.includes(n)), u.sort((a, b) => a - b).join(","));
  const hi = u.filter((n) => n >= 139);
  ck("0 bracket [139]+ trong vùng", hi.length === 0, hi.join(","));
  const f137 = draft.indexOf("[137"), f138 = draft.indexOf("[138");
  ck("[137] và [138] đều có lượt trong vùng", f137 >= 0 && f138 >= 0);
  ck("first [137] trước first [138] (giữ monotonic toàn body)", f137 < f138);
  const per = {};
  for (const n of POOL) per[n] = c.filter((x) => x === n).length;
  console.log(`     lượt từng nguồn: ${Object.entries(per).map(([k, v]) => `[${k}] ${v}`).join(" · ")}`);
  ck("[130] ≥1 (first @§7.10 giữ — 2 bài chung 1 số)", per[130] >= 1);
  ck("[137] 10 lượt · [138] 7 lượt (skeleton 3+2 + thiết kế mở rộng: I1.7 orchestration đúc từ b1[4]/b1[7] + I1.10 chốt 2 lượt theo cột trích worklist)", per[137] === 10 && per[138] === 7, `[137] ${per[137]} · [138] ${per[138]}`);
}

console.log("══ 4. SKELETON 24 CÂU + 10 ANCHOR NGUYÊN VĂN + THỨ TỰ ══");
let allSents = [];
for (const p of curS710.split(/\n\n+/).map((p) => p.trim()).filter((p) => p && !/^## /.test(p))) allSents.push(...strip(p).split(/(?<=\.|\])\s+(?=[A-Z])/));
allSents = allSents.map((x) => x.trim()).filter((x) => x.length > 45);
{
  const flat = strip(draft);
  let miss = 0, ord = 0, last = -1;
  for (const s of allSents) { const at = flat.indexOf(s); if (at < 0) { miss++; console.log(`     ★ thiếu: ${s.slice(0, 80)}...`); } else if (at < last) ord++; else last = at; }
  ck(`${allSents.length}/${allSents.length} câu skeleton nguyên văn`, miss === 0, `${allSents.length - miss}/${allSents.length}`);
  ck("thứ tự skeleton giữ nguyên", ord === 0);
}
const anchors = [
  ["I1.1 culminates", "The agentic turn culminates in deep research: systems that gather, comprehend, and synthesise across open-ended, shifting domains, balancing thorough investigation against computational and time constraints."],
  ["I1.2 continuous-loop", "The underlying process is the research-read-synthesis cycle — research (identifying and accessing sources), reading (comprehending them), synthesis (integrating the insights) — a continuous loop whose navigation decides both the speed and the quality of what the system knows [24, 12]."],
  ["I1.3 four-failures", "Four failures feed the bottleneck — content over-processing that dilutes relevant evidence with irrelevant text, lack of targeted search that captures broadly and filters late, sequential processing, and contextual insensitivity to the question at hand [21, 12]."],
  ["I1.4 seventy-cut", "Token consumption falls by up to 70% while evidence quality holds or improves — less dilution, not less evidence [21]."],
  ["I1.5 supplies-depth", "Efficiency cannot be the whole discipline, and knowledge-guided retrieval supplies the depth: structured representations of retrieved information turn retrieval decisions toward semantic relationships rather than keywords alone, contextual expansion widens search when coverage requires it, and multi-hop planning builds each retrieval step on the last [12]."],
  ["I1.6 hypothesis-driven", "Planning mechanisms decide what to retrieve next from current understanding and research goals — hypothesis-driven gathering that resembles human research more than static retrieval [130]."],
  ["I1.7 role-allocation", "Multi-agent systems bring specialised expertise, parallel processing, diverse perspectives, and robustness through role allocation — at resource and coordination costs budget-constrained deployments cannot absorb; collaborative reasoning favours them on complex problems, while well-optimised single agents stay competitive across a wide range of questions at a fraction of the resources [137, 138]."],
  ["I1.8 sixty-baseline", "Under budget constraints the result is measured: single-agent systems implementing sparse reading reach up to 60% of the performance of more resource-intensive systems on retrieval-efficiency metrics — strong on focused gathering, weaker on depth reasoning than knowledge-guided approaches [21, 12]."],
  ["I1.9 road-ahead", "The road ahead: hybrid sparse and knowledge-guided retrieval, adaptive strategies per task, better knowledge graph construction, cross-modal retrieval over images, audio, and structured data, and self-improving frameworks that learn from their own outcomes [21, 12]."],
  ["I1.10 distributional", "The stakes are distributional as much as technical: sparse techniques make deep research affordable enough to democratise — smaller organisations and individual researchers acquiring capabilities that once needed substantial infrastructure [21, 12]."],
];
{
  let lastA = -1, ordA = 0, missA = 0;
  for (const [nm, s] of anchors) { const at = draft.indexOf(s); if (at < 0) { missA++; console.log(`     ★ thiếu anchor ${nm}`); } else if (at <= lastA) ordA++; else lastA = at; }
  ck("10/10 anchor nguyên văn (kèm trích đúng chỗ)", missA === 0);
  ck("thứ tự 10 anchor tăng dần (1 anchor = 1 câu/khối)", ordA === 0);
}

console.log("══ 5. CLAIMS-MỘT-LẦN VÙNG (số owned nơi khác = 0) ══");
const cl = (re, exp, name) => ck(name, (draft.match(re) || []).length === exp, `thực ${(draft.match(re) || []).length}`);
cl(/40-60%/g, 0, "'40-60%' vùng = 0 (5 claim + ledger ở mục khác)");
cl(/20-30%/g, 0, "'20-30%' vùng = 0");
cl(/up to 30%/g, 0, "'up to 30%' vùng = 0 (@§7.5)");
cl(/35%/g, 0, "'35%' vùng = 0 (@§7.1)");
cl(/3-5/g, 0, "'3-5' vùng = 0");
cl(/20-60%/g, 0, "'20-60%' vùng = 0 (ledger §7.1)");
cl(/40 to 60 percent/g, 0, "'40 to 60 percent' vùng = 0 (@§7.4)");
cl(/2-5%/g, 0, "'2-5%' vùng = 0 (@§7.4)");
cl(/\$0\.10/g, 0, "'$0.10' vùng = 0 (@§7.4)");
cl(/\$1\.00/g, 0, "'$1.00' vùng = 0 (@§7.4)");
cl(/\$200,000-\$300,000/g, 0, "'$200-300K' vùng = 0 (@§7.4)");
cl(/28%|22%/g, 0, "'28%'/'22%' vùng = 0 (STAR-RAG ch2)");
cl(/50-60%|90%|50-70%/g, 0, "'50-60%'/'90%'/'50-70%' vùng = 0 (ch3 §4.3 cấm)");
cl(/token savings/gi, 0, "'token savings' vùng = 0 (ch6 §6.1 cấm)");
cl(/95%/g, 0, "'95%' vùng = 0 (b9 §7.8)");
cl(/65%/g, 0, "'65%' vùng = 0 (b9 §7.8)");
cl(/78%/g, 0, "'78%' vùng = 0 (b9 §7.8)");
cl(/82%/g, 0, "'82%' vùng = 0 (b9 §7.8)");
cl(/40%/g, 0, "'40%' vùng = 0 (§7.1/§7.7/§7.8)");
cl(/60-70%/g, 1, "'60-70%' vùng đúng 1 (b1 sở hữu)");
cl(/up to 70%/g, 2, "'up to 70%' vùng đúng 2 (s9 cơ chế + chốt I1.10 — theo worklist I1.10)");
cl(/up to 60%/g, 2, "'up to 60%' vùng đúng 2 (s19 cơ chế + chốt I1.10 — theo worklist I1.10)");

console.log("══ 6. NAME-DROP CẤM + TÊN GIỮ MỨC ══");
{
  const banned = ["PseudoAct", "GPTCache", "ToR-RAG", "RouteLLM", "Search-R1", "DeepResearcher", "Reflexion", "LangGraph", "LangChain", "Self-RAG", "CoVe", "Adaptive-RAG", "MIRIX", "MemFolder", "HiVe-Mem", "Inner Monologue", "RAG-Fusion", "KAPING", "SubgraphRAG", "GNN-RAG", "LATS", "NavGPT", "DeepStress", "SG2", "LRPLAN", "Theory-of-Mind", "Theory of Mind", "Evolving-Infra", "Evolving Infra", "Self-Verification", "Autonomous-Agents", "Agentic-Workflows-Robotic", "SparseRead"];
  let nb = 0;
  for (const w of banned) { const re = new RegExp(w.replace(/[-\/]/g, (c) => "\\" + c).replace(/ /g, "\\s"), "g"); if ((draft.match(re) || []).length) { nb++; console.log(`     ★ ${w}: ${(draft.match(re) || []).length}`); } }
  ck(`0/${banned.length} name-drop cấm (32 đợt 8 + SparseRead)`, nb === 0);
}
for (const w of ["FLARE", "DRAGIN", "Search-o1", "IRCoT", "Self-Ask", "ReAct", "StructRAG", "Self-Route", "ReSearch", "MegaRAG", "Talk2Doc", "SkinMind", "CommunityKG", "ReCAP", "TRIO", "FRAG", "CobbleAI", "MemOnce"]) ck(`'${w}' vùng = 0 (owned/mức nơi khác)`, !draft.includes(w));
{
  const lv = (s) => (draft.match(new RegExp(s.replace(/[-]/g, "\\-").replace(/ /g, "\\s"), "g")) || []).length;
  ck("衜 'role allocation' giữ đúng 1 clause (b1[7] Theory-of-Mind — không mở rộng 50-70)", lv("role allocation") === 1, `${lv("role allocation")}`);
  ck("衜 'collaborative reasoning' giữ đúng 1 clause", lv("collaborative reasoning") === 1, `${lv("collaborative reasoning")}`);
  ck("衜 'hypothesis' giữ đúng 1 (b1[6] Inner Monologue — không mở rộng 50-70)", lv("hypothesis") === 1, `${lv("hypothesis")}`);
  ck("衜 'frameworks' giữ đúng 3 mức skeleton (evaluation + designed + self-improving — b1[5] taxonomy không mở rộng)", lv("frameworks") === 3, `${lv("frameworks")}`);
  ck("衜 'taxonomy' 0", lv("taxonomy") === 0);
  ck("衜 'embodied' 0 (b1[6] mức 0-bằng-chứng)", lv("embodied") === 0);
  ck("衜 'Theory' 0 (Theory-of-Mind không named)", lv("Theory") === 0);
  ck("衜 'Inner' 0 (Inner Monologue không named)", lv("Inner") === 0);
}

console.log("══ 7. SỐ VÙNG CÓ NGUỒN b1 (FEED — mọi số thấy nguyên văn trong bài nuôi) ══");
{
  const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
  const stripped = draft.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/## 7\.1[01][^\n]*/g, "H");
  const nums = [...new Set([...stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|×|K\b)?/g)].map((m) => (m[1] + (m[2] === "%" || m[2] === "K" ? m[2] : "")).replace(/,$/, "")))];
  const noSrc = nums.filter((x) => !norm(b1).includes(norm(x.replace(/%|K/, ""))));
  ck("mọi số dữ liệu vùng thấy nguyên văn trong b1 (lọc heading/citations)", noSrc.length === 0, `nguồn thiếu: ${noSrc.join(",") || "0"} · dò: ${nums.join(",")}`);
}

console.log("══ 8. SHINGLE 10-TỪ VÙNG MỚI = 0 (head · tail · intro · 6 chương cũ) ══");
{
  const i710 = curBody.indexOf(H710), i711 = curBody.indexOf(H711);
  const head = curBody.slice(0, i710);
  const tail = curBody.slice(i711);
  const intro = curBody.slice(0, curBody.indexOf("## 7.1 "));
  const region = draft;
  let tot = 0;
  const sh = shingle(region, head); tot += sh.length;
  ck("0 shingle ↔ head (intro+§7.1-§7.9)", sh.length === 0, sh.length ? JSON.stringify(sh.slice(0, 1)) : "");
  const sh2 = shingle(region, tail); tot += sh2.length;
  ck("0 shingle ↔ tail (§7.11-§7.12)", sh2.length === 0, sh2.length ? JSON.stringify(sh2.slice(0, 1)) : "");
  const sh3 = shingle(region, intro); tot += sh3.length;
  ck("0 shingle ↔ intro", sh3.length === 0, sh3.length ? JSON.stringify(sh3.slice(0, 1)) : "");
  const edited = fs.readFileSync(`${T}/c7-r0-edited-chapters.txt`, "utf-8");
  const marks = [...edited.matchAll(/@@@@ CH(\d+) \[order \d+\] (.+?) — body \d+ từ/g)].map((m) => ({ ch: +m[1], idx: m.index }));
  for (let i = 0; i < marks.length; i++) {
    const txt = edited.slice(marks[i].idx, i + 1 < marks.length ? marks[i + 1].idx : edited.length);
    const shx = shingle(region, txt); tot += shx.length;
    ck(`0 shingle ↔ ch${marks[i].ch} (chương cũ)`, shx.length === 0, shx.length ? JSON.stringify(shx.slice(0, 1)) : "");
  }
  ck("TỔNG 0 shingle vùng mới ↔ mọi phần giữ nguyên", tot === 0);
}

console.log("══ 9. GIỮ MỨC TÊN THUỘC §7.10 (chỉ được giữ/tăng, không mất) ══");
{
  const lv = (s) => (draft.match(new RegExp(s.replace(/[-]/g, "\\-").replace(/ /g, "\\s"), "g")) || []).length;
  ck("'research-read-synthesis' ≥1 (card chính §7.10)", lv("research-read-synthesis") >= 1, `${lv("research-read-synthesis")}`);
  ck("'sparse reading' ≥2 (skeleton giữ)", (draft.match(/[Ss]parse reading/g) || []).length >= 2, `${(draft.match(/[Ss]parse reading/g) || []).length}`);
  ck("'over-reading' ≥1", lv("over-reading") >= 1);
  ck("'single-agent' ≥3", lv("single-agent") >= 3, `${lv("single-agent")}`);
  ck("'multi-agent'/'Multi-agent' ≥3", (draft.match(/[Mm]ulti-agent/g) || []).length >= 3, `${(draft.match(/[Mm]ulti-agent/g) || []).length}`);
  ck("'knowledge-guided' ≥4", lv("knowledge-guided") >= 4, `${lv("knowledge-guided")}`);
  ck("'web-facing' ≥1", lv("web-facing") >= 1);
  ck("'democratise' ≥1", lv("democratise") >= 1);
  ck("'deep research'/'Deep Research' ≥3 (chủ đề trục)", (draft.match(/[Dd]eep [Rr]esearch/g) || []).length >= 3, `${(draft.match(/[Dd]eep [Rr]esearch/g) || []).length}`);
}

const total = `════ DRAFTCHECK ĐỢT 9: ${PASS} PASS / ${FAIL} FAIL ════`;
console.log(total);
process.exit(FAIL ? 1 : 0);
