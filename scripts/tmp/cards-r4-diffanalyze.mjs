// Phân tích paragraph-level: đoạn nào trong body hiện tại KHÔNG có trong 7H-2 backup → mới
// (gồm 5 đoạn 7H-2 + các đoạn Phase 3 ch2a) — xác minh phạm vi § không đụng vùng Phase 4 ngoài kế hoạch.
import fs from "node:fs";
const dir = "/home/z/my-project/scripts/tmp";
const oldB = fs.readFileSync(`${dir}/cards-7h2-body.md`, "utf-8");
const newB = fs.readFileSync(`${dir}/cards-r4-body-backup.md`, "utf-8");
const wc = (s) => (s.match(/\S+/g) || []).length;

const oldSet = new Set(oldB.split(/\n\n/).map((p) => p.trim()));
const heads = [...newB.matchAll(/^## 3\.(\d) /gm)].map((m) => ({ n: +m[1], idx: m.index }));

let total = 0;
const rows = [];
for (let i = 0; i < newB.length; ) {
  const end = newB.indexOf("\n\n", i);
  const stop = end === -1 ? newB.length : end;
  const para = newB.slice(i, stop).trim();
  if (para && !oldSet.has(para)) {
    const sec = heads.filter((h) => h.idx <= i).pop();
    rows.push({ sec: sec ? sec.n : "intro", w: wc(para), head: para.slice(0, 85) });
    total += wc(para);
  }
  if (end === -1) break;
  i = end + 2;
}
for (const r of rows) console.log(`§3.${r.sec} +${r.w} từ :: ${r.head.replace(/\n/g, " ")}...`);
console.log(`TỔNG ĐOẠN MỚI: +${total} từ / ${rows.length} đoạn`);
fs.writeFileSync(
  `${dir}/cards-r4-phase3-diff.md`,
  "PHÂN TÍCH PARAGRAPH-LEVEL: các đoạn mới so với backup 7H-2 (9.307 từ)\n\n" +
    rows.map((r) => `§3.${r.sec} +${r.w} :: ${r.head}`).join("\n\n")
);
