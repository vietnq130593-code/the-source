// TB 06/12 — điều tra 3 charter đầu danh sách chốt (docs/RAG-BOOK-FINAL-PLAN.md)
// trước khi duyệt Cổng 1 + chạy pipeline research.
import { db } from "@/lib/db"

async function main() {
  const codes = ["IDEA-2026-12-17", "IDEA-2026-12-8", "IDEA-2026-12-9"]
  const projects = await db.project.findMany({
    where: { code: { in: codes } },
    include: { book: { select: { id: true, slug: true, title: true } }, chapter: { select: { id: true, title: true, order: true } } },
  })
  for (const p of projects) {
    const arts = await db.article.count({ where: { projectId: p.id } })
    console.log("──────────────────────────────")
    console.log(`code=${p.code} · status=${p.status} · llmUsed=${p.llmUsed}/${p.llmBudget}`)
    console.log(`title=${p.title}`)
    console.log(`book=${p.book ? `${p.book.slug} (${p.book.title})` : "null"} · chapter=${p.chapter ? `#${p.chapter.order} ${p.chapter.title}` : "null"}`)
    console.log(`articles=${arts}`)
    const qs = (p.researchQuestions as { q: string }[]) ?? []
    console.log(`researchQuestions (${qs.length}):`)
    qs.forEach((x, i) => console.log(`  ${i + 1}. ${x.q.slice(0, 220)}`))
    const gate1 = await db.gateDecision.findFirst({ where: { gate: 1, entityId: p.id }, orderBy: { createdAt: "desc" } })
    console.log(`gate1=${gate1 ? `${gate1.decision} @ ${gate1.decidedAt?.toISOString() ?? "pending"}` : "chưa có hàng"}`)
  }
  // Sách hiện có trong hệ thống
  const books = await db.book.findMany({ include: { _count: { select: { projects: true, chapters: true } } } })
  console.log("\n──────────────────────────────\nSÁCH:")
  books.forEach((b) => console.log(`- ${b.slug} "${b.title}" · ${b._count.chapters} chương · ${b._count.projects} charter`))
  // Chương 9 của sách RAG
  const ragBook = await db.book.findUnique({ where: { slug: "ban-do-cac-he-thong-rag-hien-dai" }, include: { chapters: { orderBy: { order: "asc" } } } })
  if (ragBook) {
    console.log(`\nChương sách RAG (theo order):`)
    ragBook.chapters.forEach((c) => console.log(`  #${c.order} — ${c.title}`))
  }
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
