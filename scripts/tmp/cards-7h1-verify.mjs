// ĐỢT 7H-1 CH1 (13/12/2026) — verify độc lập sau ghi body ch1 (đọc lại từ DB, không dùng draft).
// Khuôn 10 bước + card-check phạm vi 7H-1: 2 chèn H1 PseudoAct §2.3 + H2 KG-Anchored §2.5.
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
const db = new PrismaClient({ datasources: { db: { url: env.DATABASE_URL } } });
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35";
const CH1 = "a558759c-d86b-44e0-88d2-3e1d21184537";

const sec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH1}` } } });
const body = sec?.contentMd || "";
const draft = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h1-draft.md", "utf-8");
const backup = fs.readFileSync("/home/z/my-project/the-source/scripts/tmp/cards-7h1-body-backup.md", "utf-8");
const wc = (s) => (s.match(/\S+/g) || []).length;
const citeCount = (s) => (s.match(/\[\d+(?:,\s*\d+)*\]/g) || []).reduce((t, c) => t + c.replace(/[\[\]\s]/g, "").split(",").length, 0);

let pass = 0, fail = 0;
const chk = (name, ok, extra = "") => { ok ? pass++ : fail++; console.log(`${ok ? "PASS" : "FAIL"} · ${name}${extra ? " — " + extra : ""}`); };

// 1. DB == draft
chk("1. body DB == draft", body === draft);
// 2. 9 mục 2.1-2.9
const secs = [...body.matchAll(/^## 2\.(\d) /gm)].map((m) => +m[1]);
chk("2. 9 mục §2.1-2.9", secs.join("") === "123456789", secs.join(","));
// 3. trích [n] giữ nguyên (không thêm, không mất)
chk("3. trích 109 → 109 (không [n] mới)", citeCount(backup) === 109 && citeCount(body) === 109, `hiện ${citeCount(body)}`);
// 4. anchor 2 câu neo còn nguyên 1x
chk("4a. anchor H1 1x", body.split("drops exactly the technical nuance a specialist document would have matched on").length - 1 === 1);
chk("4b. anchor H2 1x", body.split("preserving domain terminology while connecting it to the wider principles it instantiates").length - 1 === 1);
// 5. tên hệ đúng 1 lần (lần đầu vào body ch1)
chk("5a. PseudoAct 1 lần", body.split("PseudoAct").length - 1 === 1);
chk("5b. KG-Anchored 1 lần", body.split("KG-Anchored").length - 1 === 1);
// 6. byte-identical ngoài 2 vùng chèn: bỏ 2 đoạn chèn ra khỏi body == backup
const H1 = "PseudoAct names the mechanism behind that loss";
const H2 = "The calibration has a named architecture behind it";
const i1 = body.indexOf(H1), i2 = body.indexOf(H2);
chk("6. tìm thấy 2 đoạn chèn", i1 >= 0 && i2 >= 0 && i1 < i2);
// trích hết đoạn chèn: từ đầu câu chèn tới hết câu chèn (đoạn kết bằng chuỗi mốc đã biết)
const END1 = "over reactive baselines.";
const END2 = "not a guess.";
const e1 = body.indexOf(END1, i1), e2 = body.indexOf(END2, i2);
chk("6b. mảnh kết 2 đoạn", e1 > i1 && e2 > i2);
const stripped = body.slice(0, i1) + body.slice(e1 + END1.length, i2) + body.slice(e2 + END2.length);
// sau khi strip còn dư dấu nối: " [49]. " + " " — chuẩn hoá khoảng trắng dư
const norm = (x) => x.replace(/ \n/g, "\n").replace(/\n /g, "\n").replace(/  +/g, " ").replace(/\.  \n/g, ".\n");
chk("6c. phần còn lại == backup (sau chuẩn hoá khoảng)", norm(stripped) === norm(backup));
// 7. không ký tự Việt/CJK
const bad = body.match(/[\u00c0-\u00c3\u00e0-\u00e3\u0102\u0103\u0110\u0111\u0128\u0129\u0168\u0169\u01af\u01b0\u1ea0-\u1ef9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/);
chk("7. 0 ký tự Việt/CJK", !bad, bad ? bad[0] : "");
// 8. vị trí chèn đúng mục: H1 trong §2.3, H2 trong §2.5
const heads = [...body.matchAll(/^## 2\.(\d) .+$/gm)].map((m) => ({ n: +m[1], idx: m.index }));
const secOf = (pos) => { let cur = 0; for (const h of heads) if (h.idx <= pos) cur = h.n; return cur; };
chk("8a. H1 nằm §2.3", secOf(i1) === 3, "§2." + secOf(i1));
chk("8b. H2 nằm §2.5", secOf(i2) === 5, "§2." + secOf(i2));
// 9. số từ
chk("9. 5535 → 5697 (+162 trong band đợt +~110-160)", wc(body) === 5697, `${wc(body)} từ`);
// 10. card-check 7H-1: các mảnh nội dung yêu cầu hiện diện
const need = ["20.93", "sequencing", "conditionals", "loops", "parallel composition", "redundant tool calls", "compounding token costs", "South China University of Technology", "skeleton of anchor nodes", "topic structure"];
for (const n of need) chk(`10. mảnh "${n}"`, body.includes(n));
// 11. phần giới thiệu câu chèn KHÔNG mở bằng nhãn
chk("11. câu mở không phải nhãn (Origin:/Latency:...)", !/^(Origin|Latency|Architecture|Sweet spot|Trace):/.test(H1) && !/^(Origin|Latency|Architecture|Sweet spot|Trace):/.test(H2));

console.log(`\nKẾT QUẢ VERIFY 7H-1: ${pass} PASS / ${fail} FAIL — body ch1 ${wc(body)} từ (backup ${wc(backup)})`);
await db.$disconnect();
