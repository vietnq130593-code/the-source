// ĐỢT 2 CH8 "Measuring RAG — RAGAS, Golden Sets & LLM-as-Judge" (21/12/2026) — BODY 7 MỤC §8.1-§8.7 + INTRO.
// Khuôn c7-r1-finalize.mjs (ch7 đợt 2) + c7-r8-sql-db.mjs (SQL-qua-MGMT-API — project restrict 402).
// Nội dung: hợp nhất 6 bài → body 7 mục viết THEO card (69 ô F baseline + 18 phụ hệ tầng đoạn) + intro ~260
// đón đúng 3 nhạc hứa §7.12 theo thứ tự golden sets → judges → regression.
// Trích: tái dùng [1]-[143] giữ số thật (16 nguồn: 3,5,8,12,13,15,17,18,28,37,44,61,65,79,86,125);
// nguồn mới đánh tạm {{ch8-1..12}} (đợt 3 map [144]+ MỘT lần theo first-appearance).
// KHÔNG đụng References/Appendix (đợt 3). Guard idempotent + backup + verify md5 sau ghi (0 đọc lớn — egress).
// body:ch8 CHƯA TỒN TẠI (đo đợt 1: 0 từ) → INSERT; rollback = deleteSection.
import { makeDb } from "./c8-sql-db.mjs";
import crypto from "node:crypto";
import fs from "node:fs";

const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const db = makeDb(env);
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH8 = "8ebe17e3-843d-40f1-8103-d0a15a8a2774";
const T = "/home/z/my-project/scripts/tmp";

const draft = fs.readFileSync(`${T}/c8-r1-draft.md`, "utf-8");
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
const md5 = (s) => crypto.createHash("md5").update(s, "utf-8").digest("hex");
const citesOf = (x) => {
  const out = [];
  for (const m of x.matchAll(/\[([^\]\n]+)\]/g)) {
    if (!/^[\d,\s{},\-a-z0-9ch8]+$/.test(m[1])) continue;
    const g = m[1].replace(/\{\{ch8-\d+\}\}/g, "").trim();
    if (!g || !/^[\d,\s]+$/.test(g)) continue;
    for (const t of g.split(",")) { const n = Number(t.trim()); if (n) out.push(n); }
  }
  return out;
};
const phOf = (x) => [...x.matchAll(/\{\{ch8-(\d+)\}\}/g)].map((m) => +m[1]);

// ── 1. Guard cục bộ draft ──
const H = [...draft.matchAll(/^## 8\.(\d+) (.+)$/gm)];
if (H.map((m) => +m[1]).join(",") !== "1,2,3,4,5,6,7") throw new Error("7 mục §8.1-§8.7 sai: " + H.map((m) => m[1]).join(","));
if (/^###/m.test(draft)) throw new Error("Có heading ### — body sách 0 heading ###");
if (/TODO|XXX|undefined|NaN/.test(draft)) throw new Error("Draft còn TODO/XXX/undefined/NaN");
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Ký tự Việt/CJK: " + badChars.join(""));
const braces = [...draft.matchAll(/\{\{([^}]*)\}\}/g)].map((m) => m[1]);
const badPh = braces.filter((b) => !/^ch8-\d+$/.test(b));
if (badPh.length) throw new Error("Placeholder lạ (đợt 3 mới map [144]+): " + JSON.stringify(badPh));
const phNums = phOf(draft);
const phSet = [...new Set(phNums)];
const NPH = 12;
if (Math.max(...phSet) !== NPH || Math.min(...phSet) !== 1 || phSet.length !== NPH)
  throw new Error(`{{ch8-n}} phải đủ 1..${NPH}: ` + phSet.join(","));
const firstSeen = [];
for (const n of phNums) if (!firstSeen.includes(n)) firstSeen.push(n);
if (firstSeen.join(",") !== Array.from({ length: NPH }, (_, i) => i + 1).join(","))
  throw new Error("First-appearance sai thứ tự: " + firstSeen.join(","));
const words = wc(draft);
if (words < 2900 || words > 3500) throw new Error(`Tổng ${words} từ ngoài band đợt 2 (2.900-3.500)`);
// trích tái dùng: không vượt [143]
const uniq = [...new Set(citesOf(draft))];
if (Math.max(...uniq) > 143) throw new Error("Vượt [143] — cấm đợt 2: " + uniq.filter((n) => n > 143).join(","));
// pool từng mục (own/định trước theo worklist đợt 1)
const secBounds = [];
secBounds.push(["intro", 0, H[0].index]);
for (let i = 0; i < H.length; i++) secBounds.push(["8." + H[i][1], H[i].index, i + 1 < H.length ? H[i + 1].index : draft.length]);
const POOLS = {
  intro: { reuse: [], ph: [] },
  "8.1": { reuse: [5, 8, 15, 28, 65], ph: [1, 2, 3, 4] },
  "8.2": { reuse: [8, 12, 13, 18, 44, 61, 79], ph: [5] },
  "8.3": { reuse: [3, 8], ph: [] },
  "8.4": { reuse: [], ph: [6, 7, 8, 9, 10] },
  "8.5": { reuse: [3, 5, 12, 13, 17, 18], ph: [] },
  "8.6": { reuse: [37, 61, 86, 125], ph: [7, 10, 11, 12] },
  "8.7": { reuse: [], ph: [] },
};
console.log(`draft: ${words} từ | trích tái dùng ${citesOf(draft).length} lượt / ${uniq.length} nguồn | placeholder ${phNums.length} lượt / ${NPH} nguồn`);
for (const [name, a, b] of secBounds) {
  const sec = draft.slice(a, b);
  const u = [...new Set(citesOf(sec))];
  const p = [...new Set(phOf(sec))];
  const offU = u.filter((n) => !POOLS[name].reuse.includes(n));
  const offP = p.filter((n) => !POOLS[name].ph.includes(n));
  if (offU.length || offP.length) throw new Error(`${name} trích ngoài pool (reuse ${offU.join(",") || "-"} · ph ${offP.join(",") || "-"})`);
  console.log(`  ${name}: ${wc(sec)} từ · reuse [${u.join(",") || "-"}] · {{ch8-${p.join("/") || "-"}}}`);
}
// claims-một-lần + mức nguồn (khuôn c7-r9 claims check)
const once = (re, exp, name) => { const got = (draft.match(re) || []).length; if (got !== exp) throw new Error(`Claims ${name}: ${got} ≠ ${exp}`); };
once(/RAGAS/g, 1, "RAGAS (1 lượt đề danh §8.2)");
once(/\bARES\b/g, 1, "ARES (1 lượt)");
once(/TruLens/g, 1, "TruLens (1 lượt)");
once(/143,209/g, 1, "143,209 (§8.1 đúng 1 lần)");
once(/125 configurations/g, 1, "125 configurations (§8.1)");
once(/0\.1-0\.2/g, 1, "PSI 0.1-0.2 (§8.6 đúng 1 lần)");
once(/80 examples/g, 1, "80 examples (§8.3 đúng 1 lần)");
once(/hundreds or thousands/g, 1, "hundreds or thousands (§8.3 — b4+b6 chung, đặt 1 lần)");
once(/Beyond the golden set/gi, 1, "chuyển tiếp Beyond the Golden Set @§8.4");
once(/Privilege separation/g, 1, "privilege separation @§8.4");
once(/Population Stability Index/g, 1, "PSI full name @§8.6");
once(/predictor-corrector/g, 1, "predictor-corrector @§8.3");
once(/markedly different/g, 1, "markedly different (narrative agreement §8.5)");
for (const [re, name] of [[/position bias/gi, "position bias (0 bằng chứng)"], [/verbosity/gi, "verbosity bias (0)"], [/self-preference/gi, "self-preference (0)"], [/pairwise/gi, "pairwise (0)"], [/Krippendorff|Cohen's kappa|inter-rater/gi, "agreement statistics (0)"]]) once(re, 0, name);
const banned = ["Self-RAG", "CoVe", "FLARE", "DRAGIN", "GPTCache", "StructRAG", "Reflexion", "ReSearch", "MemFolder", "MemOnce", "MIRIX", "Talk2Doc", "SkinMind", "CommunityKG", "mKG-RAG", "KAPING", "Simple-Is-Effective", "ToG-2.0", "TruthfulRAG", "mmRAG system", "\bRouteLLM\b"];
let nb = 0;
for (const wname of banned) { const re = new RegExp(wname.replace(/[-/]/g, (c) => "\\" + c).replace(/\s/g, "\\s"), "g"); if ((draft.match(re) || []).length) { nb++; console.log("  ★ name-drop cấm: " + wname); } }
if (nb) throw new Error(`${nb} name-drop cấm trong draft`);
// mmRAG: chỉ được nhắc TÊN benchmark dataset 1 lần @§8.5 (tái dùng [18]) — không phải hệ
once(/mmRAG/g, 1, "mmRAG (tên benchmark dataset §8.5 — tái dùng [18])");
// transition duties
once(/Section 8\.1/g, 1, "tham chiếu ngắn golden-set 3 ngã §8.3→§8.1");
once(/Section 8\.4/g, 2, "tham chiếu hybrid §8.2→§8.4 + §8.5→§8.4");
const s82 = draft.slice(secBounds[2][1], secBounds[2][2]);
if (!/Section 8\.4 owns that taxonomy/.test(s82)) throw new Error("§8.2 thiếu câu hybrid tham chiếu §8.4");
const s85 = draft.slice(secBounds[5][1], secBounds[5][2]);
if (!/division of labor Section 8\.4 established/.test(s85)) throw new Error("§8.5 thiếu câu hybrid tham chiếu §8.4");
const intro = draft.slice(0, H[0].index);
for (const beat of ["golden sets and their costs", "judges and their biases", "regression run as a habit rather than an event"]) {
  if (!intro.includes(beat)) throw new Error("Intro thiếu nhạc hứa §7.12: " + beat);
}
const iBeat1 = intro.indexOf("golden sets and their costs"), iBeat2 = intro.indexOf("judges and their biases"), iBeat3 = intro.indexOf("regression run as a habit");
if (!(iBeat1 >= 0 && iBeat1 < iBeat2 && iBeat2 < iBeat3)) throw new Error("Intro: 3 nhạc hứa sai thứ tự golden→judges→regression");
console.log("claims-một-lần + ownership + intro 3 nhạc đúng thứ tự: OK");

// ── 2. Snapshot cục bộ: refs đối chiếu + dangling ──
const snap = JSON.parse(fs.readFileSync("/home/z/my-project/db/book-snapshot.json", "utf-8"));
const refsSnap = snap.sections.find((r) => r.key === "references").contentMd;
const refNums = [...refsSnap.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
if (refNums.length !== 143) throw new Error("Snapshot refs kỳ vọng 143 mục — thực " + refNums.length);
const dangling = uniq.filter((n) => !new Set(refNums).has(n));
if (dangling.length) throw new Error("Trích treo (không có trong refs): " + dangling.join(","));
console.log(`refs snapshot: 143 mục · trích treo: không · 16 nguồn tái dùng hợp lệ`);
// snapshot khớp chương
const ch8row = snap.chapters.find((c) => c.id === CH8);
if (!ch8row || ch8row.order !== 8 || !/Measuring RAG/i.test(ch8row.title)) throw new Error("Chapter ch8 trong snapshot sai (order/title)");
console.log(`chapter #${ch8row.order} "${ch8row.title}" — khớp`);

// ── 3. DB probe (mgmt-API, egress ~100B): md5 references (byte-verify snapshot) + tồn tại body:ch8? ──
const probes = await db.hashRows(BOOK, ["references", `body:${CH8}`]);
const pRef = probes.find((r) => r.key === "references");
const pBody = probes.find((r) => r.key === `body:${CH8}`);
if (!pRef) throw new Error("Section references không tồn tại trong DB");
if (pRef.md5 !== md5(refsSnap)) throw new Error(`References DB drift! md5 DB ${pRef.md5} ≠ md5 snapshot ${md5(refsSnap)} (len ${pRef.len} vs ${refsSnap.length}) — snapshot hết hạn, dừng điều tra`);
console.log(`probe md5 references: khớp snapshot byte-identical (${pRef.len} chars) — snapshot còn hiện hành`);

// ── 4. Guard idempotent ──
if (pBody && pBody.md5 === md5(draft)) {
  console.log(`ĐÃ GHI đợt 2 rồi (body:ch8 md5 khớp draft, ${pBody.len} chars) — thoát idempotent, không ghi lại`);
  await db.$disconnect();
  process.exit(0);
}
if (pBody && pBody.len > 0) throw new Error(`body:ch8 ĐÃ TỒN TẠI ${pBody.len} chars nhưng KHÔNG khớp draft — điều tra thủ công trước khi ghi`);
console.log(`body:ch8: chưa tồn tại (đúng kỳ vọng đợt 1: 0 từ) — tiến hành INSERT`);

// ── 5. Backup đường rollback ──
fs.writeFileSync(`${T}/c8-r1-body-backup.md`, "");
fs.writeFileSync(`${T}/c8-r1-rollback.md`, `# Đường rollback đợt 2 ch8 (21/12/2026)\n\nbody:${CH8} là section MỚI (trước đợt 2 không tồn tại).\nRollback = XOÁ section (khôi phục trạng thái 0 từ):\n\n\`\`\`\nbun -e 'import{makeDb}from"/home/z/my-project/scripts/tmp/c8-sql-db.mjs";import fs from"node:fs";const e={};for(const l of fs.readFileSync("/home/z/my-project/.env","utf-8").split(/\\r?\\n/)){if(!l.includes("=")||l.trim().startsWith("#"))continue;const i=l.indexOf("=");let k=l.slice(0,i).trim(),v=l.slice(i+1).trim();if((v.startsWith(String.fromCharCode(34))&&v.endsWith(String.fromCharCode(34)))||(v.startsWith("'")&&v.endsWith("'")))v=v.slice(1,-1);e[k]=v;}const db=makeDb(e);const n=await db.deleteSection("a80a893f-bb71-49fa-8343-dc973a5d2a35","body:${CH8}");console.log("đã xoá",n,"dòng");'\n\`\`\`\n`);
console.log("backup → c8-r1-body-backup.md (rỗng — trạng thái gốc) + c8-r1-rollback.md (đường xoá)");

// ── 6. Ghi DB: INSERT body:ch8 (chỉ section này) ──
const newId = crypto.randomUUID();
const ins = await db.insertSection({ bookId: BOOK, key: `body:${CH8}`, contentMd: draft, id: newId });
if (ins.md5 !== md5(draft)) throw new Error(`INSERT trả md5 lệch: ${ins.md5} ≠ ${md5(draft)} — dữ liệu về DB bị biến dạng?`);
console.log(`body:ch8 → ĐÃ GHI đợt 2 (INSERT id ${newId.slice(0, 8)}… · md5 sau ghi khớp draft: ${ins.md5})`);

// ── 7. Verify sau ghi (probe nhỏ — không đọc lại content) ──
const after = await db.hashRows(BOOK, ["references", `body:${CH8}`]);
const aBody = after.find((r) => r.key === `body:${CH8}`);
const aRef = after.find((r) => r.key === "references");
if (!aBody || aBody.md5 !== md5(draft)) throw new Error("SAU GHI md5 body:ch8 LỆCH draft — cần rollback + điều tra");
if (aRef.md5 !== pRef.md5) throw new Error("References bị đụng trong phiên ghi — DỪNG, điều tra ngay");
console.log(`SAU GHI: body:ch8 ${aBody.len} chars (md5 byte-khớp draft) · references nguyên vẹn ${aRef.len} chars (không đổi)`);
console.log(`egress đợt: 3 probe md5 (~100B mỗi probe) + 1 INSERT (~${(draft.length / 1024).toFixed(1)}KB nội dung draft — chi phí ghi bắt buộc)`);
console.log("OK — chạy c8-r1-verify.mjs để verify đầy đủ (38 khối baseline + ownership + shingle §8.4↔§8.5)");
await db.$disconnect();
