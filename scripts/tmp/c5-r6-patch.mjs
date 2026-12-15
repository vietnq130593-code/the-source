// ĐỢT 6b CH5 (15/12/2026) — VÁ 1 SHINGLE: finalize đợt 6 ghi draft có cụm
// "interleaving horizontal memory expansion with vertical evidence composition"
// trùng 8-gram với ch4 (HiVe-Mem card cũ). Paraphrase câu B1.8:
// "pairing the addition of new material with the integration of evidence across modalities"
// (giữ nguyên ý a02 [7]→[76], KHÔNG đổi số [76], KHÔNG đụng gì khác).
// Guard idempotent + backup c5-r6-backups/body-before-p6patch.md + byte-verify.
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
if (!/^postgres(ql)?:\/\//.test(env.DATABASE_URL || "")) {
  console.error("DATABASE_URL không phải postgresql:// — dừng");
  process.exit(1);
}
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH5 = "39d8dddf-f073-44fd-b44a-804384e22be1";
const wc = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;

const OLD = "interleaving horizontal memory expansion with vertical evidence composition, the direction HiVe-Mem explores [76]";
const NEW = "pairing the addition of new material with the integration of evidence across modalities, the direction HiVe-Mem explores [76]";

// ── 1. Draft phải là bản đã sửa ──
const draft = fs.readFileSync("/home/z/my-project/scripts/tmp/c5-r6-draft.md", "utf-8");
if (draft.includes(OLD)) throw new Error("Draft vẫn còn cụm cũ — sửa draft trước");
if (!draft.includes(NEW)) throw new Error("Draft thiếu cụm mới — kiểm tra lại");
console.log("draft v2 OK: cụm B1.8 đã paraphrase");

// ── 2. Đọc DB ──
const rows = await db.bookSection.findMany({ where: { bookId: BOOK, key: { in: ["references", `body:${CH5}`] } } });
const byKey = {};
for (const r of rows) byKey[r.key] = r.contentMd;
const rNums = [...byKey.references.matchAll(/^\[(\d+)\]/gm)].map((m) => +m[1]);
if (rNums.length !== 108) throw new Error("Refs phải nguyên vẹn 108 — thực " + rNums.length);
const cur = byKey[`body:${CH5}`];
if (!cur) throw new Error("body:ch5 không tồn tại");
const curW = wc(cur);
console.log(`body:ch5 hiện tại: ${curW} từ (đã ghi đợt 6 = 10.755)`);

// ── 3. Guard idempotent ──
if (cur.includes(NEW)) {
  console.log("ĐÃ VÁ đợt 6b rồi (body chứa cụm mới) — thoát idempotent, không ghi lại");
  await db.$disconnect();
  process.exit(0);
}
if (!cur.includes(OLD)) throw new Error("Body không chứa cụm cũ kỳ vọng — dừng điều tra");
if (curW < 10700 || curW > 10800) throw new Error(`Body kỳ vọng 10.700–10.800, thực ${curW} — dừng điều tra`);

// ── 4. Backup ──
fs.writeFileSync("/home/z/my-project/scripts/tmp/c5-r6-backups/body-before-p6patch.md", cur);
console.log("backup → c5-r6-backups/body-before-p6patch.md");

// ── 5. Thay thế 1 chỗ duy nhất ──
const cntOld = (cur.match(new RegExp(OLD.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length;
if (cntOld !== 1) throw new Error("Cụm cũ phải xuất hiện đúng 1 lần — thực " + cntOld);
const next = cur.replace(OLD, NEW);
const nextW = wc(next);
console.log(`vá: -${wc(OLD)} +${wc(NEW)} từ · body ${curW} → ${nextW}`);
if (nextW < 10600 || nextW > 11100) throw new Error(`Tổng ${nextW} ngoài band 10.600–11.100`);
if (!next.includes("the direction HiVe-Mem explores [76]")) throw new Error("Mất tên HiVe-Mem + [76] sau vá");
const headsN = [...next.matchAll(/^## 5\.(\d+) /gm)].map((m) => m[1]);
if (headsN.join(",") !== "1,2,3,4,5,6,7,8,9,10,11,12") throw new Error("12 mục không còn nguyên");

// ── 6. Ghi DB ──
await db.bookSection.update({
  where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } },
  data: { contentMd: next },
});
console.log("body:ch5 → ĐÃ VÁ ĐỢT 6b");

// ── 7. Verify nhanh sau ghi ──
const after = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH5}` } } });
console.log(`SAU GHI: ${wc(after.contentMd)} từ | byte-khớp: ${after.contentMd === next ? "ĐÚNG" : "LỆCH!"}`);
if (after.contentMd !== next) throw new Error("Byte body DB lệch — cần rollback!");
console.log("OK — chạy c5-r6-verify.mjs để verify đầy đủ");
await db.$disconnect();
