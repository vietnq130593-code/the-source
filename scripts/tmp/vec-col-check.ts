import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()
async function main() {
  const cols = await db.$queryRawUnsafe<{ column_name: string; data_type: string }[]>(
    `SELECT column_name, data_type FROM information_schema.columns WHERE table_name='GraphNode' ORDER BY ordinal_position`
  )
  console.log('GraphNode columns:', cols.map(c => `${c.column_name}:${c.data_type}`).join(' | '))
  const idx = await db.$queryRawUnsafe<{ indexname: string }[]>(
    `SELECT indexname FROM pg_indexes WHERE tablename='GraphNode'`
  )
  console.log('Indexes:', idx.map(i => i.indexname).join(', '))
}
main().then(() => db.$disconnect()).catch(e => { console.error(e.message); process.exit(1) })
