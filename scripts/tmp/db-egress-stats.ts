// Đo lường egress: pg_stat + DB size + đếm truy vấn lớn
// Chạy: unset DATABASE_URL && bun scripts/tmp/db-egress-stats.ts
import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  console.log('=== DATABASE SIZE ===')
  const size = await db.$queryRawUnsafe<{ pg_size_pretty: string; bytes: string }[]>(
    `SELECT pg_size_pretty(pg_database_size('postgres')) AS pg_size_pretty, pg_database_size('postgres')::text AS bytes`
  )
  console.log(`  DB size: ${size[0].pg_size_pretty} (${(Number(size[0].bytes) / 1024 / 1024).toFixed(1)} MB)`)

  console.log('\n=== PG_STAT_DATABASE (thống kê kết nối/tuple từ lần reset cuối) ===')
  const stats = await db.$queryRawUnsafe<
    { datname: string; numbackends: string; tup_returned: string; tup_fetched: string; tup_inserted: string; tup_updated: string; xact_commit: string; stats_reset: string | null }[]
  >(`SELECT datname, numbackends::text, tup_returned::text, tup_fetched::text, tup_inserted::text, tup_updated::text, xact_commit::text, stats_reset FROM pg_stat_database WHERE datname = current_database()`)
  for (const s of stats) {
    const fetched = Number(s.tup_fetched)
    const returned = Number(s.tup_returned)
    console.log(`  datname=${s.datname} xact_commit=${s.xact_commit}`)
    console.log(`  tup_fetched=${(fetched / 1e6).toFixed(1)}M tup_returned=${(returned / 1e6).toFixed(1)}M`)
    console.log(`  tup_inserted=${(Number(s.tup_inserted) / 1e3).toFixed(1)}K tup_updated=${(Number(s.tup_updated) / 1e3).toFixed(1)}K`)
    console.log(`  stats_reset=${s.stats_reset ?? '(chưa bao giờ)'}`)
  }

  console.log('\n=== KÍCH THƯỚC CÁC BẢNG LỚN ===')
  const tables = await db.$queryRawUnsafe<{ relname: string; pg_size_pretty: string; n_live_tup: string }[]>(
    `SELECT c.relname, pg_size_pretty(pg_total_relation_size(c.oid)) AS pg_size_pretty, c.reltuples::bigint::text AS n_live_tup
     FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
     WHERE n.nspname = 'public' AND c.relkind = 'r'
     ORDER BY pg_total_relation_size(c.oid) DESC LIMIT 15`
  )
  for (const t of tables) console.log(`  ${t.relname.padEnd(22)} ${t.pg_size_pretty.padStart(10)} rows~${t.n_live_tup}`)

  console.log('\n=== EMBED COLUMN TỔNG DUNG LƯỢNG (bảng public) ===')
  const embedStats = await db.$queryRawUnsafe<{ relname: string; total: string; cnt: string; avg: string }[]>(
    `SELECT c.relname,
       pg_size_pretty(sum(octet_length(t.embed))::bigint) AS total,
       count(*)::text AS cnt,
       pg_size_pretty(avg(octet_length(t.embed))::bigint) AS avg
     FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
     CROSS JOIN LATERAL (SELECT 1) x
     LEFT JOIN LATERAL (SELECT embed FROM public."GraphNode" LIMIT 0) t ON false
     WHERE false GROUP BY c.relname`
  ).catch(() => [] as { relname: string; total: string; cnt: string; avg: string }[])
  if (!embedStats.length) {
    const gn = await db.$queryRawUnsafe<{ total: string; cnt: string }[]>(
      `SELECT pg_size_pretty(sum(octet_length(embed))::bigint) AS total, count(*)::text AS cnt FROM public."GraphNode" WHERE embed IS NOT NULL`
    )
    console.log(`  GraphNode.embed: ${gn[0].total} (${gn[0].cnt} rows)`)
    const gc = await db.$queryRawUnsafe<{ total: string; cnt: string }[]>(
      `SELECT pg_size_pretty(sum(octet_length(embed))::bigint) AS total, count(*)::text AS cnt FROM public."GraphCommunity" WHERE embed IS NOT NULL`
    )
    console.log(`  GraphCommunity.embed: ${gc[0].total} (${gc[0].cnt} rows)`)
    const a = await db.$queryRawUnsafe<{ total: string; cnt: string }[]>(
      `SELECT pg_size_pretty(sum(octet_length(embed))::bigint) AS total, count(*)::text AS cnt FROM public."Article" WHERE embed IS NOT NULL`
    )
    console.log(`  Article.embed: ${a[0].total} (${a[0].cnt} rows)`)
    const sr = await db.$queryRawUnsafe<{ total: string; cnt: string }[]>(
      `SELECT pg_size_pretty(sum(octet_length(raw::text))::bigint) AS total, count(*)::text AS cnt FROM public."Source" WHERE raw IS NOT NULL`
    )
    console.log(`  Source.raw JSON: ${sr[0].total} (${sr[0].cnt} rows)`)
    const dd = await db.$queryRawUnsafe<{ total: string; cnt: string }[]>(
      `SELECT pg_size_pretty(sum(octet_length(embed))::bigint) AS total, count(*)::text AS cnt FROM public."DomainDigest" WHERE embed IS NOT NULL`
    )
    console.log(`  DomainDigest.embed: ${dd[0].total} (${dd[0].cnt} rows)`)
  }

  console.log('\n=== PG_STAT_ACTIVITY HIỆN TẠI ===')
  const act = await db.$queryRawUnsafe<{ count: string }[]>(
    `SELECT count(*)::text AS count FROM pg_stat_activity WHERE datname = current_database()`
  )
  console.log(`  Kết nối đang mở: ${act[0].count}`)

  console.log('\n=== SCHEMA supabase nội bộ (metrics?) ===')
  const schemas = await db.$queryRawUnsafe<{ nspname: string }[]>(
    `SELECT nspname FROM pg_namespace WHERE nspname NOT LIKE 'pg_%' AND nspname != 'information_schema' ORDER BY nspname`
  )
  console.log('  ' + schemas.map((s) => s.nspname).join(', '))
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error('LỖI:', e?.message ?? e)
    process.exit(1)
  })
