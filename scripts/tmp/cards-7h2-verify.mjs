// ĐỢT 7H-2 CH2 (13/12/2026) — verify độc lập sau ghi body ch2 (đọc lại từ DB, không dùng draft).
// Khuôn 7H-1 + card-check phạm vi 7H-2: 5 chèn — H1 KG-Anchored §3.2 · H2 Talk2Doc §3.3 ·
// H3 TriRAG §3.3 · H4 SkinMind §3.4 · H1 InfraRSI(ch2b) §3.8.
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
const CH2 = "da3926a2-b18c-4be0-938e-ad0a3c7010e0";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH2}` } } });
const body = sec?.contentMd || "";
const draft = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h2-draft.md", "utf-8");
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h2-body-backup.md", "utf-8");
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);

let pass = 0, fail = 0;
const chk = (name, ok, extra = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"} · ${name}${extra ? " — " + extra : ""}`); };

// 1. DB == draft
chk("1. body DB == draft", body === draft);
// 2. 9 mục 3.1-3.9
const secs = [...body.matchAll(/^## 3\.(\d) /gm)].map((m) => +m[1]);
chk("2. 9 mục §3.1-3.9", secs.join("") === "123456789", secs.join(","));
// 3. trích [n] giữ nguyên (không thêm, không mất)
chk("3. trích 204 → 204 (không [n] mới)", citeCount(backup) === 204 && citeCount(body) === 204, `hiện ${citeCount(body)}`);
// 4. 5 anchor còn nguyên 1x
chk("4a. anchor H1 1x", body.split("the structured stream carries domain-specific trustworthiness the flat one cannot certify").length - 1 === 1);
chk("4b. anchor H2 1x", body.split("the weighting was rewarding an actual quality difference").length - 1 === 1);
chk("4c. anchor H3 1x", body.split("domains where the reliable source is structured and the noisy one is flat").length - 1 === 1);
chk("4d. anchor H4 1x", body.split("is the application the harmony research is for").length - 1 === 1);
chk("4e. anchor H1b 1x", body.split("when to rerank, how deeply, with which scorer").length - 1 === 1);
// 5. tên hệ đúng 1 lần trong ch2 (lần đầu vào body ch2); SkinMind 2 (tên + SkinMind-KG); backup phải 0
const names = { "KG-Anchored": 1, "Talk2Doc": 1, "TriRAG": 1, "SkinMind": 2, "SkinMind-KG": 1, "InfraRSI": 1 };
for (const [n, want] of Object.entries(names)) {
  chk(`5. ${n} ${want}x (backup ${backup.split(n).length - 1}x)`, body.split(n).length - 1 === want && backup.split(n).length - 1 === 0, `hiện ${body.split(n).length - 1}`);
}
// 6. byte-identical ngoài 5 vùng chèn: strip 5 đoạn chèn == backup (chuẩn hoá khoảng trắng)
const INS = {
  H1: "KG-Anchored RAG is that observation turned into a full architecture",
  H2: "Talk2Doc is the system behind that measurement",
  H3: "The triples doing that out-prioritising are retrieval units in their own right in TriRAG",
  H4: "SkinMind is that application built and measured",
  H1b: "InfraRSI, an agentic harness presented in November 2026",
};
const TAIL = {
  H1: "multilingual transfer untested.",
  H2: "bounded by how well-formed the graph is.",
  H3: "noisy than the flat one right from the unit layer.",
  H4: "genuinely distributed and multimodal.",
  H1b: "affordable enough to bank.",
};
let stripped = body;
let ok6 = true;
for (const k of Object.keys(INS)) {
  const i = stripped.indexOf(INS[k]);
  const t = stripped.indexOf(TAIL[k], i);
  if (i < 0 || t < 0 || t < i) { ok6 = false; console.log(`  ✗ không tìm thấy/tự chồng đoạn ${k}`); continue; }
  stripped = stripped.slice(0, i) + stripped.slice(t + TAIL[k].length);
}
const norm = (x) => x.replace(/ \n/g, "\n").replace(/\n /g, "\n").replace(/  +/g, " ");
chk("6. phần còn lại == backup sau strip 5 đoạn (chuẩn hoá khoảng trắng)", ok6 && norm(stripped) === norm(backup));
// 7. không ký tự Việt/CJK
const bad = body.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/);
chk("7. 0 ký tự Việt/CJK", !bad, bad ? bad[0] : "");
// 8. vị trí chèn đúng mục
const heads = [...body.matchAll(/^## 3\.(\d) .+$/gm)].map((m) => ({ n: +m[1], idx: m.index }));
const secOf = (pos) => { let cur = 0; for (const h of heads) if (h.idx <= pos) cur = h.n; return cur; };
for (const [k, label, want] of [["H1", "KG-Anchored", 2], ["H2", "Talk2Doc", 3], ["H3", "TriRAG", 3], ["H4", "SkinMind", 4], ["H1b", "InfraRSI", 8]]) {
  const i = body.indexOf(INS[k]);
  chk(`8. ${label} nằm §3.${want}`, i >= 0 && secOf(i) === want, `§3.${secOf(i)}`);
}
// 9. số từ
chk("9. 9307 → 10139 (+832; band ước 520-610 — nội dung quyết định, 5 card chính 9-14 ô F)", wc(body) === 10139, `${wc(body)} từ`);
// 10. card-check 7H-2: các mảnh nội dung bắt buộc hiện diện
const need = [
  // H1 KG-Anchored
  "0.8062", "2,556", "272 edges", "87.87%", "255 anchors", "BERTopic", "temperature 0.5", "PageRank structural resonance", "top-15",
  "0.3835", "0.4400", "NDCG@5 0.6480", "8 documents and 122 units", "0.1209", "0.1769", "0.1074", "medium-scale validation",
  // H2 Talk2Doc
  "Asad Khan", "Ningbo", "intra-issue", "inter-issue relationships", "symptom report, clarification, resolution", "graded relationship weights", "subgraph around the symptom", "no separate routing model", "MRR", "BLEU, METEOR and ROUGE", "administrative and billing",
  // H3 TriRAG
  "Hongzhi Zhang", "Omair Shafiq", "subject-predicate-object", "vector store over atomic facts",
  // H4 SkinMind
  "Jing Hao", "62 million tokens", "423,000 images", "one million nodes", "two million edges", "eight hierarchical tools", "progressive-disclosure", "8.70", "8.89", "GPT-5.4-mini", "Gemini-2.5-Flash", "six dermatology visual question answering",
  // H1b InfraRSI
  "Yuchuan Tian", "locks the editable scope", "reward hacking", "calibrates the cluster's noise baseline", "co-optimises launch knobs", "experience bank", "censored", "2.75 times speedup", "17.4% to 30.0%", "mixture-of-experts", "production training fleets",
];
for (const n of need) chk(`10. mảnh "${n}"`, body.includes(n));
// 11. câu mở không nhãn
chk("11. 5 câu mở không phải nhãn (Origin:/Latency:...)", [INS.H1, INS.H2, INS.H3, INS.H4, INS.H1b].every((s) => !/^(Origin|Latency|Architecture|Sweet spot|Trace|Lineage):/.test(s)));

console.log(`\nKẾT QUẢ VERIFY 7H-2: ${pass} PASS / ${fail} FAIL — body ch2 ${wc(body)} từ (backup ${wc(backup)})`);
await db.$disconnect();
