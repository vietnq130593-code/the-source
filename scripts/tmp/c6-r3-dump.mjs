// ĐỢT 4 CH6 (18/12/2026) — DUMP BODY:CH6 HIỆN TẠI (post-đợt-3, đã map [109]-[125]).
// CHỈ ĐỌC — input cho rà biên tập viên toàn văn (khuôn c5-r3-dump.mjs).
// Kết quả: c6-r3-body.md (body §6.1-§6.10) + console số từ/lượt trích từng mục.
import { createRequire } from "module";
import { writeFileSync } from "fs";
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
const CH6 = "996c7448-a809-4365-b4aa-c0bce340a06a";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH6}` } } });
if (!sec) throw new Error("không tìm thấy section body:ch6");
const body = sec.contentMd;
writeFileSync("/home/z/my-project/scripts/tmp/c6-r3-body.md", body);

const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const total = wc(body);
console.log(`body:ch6 hiện tại: ${total} từ · ${body.length} chars`);

// số từ + trích từng mục §6.x
const heads = [...body.matchAll(/^## (6\.\d+.*?)$/gm)];
for (let i = 0; i < heads.length; i++) {
  const from = heads[i].index, to = i + 1 < heads.length ? heads[i + 1].index : body.length;
  const chunk = body.slice(from, to);
  const cites = [...chunk.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)].flatMap((m) => m[1].split(/, ?/).map(Number));
  console.log(`  ${heads[i][1].slice(0, 62).padEnd(64)} ${String(wc(chunk)).padStart(5)} từ · ${cites.length} trích`);
}
// intro (trước §6.1)
const firstH = body.search(/^## 6\.1/m);
if (firstH > 0) console.log(`  (intro trước §6.1)`.padEnd(64) + String(wc(body.slice(0, firstH))).padStart(5) + " từ");

const ph = (body.match(/\{\{ch6-\d+\}\}/g) || []).length;
console.log(`placeholder còn lại: ${ph} (kỳ vọng 0 sau đợt 3)`);
await db.$disconnect();
