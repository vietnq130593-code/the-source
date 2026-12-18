// CHẨN ĐOÁN 8 FAIL ĐỢT 5 — đối chiếu body DB với anchor kỳ vọng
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) { console.error("DATABASE_URL không phải postgresql://"); process.exit(1); }
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";

const s = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH7}` } } });
const body = s.contentMd;

const secIdx = (n) => body.indexOf(`\n## 7.${n} `);
const sec = (n) => {
  const a = body.indexOf(`## 7.${n} `);
  const b = n === 12 ? body.length : body.indexOf(`\n## 7.${n + 1} `);
  return body.slice(a, b < 0 ? body.length : b);
};

// 4 anchor FAIL — tìm vị trí + ngữ cảnh
const anchors = [
  ["40% CobbleAI", "educational deployments like CobbleAI reach up to 40% savings without hurting learning outcomes [22];"],
  ["20-60% band", "the savings land in a 20-60% band set by the complexity distribution of the query stream."],
  ["3 threshold factors", "Three factors set the threshold. Task complexity comes first: multi-step reasoning favours structured retrieval to avoid context drift"],
  ["20-30% §7.3", "multi-hop accuracy rises by margins of 20-30% on complex benchmarks"],
  // anchor TRƯỚC đó (để tính order)
  ["40-60% + 20-30% (A1.2)", "Routing simple questions to no retrieval cuts latency by 40-60% against full pipeline execution, and moderately complex questions routed single-hop still save 20-30% [14]."],
  ["35% enterprise", "Enterprise knowledge graph deployments report costs down by up to 35% while holding acceptable accuracy for the majority of queries [8];"],
  ["35% IoT", "IoT security compliance work saves 35% on compliance queries [44]."],
  ["3-5 times", "Multi-hop questions misroute at 3-5 times the rate of single-hop ones"],
  ["CEO-trace", "the CEO who led the company that acquired the firm founded by the smartphone's inventor is a chain of relations flat similarity cannot walk [75]"],
  ["gatekeeper", "The router is a gatekeeper over both sides, the choice learnable rather than hard-coded"],
];
console.log("=== ANCHOR POSITIONS trong DB body ===");
for (const [name, str] of anchors) {
  const at = body.indexOf(str);
  console.log(`${at >= 0 ? String(at).padStart(7) : "  MISS"}  ${name}`);
}

// check §7.7 "up to 40% while maintaining"
console.log("\n=== §7.7 'up to 40' ===");
const s77 = sec(7);
const m77 = [...s77.matchAll(/.{60}up to 40.{80}/gs)];
console.log(m77.length ? m77.map((m) => m[0]).join("\n---\n") : "KHÔNG CÓ 'up to 40' trong §7.7");
console.log("\n§7.7 chứa '40'?", [...s77.matchAll(/[^.]*40[^.]*\./g)].slice(0, 3).map((m) => m[0]).join(" ||| ") || "không có 40");

// 20-60% band: in ngữ cảnh quanh chuỗi
console.log("\n=== ngữ cảnh 20-60% band ===");
const at2 = body.indexOf("20-60% band");
if (at2 >= 0) console.log(JSON.stringify(body.slice(at2 - 120, at2 + 160)));

// Three factors: xem 2 câu quanh vị trí
console.log("\n=== ngữ cảnh Three factors ===");
const at3 = body.indexOf("Three factors set the threshold");
if (at3 >= 0) console.log(JSON.stringify(body.slice(at3, at3 + 260)));

// 20-30% §7.3
console.log("\n=== ngữ cảnh 20-30% §7.3 ===");
const i73 = body.indexOf("## 7.3 ");
const at4 = body.indexOf("margins of 20-30%", i73);
console.log(at4 >= 0 ? JSON.stringify(body.slice(at4 - 100, at4 + 120)) : "MISS 'margins of 20-30%' sau §7.3");

// diff check: đếm dòng đổi head/tail
console.log("\n=== DIFF head/tail theo dòng ===");
const backupBody = fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r4-backups/body-before-expand.md", "utf-8");
const i71b = backupBody.indexOf("## 7.1 Question Complexity Routing: The First Cut\n");
const i74b = backupBody.indexOf("## 7.4 FLARE: Retrieval After Reasoning\n");
const i71n = body.indexOf("## 7.1 Question Complexity Routing: The First Cut\n");
const i74n = body.indexOf("## 7.4 FLARE: Retrieval After Reasoning\n");
const headA = backupBody.slice(0, i71b).split("\n"), headB = body.slice(0, i71n).split("\n");
console.log("head: backup", headA.length, "dòng · new", headB.length, "dòng · khớp từng dòng:", headA.length === headB.length && headA.every((l, i) => l === headB[i]));
const tailA = backupBody.slice(i74b).split("\n"), tailB = body.slice(i74n).split("\n");
console.log("tail: backup", tailA.length, "dòng · new", tailB.length, "dòng · khớp từng dòng:", tailA.length === tailB.length && tailA.every((l, i) => l === tailB[i]));
const a = backupBody.split("\n"), b = body.split("\n");
let d = 0;
for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) d++;
console.log("tổng dòng đổi (so sánh vị trí i):", d, "· backup", a.length, "dòng · new", b.length, "dòng");

// byte-stable: fetch 6 chương cũ theo ID
console.log("\n=== BYTE-STABLE 6 CHƯƠNG CŨ ===");
const BY_ID = { "e34477c1-4c33-474f-83f1-84854b8bf911": 50036, "a558759c-d86b-44e0-88d2-3e1d21184537": 42782, "da3926a2-b18c-4be0-938e-ad0a3c7010e0": 73682, "cfbc638f-4c75-4655-ac7c-aaf5c4bce555": 82425, "39d8dddf-f073-44fd-b44a-804384e22be1": 143222, "996c7448-a809-4365-b4aa-c0bce340a06a": 138387 };
for (const [id, exp] of Object.entries(BY_ID)) {
  const row = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${id}` } } });
  console.log(`${id.slice(0, 8)}: ${row ? (row.contentMd.length === exp ? "OK " + row.contentMd.length : "LỆCH " + row.contentMd.length + " ≠ " + exp) : "— (key body:" + id + " KHÔNG TÌM THẤY)"}`);
}

// lượt [126][127][128]
console.log("\n=== LƯỢT 126/127/128 ===");
for (const n of [126, 127, 128]) {
  let c = 0;
  for (const m of body.matchAll(/\[(\d+(?:, ?\d+)*)\]/g)) if (m[1].split(/, ?/).map(Number).includes(n)) c++;
  console.log(`[${n}]: ${c} lượt`);
}
await db.$disconnect();
