// TB 06/12 — KIỂM CHỨNG SAU PIPELINE 3 ĐỀ TÀI ĐẦU (ch9 Bảo mật RAG):
// (1) mỗi đề tài có 1 bài EN hoàn tất ở Cổng 2 (pending_gate2) kèm điểm review;
// (2) guard "ngưng phát sinh ý tưởng RAG" hoạt động: 0 ý tưởng mới sinh từ bài
//     (Idea.articleId trỏ vào 3 bài vừa viết) + AgentRun ghi SKIP;
// (3) 3 charter vẫn gán đúng sách + chương 9; RAGS-07 (TB duyệt hôm nay) đã
//     vào chương 5; Cổng 2 hàng đợi hiện đúng các bài.
import { db } from "@/lib/db"

const IDS = {
  "IDEA-2026-12-17": "c43406c3-6e52-4979-882d-f2a762edfa4e",
  "IDEA-2026-12-8": "7f820e28-fce3-4823-816e-661db22d1399",
  "IDEA-2026-12-9": "c933a838-8058-42d8-a938-8d7a63228616",
}

async function main() {
  const dayStart = new Date(Date.now() - 12 * 60 * 60 * 1000) // 12 giờ qua
  console.log("══ 1) BÀI THEO 3 ĐỀ TÀI ══")
  const articleIds: string[] = []
  for (const [code, id] of Object.entries(IDS)) {
    const proj = await db.project.findUnique({
      where: { id },
      include: { book: { select: { slug: true } }, chapter: { select: { title: true, order: true } } },
    })
    const arts = await db.article.findMany({
      where: { projectId: id, parentArticleId: null },
      include: { reviews: true },
      orderBy: { createdAt: "asc" },
    })
    const a = arts[arts.length - 1]
    if (!a) {
      console.log(`${code}: CHƯA CÓ BÀI`)
      continue
    }
    articleIds.push(a.id)
    const avg = a.reviews.length ? Math.round((a.reviews.reduce((s, r) => s + r.total, 0) / a.reviews.length) * 100) / 100 : null
    console.log(
      `${code}: status=${a.status} · ${a.wordCount} từ · review avg=${avg ?? "—"} · VI=${a.contentVi ? "xong" : "—"} · chương=${proj?.chapter ? `#${proj.chapter.order} ${proj.chapter.title}` : "?"}`,
    )
    console.log(`  bài: "${a.title.slice(0, 90)}"`)
    a.reviews.forEach((r) => console.log(`  review ${r.reviewer}: ${r.total}/10 ${r.verdict ? "PASS" : "FAIL"}`))
  }
  console.log("\n══ 2) GUARD Ý TƯỞNG RAG ══")
  const newIdeas = await db.idea.findMany({ where: { articleId: { in: articleIds } }, select: { id: true, question: true } })
  console.log(`ý tưởng mới sinh từ 3 bài này: ${newIdeas.length} (kỳ vọng 0 — guard chặn)`)
  newIdeas.forEach((i) => console.log(`  !! LỘT: ${i.question.slice(0, 80)}`))
  const skips = await db.agentRun.findMany({
    where: { action: "extract_ideas", resultSummary: { contains: "SKIP" }, createdAt: { gte: dayStart } },
    orderBy: { createdAt: "desc" },
    take: 6,
  })
  console.log(`AgentRun SKIP-trích-ý-tưởng 12h qua: ${skips.length}`)
  skips.forEach((r) => console.log(`  ${r.createdAt.toISOString().slice(11, 19)} — ${(r.resultSummary ?? "").slice(0, 110)}`))
  console.log("\n══ 3) TRẠNG THÁI CỔNG ══")
  const g2 = await db.gateDecision.findMany({ where: { gate: 2, decision: "pending" }, orderBy: { createdAt: "desc" } })
  console.log(`Cổng 2 đang chờ: ${g2.length} bài`)
  for (const d of g2.slice(0, 6)) {
    const a = await db.article.findUnique({ where: { id: d.entityId }, select: { title: true, status: true, projectId: true, project: { select: { code: true, chapter: { select: { title: true } } } } } })
    console.log(`  [${a?.project?.code ?? "?"}] "${(a?.title ?? "").slice(0, 70)}" · chương=${a?.project?.chapter?.title ?? "— (gán khi duyệt)"}`)
  }
  const ragBook = await db.book.findUnique({ where: { slug: "ban-do-cac-he-thong-rag-hien-dai" }, select: { id: true } })
  const ch9 = await db.chapter.findFirst({ where: { bookId: ragBook!.id, order: 9 }, select: { id: true } })
  const ch5 = await db.chapter.findFirst({ where: { bookId: ragBook!.id, order: 5 }, select: { id: true } })
  const inCh9 = await db.article.count({ where: { chapterId: ch9!.id, parentArticleId: null } })
  console.log(`\nChương 9 (chờ Cổng 2 gán): ${inCh9} bài đã vào chương (0 là đúng — gán khi TB duyệt Cổng 2)`)
  const ragso7 = await db.article.findFirst({ where: { slug: "the-optimal-sequence-for-addressing-retrieval-failures-in-rag-systems" }, select: { chapterId: true } })
  console.log(`RAGS-07 (TB duyệt 06/12): chương=${ragso7?.chapterId === ch5?.id ? "đúng ch5 ✓" : ragso7?.chapterId ? "khác" : "chưa gán?!"}`)
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
