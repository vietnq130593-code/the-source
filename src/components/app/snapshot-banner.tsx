// PHƯƠNG ÁN C (19/12 · phần 2/2) — BANNER AMBER "CHẾ ĐỘ SNAPSHOT CHỈ ĐỌC":
// xuất hiện trên các response mang cờ `snapshot` (DB mất kết nối → dữ liệu phục
// vụ từ db/book-snapshot.json). TB thấy rõ mình đang đọc BẢN CHỤP chụp lúc nào —
// đọc sách/bản thảo/bài đầy đủ, còn biên tập/gán bài tạm khoá chờ DB hồi phục.
// Dùng chung cho ProjectsScreen (giá sách) và BookEditor (trình biên tập).
import { TriangleAlert } from "lucide-react"
import { fmtDateTimeVN } from "@/components/app/format"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function SnapshotBanner({ snapshotAt }: { snapshotAt?: string }) {
  if (!snapshotAt) return null
  return (
    <Alert className="border-chart-4/40 bg-chart-4/5">
      <TriangleAlert className="size-4 text-chart-4" aria-hidden />
      <AlertTitle className="text-chart-4">Chế độ snapshot chỉ đọc</AlertTitle>
      <AlertDescription>
        <p>
          Đang xem bản lưu snapshot lúc <strong>{fmtDateTimeVN(snapshotAt)}</strong> — kho dữ liệu
          Supabase không kết nối được (402 egress). Đọc sách và bản thảo bình thường; các thao tác
          biên tập/gán bài tạm khoá đến khi DB khôi phục.
        </p>
      </AlertDescription>
    </Alert>
  )
}
