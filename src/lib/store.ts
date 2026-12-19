// App store — tab active + overview dùng chung giữa các màn + trigger chạy pha pipeline
"use client"
import { create } from "zustand"
import type { OverviewResponse } from "@/lib/types"

export type TabId = "dashboard" | "queue" | "library" | "projects" | "ideas" | "schedule" | "agents" | "settings"

/** Type guard: payload phải đủ các nhóm chính của overview thì mới cho vào store */
function isOverviewResponse(data: unknown): data is OverviewResponse {
  if (!data || typeof data !== "object") return false
  const d = data as Record<string, unknown>
  return (
    typeof d.today === "string" &&
    !!d.gates && typeof d.gates === "object" &&
    !!d.pipeline && typeof d.pipeline === "object" &&
    !!d.sources && typeof d.sources === "object" &&
    !!d.graph && typeof d.graph === "object" &&
    !!d.articles && typeof d.articles === "object" &&
    !!d.metrics && typeof d.metrics === "object" &&
    !!d.llm && typeof d.llm === "object"
  )
}

// FIX rà soát 11/2026: bỏ 2 state chết (overviewLoading, phaseToast — không
// component nào đọc) — trước đây poll 60s set chúng 2 lần khiến TOÀN BỘ
// component đăng ký useAppStore() re-render vô ích 4 lần/phút.
type AppState = {
  tab: TabId
  setTab: (t: TabId) => void
  overview: OverviewResponse | null
  // 19/12 — text lỗi từ /api/overview (vd 503 khi Supabase bị restricted) để màn
  // Bảng điều khiển hiển thị thông điệp rõ ràng thay vì skeleton vô hạn.
  overviewError: string | null
  refreshOverview: () => Promise<boolean>
}

export const useAppStore = create<AppState>((set) => ({
  tab: "dashboard",
  setTab: (t) => set({ tab: t }),
  overview: null,
  overviewError: null,
  refreshOverview: async () => {
    try {
      const res = await fetch("/api/overview", { cache: "no-store" })
      if (!res.ok) {
        // 19/12 — lấy text lỗi từ body {error} (thông điệp 503 kết nối DB…) thay vì
        // nuốt lỗi mất — Bảng điều khiển cần hiển thị cho TB thay vì skeleton mãi mãi.
        let msg = `Lỗi HTTP ${res.status}`
        try {
          const body = (await res.json()) as { error?: string }
          if (body?.error) msg = body.error
        } catch {
          // body không phải JSON (trang lỗi gateway) — giữ msg HTTP mặc định
        }
        set({ overviewError: msg })
        return false
      }
      const data = (await res.json()) as OverviewResponse
      // chống crash: payload lỗi (vd {error}) thiếu cấu trúc overview → bỏ qua,
      // giữ overview cũ/null thay vì set object thiếu field làm Home văng màn trắng
      if (!isOverviewResponse(data)) return false
      set({ overview: data, overviewError: null })
      return true
    } catch {
      // giữ nguyên data cũ khi lỗi mạng nhẹ
      return false
    }
  },
}))
