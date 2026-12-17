// ĐỢT 11 CH6 (18/12/2026) — VÁ LẶP DUY NHẤT PHÁT HIỆN BỞI SHINGLE ĐỢT 11 (bước 4).
// Khuôn cards-r7-patch (vá TriRAG ch2 §3.3 đợt Phase 7) + guard idempotent khuôn c6-r9-finalize.
// Phát hiện: shingle 10-từ pre-scan — 9 cụm trùng ch5 §5.12 (MỘT đoạn 18 từ lặp nguyên văn):
//   ch5 §5.12 (chương ĐÃ CHỐT — bất biến byte 143222, mọi đợt c6 verify khóa):
//     "It is the system examining its own reasoning, grading its own outputs, catching its
//      own failure before the user does."
//   ch6 intro (đợt 2 skeleton) lặp: "...: the system examining its own reasoning, grading its
//      own outputs, catching its own failure before the user does."
// Nguyên tắc (cards-program-plan mục 6.4 + c6-rounds-plan 6.3): mảng viết đúng 1 lần ở nơi sở
// hữu (ch5); nơi khác THAM CHIẾU NGẮN — vá bản ch6, ch5 không đụng (tiền lệ TriRAG Phase 7).
// Vá: đổi mệnh đề lặp thành tham chiếu ngắn + 0 shingle mới; giữ 2 hook verify ("handing this
// chapter a mirror" + "Chapter 1 promised self-reflection") NGUYÊN VĂN; 0 trích mới (intro 0
// trích — không đụng refs/appendix/FA_SEC); body 20.438 → 20.443 (+5, mọi băng giữ).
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql:// — DỪNG"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";
const TMP = "/home/z/my-project/scripts/tmp";

const OLD = "the system examining its own reasoning, grading its own outputs, catching its own failure before the user does.";
const NEW = "the model turns the examination inward, auditing the answer it just produced and catching its own mistakes before the user ever sees them.";

const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
const body = r.contentMd;
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;

// GUARD idempotent: đã vá rồi → thoát an toàn
if (!body.includes(OLD)) {
  if (body.includes(NEW)) { console.log("IDEMPOTENT: vá đã áp từ trước — không ghi DB, thoát"); process.exit(0); }
  console.error("★ GUARD: câu vá không tìm thấy trong body — DỪNG, soi tay"); process.exit(1);
}
// GUARD: body phải khớp dump đợt 11 (không drift từ lúc dump)
const dump = fs.readFileSync(`${TMP}/c6-r10-body-dump.md`, "utf-8");
if (body !== dump) { console.error("★ GUARD: body DB ≠ dump đợt 11 — DỪNG điều tra"); process.exit(1); }
if (body.split(OLD).length - 1 !== 1) { console.error("★ GUARD: câu lặp xuất hiện ≠ 1 lần — DỪNG"); process.exit(1); }

// BACKUP trước ghi
fs.mkdirSync(`${TMP}/c6-r10-backups`, { recursive: true });
fs.writeFileSync(`${TMP}/c6-r10-backups/body-before-patch.md`, body);

const patched = body.replace(OLD, NEW);
// POST-CHECK trước khi ghi DB
const words = wc(patched);
const checks = [];
checks.push(["từ +5 (20.438 → 20.443)", words === 20443, `${words}`]);
checks.push(["2 hook nguyên văn", patched.includes("handing this chapter a mirror") && patched.includes("Chapter 1 promised self-reflection")]);
checks.push(["câu lặp cũ ĐI KHỎI ch6", !patched.includes("examining its own reasoning")]);
checks.push(["câu mới đúng 1 lần", patched.split(NEW).length - 1 === 1]);
checks.push(["10 mục không đụng", [...patched.matchAll(/^## 6\.(\d+) /gm)].length === 10 && patched.slice(patched.indexOf("## 6.1 ")) === body.slice(body.indexOf("## 6.1 "))]);
checks.push(["0 ký tự Việt/CJK vùng vá", !/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(NEW)]);
checks.push(["0 trích trong intro (patch không đụng đánh số)", !/\[\d/.test(patched.slice(0, patched.indexOf("## 6.1 ")))]);
let bad = 0;
for (const [name, ok] of checks) { if (!ok) { bad++; console.error(`  ★ POST-CHECK FAIL: ${name}`); } else console.log(`  ✓ ${name}`); }
if (bad) { console.error("★ POST-CHECK FAIL — KHÔNG ghi DB"); process.exit(1); }

// SHINGLE post-check: 0 cụm 10-từ với ch5 + nội chương (khuôn pre-scan)
const otherIds = { ch0: "e34477c1-4c33-474f-83f1-84854b8bf911", ch1: "a558759c-d86b-44e0-88d2-3e1d21184537", ch2: "cfbc638f-4c75-4655-ac7c-aaf5c4bce555", ch3: "da3926a2-b18c-4be0-938e-ad0a3c7010e0", ch5: "39d8dddf-f073-44fd-b44a-804384e22be1" };
const nrm = (s) => s.toLowerCase().replace(/^##.*$/gm, " ").replace(/\[(\d+(?:, ?\d+)*)\]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const shingle = (t, n = 10) => { const w = nrm(t).split(" "); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" ")); return out; };
const S6 = shingle(patched);
let hitsAll = 0;
for (const [k, id] of Object.entries(otherIds)) {
  const sh = shingle((await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } })).contentMd);
  const hits = [...S6].filter((s) => sh.has(s)).length;
  if (hits) { hitsAll += hits; console.error(`  ★ shingle ${k}: ${hits} cụm còn trùng`); }
}
if (hitsAll) { console.error("★ SHINGLE POST-CHECK FAIL — KHÔNG ghi DB"); process.exit(1); }
console.log("  ✓ shingle 10-từ ch6 × ch0–ch5: 0 trùng");

// GHI DB
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } }, data: { contentMd: patched } });
const after = (await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } })).contentMd;
if (after !== patched || wc(after) !== 20443) { console.error("★ GHI DB THẤT BẠI — CHẠY restore c6-r10-restore.mjs"); process.exit(1); }
fs.writeFileSync(`${TMP}/c6-r10-body-dump.md`, after); // cập nhật snapshot đợt 11 sau vá
console.log("\n✓ VÁ LẶP ĐỢT 11 XONG: intro ch6 tham chiếu ngắn ch5 §5.12 (−18 từ lặp, +5 từ nối mới) · body 20.443 từ · ch5 nguyên vẹn");
await db.$disconnect();
