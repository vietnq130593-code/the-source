#!/usr/bin/env node
// scripts/build-book-snapshot.mjs — C-1 · Phương án C (đi) phần 1/2 (19/12): dựng SNAPSHOT
// CHỈ-ĐỌC cục bộ của toàn bộ dữ liệu module Dự án (giá sách + bản thảo biên tập + trình đọc)
// → db/book-snapshot.json, để phần 2 dựng fallback chỉ-đọc khi Supabase không tới được.
//
// BỐI CẢNH: Supabase RESTRICTED 402 exceed_egress_quota — TCP 5432/6543 chặn, Prisma pool timeout,
// NHƯNG Management API control-plane (api.supabase.com) chạy được: POST /v1/projects/{ref}/
// database/query nhận SQL trực tiếp (khuôn scripts/tmp/c7-r8-sql-db.mjs đợt 9 — Bearer token
// SUPABASE_MGMT_TOKEN, dollar-quote $q$...$q$ cho mọi giá trị chuỗi). Script này kéo Book /
// Chapter / Article / Review / BookSection MỘT LẦN bằng EXPLICIT COLUMN LISTS duy nhất:
//   · 0 SELECT * — mọi query liệt kê cột từng tên
//   · 0 cột embed / vector / graph — Article.embed KHÔNG bao giờ chạm; bảng GraphNode/
//     ArticleChunk KHÔNG bao giờ đọc
//
// KỶ LUẬT EGRESS (TB chỉ thị): tổng ≤ 4MB — đo bằng cộng dồn byte UTF-8 thân HTTP response
// của TẤT CẢ query (in cuối lượt chạy). Dữ liệu thô nếu kéo trọn cả EN lẫn VI ~6MB, nên phần
// NỘI DUNG chọn lọc theo NGÔN NGỮ SÁCH (Book.lang — đúng cách các route đọc):
//   · Sách lang="en" (RAG): giữ contentMd (EN = bản thảo + trình đọc); contentVi (bản dịch
//     preview ~1,6MB) KHÔNG kéo nội dung — mọi route chỉ đọc CỜ viReady (boolean tính sẵn
//     trong SQL: contentVi && titleVi) chứ không đọc chuỗi; rows con bản dịch VI của sách EN
//     (contentMd ~1,6MB) chỉ giữ META (slug/title/lang/wordCount/…) phục vụ bảng translations
//     của trình đọc — mở trực tiếp slug VI của sách EN sẽ degrade (phần 2 trả 404/lời nhắc).
//     Sách EN không route nào đọc contentVi làm nội dung → KHÔNG MẤT GÌ với fallback.
//   · Sách lang≠"en" (Tâm lý học × Machine Learning, vi): giữ ĐỦ contentMd + contentVi +
//     rows con contentMd — bản thảo pickOriginal dùng contentVi, trình đọc 2 ngôn ngữ đủ.
//
// SCHEMA ĐẦU RA db/book-snapshot.json (phần 2 code chống schema này — xem thêm self-check):
// {
//   builtAt: ISO, source: "supabase-sql-control-plane",
//   books:    [{ id, slug, title, subtitle, description, domain, coverImage, status, lang, author, createdAt }]        // createdAt ISO
//   chapters: [{ id, bookId, title, description, order, createdAt }]                                                    // theo sách, order asc
//   articles: [{ id, projectId, projectCode, projectDomain, slug, title, titleVi, summary, tier, lang, status,
//               githubPath, contentMd, contentVi, wordCount, viReady, settings, appendix, chapterId, chapterOrder,
//               parentArticleId, publishedAt, createdAt, updatedAt }]
//             // — parents (chapterId ≠ null, parentArticleId = null) trước: theo chương (order) rồi
//             //   chapterOrder/createdAt; — sau: rows con bản dịch (parentArticleId ≠ null) theo parent.
//             // contentVi: chỉ khác null cho bài của sách lang≠en. contentMd của row con: chỉ khác
//             // null cho con của sách lang≠en. viReady = cờ (contentVi && titleVi) đo lúc snapshot.
//   reviews:  [{ articleId, total }]                                                                                    // mọi review của các article đã kéo
//   sections: [{ bookId, key, contentMd, createdAt, updatedAt }]                                                        // BookSection theo key asc từng sách
// }
//
// Chạy: node scripts/build-book-snapshot.mjs   (hoặc bun — thuần Node core, 0 dependency)
// Token đọc từ .env bằng fs (KHÔNG tin process.env — shell có thể export giá trị rác).

import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(import.meta.dirname, "..")
const ENV_FILE = path.join(ROOT, ".env")
const OUT_FILE = path.join(ROOT, "db", "book-snapshot.json")
const DEFAULT_REF = "vshwqexftsftwxavgavo" // chỉ dùng cho project của TB
const TAG = "$q$" // dollar-quote tag — assert không xuất hiện trong giá trị

// ── .env (fs, không process.env) ───────────────────────────────────────────
function readEnv(key) {
  if (!fs.existsSync(ENV_FILE)) throw new Error(`Không tìm thấy ${ENV_FILE}`)
  const m = fs.readFileSync(ENV_FILE, "utf8").match(new RegExp(`^${key}=(.+)$`, "m"))
  return m ? m[1].trim() : null
}
const TOKEN = readEnv("SUPABASE_MGMT_TOKEN")
const REF = readEnv("SUPABASE_PROJECT_REF") || DEFAULT_REF
if (!TOKEN) throw new Error(".env thiếu SUPABASE_MGMT_TOKEN — không thể gọi Management API")

// ── Control-plane client (khuôn c7-r8-sql-db.mjs) ───────────────────────────
const egress = { queries: 0, bytes: 0, maxResponse: 0, log: [] }
async function query(sql, label = "") {
  let lastErr = null
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(`https://api.supabase.com/v1/projects/${REF}/database/query`, {
        method: "POST",
        headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({ query: sql }),
      })
      const text = await res.text()
      if (!res.ok) throw new Error(`MGMT-SQL HTTP ${res.status}: ${text.slice(0, 300)}`)
      const n = Buffer.byteLength(text, "utf8")
      egress.queries += 1
      egress.bytes += n
      egress.maxResponse = Math.max(egress.maxResponse, n)
      const rows = JSON.parse(text)
      egress.log.push(`${label || "sql"} → ${rows.length} dòng · ${(n / 1024).toFixed(1)}KB`)
      return rows
    } catch (e) {
      lastErr = e
      if (attempt === 1) await new Promise((r) => setTimeout(r, 800)) // 1 retry — chống glitch mạng
    }
  }
  throw lastErr
}
const q = (s) => {
  const str = String(s)
  if (str.includes(TAG)) throw new Error(`giá trị chứa dollar-quote tag ${TAG} — từ chối`)
  return TAG + str + TAG
}
const idList = (ids) => ids.map(q).join(",")

// ── Chuẩn hoá giá trị Postgres → JSON snapshot ─────────────────────────────
// Prisma DateTime ↔ Postgres "timestamp without time zone" (UTC wall time) — MGMT API trả
// chuỗi "YYYY-MM-DD HH:MM:SS[.fff]". Thay " "→"T", thêm "Z" = đúng kết quả toISOString()
// mà app nhận qua Prisma. Cột json (settings/appendix) về object — nếu API trả chuỗi thì parse.
const iso = (v) => {
  if (v == null) return null
  if (typeof v === "string") {
    const m = v.match(/^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2}(?:\.\d+)?)$/)
    if (m) return `${m[1]}T${m[2]}Z`
    const d = new Date(v)
    return isNaN(d.getTime()) ? v : d.toISOString()
  }
  return v
}
const jsonVal = (v) => {
  if (typeof v === "string") {
    try { return JSON.parse(v) } catch { return v }
  }
  return v ?? null
}
const countWords = (text) => (String(text ?? "").trim().match(/\S+/g) || []).length // = book-manuscript.ts

// ── CỘT TÊN (explicit — duy nhất nơi khai báo cột, 0 SELECT *) ─────────────
const BOOK_COLS = `"id","slug","title","subtitle","description","domain","coverImage","status","lang","author","createdAt"`
const CHAPTER_COLS = `"id","bookId","title","description","order","createdAt"`
// contentVi/contentMd được THAY bằng NULL::text theo ngôn ngữ sách (xem đầu file) — tên cột giữ
// nguyên để converter phần 2 chỉ đọc 1 schema. viReady luôn tính từ CỘT THẬT trong SQL.
const parentCols = (viLang) => `
  a."id", a."projectId", p."code" AS "projectCode", p."domain" AS "projectDomain",
  a."slug", a."title", a."titleVi", a."summary", a."tier", a."lang", a."status", a."githubPath",
  a."contentMd", ${viLang ? `a."contentVi"` : `NULL::text AS "contentVi"`}, a."wordCount",
  (a."contentVi" IS NOT NULL AND a."contentVi" <> '' AND a."titleVi" IS NOT NULL) AS "viReady",
  a."settings", a."appendix", a."chapterId", a."chapterOrder", a."parentArticleId",
  a."publishedAt", a."createdAt", a."updatedAt"`
const childCols = (viLang) => `
  a."id", a."projectId", p."code" AS "projectCode", p."domain" AS "projectDomain",
  a."slug", a."title", a."titleVi", a."summary", a."tier", a."lang", a."status", a."githubPath",
  ${viLang ? `a."contentMd"` : `NULL::text AS "contentMd"`}, NULL::text AS "contentVi", a."wordCount",
  false AS "viReady",
  a."settings", a."appendix", a."chapterId", a."chapterOrder", a."parentArticleId",
  a."publishedAt", a."createdAt", a."updatedAt"`

// ── PULL ───────────────────────────────────────────────────────────────────
console.log(`# build-book-snapshot — ref ${REF} — ${new Date().toISOString()}`)

// 1) Books — WHERE status <> archived (đúng /api/books), createdAt asc
const booksRaw = await query(
  `SELECT ${BOOK_COLS} FROM "Book" WHERE "status" <> 'archived' ORDER BY "createdAt" ASC`,
  "books",
)
const books = booksRaw.map((b) => ({ ...b, createdAt: iso(b.createdAt) }))
const bookLang = new Map(books.map((b) => [b.id, b.lang !== "en"])) // true = sách VI (giữ contentVi/con full)
console.log(`books: ${books.map((b) => `${b.slug} (lang=${b.lang})`).join(" · ")}`)

// 2) Chapters — theo từng sách (giữ nhóm), order asc, createdAt asc (đúng include của app)
const chapters = []
for (const b of books) {
  const rows = await query(
    `SELECT ${CHAPTER_COLS} FROM "Chapter" WHERE "bookId"=${q(b.id)} ORDER BY "order" ASC, "createdAt" ASC`,
    `chapters ${b.slug}`,
  )
  for (const r of rows) chapters.push({ ...r, createdAt: iso(r.createdAt) })
}

// 3) BookSections — key list từng sách (nhỏ) rồi MỖI KEY MỘT QUERY (phản ứng lớn nhất ~161KB —
//    trong dải đã chứng minh đợt 8-11, không tạo response ~800MB-scale)
const sections = []
for (const b of books) {
  const keys = await query(
    `SELECT "key" FROM "BookSection" WHERE "bookId"=${q(b.id)} ORDER BY "key" ASC`,
    `section-keys ${b.slug}`,
  )
  for (const k of keys) {
    const rows = await query(
      `SELECT "bookId","key","contentMd","createdAt","updatedAt" FROM "BookSection"
       WHERE "bookId"=${q(b.id)} AND "key"=${q(k.key)} LIMIT 1`,
      `section ${b.slug}:${k.key}`,
    )
    for (const r of rows) {
      sections.push({ bookId: r.bookId, key: r.key, contentMd: r.contentMd, createdAt: iso(r.createdAt), updatedAt: iso(r.updatedAt) })
    }
  }
}

// 4) Article parents — bài gốc EN gán chương (parentArticleId IS NULL — đúng include /api/books
//    và loadChaptersMeta), TỪNG CHƯƠNG một query (chunk an toàn egress), sort khớp app:
//    chapterOrder asc (null sau cùng) rồi createdAt asc
const articles = []
for (const ch of chapters) {
  const vi = bookLang.get(ch.bookId)
  const rows = await query(
    `SELECT ${parentCols(vi)}
     FROM "Article" a LEFT JOIN "Project" p ON p."id" = a."projectId"
     WHERE a."chapterId"=${q(ch.id)} AND a."parentArticleId" IS NULL
     ORDER BY a."chapterOrder" ASC, a."createdAt" ASC`,
    `parents ch:${ch.title.slice(0, 34)}`,
  )
  for (const r of rows) articles.push(normArticle(r))
}
const parents = articles.slice() // parents trước, theo chương

// 5) Article children — bản dịch VI (parentArticleId → parent đã kéo): trình đọc cần
//    translations (slug/title/lang) + nội dung khi mở slug VI trực tiếp. Sách VI: full
//    contentMd; sách EN: meta-only (kỷ luật egress, xem đầu file).
const chapterBook = new Map(chapters.map((c) => [c.id, c.bookId])) // chapterId → bookId → bookLang
const parentIdsByLang = { vi: [], en: [] }
for (const a of parents) parentIdsByLang[bookLang.get(chapterBook.get(a.chapterId)) ? "vi" : "en"].push(a.id)
for (const viLang of [true, false]) {
  const ids = parentIdsByLang[viLang ? "vi" : "en"]
  for (let i = 0; i < ids.length; i += 25) {
    const chunk = ids.slice(i, i + 25)
    const rows = await query(
      `SELECT ${childCols(viLang)}
       FROM "Article" a LEFT JOIN "Project" p ON p."id" = a."projectId"
       WHERE a."parentArticleId" IN (${idList(chunk)})
       ORDER BY a."createdAt" ASC`,
      `children ${viLang ? "vi-full" : "en-meta"} ${i}-${i + chunk.length}`,
    )
    for (const r of rows) articles.push(normArticle(r))
  }
}

function normArticle(r) {
  return {
    id: r.id,
    projectId: r.projectId ?? null,
    projectCode: r.projectCode ?? null,
    projectDomain: r.projectDomain ?? null,
    slug: r.slug,
    title: r.title,
    titleVi: r.titleVi ?? null,
    summary: r.summary ?? null,
    tier: r.tier,
    lang: r.lang,
    status: r.status,
    githubPath: r.githubPath ?? null,
    contentMd: r.contentMd ?? null,
    contentVi: r.contentVi ?? null,
    wordCount: r.wordCount ?? null,
    viReady: r.viReady === true,
    settings: jsonVal(r.settings),
    appendix: jsonVal(r.appendix),
    chapterId: r.chapterId ?? null,
    chapterOrder: r.chapterOrder ?? null,
    parentArticleId: r.parentArticleId ?? null,
    publishedAt: iso(r.publishedAt),
    createdAt: iso(r.createdAt),
    updatedAt: iso(r.updatedAt),
  }
}

// 6) Reviews — articleId + total cho MỌI article đã kéo (đúng chỗ avgScore /api/books)
const pulledIds = articles.map((a) => a.id)
const reviews = []
for (let i = 0; i < pulledIds.length; i += 50) {
  const chunk = pulledIds.slice(i, i + 50)
  const rows = await query(
    `SELECT "articleId","total" FROM "Review" WHERE "articleId" IN (${idList(chunk)})
     ORDER BY "articleId" ASC, "createdAt" ASC`,
    `reviews ${i}-${i + chunk.length}`,
  )
  for (const r of rows) reviews.push({ articleId: r.articleId, total: r.total })
}

// ── GHI FILE ───────────────────────────────────────────────────────────────
const payload = {
  builtAt: new Date().toISOString(),
  source: "supabase-sql-control-plane",
  books,
  chapters,
  articles,
  reviews,
  sections,
}
fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
fs.writeFileSync(OUT_FILE, JSON.stringify(payload), "utf8") // 0 indentation — file nhỏ
const fileBytes = fs.statSync(OUT_FILE).size

console.log(`\nĐÃ GHI ${OUT_FILE}`)
console.log(`books ${books.length} · chapters ${chapters.length} · articles ${articles.length} (parents ${parents.length} + children ${articles.length - parents.length}) · reviews ${reviews.length} · sections ${sections.length}`)
console.log(`egress: ${egress.queries} queries · ${(egress.bytes / 1024 / 1024).toFixed(2)}MB · max response ${(egress.maxResponse / 1024).toFixed(1)}KB`)
console.log(`file: ${(fileBytes / 1024).toFixed(1)}KB`)

// ── SELF-CHECK (tích hợp — chạy lại từ FILE, không từ bộ nhớ) ────────────────
const snap = JSON.parse(fs.readFileSync(OUT_FILE, "utf8"))
const problems = []
const expect = (cond, msg) => { if (!cond) problems.push(msg) }

expect(snap.books.length === 2, "books != 2")
const rag = snap.books.find((b) => b.slug === "ban-do-cac-he-thong-rag-hien-dai")
expect(!!rag, "thiếu sách RAG ban-do-cac-he-thong-rag-hien-dai")

// toàn vẹn tham chiếu
const bookIds = new Set(snap.books.map((b) => b.id))
const parentIds = new Set(snap.articles.filter((a) => !a.parentArticleId).map((a) => a.id))
const allIds = new Set(snap.articles.map((a) => a.id))
expect(snap.chapters.every((c) => bookIds.has(c.bookId)), "chapter có bookId lạ")
expect(snap.sections.every((s) => bookIds.has(s.bookId)), "section có bookId lạ")
expect(snap.articles.every((a) => a.chapterId === null || snap.chapters.some((c) => c.id === a.chapterId)), "article gán chương ngoài snapshot")
expect(snap.articles.filter((a) => a.parentArticleId).every((a) => parentIds.has(a.parentArticleId)), "child trỏ parent ngoài snapshot")
expect(snap.reviews.every((r) => allIds.has(r.articleId)), "review trỏ article ngoài snapshot")

console.log(`\n── SELF-CHECK ${OUT_FILE} ──`)
for (const b of snap.books) {
  const chs = snap.chapters.filter((c) => c.bookId === b.id)
  const par = snap.articles.filter((a) => a.chapterId && !a.parentArticleId && chs.some((c) => c.id === a.chapterId))
  const kids = snap.articles.filter((a) => a.parentArticleId && par.some((p) => p.id === a.parentArticleId))
  const secs = snap.sections.filter((s) => s.bookId === b.id)
  const rvs = snap.reviews.filter((r) => par.some((p) => p.id === r.articleId)).length
  console.log(`SÁCH "${b.title}" (${b.slug} · lang=${b.lang}${b.author ? " · " + b.author : ""}): ${chs.length} chương · ${par.length} bài gốc · ${kids.length} bản dịch · ${secs.length} section · ${rvs} review`)
}

// per-chapter: tổng wordCount bài gốc (status != rejected — đúng aggregate /api/books)
// + số từ body:<chapterId> (countWords — đúng thuật toán book-manuscript.ts)
const ragChapters = snap.chapters.filter((c) => c.bookId === rag.id)
console.log(`RAG per-chapter (bài gốc != rejected) — cột wordCount (aggregate /api/books) vs body: (countWords):`)
const expectedBody = { 4: 21020, 5: 20443, 6: 24139 } // đợt-11: ch5-series 21.020 · ch6-series 20.443 · ch7 24.139
for (const ch of ragChapters) {
  const arts = snap.articles.filter((a) => a.chapterId === ch.id && !a.parentArticleId && a.status !== "rejected")
  const sum = arts.reduce((s, a) => s + (a.wordCount ?? 0), 0)
  const body = snap.sections.find((s) => s.key === `body:${ch.id}`)
  const bodyWords = body ? countWords(body.contentMd) : null
  const exp = expectedBody[ch.order]
  const flag = exp != null && bodyWords != null ? (Math.abs(bodyWords - exp) <= 2 ? `✓ khớp đợt-11 (${exp})` : `✗ LỆCH đợt-11 (${exp})`) : ""
  console.log(`  order ${ch.order} "${ch.title}": ${arts.length} bài · ${sum.toLocaleString("de-DE")} từ (wordCount)${bodyWords != null ? ` · body: ${bodyWords.toLocaleString("de-DE")} từ ${flag}` : " · chưa có body"}`)
  if (exp != null && bodyWords != null && Math.abs(bodyWords - exp) > 2) problems.push(`body order ${ch.order} = ${bodyWords} ≠ ${exp}`)
}

// sections keys + preface + article:<id> overrides
const ragSections = snap.sections.filter((s) => s.bookId === rag.id)
const kinds = { preface: 0, body: 0, lead: 0, article: 0, "conclusion/references/appendix": 0 }
for (const s of ragSections) {
  if (s.key === "preface") kinds.preface++
  else if (s.key.startsWith("body:")) kinds.body++
  else if (s.key.startsWith("lead:")) kinds.lead++
  else if (s.key.startsWith("article:")) kinds.article++
  else kinds["conclusion/references/appendix"]++
}
console.log(`sections RAG: ${JSON.stringify(kinds)} — keys: ${ragSections.map((s) => s.key.slice(0, 18)).join(", ")}`)
expect(kinds.preface === 1, "thiếu section preface")
if (kinds.article === 0) console.log(`  (0 override article:<id> — đúng DB hiện tại: outline dựng mục bài từ Article.contentMd trực tiếp, chưa có bản đè riêng bài nào)`)

// cờ viReady + chính sách nội dung sách EN
const ragParents = snap.articles.filter((a) => a.chapterId && !a.parentArticleId && a.chapterId && ragChapters.some((c) => c.id === a.chapterId))
const viReadyCount = ragParents.filter((a) => a.viReady).length
console.log(`RAG parents: ${ragParents.length} · viReady=true: ${viReadyCount} (contentVi giữ chỗ bằng cờ — nội dung VI của sách EN không kéo, theo kỷ luật egress)`)

// embed/graph: KHÔNG cột nào trong SQL (xem BOOK_COLS/CHAPTER_COLS/parentCols/childCols);
// asserts bằng cấu trúc — không có key nào khác schema trong file
const articleKeys = Object.keys(snap.articles[0] ?? {}).sort().join(",")
console.log(`articles row keys: ${articleKeys}`)
expect(!articleKeys.includes("embed"), "cột embed lọt vào snapshot!")

console.log(`\nkết luận self-check: ${problems.length === 0 ? "PASS — mọi kiểm tra khớp" : "FAIL"}`)
if (problems.length) {
  for (const p of problems) console.error(`  ✗ ${p}`)
  process.exit(1)
}
console.log(`egress tổng (cả lượt): ${(egress.bytes / 1024 / 1024).toFixed(2)}MB / ngân sách 4MB · ${egress.queries} queries · file ${(fileBytes / 1024 / 1024).toFixed(2)}MB`)
