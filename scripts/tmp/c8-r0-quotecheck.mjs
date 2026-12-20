// ĐỢT 1 CH8 — TỰ ĐỐI CHIẾU TRÍCH NGUYÊN VĂN v3 (khuôn kỷ luật đợt 1 ch7 "tự đối chiếu ±0"):
// lấy MỌI chuỗi trong ngoặc kép ASCII ≥40 ký tự trong phần ch8 cards-internal.md,
// CHỈ GIỮ mảnh THUẦN ANH (0 dấu tiếng Việt) — loại văn Việt chú thích card + mảnh
// văn bảng (" | |", nhãn [bN §...]); tách "..." / "…";
// CHUẨN HOÁ 2 PHÍA trước khi so: (1) bỏ mọi ký tự nháy ' " “ ” ‘ ’ (nguồn dùng nháy
// kép trong trích — "knew"/"signatures"/"output-only" — card ghi nháy đơn), (2) bỏ
// marker trích [n]/[n,m]/[n, m] kèm space (quy ước người soát gắn marker vào cuối
// trích kể cả khi nguồn đặt ở câu kế) — prose phải verbatim.
import { readFileSync } from "node:fs";

const T = "/home/z/my-project/scripts/tmp";
const cards = readFileSync(`${T}/cards-internal.md`, "utf8");
const ch8Start = cards.indexOf("# CHƯƠNG 8 — MEASURING RAG");
if (ch8Start < 0) { console.error("★ không tìm phần ch8"); process.exit(1); }
const section = cards.slice(ch8Start);

const dumps = {};
for (let i = 1; i <= 6; i++) dumps[`b${i}`] = readFileSync(`${T}/c8-r0-dumps/b${i}.md`, "utf8");

const hasVi = (s) => /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]|[\u3000-\u9fff]/.test(s);
const norm = (s) => s
  .replace(/[\u2018\u2019\u201C\u201D'"]/g, "") // bỏ mọi ký tự nháy 2 phía
  .replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, "")   // bỏ marker trích [n]/[n, m]
  .replace(/\s+/g, " ").trim();

// chuẩn hoá sẵn nguồn
const srcNorm = {};
for (const [k, v] of Object.entries(dumps)) srcNorm[k] = norm(v);

const quoted = [];
const re = /"([^"]{40,})"/g;
let m;
while ((m = re.exec(section))) {
  const raw = m[1];
  const after = section.slice(m.index + m[0].length, m.index + m[0].length + 40);
  const tagMatch = after.match(/\[b(\d)/);
  quoted.push({ raw, tag: tagMatch ? `b${tagMatch[1]}` : null });
}

let pass = 0, fail = 0, skipped = 0;
const fails = [];
for (const { raw, tag } of quoted) {
  if (hasVi(raw) || /\|\s*\|/.test(raw) || /^\[b\d/.test(raw)) { skipped++; continue; }
  const parts = raw.split(/\.{3}|…/).map(norm).filter((p) => p.length >= 25 && !hasVi(p));
  if (!parts.length) { skipped++; continue; }
  for (const part of parts) {
    const where = [];
    for (const [name, text] of Object.entries(srcNorm)) if (text.includes(part)) where.push(name);
    if (where.length) {
      if (tag && !where.includes(tag)) { fail++; fails.push(`[${tag}] trích nằm bài khác ${where.join(",")}: "${part.slice(0, 70)}…"`); }
      else pass++;
    } else { fail++; fails.push(`KHÔNG TÌM THẤY (${tag || "?"}): "${part.slice(0, 90)}"`); }
  }
}
console.log(`chuỗi kép ≥40 ký tự: ${quoted.length} · bỏ qua (văn Việt/bảng/ngắn): ${skipped}`);
console.log(`mảnh kiểm: ${pass} PASS / ${fail} FAIL`);
for (const f of fails.slice(0, 30)) console.log(`  ★ ${f}`);
if (fail > 0) { console.error("★ CÓ TRÍCH KHÔNG KHỚP — sửa card trước khi commit"); process.exit(1); }
console.log("→ TẤT CẢ trích nguyên văn card ch8 VERBATIM dump ±0 (chuẩn hoá nháy + marker trích; label đúng bài nhà)");
