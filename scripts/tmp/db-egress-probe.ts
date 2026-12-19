// Probe Supabase DB: kết nối + đếm thực thể + kích thước embed (nguồn egress)
// Chạy: unset DATABASE_URL && bun scripts/tmp/db-egress-probe.ts
import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  console.log('=== KẾT NỐI SUPABASE POSTGRES ===')
  const books = await db.book.findMany({
    select: { id: true, slug: true, title: true, lang: true, status: true, createdAt: true },
  })
  for (const b of books) console.log(`Book: ${b.slug} | ${b.title} | lang=${b.lang} | ${b.status}`)

  for (const b of books) {
    const chapters = await db.chapter.count({ where: { bookId: b.id } })
    const sections = await db.bookSection.count({ where: { bookId: b.id } })
    const articles = await db.article.count({
      where: { chapter: { bookId: b.id } },
    })
    console.log(`  chapters=${chapters} bookSections=${sections} articles=${articles}`)

    // Kích thước bản thảo từng phần (tổng bytes contentMd)
    const secs = await db.bookSection.findMany({
      where: { bookId: b.id },
      select: { key: true, contentMd: true },
    })
    let total = 0
    for (const s of secs) {
      const size = Buffer.byteLength(s.contentMd ?? '', 'utf-8')
      if (size > 0) console.log(`    section ${s.key}: ${(size / 1024).toFixed(1)} KB`)
      total += size
    }
    console.log(`    TỔNG bản thảo: ${(total / 1024).toFixed(1)} KB`)
  }

  console.log('\n=== ĐẾM THỰC THỂ TOÀN KHO ===')
  const counts = {
    sources: await db.source.count(),
    articles: await db.article.count(),
    projects: await db.project.count(),
    graphNodes: await db.graphNode.count(),
    graphEdges: await db.graphEdge.count(),
    graphCommunities: await db.graphCommunity.count(),
    domainDigests: await db.domainDigest.count(),
    ideas: await db.idea.count(),
    jobs: await db.job.count(),
    jobSteps: await db.jobStep.count(),
    agentRuns: await db.agentRun.count(),
    reviews: await db.review.count(),
    retrievalEvals: await db.retrievalEval.count(),
    articleMetrics: await db.articleMetric.count(),
    mediaAssets: await db.mediaAsset.count(),
    bookSections: await db.bookSection.count(),
  }
  for (const [k, v] of Object.entries(counts)) console.log(`  ${k}: ${v}`)

  console.log('\n=== PHÂN TÍCH CỘT EMBED (JSON vector 2048 chiều — nguồn egress) ===')
  // Đếm node có embed + ước lượng bytes
  const nodesWithEmbed = await db.graphNode.count({ where: { embed: { not: null } } })
  const sample = await db.graphNode.findMany({
    where: { embed: { not: null } },
    select: { embed: true },
    take: 50,
  })
  const avgEmbed = sample.length
    ? sample.reduce((s, n) => s + Buffer.byteLength(n.embed ?? '', 'utf-8'), 0) / sample.length
    : 0
  console.log(`  GraphNode có embed: ${nodesWithEmbed} node`)
  console.log(`  Embed trung bình: ${(avgEmbed / 1024).toFixed(2)} KB/node → tổng ước tính ${(nodesWithEmbed * avgEmbed / 1024 / 1024).toFixed(1)} MB embed thuần`)

  const artsWithEmbed = await db.article.count({ where: { embed: { not: null } } })
  const commWithEmbed = await db.graphCommunity.count({ where: { embed: { not: null } } })
  const digWithEmbed = await db.domainDigest.count({ where: { embed: { not: null } } })
  console.log(`  Article embed: ${artsWithEmbed} · Community embed: ${commWithEmbed} · Digest embed: ${digWithEmbed}`)

  // Source.raw — JSON thô OpenAlex
  const srcWithRaw = await db.source.count({ where: { raw: { not: null } } })
  console.log(`  Source có raw JSON: ${srcWithRaw}`)

  // Article contentMd / contentVi tổng dung lượng
  const arts = await db.article.findMany({ select: { contentMd: true, contentVi: true, appendix: true } })
  let artBytes = 0
  for (const a of arts) {
    artBytes += Buffer.byteLength(a.contentMd ?? '', 'utf-8') + Buffer.byteLength(a.contentVi ?? '', 'utf-8')
  }
  console.log(`  Tổng contentMd+contentVi các bài: ${(artBytes / 1024 / 1024).toFixed(2)} MB`)

  console.log('\n=== JOB GẦN ĐÂY (định mực egress pipeline) ===')
  const jobs = await db.job.findMany({
    orderBy: { createdAt: 'desc' },
    take: 15,
    select: { jobType: true, status: true, createdAt: true, finishedAt: true },
  })
  for (const j of jobs)
    console.log(
      `  ${j.createdAt.toISOString().slice(0, 16)} ${j.jobType.padEnd(12)} ${j.status} ${
        j.finishedAt ? '→ ' + j.finishedAt.toISOString().slice(11, 16) : ''
      }`
    )

  console.log('\n=== RETRIEVAL EVAL (shadow — truy vấn lặp lại) ===')
  console.log(`  retrievalEvals: ${counts.retrievalEvals}`)
  const evalRuns = await db.retrievalEval.groupBy({ by: ['runId'], _count: true, take: 999 })
  console.log(`  số đợt eval riêng biệt: ${evalRuns.length}`)
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error('LỖI:', e?.message ?? e)
    process.exit(1)
  })
