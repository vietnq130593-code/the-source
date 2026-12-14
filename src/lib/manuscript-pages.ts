// CHIA TRANG MỤC BẢN THẢO DÀI — dùng CHUNG server ↔ client (TB chỉ thị: dời
// mục lục con vào cột chương của trình biên tập sách).
//
// Trước đây thuật toán này nằm riêng trong ChapterPager (client): mục dài
// (chương biên tập trọn ~5–8k từ) chia thành TRANG ≈300 từ (quy ước
// WORDS_PER_PAGE) kèm mục lục con theo heading — nhưng mục lục con chỉ hiển
// thị TRONG khung nội dung. Theo chỉ thị TB, mục lục con giờ nằm ở CỘT CHƯƠNG
// bên trái → server (manuscriptOutline) phải biết heading nào nằm trang nào
// để gửi kèm outline. Để cột chương nhảy ĐÚNG trang khi bấm heading, hai phía
// PHẢI dùng đúng một thuật toán chia trang (cùng input → cùng output) — vì
// vậy tách hàm vào module dùng chung này.
//
// Nguyên tắc chia (giữ nguyên như cũ):
//   · theo RANH GIỚI ĐOẠN markdown (tách bằng dòng trống) — không cắt giữa
//     câu/đoạn/bảng; trang dồn từ vượt 300 thì khối KẾ TIẾP mở trang mới
//   · heading ##/### không đứng MỒ CÔI cuối trang — chuyển sang trang kế
//   · quét heading trên MỌI DÒNG của khối (heading ATX không cần dòng trống
//     đứng trước — CommonMark); quét của client và server phải TRÙNG nhau
import { WORDS_PER_PAGE, type ManuscriptHeading } from "@/lib/types"

export type ManuscriptPages = {
  pages: string[] // markdown từng trang (ghép lại các khối)
  wordsPerPage: number[]
  headings: ManuscriptHeading[]
}

export function splitManuscriptPages(md: string, limit = WORDS_PER_PAGE): ManuscriptPages {
  // khối hoá theo dòng trống — giữ nguyên từng khối (đoạn/heading/bảng GFM)
  type Block = { text: string; words: number; heading: { level: 2 | 3; text: string } | null }
  const blocks: Block[] = []
  for (const raw of md.split(/\n{2,}/)) {
    const t = raw.trim()
    if (!t) continue
    const first = t.split("\n", 1)[0] ?? ""
    const hm = first.match(/^###?\s+(.+)$/) // chỉ lấy ## và ###
    blocks.push({
      text: t,
      words: (t.match(/\S+/g) || []).length,
      heading: hm ? { level: first.startsWith("###") ? 3 : 2, text: hm[1].trim() } : null,
    })
  }
  if (blocks.length === 0) return { pages: [md], wordsPerPage: [(md.match(/\S+/g) || []).length], headings: [] }

  // dồn khối thành trang ~limit từ
  const groups: Block[][] = []
  let cur: Block[] = []
  let curWords = 0
  for (const b of blocks) {
    if (curWords > 0 && curWords + b.words > limit) {
      groups.push(cur)
      cur = []
      curWords = 0
    }
    cur.push(b)
    curWords += b.words
  }
  if (cur.length) groups.push(cur)

  // chống mồ côi: heading là khối CUỐI của một trang (không phải trang cuối) →
  // chuyển sang mở trang kế để tiêu đề luôn dính nội dung theo sau
  for (let i = 0; i < groups.length - 1; i++) {
    const g = groups[i]
    while (g.length > 1 && g[g.length - 1].heading) {
      groups[i + 1].unshift(g.pop()!)
    }
  }

  const pages = groups.map((g) => g.map((b) => b.text).join("\n\n"))
  const wordsPerPage = groups.map((g) => g.reduce((s, b) => s + b.words, 0))
  // FIX TOC (self-verify Phase 7): quét heading trên MỌI DÒNG của khối —
  // heading ATX markdown KHÔNG bắt buộc dòng trống đứng trước (CommonMark);
  // bản thảo có §3.3/§3.6 dính sát đoạn trước → split /\n{2,}/ gộp heading
  // vào khối văn, detection chỉ-dòng-đầu bỏ sót → mục lục con thiếu mục.
  const headings: ManuscriptHeading[] = []
  groups.forEach((g, pi) => {
    for (const b of g) {
      for (const line of b.text.split("\n")) {
        const hm = line.match(/^(#{2,3})\s+(.+)$/)
        if (hm) headings.push({ level: hm[1].length === 3 ? 3 : 2, text: hm[2].trim(), page: pi })
      }
    }
  })
  return { pages, wordsPerPage, headings }
}
