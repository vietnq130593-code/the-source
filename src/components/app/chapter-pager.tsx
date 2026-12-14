"use client"
// TRÌNH ĐỌC MỤC DÀI THEO TRANG SÁCH (TB chỉ thị 10/12 — chia trang ≈300 từ thay
// cho 1 khối cuộn vô tận). TB chỉ thị mới: MỤC LỤC CON theo heading rời khung
// nội dung, dời sang CỘT CHƯƠNG bên trái của trình biên tập (xem TocItem trong
// book-editor.tsx) — component này giờ chỉ chia trang + lật trang. Trang hiện
// hành do CHA điều khiển (page/onPageChange) để cột chương bấm phần nhảy thẳng
// trang, và phần đang đọc được tô sáng trong cột.
//
// Nguyên tắc chia trang: xem splitManuscriptPages (src/lib/manuscript-pages.ts
// — dùng CHUNG server/client nên số trang hai phía khớp nhau tuyệt đối).
//   · mục ≤1 trang → tự xuống cấp thành <Reader> thường
//   · nội dung đổi (sửa/bỏ bản đè) rút ngắn → kẹp trang về phạm vi hợp lệ
import { useEffect, useMemo, useRef } from "react"
import { Reader } from "@/components/app/reader"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { splitManuscriptPages } from "@/lib/manuscript-pages"
import { cn } from "@/lib/utils"

// cửa sổ số trang hiển thị quanh trang hiện tại (tái dụng mẫu pager.tsx)
function pageWindow(page: number, pages: number): (number | "…")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  const keep = new Set<number>([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages))
  const res: (number | "…")[] = []
  let prev = 0
  for (const n of [...keep].sort((a, b) => a - b)) {
    if (n - prev > 1) res.push("…")
    res.push(n)
    prev = n
  }
  return res
}

/**
 * Trình đọc theo trang cho MỤC DÀI của bản thảo (chương biên tập trọn, bài gốc,
 * References/Appendix…). Mục ≤1 trang → tự xuống cấp thành `<Reader>` thường.
 * Caller đặt `key` = section key để đổi mục → component remount; TRANG do cha
 * giữ (page/onPageChange) — đặt về 0 khi đổi mục, cột chương đổi trang trực tiếp.
 */
export function ChapterPager({
  contentMd,
  page,
  onPageChange,
  className,
}: {
  contentMd: string
  page: number // 0-based — điều khiển từ cha (cột chương + thanh phân trang)
  onPageChange: (page: number) => void
  className?: string
}) {
  const { pages, wordsPerPage } = useMemo(() => splitManuscriptPages(contentMd), [contentMd])
  const topRef = useRef<HTMLDivElement>(null)
  const total = pages.length

  // nội dung đổi có thể rút ngắn (sửa mục, bỏ bản đè) → kẹp trang về phạm vi
  useEffect(() => {
    if (page > total - 1) onPageChange(total - 1)
  }, [page, total, onPageChange])

  // lật trang → cuộn nhẹ về đầu phần đọc (nội dung thay tại chỗ, không cuộn xa)
  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }, [page])

  if (total <= 1) return <Reader contentMd={contentMd} className={className} />

  const go = (p: number) => {
    if (p >= 1 && p <= total && p !== page + 1) onPageChange(p - 1)
  }
  const nav = (p: number) => (e: React.MouseEvent) => {
    e.preventDefault()
    go(p)
  }

  return (
    <div ref={topRef} className={cn("space-y-3", className)}>
      {/* nội dung trang hiện tại */}
      <Reader contentMd={pages[page]} />

      {/* điều hướng lật trang */}
      <nav className="flex flex-col items-center gap-1 pt-1" aria-label="Phân trang nội dung mục">
        <p className="text-[11px] text-muted-foreground tabular-nums">
          Trang {page + 1}/{total} · {wordsPerPage[page]} từ trên trang này
        </p>
        <Pagination className="justify-center">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                aria-label="Trang trước"
                aria-disabled={page <= 0}
                className={page <= 0 ? "pointer-events-none opacity-50" : undefined}
                onClick={nav(page)}
              >
                Trước
              </PaginationPrevious>
            </PaginationItem>
            {pageWindow(page + 1, total).map((n, i) =>
              n === "…" ? (
                <PaginationItem key={`ellipsis-${i}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={n}>
                  <PaginationLink
                    href="#"
                    isActive={n === page + 1}
                    aria-label={`Trang ${n}`}
                    aria-current={n === page + 1 ? "page" : undefined}
                    onClick={nav(n)}
                  >
                    {n}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <PaginationNext
                href="#"
                aria-label="Trang sau"
                aria-disabled={page >= total - 1}
                className={page >= total - 1 ? "pointer-events-none opacity-50" : undefined}
                onClick={nav(page + 2)}
              >
                Sau
              </PaginationNext>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </nav>
    </div>
  )
}
