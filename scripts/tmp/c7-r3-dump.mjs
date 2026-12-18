// ĐỢT 4 CH7 (18/12/2026) — DUMP BODY:CH7 HIỆN TẠI (post-đợt-3, đã map [126]-[143]).
// CHỈ ĐỌC — input cho rà biên tập viên toàn văn (khuôn c6-r3-dump.mjs).
// Kết quả: c7-r3-body.md (body §7.1-§7.12 + intro) + console số từ/lượt trích từng mục.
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
if (!sec) throw new Error("không tìm thấy section body:ch7");
const body = sec.contentMd;
fs.writeFileSync("/home/z/my-project/scripts/tmp/c7-r3-body.md", body);

const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const total = wc(body);
console.log(`body:ch7 hiện tại: ${total} từ (kỳ vọng 6.421 — sai số 0) · ${body.length} chars`);

// số từ + trích từng mục §7.x
const heads = [...body.matchAll(/^## (7\.\d+.*?)$/gm)];
for (let i = 0; i < heads.length; i++) {
  const from = heads[i].index, to = i + 1 < heads.length ? heads[i + 1].index : body.length;
  const chunk = body.slice(from, to);
  const cites = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  console.log(`  ${heads[i][1].slice(0, 62).padEnd(64)} ${String(wc(chunk)).padStart(5)} từ · ${cites.length} trích`);
}
// intro (trước §7.1)
const firstH = body.search(/^## 7\.1/m);
if (firstH > 0) console.log(`  ${( "(intro trước §7.1)" ).padEnd(64)} ${String(wc(body.slice(0, firstH))).padStart(5)} từ`);

const ph = (body.match(/\{\{ch7-\d+\}\}/g) || []).length;
console.log(`placeholder còn lại: ${ph} (kỳ vọng 0 sau đợt 3)`);

// tổng trích + nguồn
const allCites = [...body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
const uniq = [...new Set(allCites)];
const over = uniq.filter((n) => n > 143 || n < 1);
console.log(`tổng trích: ${allCites.length} lượt (kỳ vọng 333) / ${uniq.length} nguồn (kỳ vọng 53) · ngoài [1]-[143]: ${over.length ? over.join(",") : "0"}`);
const newCites = allCites.filter((n) => n >= 126);
console.log(`trích mới [126]-[143]: ${newCites.length} lượt (kỳ vọng 51)`);
// first-appearance [126]→[143] tăng dần
const firstIdx = {};
for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) for (const t of m[1].split(/, ?/).map(Number)) if (t >= 126 && !(t in firstIdx)) firstIdx[t] = m.index;
const order = Object.entries(firstIdx).sort((a, b) => a[1] - b[1]).map((e) => +e[0]);
console.log(`first-appearance [126]-[143]: ${order.join(",")}`);
await db.$disconnect();
