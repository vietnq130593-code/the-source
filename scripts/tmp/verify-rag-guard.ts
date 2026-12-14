// TB 06/12 — XÁC MINH GUARD "ngưng phát sinh ý tưởng RAG" (agents/ideas.ts):
// quét TOÀN BỘ project trong DB qua isRagProject() 3 tầng (sách RAG → ý tưởng
// gốc có field họ RAG → từ khoá đặc trưng) rồi chia nhóm:
//  (a) sách RAG → phải 100% bị chặn (qua bookSlug)
//  (b) sách tâm lý × ML → phải 0% bị chặn (regex không sượt)
//  (c) standalone (bookId=null) → in chi tiết đề tài bị chặn/không — đối chiếu
//      backlog charter RAG standalone bắt đúng, đề tài tâm lý không sượt.
import { db } from "@/lib/db"
import { isRagProject } from "@/lib/agents/ideas"

function textOf(p: { title: string | null; researchQuestions: unknown; keywords: unknown }) {
  const qs = ((p.researchQuestions as { q: string }[] | null) ?? []).map((x) => String(x?.q ?? ""))
  const kws = ((p.keywords as string[] | null) ?? []).map((k) => String(k ?? ""))
  return { questions: qs, keywords: kws }
}

async function main() {
  const projects = await db.project.findMany({
    include: { book: { select: { slug: true, title: true } } },
    orderBy: { code: "asc" },
  })
  const ideaFields = new Map<string, string | null>()
  for (const p of projects) {
    const idea = await db.idea.findFirst({ where: { convertedProjectId: p.id }, select: { field: true } })
    ideaFields.set(p.id, idea?.field ?? null)
  }
  const groups: Record<string, { blocked: typeof projects; passed: typeof projects }> = {
    rag: { blocked: [], passed: [] },
    psycho: { blocked: [], passed: [] },
    standalone: { blocked: [], passed: [] },
  }
  for (const p of projects) {
    const t = textOf(p)
    const blocked = isRagProject({
      bookSlug: p.book?.slug ?? null,
      ideaField: ideaFields.get(p.id) ?? null,
      title: p.title,
      ...t,
    })
    const g = p.book?.slug === "ban-do-cac-he-thong-rag-hien-dai" ? "rag" : p.book ? "psycho" : "standalone"
    groups[g][blocked ? "blocked" : "passed"].push(p)
  }
  console.log(`TỔNG project: ${projects.length}`)
  console.log(`\n[a] SÁCH RAG (${groups.rag.blocked.length + groups.rag.passed.length}): chặn ${groups.rag.blocked.length} · lọt ${groups.rag.passed.length}`)
  groups.rag.passed.forEach((p) => console.log(`   !! LỘT: ${p.code} — ${(p.title ?? "").slice(0, 90)}`))
  console.log(`\n[b] SÁCH KHÁC/tâm lý (${groups.psycho.blocked.length + groups.psycho.passed.length}): chặn ${groups.psycho.blocked.length} · cho qua ${groups.psycho.passed.length}`)
  groups.psycho.blocked.forEach((p) => console.log(`   !! SƯỢT (false positive): ${p.code} — ${(p.title ?? "").slice(0, 90)}`))
  console.log(`\n[c] STANDALONE (${groups.standalone.blocked.length + groups.standalone.passed.length}): chặn RAG ${groups.standalone.blocked.length} · cho qua ${groups.standalone.passed.length}`)
  console.log("   — BỊ CHẶN (RAG — đúng ý):")
  groups.standalone.blocked.forEach((p) => console.log(`     ${p.code} · ${p.status.slice(0, 14).padEnd(14)} ${(p.title ?? "").slice(0, 95)}`))
  console.log("   — CHO QUA (không phải RAG — kiểm tra từng cái có sượt không):")
  groups.standalone.passed.forEach((p) => console.log(`     ${p.code} · ${p.status.slice(0, 14).padEnd(14)} ${(p.title ?? "").slice(0, 95)}`))
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
