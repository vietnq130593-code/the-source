// Sức khoẻ kết nối DB · chẩn đoán 19/12/2026 · TB lệnh 'Fix vấn đề module Dự án
// lỗi "Không tải được giá sách"': Supabase (project vshwqexftsftwxavgavo —
// "the-source") đang bị GIỚI HẠN DỊCH VỤ do vượt quota egress tháng (REST API trả
// HTTP 402 exceed_egress_quota), đồng thời TCP 5432/6543 tới Postgres pooler
// không kết nối được từ sandbox → mọi Prisma query timeout ở connection pool
// ("Timed out fetching a new connection…") → /api/books 500 → màn Dự án báo
// "Không tải được giá sách" kèm lỗi thô. Dữ liệu trên Supabase vẫn NGUYÊN VẸN —
// chỉ cần chủ project nâng cấp plan hoặc gỡ spend cap (hoặc đợi reset quota
// tháng) là mọi thứ hoạt động lại. Helper này giúp route API nhận diện đúng
// loại lỗi kết nối (trả 503 + thông điệp tiếng Việt rõ ràng, hành động được),
// còn các lỗi khác vẫn giữ nguyên hành vi cũ (500 + message gốc).

// Dấu hiệu nhận biết lỗi KẾT NỐI DB (hạ tầng — không phải lỗi logic ứng dụng).
// Prisma/fetch hay nhúng mã lỗi (P1001…) hoặc câu tiếng Anh vào message/cause —
// match KHÔNG phân biệt hoa thường trên chuỗi message tổng hợp (e + cause chain).
const DB_CONNECTIVITY_MARKERS = [
  "timed out fetching a new connection", // Prisma pool timeout — lỗi đang gặp
  "connection pool",
  "connection terminated",
  "connection refused",
  "can't reach database server", // Prisma P1001
  "can't connect to database server", // Prisma P1004
  "error querying the database", // Prisma bọc lỗi query
  "p1001", // Prisma: Can't reach database server
  "p1004", // Prisma: format/URL sai khi máy chủ không trả lời
  "p1017", // Prisma: Server has closed the connection
  "econnrefused", // Node net: kết nối bị từ chối
  "etimedout", // Node net: hết thời gian chờ TCP
  "socket hang up", // socket bị cắt giữa chừng
  "fetch failed", // undici: fetch không tới được máy chủ
]

// Gộp message của lỗi + chuỗi cause (đệ quy có giới hạn) thành một chuỗi thường
// — Prisma hay bọc nhiều lớp: Error → cause → cause… mỗi lớp giữ một mảnh thông tin.
function concatErrorText(e: unknown): string {
  const parts: string[] = []
  let cur: unknown = e
  for (let depth = 0; cur != null && depth < 4; depth++) {
    if (typeof cur === "string") {
      parts.push(cur)
      break
    }
    if (cur instanceof Error) {
      parts.push(`${cur.name} ${cur.message}`)
      cur = (cur as { cause?: unknown }).cause
      continue
    }
    if (typeof cur === "object") {
      const o = cur as { message?: unknown; code?: unknown; cause?: unknown; error?: unknown }
      if (typeof o.message === "string") parts.push(o.message)
      if (typeof o.code === "string") parts.push(o.code)
      cur = o.cause ?? o.error
      continue
    }
    break
  }
  return parts.join(" ").toLowerCase()
}

/** true khi lỗi trông giống LỖI KẾT NỐI DB (pool timeout, mất kết nối, không tới được máy chủ). */
export function isDbConnectivityError(e: unknown): boolean {
  if (!e) return false
  const hay = concatErrorText(e)
  if (!hay) return false
  return DB_CONNECTIVITY_MARKERS.some((m) => hay.includes(m))
}

/** Thông điệp tiếng Việt rõ ràng, hành động được — thay cho lỗi Prisma thô khi DB không kết nối được. */
export function dbConnectivityMessage(): string {
  return "Không kết nối được kho dữ liệu Supabase (dự án the-source). Supabase đang tạm giới hạn dịch vụ vì dự án đã vượt quota egress tháng — API trả lỗi 402 exceed_egress_quota — và cổng Postgres 5432/6543 hiện không kết nối được từ sandbox, nên mọi truy vấn cơ sở dữ liệu đều hết thời gian chờ. Toàn bộ dữ liệu sách và bài viết vẫn an toàn trên Supabase — không mất gì. Để khôi phục: TB mở dashboard Supabase, nâng cấp plan hoặc gỡ spend cap (hoặc đợi quota reset đầu chu kỳ tháng), sau đó bấm nút tải lại. Đây là lỗi hạ tầng dịch vụ, không phải lỗi nội dung hay mã ứng dụng."
}

// ── DOWN-CACHE 60s (Phương án C · phần 2/2 — 19/12) ─────────────────────────
// Mỗi request rơi vào lỗi kết nối DB đều phải CHỜ pool timeout ~10s của Prisma
// trước khi catch kịp — screen Dự án nạp /api/books + manuscript + article nên
// một lần vào màn có thể treo 30-60s chỉ để rồi cũng nhận 503. Sau lỗi kết nối
// ĐẦU TIÊN, markDbDown() ghi mốc "DB đang mất kết nối"; các request kế tiếp
// isDbDownFast() trả true ngay lập tức → route fast-fail (503 nhanh) hoặc phục
// vụ từ db/book-snapshot.json, KHÔNG đợi pool timeout mỗi lần. TTL 60 giây để
// tự THỬ LẠI DB định kỳ: hết TTL thì request kế tiếp đỗ vào DB thật — nếu DB
// đã hồi phục thì mọi thứ tự lành về đúng hành vi cũ, nếu vẫn lỗi thì mốc được
// đặt lại. Cache nằm trên globalThis (sống theo server process, an toàn HMR).
type DbHealthGlobal = typeof globalThis & { __tsDbDownUntil?: number }
const dbg = globalThis as DbHealthGlobal

/** Đánh dấu DB đang mất kết nối — đặt mốc fast-fail trong 60 giây (gọi khi vừa bắt isDbConnectivityError). */
export function markDbDown(): void {
  dbg.__tsDbDownUntil = Date.now() + 60_000
}

/** true khi trong vòng 60s qua có lỗi kết nối DB chưa hết hạn — request nên fast-fail/fallback thay vì đợi pool timeout. */
export function isDbDownFast(): boolean {
  const until = dbg.__tsDbDownUntil
  return typeof until === "number" && Date.now() < until
}
