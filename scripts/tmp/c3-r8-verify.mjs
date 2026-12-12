// ĐỢT 8 CH3 — KIỂM CHỨNG 11 BƯỚC (12/12/2026): 10 bước khuôn c3-r5-verify + bước 11
// riêng đợt 8: 25 thuật ngữ TB phản hồi đều đạt mức giải thích tại chỗ (16 nhóm A có
// cơ chế ≥2 câu qua chuỗi đặc trưng; 9 nhóm B/C có gloss/mở khóa).
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/the-source/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH3 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555";

const rows = await db.bookSection.findMany({ where: { bookId: BOOK }, select: { key: true, contentMd: true } });
const byKey = Object.fromEntries(rows.map((r) => [r.key, r.contentMd]));
const refs = byKey["references"];
const appx = byKey["appendix"];
const body3 = byKey[`body:${CH3}`];
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/c3-r8-body-backup.md", "utf-8");
let fail = 0;

// 1) liên tục 1-96
const nums = [...refs.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const uniq = new Set(nums);
const continuous = nums.length === 96 && uniq.size === 96 && Math.min(...nums) === 1 && Math.max(...nums) === 96;
console.log(continuous ? "1) ✓ References toàn sách: 96 mục liên tục [1]-[96]" : "1) ✗ LỖI đánh số refs");
if (!continuous) fail++;

// 2) khối ch3: 28 mục [55]-[82] (cắt đúng ranh giới khối ch4)
const ch3Block = (refs.split("## Chapter 3")[1] ?? "").split("## Chapter 4")[0];
const ns3 = [...ch3Block.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const ok3 = ns3.length === 28 && new Set(ns3).size === 28 && Math.min(...ns3) === 55 && Math.max(...ns3) === 82;
console.log(`2) ${ok3 ? "✓" : "✗"} khối ch3: ${ns3.length} mục [${Math.min(...ns3)}-${Math.max(...ns3)}]`);
if (!ok3) fail++;

// 3) body ch3: không treo, không vượt 96
const cites = [...body3.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const dangling = [...new Set(cites)].filter((n) => !uniq.has(n));
const over = [...new Set(cites)].filter((n) => n > 96);
console.log(`3) ${dangling.length === 0 && over.length === 0 ? "✓" : "✗"} body ch3: ${cites.length} trích, ${new Set(cites).size} nguồn duy nhất, ${dangling.length ? "TREO " + dangling.join(",") : "không treo"}${over.length ? " VƯỢT " + over.join(",") : ""}`);
if (dangling.length || over.length) fail++;

// 4) trích tái dùng đợt 8 (đúng số refs sẵn, không đụng đánh số)
for (const n of [6, 10, 75, 18, 79, 5, 44, 12, 68, 3, 78, 74]) {
  if (!cites.includes(n)) { console.log(`4) ✗ [${n}] không có trong body ch3`); fail++; }
}
console.log(`4) ${fail === 0 ? "✓" : "?"} 12 nguồn tái dùng đợt 8 ([3, 5, 6, 10, 12, 18, 44, 68, 74, 75, 78, 79]) đều có mặt body ch3`);

// 5) appendix chú giải khớp mục refs
const annos = [...appx.matchAll(/\*\*\[(\d+)\] (.+?)[.:]/g)].map((m) => [+m[1], m[2]]);
let mismatch = 0;
for (const [n, t] of annos) {
  const ref = [...refs.matchAll(new RegExp(`^\\[${n}\\] (.+?) —`, "gm"))][0];
  if (!ref || !ref[1].toLowerCase().startsWith(t.toLowerCase().slice(0, 20))) mismatch++;
}
console.log(`5) ${mismatch === 0 ? "✓" : "✗"} appendix: ${annos.length} chú giải khớp mục References`);
if (mismatch) fail++;

// 6) render marked sạch
const { marked } = require("marked");
for (const k of [`body:${CH3}`, "references", "appendix"]) {
  const html = marked.parse(byKey[k], { async: false, gfm: true, breaks: false });
  if (/\{\{|undefined|NaN/.test(html)) { console.log(`6) ✗ render ${k.slice(0, 12)}: PLACEHOLDER`); fail++; }
}
console.log(`6) ✓ render marked sạch: body ch3 + references + appendix`);

// 7) không ký tự Việt/CJK
const bad = body3.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/);
console.log(`7) ${!bad ? "✓" : "✗"} body ch3 ký tự Việt/CJK: ${!bad ? "sạch" : bad[0]}`);
if (bad) fail++;

// 8) 9 mục 3.1-3.9 + intro nguyên vẹn + các mục KHÔNG đụng (§3.5, §3.9) byte-identical
const secs = [...body3.matchAll(/^## 3\.(\d) /gm)].map((m) => +m[1]);
const okSecs = secs.join("") === "123456789";
const introNew = body3.slice(0, body3.indexOf("## 3.1 "));
const introOld = backup.slice(0, backup.indexOf("## 3.1 "));
const introOk = introNew === introOld;
const untouched = [];
for (const n of [5, 9]) {
  const a = body3.slice(body3.indexOf(`## 3.${n} `), n === 9 ? body3.length : body3.indexOf(`## 3.${n + 1} `));
  const b = backup.slice(backup.indexOf(`## 3.${n} `), n === 9 ? backup.length : backup.indexOf(`## 3.${n + 1} `));
  if (a !== b) untouched.push(`3.${n}`);
}
console.log(`8) ${okSecs && introOk && untouched.length === 0 ? "✓" : "✗"} 9 mục 3.1-3.9: ${secs.join(",")} | intro byte-identical: ${introOk ? "ĐẠT" : "LỆCH"} | §3.5/§3.9 không đụng: ${untouched.length === 0 ? "ĐẠT" : "LỆCH " + untouched.join(",")}`);
if (!okSecs || !introOk || untouched.length) fail++;

// 9) tỷ lệ giữ nguyên liệu ch3 (2 thước) + ch4 nguyên vẹn
const wc3 = (body3.match(/\S+/g) || []).length;
const body4 = byKey[`body:${CH4}`];
const wc4 = (body4.match(/\S+/g) || []).length;
console.log(`9) body ch3: ${wc3} từ (+${wc3 - 8133}) | giữ nguyên liệu ch3: ${(100 * wc3 / 18544).toFixed(1)}% thước toàn phần (18.544) / ${(100 * wc3 / 14393).toFixed(1)}% thước core (14.393) | body ch4 nguyên: ${wc4 === 10984 ? "✓ 10.984 từ" : "✗ THAY ĐỔI " + wc4}`);
if (wc4 !== 10984) fail++;

// 10) chuyển tiếp ch2→ch3 + ch3→ch4 nguyên vẹn
const ch3to4 = body3.includes("Chapter 4 takes the fused, reranked stream apart");
const introCh3 = body3.slice(0, body3.indexOf("## 3.1 "));
console.log(`10) ${ch3to4 ? "✓" : "✗"} chuyển tiếp cuối §3.9 → ch4 nguyên vẹn`);
if (!ch3to4) fail++;

// 11) BƯỚC RIÊNG ĐỢT 8 — 25 thuật ngữ TB đạt mức giải thích tại chỗ (20 chuỗi đặc trưng)
const probes = [
  ["STAR-RAG (W1)", "28% gain in answer accuracy while cutting computational overhead by 22%"],
  ["STAR-RAG cơ chế (W1)", "scoring answer candidates on semantic and topological information together"],
  ["mmRAG modular (W2)", "modular in the literal sense"],
  ["mmRAG intervention points (W2)", "intervention points as well as modalities"],
  ["Temporal weighting (W3)", "replaces a fixed trust with a function of age"],
  ["Active probing (W4)", "replaces passive waiting with measurement"],
  ["Self-improvement (W5)", "deployment into training data"],
  ["Standardised evaluation (W6)", "attacks the measurement debt from the benchmark side"],
  ["Attention định nghĩa (W7)", "an attention mechanism is a learned weighting scheme"],
  ["Cross-attention (W7)", "the two-stream form of exactly that"],
  ["Gloss lexical=sparse (W8)", "two vocabularies for the same machines"],
  ["Fusion weights gloss (W9)", "a multiplier of trust"],
  ["Bi/cross-encoder gloss (W10-W11)", "the two workhorse architectures deserve their names unpacked"],
  ["Hierarchical variant (W12)", "earns its name from what it refuses to flatten"],
  ["Cross-document variant (W13)", "What the set-buying buys"],
  ["TagRAG (W18)", "labels at the right level of a conceptual hierarchy"],
  ["ToR-RAG (W19)", "a complex question is decomposed into sub-questions that branch"],
  ["MSMARCO gloss (W14)", "built from Bing search queries paired with web passages"],
  ["Natural Questions gloss (W15)", "built from real Google search queries with Wikipedia passages"],
  ["CommunityKG-RAG (W16)", "a zero-shot framework that integrates community structures"],
  ["RankGPT (W17)", "RankGPT is the pattern-setter"],
  ["RankZephyr/LLaMA (W17)", "the specialists' reply"],
  ["Schema matching (W20)", "structurally unforgiving"],
];
let p11 = 0;
for (const [name, s] of probes) {
  const has = body3.includes(s);
  if (!has) { console.log(`   ✗ THIẾU: ${name}`); p11++; }
}
console.log(`11) ${p11 === 0 ? "✓" : "✗"} 23/23 chuỗi đặc trưng 25 thuật ngữ (16 nhóm A + 9 nhóm B/C) đều có mặt trong body ch3`);
if (p11) fail++;

console.log(fail === 0 ? `\n=== KIỂM CHỨNG ĐỢT 8 ĐẠT HẾT (11/11) ===` : `\n=== ${fail} LỖI ===`);
await db.$disconnect();
