// API XUẤT BẢN THẢO SÁCH (09/12/2026 · TB chỉ thị "nút xuất file"):
//   GET /api/books/[bookId]/export?format=pdf|epub|leanpub → tải file về máy
//   · pdf    — HTML in (khổ sách 15.5×23.5cm) → LibreOffice headless → PDF
//   · epub   — EPUB 3 (đọc trên Apple Books/Calibre/kindle app hỗ trợ epub)
//   · leanpub — ZIP manuscript/ theo cấu trúc Leanpub (Book.txt + Markua .md)
// Xuất NGUYÊN TRỌN bản thảo HIỆN CÓ (các mục trống không nằm trong file xuất).
import { NextRequest } from "next/server"
import { guardApi } from "@/lib/auth"
import { dbConnectivityMessage, isDbConnectivityError, isDbDownFast, markDbDown } from "@/lib/db-health"
import { exportBook, type ExportFormat } from "@/lib/book-export"

export const dynamic = "force-dynamic"

const FORMATS: ExportFormat[] = ["pdf", "epub", "leanpub"]

// PHƯƠNG ÁN C (19/12 · phần 2/2) — xuất file cần đọc DB (biên dịch bản thảo);
// khi DB mất kết nối thì tạm khoá xuất bản (không có snapshot cho xuất file;
// TB cũng chỉ thị không xuất thử trong đợt 402 egress).
const EXPORT_LOCKED_MESSAGE =
  "Xuất bản (PDF/EPUB/Leanpub) tạm khoá khi kho dữ liệu không kết nối được — thử lại sau khi DB khôi phục."

export async function GET(req: NextRequest, ctx: { params: Promise<{ bookId: string }> }) {
  const guard = await guardApi()
  if (guard) return guard
  const { bookId } = await ctx.params
  const format = (req.nextUrl.searchParams.get("format") ?? "") as ExportFormat
  if (!FORMATS.includes(format)) {
    return Response.json(
      { error: "Định dạng không hợp lệ — dùng pdf | epub | leanpub" },
      { status: 400 },
    )
  }
  // fast-fail khi down-cache đang bật — không đợi pool timeout 10s rồi mới lỗi
  if (isDbDownFast()) {
    return Response.json({ error: EXPORT_LOCKED_MESSAGE }, { status: 503 })
  }
  try {
    const out = await exportBook(bookId, format)
    if ("error" in out) return Response.json({ error: out.error }, { status: 400 })
    return new Response(new Uint8Array(out.body), {
      headers: {
        "Content-Type": out.contentType,
        "Content-Disposition": `attachment; filename="${out.filename}"`,
        "Content-Length": String(out.body.length),
        "Cache-Control": "no-store",
      },
    })
  } catch (e) {
    if (isDbConnectivityError(e)) {
      markDbDown() // đặt mốc down-cache 60s — các request kế fast-fail
      return Response.json({ error: EXPORT_LOCKED_MESSAGE }, { status: 503 })
    }
    return Response.json({ error: (e as Error).message }, { status: 500 })
  }
}
