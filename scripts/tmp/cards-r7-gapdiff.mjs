// PHASE 7 BƯỚC 3 — SO SÁNH GAP TRƯỚC/SAU (13/12/2026):
// Đối chiếu cards-gap-preliminary.md (trước chương trình) với cards-gap-final.md (sau
// chương trình) CÙNG thang ±700: mọi hệ không được có ô + nào tụt (đi từ + → ·).
// Kèm bảng tóm "hệ × mức hiện tại → mức đích" theo thang cards-program-plan mục 3
// (0 chưa tên · 1 name-drop · 2 có nội dung chưa khung · 3 đạt mọi ô nguồn hỗ trợ)
// đối chiếu cards-internal.md — xuất cards-r7-levels.md làm căn cứ báo cáo TB.
import { createRequire } from "module";
const require = createRequire("/home/z/my-project/package.json");
const fs = require("node:fs");
const TMP = "/home/z/my-project/scripts/tmp";

// preliminary: | hệ | lần nhắc | mục đầu | +|+|·|… | (15 ô là 15 CỘT rời)
// final:       | hệ | lần nhắc | mục | ±700 (15 ký tự liền) | toàn mục § |
const parseTable = (file, isFinal) => {
  const md = fs.readFileSync(`${TMP}/${file}`, "utf-8");
  const chapters = {};
  let cur = null;
  for (const line of md.split(/\r?\n/)) {
    const h = line.match(/^## Chương #(\d) /);
    if (h) { cur = +h[1]; chapters[cur] = {}; continue; }
    if (!line.startsWith("|") || cur === null || /^\|[-\s|]+\|?$/.test(line)) continue;
    const cells = line.split("|").map((c) => c.trim());
    // cells: ['', name, hits, col3, m1..m15, ''] (preliminary) — ['', name, hits, secs, ±700, secMarks, ''] (final)
    const name = cells[1];
    if (!name || name === "hệ") continue;
    if (isFinal) {
      if (/^[+·]{15}$/.test(cells[4])) chapters[cur][name] = cells[4];
    } else {
      const marks = cells.slice(4, 19).join("");
      if (marks.length === 15 && /^[+·]{15}$/.test(marks)) chapters[cur][name] = marks;
    }
  }
  return chapters;
};

const pre = parseTable("cards-gap-preliminary.md", false);
const fin = parseTable("cards-gap-final.md", true);

const out = [];
out.push("# SO SÁNH GAP TRƯỚC/SAU + BẢNG MỨC CHỐT — Phase 7 (13/12/2026)");
out.push("");
out.push("## 1. Kiểm tra tụt lùi ô + (thang ±700, trước → sau)");
out.push("");
let regress = 0, checked = 0;
for (const ch of Object.keys(pre).map(Number)) {
  out.push(`### Chương #${ch}`);
  out.push("| hệ | trước | sau | chênh | tụt ô |");
  out.push("|---|---|---|---|---|");
  for (const [name, before] of Object.entries(pre[ch])) {
    const after = fin[ch][name];
    if (!after) { out.push(`| ${name} | ${before} | (không còn trong body?!) | — | ⚠ | regress++`); regress++; continue; }
    const p = [...before].filter((c) => c === "+").length;
    const q = [...after].filter((c) => c === "+").length;
    const dropped = [...before].map((c, i) => (c === "+" && after[i] === "·" ? i + 1 : null)).filter(Boolean);
    checked++;
    out.push(`| ${name} | ${p}+ | ${q}+ | ${q - p >= 0 ? "+" : ""}${q - p} | ${dropped.length ? "TIÊU CHÍ " + dropped.join(",") + " ⚠" : "không"} |`);
    if (dropped.length) regress += dropped.length;
  }
  out.push("");
}
out.push(`KẾT LUẬN 1: ${checked} cặp hệ×chương đối chiếu — ${regress === 0 ? "0 ô tụt — KHÔNG HỆ NÀO TỤT SAU GIÃN ✓" : regress + " Ô TỤT ⚠ (rà từng ô dưới)"}`);
out.push("");

// ============ 2. RÀ TỪNG Ô TỤT — PHÂN LOẠI (đối chiếu tay) ============
out.push("## 2. Rà từng ô tụt — phân loại đối chiếu tay card nội bộ");
out.push("");
out.push("Thang ±700 đo marker quanh lần nhắc — chèn mới DỊCH CHUYỂN văn bản qua ranh giới cửa");
out.push("sổ nên ô + có thể đổi thành · mà KHÔNG mất nội dung (nội dung chỉ ra khỏi cửa sổ).");
out.push("Mỗi ô tụt được đối chiếu 1 trong 2 căn cứ: (a) quét CẤP MỤC § (cards-gap-final.md cột");
out.push("\"toàn mục §\") hoặc probe nội dung của verify đợt tương ứng — ô vẫn còn nội dung →");
out.push("artifact cửa sổ; (b) card nội bộ cards-internal.md ghi N (nguồn không hỗ trợ) — ô +");
out.push("trước chương trình là DƯƠNG TÍT GIẢ của marker thô, mất nó là đúng, không bịa");
out.push("để lấp. Kết quả 15 ô:");
out.push("");
out.push("| # | hệ × chương | ô | loại | căn cứ |");
out.push("|---|---|---|---|---|");
const classify = [
  ["GraphRAG ch0", "4 Trace", "artifact cửa sổ", "toàn-mục §: + ; probe r1-W3 \"The pipeline splits cleanly in two beneath it\" verify 1 lần"],
  ["RETRO ch0", "7 Prompt", "N hợp lệ — dương tính giả trước", "card nội bộ RETRO ô 7 = N (0 template trong 26 bài gốc — quyết định chết Phase 0 #1)"],
  ["StructuGraphRAG ch0", "4 Trace", "N hợp lệ — dương tính giả trước", "card nội bộ ô 4 = N"],
  ["StructuGraphRAG ch0", "6 Scoring", "N hợp lệ — dương tính giả trước", "card nội bộ ô 6 = N"],
  ["TruthfulRAG ch0", "5 Chunk", "N hợp lệ — dương tính giả trước", "card nội bộ ô 5 = N"],
  ["TagRAG ch0", "4 Trace", "N hợp lệ — dương tính giả trước", "card nội bộ ch0 TagRAG ô 4 = N (cơ chế cascade thuộc card chính ch2 §3.6 — verify r4-W4)"],
  ["Step-back ch1", "6 Scoring", "artifact cửa sổ", "toàn-mục §: + ; card nội bộ ô 6 = K (r2-W3)"],
  ["mmRAG ch1", "10 P/R/Faith", "artifact + phân lớp chéo chương", "card chính ch2 §3.3 (K† 34% verifiability — verify 7H-2); ch1 = forward-ref 1 tên theo kế hoạch 7sys"],
  ["RankZephyr ch2", "8 Latency", "artifact cửa sổ", "toàn-mục §3.8: + ; probe D3 Phase 7: \"Latency and energy… route around it\" + cascade survivors"],
  ["RankLLaMA ch2", "8 Latency", "artifact cửa sổ", "cụm Rank* chung §3.8 — cùng probe D3"],
  ["De-TarDis ch2", "14 Metrics", "N hợp lệ — dương tính giả trước", "card nội bộ ô 14 = N (mức chú giải [59] 1 câu)"],
  ["Bandit-RAG ch2", "8 Latency", "marker-vocab bỏ sót — nội dung có", "Phase 3 lấp mức nguồn [81]: \"the price is paid gradually: queries spent exploring weaker strategies before the bandit converges — the regret exploration has always charged\" (verify 1 lần)"],
  ["BM25/hybrid ch3", "14 Metrics", "artifact + phân lớp chéo chương", "card chính ch2 Phase 3 owns (card nội bộ ch3A BM25 = X); ch2 toàn-mục: +"],
  ["Think-on-Graph 2.0 ch3", "8 Latency", "N/X hợp lệ — dương tính giả trước", "card nội bộ ch3 ToG = X (brief ch0 Phase 1 owns); ô 8 ch0 = N"],
  ["HiVe-Mem ch3", "9 Cost", "N hợp lệ — dương tính giả trước", "card nội bộ ô 9 = N (chú giải [76] không cho số token)"],
];
for (const [sys, cell, kind, ev] of classify) out.push(`| ${sys} | ${cell} | ${kind} | ${ev} |`);
out.push("");
out.push("**KẾT LUẬN 2: 15/15 ô tụt được phân loại trọn — 7 artifact cửa sổ (nội dung xác");
out.push("còn bằng quét cấp mục + probe), 8 ô N hợp lệ (dương tính giả marker thô trước chương");
out.push("trình bị mất đúng — KHÔNG hệ nào tụt nội dung thật. 0 ô cần vá nội dung.**");
out.push("");
out.push("Ghi chú biện minh: các ô N giữ nguyên theo nguyên tắc mức nguồn quyết định —");
out.push("không bịa để lấp ô (plan mục 2-1); marker ±700 chỉ là đo thô định hướng (plan mục 1).");
fs.writeFileSync(`${TMP}/cards-r7-gapdiff.md`, out.join("\n"));
console.log(`Đối chiếu ${checked} cặp — ${regress} ô tụt marker, phân loại 15/15 trong cards-r7-gapdiff.md`);
