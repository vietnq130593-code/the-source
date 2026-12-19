// Xác định trạng thái bản thảo sách RAG: chương nào có body, chương nào còn thiếu
// Chạy: unset DATABASE_URL && bun scripts/tmp/db-book-status.ts
import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  const book = await db.book.findUnique({
    where: { slug: 'ban-do-cac-he-thong-rag-hien-dai' },
    include: { chapters: { orderBy: { order: 'asc' } } },
  })
  if (!book) throw new Error('Không tìm thấy sách')
  console.log(`SÁCH: ${book.title} (lang=${book.lang})`)
  const secs = await db.bookSection.findMany({ where: { bookId: book.id }, select: { key: true, contentMd: true, updatedAt: true } })
  const bodyKeys = new Map(secs.filter((s) => s.key.startsWith('body:')).map((s) => [s.key.slice(5), s]))

  console.log('\n--- DANH SÁCH CHƯƠNG (theo order) ---')
  for (const ch of book.chapters) {
    const body = bodyKeys.get(ch.id)
    const nArts = await db.article.count({ where: { chapterId: ch.id } })
    const size = body ? (Buffer.byteLength(body.contentMd, 'utf-8') / 1024).toFixed(1) : '0'
    console.log(
      `#${ch.order} [${ch.id.slice(0, 8)}] "${ch.title}" — ${nArts} bài — body ${size}KB ${body ? '✓ có (' + body.updatedAt.toISOString().slice(0, 10) + ')' : '✗ THIẾU'}`
    )
  }
  const otherKeys = secs.filter((s) => !s.key.startsWith('body:'))
  console.log('\n--- SECTION ĐẶC BIỆT ---')
  for (const s of otherKeys)
    console.log(`  ${s.key}: ${(Buffer.byteLength(s.contentMd, 'utf-8') / 1024).toFixed(1)} KB (${s.updatedAt.toISOString().slice(0, 10)})`)

  console.log('\n--- BÀI THEO CHƯƠNG (published?) ---')
  for (const ch of book.chapters) {
    const arts = await db.article.findMany({
      where: { chapterId: ch.id },
      orderBy: { chapterOrder: 'asc' },
      select: { title: true, status: true, wordCount: true, chapterOrder: true, contentVi: true, contentMd: true },
    })
    console.log(`\n#${ch.order} ${ch.title}`)
    for (const a of arts)
      console.log(
        `   ${String(a.chapterOrder ?? '-').padStart(2)} [${a.status}] ${(a.wordCount ?? 0)}w — ${a.title.slice(0, 70)}`
      )
  }
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error('LỖI:', e?.message ?? e)
    process.exit(1)
  })
