// ĐỢT 11 CH7 — PROBE TRANSPORT SQL-QUA-MGMT-API (api.supabase.com control plane, khuôn đợt 8/9/10).
// CHỈ 1 query nhỏ (explicit columns, LIMIT) — xác nhận transport sống trước khi dump.
// Egress: ~1KB. KHÔNG đụng cột embed/GraphNode.
import { makeDb } from "./c7-r8-sql-db.mjs";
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
const CH7 = "420a037e-a2aa-433f-832a-42148f6a4a69";

// 1) section keys + length (KHÔNG kéo contentMd — chỉ length)
const lens = await db.query(
  `SELECT "key", length("contentMd") AS n FROM "BookSection" WHERE "bookId"=$q$${BOOK}$q$ ORDER BY "key" LIMIT 20`,
);
console.log("sections (key · chars):");
for (const r of lens) console.log(`  ${r.key} · ${r.n}`);

// 2) word count ch7 — kiểm tra bằng SQL split_part? Không — chỉ cần length; đếm từ làm ở dump.
// 3) chapter list
const chs = await db.query(
  `SELECT "id","order","title" FROM "Chapter" WHERE "bookId"=$q$${BOOK}$q$ ORDER BY "order" ASC LIMIT 10`,
);
for (const c of chs) console.log(`  ch${c.order}: ${c.id} — ${c.title.slice(0, 40)}`);
await db.$disconnect();
console.log("PROBE OK — transport SQL-mgmt sống");
