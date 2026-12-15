// ĐỢT 10 CH5 (15/12/2026) — PRE-CHECK DRAFT c5-r10-draft.md TRƯỚC KHI GHI DB.
// CHỈ ĐỌC body DB + draft file. Kiểm: cấu trúc heading · band từ 2 mục · pool trích ·
// cấm ([108] chỉ trong §5.11 · không [97]+ mới · N-cấm · 28/42/35% · 34%· '3 pipeline') ·
// shingle 8-từ draft vs head (ch5 trước §5.11) + ch0–ch4 · số ngoài nguyên liệu.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const { PrismaClient } = require("@prisma/client");
const fs = require("node:fs");
const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql:// — dừng"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";
const T = "/home/z/my-project/scripts/tmp";
let bad = 0;
const chk = (name, cond, detail = "") => { console.log(`  ${cond ? "OK  " : "BAD "} ${name}${detail ? " — " + detail : ""}`); if (!cond) bad++; };

const draft = fs.readFileSync(`${T}/c5-r10-draft.md`, "utf-8");
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;

// 1. cấu trúc
const headsD = [...draft.matchAll(/^## (5\.\d+) .+$/gm)].map((m) => m[1]);
chk("draft đúng 2 heading 5.11 + 5.12", headsD.join(",") === "5.11,5.12", headsD.join(","));
chk("0 heading ###", !/^###/m.test(draft));
chk("0 placeholder", !/\{\{/.test(draft));
chk("0 TODO/XXX/undefined/NaN", !/TODO|XXX|undefined|NaN/.test(draft));
const badChars = draft.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
chk("0 ký tự Việt/CJK", !badChars, badChars ? badChars.join("") : "");
chk("0 '28%'/'42%'/'35%' + 34% == 0 trong draft", !/\b28%|\b42%|\b35%|34%/.test(draft));

// 2. band từ
const di11 = draft.indexOf("## 5.11 "), di12 = draft.indexOf("## 5.12 ");
const d11 = draft.slice(di11, di12).trimEnd();
const d12 = draft.slice(di12).trimEnd();
const w11 = wc(d11), w12 = wc(d12);
console.log(`\nband: §5.11 ${w11} (đích 3.400–3.600) · §5.12 ${w12} (đích 500–700) · delta = +${w11 + w12 - 706 - 416} (band cụm F +2.500–2.900, dung sai ±100)`);
chk("§5.11 trong 3.400–3.600", w11 >= 3400 && w11 <= 3600, `${w11}`);
chk("§5.12 trong 500–700", w12 >= 500 && w12 <= 700, `${w12}`);
const delta = w11 + w12 - 706 - 416;
chk("delta cụm F trong 2.400–3.000", delta >= 2400 && delta <= 3000, `+${delta}`);

// 3. pool trích
const pool11 = new Set([2, 12, 13, 15, 28, 43, 92, 108]); // b3 đã map key-map bảng B (b3[1]/[2]→13 · [3]→2 · [4]→108 · [5]→12 · [6]→28 · [7]→92 · [8]→43 · [10]→15)
const pool12 = new Set([2]); // §5.12: tổng hợp + b3[3]→[2] cho mầm self-correcting
const c11 = [...d11.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const c12 = [...d12.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const off11 = [...new Set(c11)].filter((n) => !pool11.has(n));
const off12 = [...new Set(c12)].filter((n) => !pool12.has(n));
chk(`§5.11 pool sạch (${c11.length} lượt/${new Set(c11).size} nguồn)`, off11.length === 0, off11.join(","));
chk(`§5.12 pool sạch (${c12.length} lượt/${new Set(c12).size} nguồn)`, off12.length === 0, off12.join(","));
chk("[108] có mặt trong §5.11 (first-appearance giữ)", c11.includes(108));
chk("§5.12 KHÔNG trích [108]", !c12.includes(108));
const over97 = [...new Set([...c11, ...c12])].filter((n) => n > 108);
chk("0 nguồn mới > [108]", over97.length === 0, over97.join(","));
const per11 = {}; for (const n of c11) per11[n] = (per11[n] || 0) + 1;
console.log("  đếm §5.11:", Object.entries(per11).map(([k, v]) => `[${k}]:${v}`).join(" "));

// 4. N-cấm name-drop trong draft
for (const b of ["RAG-Star", "O1Replicant", "KARP", "GRAG", "HiVe-Mem", "RAG-Fus", "TagRAG", "SimGRAG", "MemFolder"]) {
  if (new RegExp(`\\b${b}\\b`).test(draft)) { chk(`N-cấm "${b}"`, false); } else console.log(`  OK   N-cấm "${b}" 0 match`);
}
chk("0 '3 pipeline'", !/3 pipeline/.test(draft));

// 5. DB: head (body trước §5.11) + ch0–ch4 để check shingle
const bodyRow = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
const cur = bodyRow.contentMd;
const i11 = cur.indexOf("## 5.11 ");
const head = cur.slice(0, i11);
chk("DB body hiện 18.088 từ (post-đợt-9)", wc(cur) === 18088, `${wc(cur)}`);
const otherBodies = await db.bookSection.findMany({ where: { bookId: BOOK, key: { startsWith: "body:" } } });

// 6. shingle 8-từ: draft vs head + ch0–ch4 (strip dòng heading "##" — heading là cấu trúc cố định từ đợt 2, không phải prose mới)
const nrm = (s) => s.toLowerCase().replace(/^##.*$/gm, " ").replace(/\[\d+(?:, ?\d+)*\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 8) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S = shingle(draft);
let hits = 0; const hitList = [];
const shHead = shingle(head);
for (const s of S) if (shHead.has(s)) { hits++; hitList.push(s + " @ ch5-head"); }
for (const ob of otherBodies) {
  if (ob.key === `body:${CH5}`) continue;
  const sh = shingle(ob.contentMd);
  for (const s of S) if (sh.has(s)) { hits++; hitList.push(s + " @ " + ob.key); }
}
chk("0 shingle 8-từ trùng ch5-head + ch0–ch4", hits === 0, hitList.slice(0, 5).join(" ; "));

// 7. shingle draft tự trùng trong chính nó (§5.11 vs §5.12)
const S11 = shingle(d11), S12 = shingle(d12);
let selfHits = 0; const selfList = [];
for (const s of S12) if (S11.has(s)) { selfHits++; selfList.push(s); }
chk("0 shingle 8-từ trùng giữa §5.11 và §5.12 trong draft", selfHits === 0, selfList.slice(0, 3).join(" ; "));

// 8. số ngoài nguyên liệu (draft strip trích + § refs)
const norm = (x) => x.replace(/–/g, "-").replace(/(\d),(\d{3})/g, "$1$2");
const SRCn = norm(fs.readFileSync(`${T}/c5-r0-bodies.txt`, "utf-8"));
const stripped = draft.replace(/\[\d+(?:,\s*\d+)*\]/g, "§").replace(/§\s?5\.\d+((\s?[–-]\s?)?(§\s?5\.\d+)|,\s§\s?5\.\d+)*/g, "§");
const seen = new Set();
for (const m of stripped.matchAll(/(\d[\d,]*(?:\.\d+)?)(%|K\b)?/g)) {
  const raw = (m[1].replace(/,$/, "")).replace(/%/g, "") + (m[2] === "%" || m[2] === "K" ? m[2] : "");
  if (/^5\.\d+$/.test(raw)) continue;
  seen.add(norm(raw.replace(/%|K/, "")));
}
const unseen = [...seen].filter((n) => n && !SRCn.includes(n));
chk("0 con số ngoài nguyên liệu (draft)", unseen.length === 0, unseen.join(" | "));

// 9. hồi quy câu nền (probe) bắt buộc trong draft
const probes = [
  ["mở §5.11", "Every system in this chapter assumes the graph is worth reading"],
  ["mở §5.11b", "this closing section is about how often it is not"],
  ["F1.1 numbers", "The numbers are ordinary and damning: entity recognition holds 85–90% on well-structured documents, drops to 60–75% on complex domain texts [2]; relation extraction holds 70–80% on standard benchmarks and falls further on implicit or commonsense relationships [108]; integration without reconciliation lets contradictory facts settle in permanently [2]"],
  ["F1.1 trông lành", "precisely the kind of wrong a RAG system retrieves and amplifies [13]"],
  ["F1.2 mở", "Retrieval then launders the errors: embedding-based retrieval cannot distinguish correct from incorrect content"],
  ["F1.2 gap", "low-confidence inferences entering the store with the authority of verified knowledge [43]"],
  ["F1.2 thời gian", "retrieved for present-day queries as if time had not passed [28]"],
  ["F1.3 mở", "Temporal-causal consistency is the structural mitigation: temporal knowledge graphs anchor entities and events in timeframes and intervals"],
  ["F1.3 machinery", "The machinery is concrete: entity recognition extended to temporal expressions, relation extraction marking temporal and causal relations explicitly, retrieval constrained by time as well as similarity, conflict resolution arbitrated by temporal proximity, causal structure and source credibility [28]"],
  ["F1.3 cost", "the temporal dimension raises construction and query computation"],
  ["F1.4 mở", "Hybrid verification scales the oversight back in: multi-tiered layers cross-reference extractions against trusted and human-verified sources before anything joins the graph [13]"],
  ["F1.4 multimodal", "a description contradicting its own experiment's visuals gets flagged [15]"],
  ["F1.4 confidence-aware", "Confidence-aware retrieval changes use rather than construction"],
  ["F1.4 feedback", "Feedback loops route verification outcomes back into better extraction models [13]"],
  ["F1.5 mở", "The mitigation bills are the honest part: verification increases construction time by 300–500% over purely automated pipelines [13]"],
  ["F1.5 trap", "reinforcing exactly the biases the base already contains [12]"],
  ["F1.5 scale", "It scales badly with graph size [43]"],
  ["F1.6 mở", "Where the field goes from here is the loop the chapter ends on: self-correcting systems where the LLM notices inconsistencies during generation and triggers verification and graph updates [2]"],
  ["F1.6 residue", "human-AI collaboration assigning people the high-impact, high-uncertainty residue [108]"],
  ["F1.6 apps", "healthcare decision support, scientific literature analysis and financial monitoring [92]"],
  ["§5.12 mở", "The chapter's ledger closes on structure itself"],
  ["§5.12 hứa ch6", "self-reflection, the intervention Chapter 1 promised as the book's next stop"],
  ["§5.12 kết", "The graph taught the system what it knows; reflection is what teaches it what it does not"],
  ["§5.12 self-correcting [2]", "catches the graph contradicting itself during generation and triggers its own repair [2]"],
  ["§5.12 audit line", "What §5.11 added was the audit line: every structure built automatically carries a hidden error budget"],
];
let pOK = 0;
for (const [n, s] of probes) { if (draft.includes(s)) pOK++; else console.log(`    ★ thiếu probe: ${n} — "${s.slice(0, 60)}..."`); }
chk(`probe hồi quy ${probes.length}/${probes.length}`, pOK === probes.length, `${pOK}`);

// 10. đếm từ từng khối F (6 khối = 6 đoạn §5.11)
const paras = d11.split(/\n\n+/).filter((p) => p.trim() && !p.startsWith("## "));
console.log(`\n§5.11 gồm ${paras.length} đoạn:`);
paras.forEach((p, i) => console.log(`  F1.${i + 1} — ${wc(p)} từ`));

console.log(`\n════ PRE-CHECK: ${bad === 0 ? "ĐẠT — sẵn sàng finalize" : bad + " LỖI — phải sửa trước khi ghi DB"} ════`);
await db.$disconnect();
process.exit(bad ? 1 : 0);
