// TB 06/12 — TRÌNH CHẠY PIPELINE cho 3 đề tài đầu danh sách chốt
// (docs/RAG-BOOK-FINAL-PLAN.md · ch9 Bảo mật RAG — IDEA-2026-12-17, -8, -9).
// Bền bỉ qua bão 429: kích pha đúng loại (research khi chưa có bài/revision ·
// review khi bài kẹt draft/citation_checked/board_review), chờ job xong rồi mới
// kích lại — không chồng 2 job cùng đề tài. Kết thúc mỗi đề tài: chờ bản dịch VI
// tự động (gate2_package mở job dịch) trước khi sang đề tài kế — tránh tranh
// nhau rate limit LLM.
import { db } from "@/lib/db"

const BASE = "http://localhost:3000"
const TARGETS = [
  { code: "IDEA-2026-12-17", id: "c43406c3-6e52-4979-882d-f2a762edfa4e" },
  { code: "IDEA-2026-12-8", id: "7f820e28-fce3-4823-816e-661db22d1399" },
  { code: "IDEA-2026-12-9", id: "c933a838-8058-42d8-a938-8d7a63228616" },
]
const DEADLINE_MS = 6 * 60 * 60 * 1000 // trần tổng 6 tiếng
const MAX_FIRE = 40 // tối đa 40 lượt kích mỗi đề tài

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const log = (msg: string) => console.log(`[${new Date().toISOString().slice(11, 19)}] ${msg}`)

async function latestArticle(projectId: string) {
  const arts = await db.article.findMany({
    where: { projectId, parentArticleId: null },
    orderBy: { createdAt: "desc" },
    take: 1,
  })
  return arts[0] ?? null
}

async function runningJob(projectId: string) {
  const jobs = await db.job.findMany({
    where: { projectId, status: "running" },
    orderBy: { createdAt: "desc" },
    take: 1,
  })
  return jobs[0] ?? null
}

async function firePhase(phase: "research" | "review", projectId: string) {
  const race = Promise.race([
    fetch(`${BASE}/api/pipeline`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phase, projectId }),
    })
      .then(async (r) => `${r.status} ${JSON.stringify(await r.json().catch(() => ({}))).slice(0, 140)}`)
      .catch((e: Error) => `lỗi fetch: ${e.message.slice(0, 80)}`),
    sleep(45 * 60 * 1000).then(() => "chờ 45 phút hết — phía server vẫn chạy, bỏ chờ response"),
  ])
  log(`POST ${phase} → ${await race}`)
}

async function main() {
  const t0 = Date.now()
  for (const t of TARGETS) {
    log(`════════ ĐỀ TÀI ${t.code} ════════`)
    let fired = 0
    let doneNote = ""
    while (Date.now() - t0 < DEADLINE_MS) {
      const art = await latestArticle(t.id)
      if (art && ["pending_gate2", "approved", "scheduled", "published"].includes(art.status)) {
        doneNote = `HOÀN TẤT — bài lên Cổng 2: "${art.title.slice(0, 70)}" · ${art.wordCount} từ · status=${art.status}`
        log(doneNote)
        break
      }
      const job = await runningJob(t.id)
      if (job) {
        await sleep(30_000)
        continue
      }
      const proj = await db.project.findUnique({ where: { id: t.id }, select: { llmUsed: true, llmBudget: true } })
      if (proj && proj.llmUsed >= proj.llmBudget) {
        log(`HẾT TRẦN LLM (${proj.llmUsed}/${proj.llmBudget}) mà bài chưa lên Cổng 2 — dừng đề tài`)
        break
      }
      fired += 1
      if (fired > MAX_FIRE) {
        log(`vượt ${MAX_FIRE} lượt kích — dừng đề tài này`)
        break
      }
      if (!art || art.status === "revision") {
        await firePhase("research", t.id)
      } else {
        // draft/citation_checked/board_review — bài kẹt giữa chừng: pha review là lưới an toàn
        await firePhase("review", t.id)
      }
      await sleep(10_000)
    }
    // chờ bản dịch VI (gate2_package tự mở job) trước khi sang đề tài kế
    const art = await latestArticle(t.id)
    if (art && art.status === "pending_gate2" && !art.contentVi) {
      log(`chờ job dịch VI tự động (tối đa 25 phút)...`)
      const viT0 = Date.now()
      while (Date.now() - viT0 < 25 * 60 * 1000) {
        const a = await latestArticle(t.id)
        if (a?.contentVi) {
          log(`dịch VI xong — titleVi: ${(a.titleVi ?? "").slice(0, 60)}`)
          break
        }
        await sleep(20_000)
      }
    }
    log(`— kết đề tài ${t.code} —`)
  }
  log(`──── BẢNG KẾT QUẢ ────`)
  for (const t of TARGETS) {
    const art = await latestArticle(t.id)
    log(
      `${t.code}: ${
        art
          ? `status=${art.status} · "${art.title.slice(0, 55)}" · ${art.wordCount} từ · VI ${art.contentVi ? "xong" : "chưa"}`
          : "chưa có bài"
      }`,
    )
  }
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
