// PHASE 0 REVIEW (lớp 7) — ngữ cảnh cuối + kiểm duyệt anchor cuối.
import fs from "node:fs";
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
const uniq = (t, s) => `${t.split(s).length - 1}x`;
const ctx = (t, s, pre = 150, post = 350) => {
  const i = t.indexOf(s);
  return i === -1 ? "KHÔNG TÌM THẤY" : t.slice(Math.max(0, i - pre), i + s.length + post).replace(/\n+/g, " ⏎ ");
};

console.log("== 7.1 ch3 §4.6 venue (lần đầu trong §4.6) ==");
console.log(ctx(body.ch3, "venue", 100, 300));
console.log("\n== 7.2 ch3 §4.4 đầu mục (late chunking cơ chế) ==");
console.log(ctx(body.ch3, "## 4.4 Late Chunking", 0, 750));
console.log("\n== 7.3 ch1 §2.5 sâu hơn (cơ chế abstraction) ==");
console.log(ctx(body.ch1, "the abstraction is itself retrieved", 250, 350) !== "KHÔNG TÌM THẤY" ? ctx(body.ch1, "the abstraction is itself retrieved", 250, 350) : ctx(body.ch1, "abstraction level", 200, 350));
console.log("\n== 7.4 ch2 §3.4 cross-modal lần đầu ==");
console.log(ctx(body.ch2, "## 3.4 Fusion Across Modalities", 0, 600));
console.log("\n== 7.5 ch2 §3.5 determinants ==");
console.log(ctx(body.ch2, "determinants", 250, 350));
console.log("\n== 7.6 KIỂM DUYỆT mảnh anchor cuối (phải 1x) ==");
for (const [ch, s] of [
  ["ch3", "At the coarse end, document-level retrieval preserves"],
  ["ch3", "fall by 49-67%, measured on benchmark tests"],
  ["ch2", "defer the interaction to query time via a maxsim operation"],
  ["ch2", "multiplier of trust"],
  ["ch1", "The counterintuitive fix"],
  ["ch3", "page-as-evidence"],
  ["ch2", "anchors listwise judgement in checkable structure"],
]) console.log(`${ch} "${s.slice(0, 62)}" → ${uniq(body[ch], s)}`);
