// ĐỢT 10 CH7 (19/12/2026) — SQL-PROBE: trạng thái DB qua Management API (control plane)
// khi data plane bị restrict 402 exceed_egress_quota + sandbox chặn TCP 5432/6543.
// Khuôn c7-r8-sql-probe.mjs (đợt 9). CHỈ ĐỌC — không ghi DB.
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
const token = env.SUPABASE_MGMT_TOKEN;
const ref = "vshwqexftsftwxavgavo";
if (!token) { console.error("SUPABASE_MGMT_TOKEN thiếu trong .env"); process.exit(1); }

async function q(sql) {
  const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: sql }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`MGMT-SQL HTTP ${res.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text);
}

// 1) body:ch7 — từ + chars + updatedAt (baseline đợt 10: 20.425 từ — quy ước counter JS match(/\S+/g) c7-key-map)
{
  const rows = await q(
    `SELECT "updatedAt", length("contentMd") AS chars, "contentMd" FROM "BookSection" ` +
      `WHERE "bookId"=$q$a80a893f-bb71-49fa-8343-dc973a5d2a35$q$ AND "key"=$q$body:420a037e-a2aa-433f-832a-42148f6a4a69$q$`,
  );
  const jsWords = (rows[0].contentMd.match(/\S+/g) || []).length;
  console.log(`body:ch7 — ${jsWords} từ (kỳ vọng 20.425) · ${rows[0].chars} chars · updatedAt ${rows[0].updatedAt}`);
  if (jsWords !== 20425) { console.error("★ Sai baseline — dừng điều tra"); process.exit(1); }
}

// 2) kích thước bảng (điều tra egress) — tổng dung lượng phục vụ đọc
const sizes = await q(
  `SELECT relname AS tbl, pg_size_pretty(pg_total_relation_size(C.oid)) AS total, pg_total_relation_size(C.oid) AS bytes ` +
    `FROM pg_class C JOIN pg_namespace N ON N.oid=C.relnamespace WHERE nspname='public' AND relkind='r' ORDER BY pg_total_relation_size(C.oid) DESC LIMIT 14`,
);
console.log("\nbảng lớn nhất (total size):");
for (const r of sizes) console.log(`  ${r.tbl.padEnd(22)} ${r.total.padStart(10)}  (${(r.bytes / 1048576).toFixed(1)} MB)`);

// 3) số dòng các bảng chính
for (const t of ["Article", "BookSection", "Chapter", "Book", "Charter", "Idea", "EnrichJob"]) {
  try {
    const c = await q(`SELECT count(*) AS n FROM "${t}"`);
    console.log(`rows ${t.padEnd(14)} ${c[0].n}`);
  } catch (e) { console.log(`rows ${t.padEnd(14)} n/a`); }
}

// 4) tổng dung lượng body các section sách (nguyên liệu egress mỗi lần verify toàn sách)
const secs = await q(
  `SELECT "key", length("contentMd") AS chars FROM "BookSection" WHERE "bookId"=$q$a80a893f-bb71-49fa-8343-dc973a5d2a35$q$ ORDER BY length("contentMd") DESC`,
);
let tot = 0;
console.log("\nsection sách (chars):");
for (const r of secs) { tot += r.chars; console.log(`  ${r.key.slice(0, 52).padEnd(54)} ${r.chars}`); }
console.log(`  TỔNG ${(tot / 1024).toFixed(0)} KB — mỗi lượt verify toàn sách đọc ~${(tot / 1024).toFixed(0)} KB egress`);
