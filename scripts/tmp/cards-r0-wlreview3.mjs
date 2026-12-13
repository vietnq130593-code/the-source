// PHASE 0 REVIEW (lớp 5) — verify title bài dump + heading ch3 + duyệt anchor ứng viên
// cho các cụm mờ sẽ hoá thành anchor nguyên văn trong bản vá worklist. CHỈ ĐỌC.
import fs from "node:fs";
const TMP = "/home/z/my-project/the-source/scripts/tmp";
const { createRequire } = await import("module");
const require = createRequire("/home/z/my-project/the-source/package.json");
const { PrismaClient } = require("@prisma/client");
const envLines = fs.readFileSync("/home/z/my-project/the-source/.env", "utf-8").split(/\r?\n/);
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
const CH = { ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch3: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555" };
const body = {};
for (const [k, id] of Object.entries(CH)) {
  const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  body[k] = sec.contentMd;
}
await db.$disconnect();

// ---- 5.1 title từng bài dump ----
console.log("======== 5.1 — TITLE BÀI GỐC (A# ↔ tên bài) ========");
function loadDump(file, re) {
  const txt = fs.readFileSync(`${TMP}/${file}`, "utf-8");
  const parts = txt.split(re).slice(1);
  return parts.map((p) => {
    const m = p.match(/^(.*?)(?=\n)/);
    return { head: (m ? m[1] : "").trim(), body: p };
  });
}
const D0 = loadDump("cards-ch0-articles.txt", /===== ARTICLE \d+\/\d+ ::/);
const D1 = loadDump("cards-ch1-articles.txt", /===== ARTICLE \d+\/\d+ ::/);
const D2 = loadDump("c3-bodies.txt", /@@@@ ARTICLE: /);
const D3 = loadDump("c4-bodies.txt", /@@@@ ARTICLE: /);
for (const [tag, D] of [["ch0", D0], ["ch1", D1], ["ch2", D2], ["ch3", D3]]) {
  D.forEach((a, i) => console.log(`${tag}#A${i + 1}: ${a.head.slice(0, 95)}`));
}

// ---- 5.2 đếm nhắc tổng hợp (đúng口径 worklist) ----
console.log("\n======== 5.2 — ĐẾM NHẮC TỔNG HỢP từng bài (theo từ khoá worklist) ========");
function cnt(hay, kws) { return kws.reduce((s, kw) => s + (hay.match(new RegExp(kw, "gi")) || []).length, 0); }
console.log(`ch1#A1 HyDE/hypothetical: ${cnt(D1[0].body, ["HyDE", "hypothetical"])}`);
console.log(`ch1#A2 HyDE/hypothetical: ${cnt(D1[1].body, ["HyDE", "hypothetical"])}`);
console.log(`ch1#A3 rewrite|rewriting: ${cnt(D1[2].body, ["rewrit"])}`);
console.log(`ch1#A4 step-back/back: ${cnt(D1[3].body, ["step-back", "step back", "abstraction"])}`);
console.log(`ch1#A5 decomposition/sub-question: ${cnt(D1[4].body, ["decomposition", "sub-question", "sub-question"])}`);
console.log(`ch2#A6 ColBERT|PLAID: ${cnt(D2[5].body, ["ColBERT", "PLAID"])}`);
console.log(`ch3#A6 LongRAG|MemoRAG: ${cnt(D3[5].body, ["LongRAG", "MemoRAG"])}`);

// ---- 5.3 heading ch3 §4.4-4.9 + ch1 §2.5/§2.6 sâu ----
console.log("\n======== 5.3 — HEADING ch3 §4.x (verify khai §) ========");
for (const m of body.ch3.matchAll(/^## (4\.\d+ .+)$/gm)) console.log(m[1].slice(0, 80));
console.log("\n--- 'Context-Augmented' (hoa) trong ch3:", (body.ch3.match(/Context-Augmented/g) || []).length, "lần");
console.log("--- 'context-augmented' (thường):", (body.ch3.match(/context-augmented/g) || []).length, "lần");

// ---- 5.4 duyệt anchor ứng viên (mỗi mảnh phải duy nhất trong chương) ----
console.log("\n======== 5.4 — ANCHOR ỨNG VIÊN cho cụm mờ (kế quả: match# / §) ========");
function sectionAt(txt, off) {
  const hs = [...txt.slice(0, off).matchAll(/^## (\d+\.\d+)[^\n]*$/gm)];
  return hs.length ? hs[hs.length - 1][1] : "intro";
}
const CAND = [
  // [ch, W, mảnh anchor ứng viên]
  ["ch1", "W2", "The second move repairs a different defect"],
  ["ch2", "2a-W5", "treats the choice of where to draw evidence as an exploration problem"],
  ["ch2", "2a-W7", "score retrieval per modality and per source type"],
  ["ch2", "2b-W3", "cutting the per-query inference the generalist pays"],
  ["ch2", "2b-W2", "maxsim"],
  ["ch2", "2b-W4", "TagRAG"],
  ["ch2", "2b-W5", "schema-matching"],
  ["ch3", "3a-W1", "the paradigm's cleanest expression"],
  ["ch3", "3a-W2", "document-level embeddings"],
  ["ch3", "3a-W3", "embeds first and cuts later"],
  ["ch3", "3a-W4", "49-67%"],
  ["ch3", "3a-W5", "venue"],
  ["ch3", "3b-W3", "page-as-evidence"],
  ["ch3", "3b-W4", "lifted complex technical queries 22% over standard document retrieval"],
];
for (const [ch, w, s] of CAND) {
  const idxs = [];
  let i = body[ch].indexOf(s);
  while (i !== -1) { idxs.push(i); i = body[ch].indexOf(s, i + 1); }
  if (!idxs.length) { console.log(`${ch} ${w.padEnd(7)} "${s.slice(0, 52)}" → KHÔNG TÌM THẤY`); continue; }
  const secs = idxs.map((x) => sectionAt(body[ch], x)).join("/");
  console.log(`${ch} ${w.padEnd(7)} "${s.slice(0, 52)}" → ${idxs.length}x §${secs}`);
}

// ---- 5.5 ngữ cảnh TagRAG §3.6 + maxsim §3.7 + schema-matching §3.8 + step-back/decomposition cơ chế ----
console.log("\n======== 5.5 — NGỮ CẢNH để chọn anchor W ch2b-W4/W5, ch1 W3/W4 ========");
for (const [ch, s] of [["ch2", "TagRAG"], ["ch2", "schema-matching"]]) {
  let i = body[ch].indexOf(s);
  while (i !== -1) {
    console.log(`--- ${ch} "${s}" @${i} §${sectionAt(body[ch], i)}:`);
    console.log(body[ch].slice(Math.max(0, i - 150), i + 320).replace(/\n+/g, " ⏎ "));
    i = body[ch].indexOf(s, i + 1);
  }
}
console.log("--- ch1 'step-back' các lần trong §2.5:");
let i = body.ch1.indexOf("step-back");
while (i !== -1) {
  if (sectionAt(body.ch1, i) === "2.5") console.log(`@${i}: ${body.ch1.slice(i - 80, i + 150).replace(/\n+/g, " ⏎ ")}`);
  i = body.ch1.indexOf("step-back", i + 1);
}
console.log("--- ch1 'sub-question' lần đầu §2.6:");
i = body.ch1.indexOf("sub-question");
console.log(`@${i} §${sectionAt(body.ch1, i)}: ${body.ch1.slice(Math.max(0, i - 150), i + 250).replace(/\n+/g, " ⏎ ")}`);
