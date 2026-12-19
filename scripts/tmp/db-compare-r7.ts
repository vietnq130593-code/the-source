// So sánh body DB hiện tại với các bản local của đợt 8 (r7)
// Chạy: unset DATABASE_URL && bun scripts/tmp/db-compare-r7.ts
import { PrismaClient } from '@prisma/client'
import { readFileSync } from 'fs'

const db = new PrismaClient()

function words(s: string): number {
  return s.trim().split(/\s+/).filter(Boolean).length
}

async function main() {
  const sec = await db.bookSection.findFirst({
    where: { key: 'body:420a037e-a2aa-433f-832a-42148f6a4a69' },
    select: { contentMd: true, updatedAt: true },
  })
  if (!sec) throw new Error('Không tìm thấy body chương 7')
  console.log(`DB body hiện tại: ${words(sec.contentMd)} từ · ${(Buffer.byteLength(sec.contentMd, 'utf-8') / 1024).toFixed(1)} KB · updatedAt=${sec.updatedAt.toISOString()}`)

  const files = [
    'c7-r7-post7-reconstructed.md',
    'c7-r7-sim-post8.md',
    'c7-r6-body.md',
    'c7-r7-draft.md',
  ]
  console.log('\n--- FILE LOCAL ---')
  for (const f of files) {
    try {
      const t = readFileSync(`scripts/tmp/${f}`, 'utf-8')
      console.log(`${f}: ${words(t)} từ · ${(Buffer.byteLength(t, 'utf-8') / 1024).toFixed(1)} KB`)
    } catch {
      console.log(`${f}: KHÔNG TỒN TẠI`)
    }
  }

  // DB body có trùng với file nào?
  const post7 = readFileSync('scripts/tmp/c7-r7-post7-reconstructed.md', 'utf-8')
  const sim8 = readFileSync('scripts/tmp/c7-r7-sim-post8.md', 'utf-8')
  console.log('\nDB body === post7-reconstructed?', sec.contentMd.trim() === post7.trim())
  console.log('DB body === sim-post8?', sec.contentMd.trim() === sim8.trim())

  // Các heading §7.x trong DB body
  const heads = sec.contentMd.match(/^## .+$/gm) ?? []
  console.log('\n--- HEADING TRONG DB BODY ---')
  for (const h of heads) console.log('  ' + h.slice(0, 90))

  console.log('\n--- HEADING TRONG SIM-POST8 ---')
  const heads8 = sim8.match(/^## .+$/gm) ?? []
  for (const h of heads8) console.log('  ' + h.slice(0, 90))

  // §7.8 + §7.9 hiện tại trong DB
  const s78 = sec.contentMd.split(/^## /m).find((x) => x.startsWith('7.8'))
  const s79 = sec.contentMd.split(/^## /m).find((x) => x.startsWith('7.9'))
  console.log(`\n§7.8 trong DB: ${s78 ? words(s78) + ' từ' : 'KHÔNG CÓ'}`)
  console.log(`§7.9 trong DB: ${s79 ? words(s79) + ' từ' : 'KHÔNG CÓ'}`)

  const s78n = sim8.split(/^## /m).find((x) => x.startsWith('7.8'))
  const s79n = sim8.split(/^## /m).find((x) => x.startsWith('7.9'))
  console.log(`§7.8 trong sim-post8: ${s78n ? words(s78n) + ' từ' : 'KHÔNG CÓ'}`)
  console.log(`§7.9 trong sim-post8: ${s79n ? words(s79n) + ' từ' : 'KHÔNG CÓ'}`)
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error('LỖI:', e?.message ?? e)
    process.exit(1)
  })
