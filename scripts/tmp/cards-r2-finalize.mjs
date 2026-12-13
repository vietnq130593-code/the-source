// PHASE 2 CH1 "Query Transformation" (13/12/2026) — FINALIZE: áp 6 đoạn chèn (W1-W6) vào body
// ch1 theo anchor 1-lần, ghi DB. Khuôn cards-r1-finalize.mjs. Guard idempotent + backup sẵn
// (cards-r2-body-backup.md từ cards-r2-dump.mjs) + rollback cards-r2-restore.mjs.
// KHÔNG đụng đánh số — tái dùng nguồn sẵn trong body ch1: [3][10][13][14][22][28][32][37][39][40][41][43].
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql:// — dừng"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH1 = "a558759c-d86b-44e0-88d2-3e1d21184537";
const TMP = "/home/z/my-project/the-source/scripts/tmp";

// ── 6 đoạn chèn (W1-W6) — text nguyên văn từ cards-r2-draft.md (đối chiếu cards-r2-inserts.json) ──
const INSERTIONS = JSON.parse(fs.readFileSync(`${TMP}/cards-r2-inserts.json`, "utf-8"));

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } } });
if (!sec || !sec.contentMd) { console.error("KHÔNG TÌM THẤY body:ch1 — dừng"); process.exit(1); }
const cur = sec.contentMd;

// ── guard 1: idempotent — đã ghi Phase 2 chưa? ──
if (cur.includes("everything new happens upstream of the first retrieval step")) {
  console.log("ĐÃ GHI Phase 2 rồi (body chứa câu W1) — thoát, không ghi lại.");
  await db.$disconnect();
  process.exit(0);
}

// ── guard 2: body hiện tại == backup (không ai đụng body từ lúc dump) ──
const backup = fs.readFileSync(`${TMP}/cards-r2-body-backup.md`, "utf-8");
if (cur !== backup) { console.error("GUARD LỆCH: body DB != backup — dừng, kiểm tra tay trước khi ghi."); process.exit(1); }

// ── áp từng chèn: anchor phải đúng 1 lần ──
let nb = cur;
const log = [];
for (const ins of INSERTIONS) {
  const n = nb.split(ins.after).length - 1;
  if (n !== 1) { console.error(`ANCHOR ${ins.w} match ${n} lần (phải 1) — dừng, KHÔNG ghi.`); process.exit(1); }
  nb = nb.replace(ins.after, ins.after + " " + ins.text);
  log.push(`${ins.w} +${(ins.text.match(/\S+/g) || []).length} từ`);
}

// ── kiểm tra hợp lệ trước khi ghi ──
const secs = [...nb.matchAll(/^## 2\.(\d) /gm)].map((m) => +m[1]);
if (secs.join("") !== "123456789") throw new Error("Cấu trúc 9 mục §2.1-§2.9 sai: " + secs.join(""));
if (/\{\{|\}\}|TODO|XXX|undefined|NaN/.test(nb)) throw new Error("Body còn placeholder");
const badChars = nb.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g);
if (badChars) throw new Error("Có ký tự Việt/CJK: " + badChars.join(""));
const cites = [...nb.matchAll(/\[(\d+(?:, \d+)*)\]/g)].flatMap((m) => m[1].split(", ").map(Number));
const uniq = [...new Set(cites)];
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: "references" } });
const refNums = [...rows[0].contentMd.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
const refSet = new Set(refNums);
const dangling = uniq.filter((n) => !refSet.has(n));
const over = uniq.filter((n) => n > 96);
if (dangling.length) throw new Error("Trích treo: " + dangling.join(","));
if (over.length) throw new Error("Vượt [96]: " + over.join(","));

const wc = (s) => (s.match(/\S+/g) || []).length;
console.log(log.join(" · "));
console.log(`body ch1: ${wc(cur)} → ${wc(nb)} từ (+${wc(nb) - wc(cur)}) | trích ${cites.length} (nhóm gộp kể) | nguồn duy nhất ${uniq.length}`);
console.log(`refs: ${refNums.length} mục liên tục 1-96: ${refNums.length === 96 && refSet.size === 96 ? "ĐẠT" : "LỆCH"}`);

// ── ghi DB + xuất body sau để đối chiếu ──
await db.bookSection.update({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } }, data: { contentMd: nb } });
fs.writeFileSync(`${TMP}/cards-r2-body-after.md`, nb);
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } } });
console.log(`ĐÃ GHI DB body:ch1 = ${wc(after.contentMd)} từ (trước ${wc(cur)}). Body sau lưu cards-r2-body-after.md`);
console.log("Rollback nếu cần: node scripts/tmp/cards-r2-restore.mjs");
await db.$disconnect();
