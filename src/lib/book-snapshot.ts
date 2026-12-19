// PHƯƠNG ÁN C — FALLBACK SNAPSHOT CHỈ ĐỌC (19/12/2026 · TB lệnh 'Phương án C đi',
// phần 2/2): db/book-snapshot.json (commit 313316e · builder scripts/build-book-snapshot.mjs)
// là bản chụp CỤC BỘ toàn bộ Book/Chapter/Article/Review/BookSection kéo qua SQL
// control-plane trong đợt Supabase 402 exceed_egress_quota. Module này đọc bản
// chụp đó và dựng response CÙNG HÌNH DẠNG với các route live:
//   · getBooksSnapshotResponse()          — mirror GET /api/books
//   · getManuscriptSnapshotResponse(id,?) — mirror GET /api/books/[id]/manuscript (+ ?key=)
//   · getArticleSnapshotResponse(slug)    — mirror GET /api/library/[slug]
// Route live chỉ gọi hàm này khi (1) down-cache báo DB đang mất kết nối, hoặc
// (2) bắt được lỗi kết nối DB trong catch — DB khoẻ lại thì toàn bộ code paths
// cũ chạy nguyên xi, snapshot không dính vào đường nóng.
//
// GHI CHÚ DỮ LIỆU (quan trọng — quyết định vài điểm mirror):
//   · BookArticle rows: EN book (lang=en) có contentMd đầy đủ nhưng contentVi
//     bị builder bỏ (tiết kiệm egress) — cờ `viReady` ĐÃ TIỀN TÍNH và giữ
//     nguyên trong snapshot → mọi nơi live tính `!!(contentVi && titleVi)`
//     thì đây DÙNG CỜ ĐÃ LƯU, KHÔNG tính lại từ contentVi.
//   · Bản VI con của sách EN chỉ là meta (contentMd=null) — trình đọc mở
//     slug đó sẽ thấy "Bài chưa có nội dung hiển thị" (suy giảm dịu, đã được
//     TB chấp nhận; khi DB hồi phục thì đọc bình thường).
//   · Review snapshot chỉ có {articleId, total} (đủ tính avgScore cho giá
//     sách); ReviewCard đầy đủ (reviewer/verdict/scores…) KHÔNG có → trình
//     đọc phục vụ mảng reviews rỗng, kèm sources/publish/metrics rỗng.
//   · Section key "body:<chapterId>" giữ TOÀN VĂN chương đã biên tập trọn
//     (ch7 = 24.139 từ) — bản thảo biên tập đọc được trọn vẹn từ snapshot.
//
// Module THUẦN dữ liệu (không import db/Prisma) — chỉ đọc file + ánh xạ hình dạng.

import { readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { stripBannedParts } from "@/lib/article-sanitize"
import { splitManuscriptPages } from "@/lib/manuscript-pages"
import {
  WORDS_PER_PAGE,
  type ArticleDetail,
  type BookCard,
  type BookChapter,
  type BookChapterArticle,
  type BooksResponse,
  type ManuscriptBookInfo,
  type ManuscriptHeading,
  type ManuscriptResponse,
  type ManuscriptSectionContent,
  type ManuscriptSectionMeta,
  type ManuscriptSectionStatus,
  type ManuscriptStats,
} from "@/lib/types"

// ── Hình dạng các row trong db/book-snapshot.json ──────────────────────────
type SnapshotBook = {
  id: string
  slug: string
  title: string
  subtitle: string | null
  description: string | null
  domain: string
  coverImage: string | null
  status: string
  lang: string
  author: string | null
  createdAt: string
}

type SnapshotChapter = {
  id: string
  bookId: string
  title: string
  description: string | null
  order: number
  createdAt: string
}

type SnapshotArticle = {
  id: string
  projectId: string | null
  projectCode: string | null
  projectDomain: string | null
  slug: string
  title: string
  titleVi: string | null
  summary: string | null
  tier: string
  lang: string
  status: string
  githubPath: string | null
  contentMd: string | null
  contentVi: string | null
  wordCount: number | null
  viReady: boolean
  settings: Record<string, unknown> | null
  appendix: unknown
  chapterId: string | null
  chapterOrder: number | null
  parentArticleId: string | null
  publishedAt: string | null
  createdAt: string
  updatedAt: string
}

type SnapshotReview = { articleId: string; total: number }

type SnapshotSection = {
  bookId: string
  key: string
  contentMd: string
  createdAt: string
  updatedAt: string
}

type BookSnapshot = {
  builtAt: string
  source: string
  books: SnapshotBook[]
  chapters: SnapshotChapter[]
  articles: SnapshotArticle[]
  reviews: SnapshotReview[]
  sections: SnapshotSection[]
}

// ── Nạp file (cache theo globalThis + mtime — chỉ parse lại khi file đổi) ──
type SnapshotCache = { mtimeMs: number; data: BookSnapshot }
const g = globalThis as typeof globalThis & { __tsBookSnapshot?: SnapshotCache }

function snapshotPath(): string {
  return join(process.cwd(), "db", "book-snapshot.json")
}

function loadSnapshot(): BookSnapshot | null {
  try {
    const path = snapshotPath()
    const mtimeMs = statSync(path).mtimeMs
    if (g.__tsBookSnapshot && g.__tsBookSnapshot.mtimeMs === mtimeMs) {
      return g.__tsBookSnapshot.data
    }
    const data = JSON.parse(readFileSync(path, "utf8")) as BookSnapshot
    g.__tsBookSnapshot = { mtimeMs, data }
    return data
  } catch {
    return null // file chưa có / hỏng → route tự coi như không có snapshot
  }
}

/** true khi db/book-snapshot.json tồn tại và đọc được — route mới dám fallback. */
export function snapshotAvailable(): boolean {
  return loadSnapshot() !== null
}

// ── Helpers dùng chung ─────────────────────────────────────────────────────
// ánh xạ index theo khoá (bắt chước bài viết — payload read-only nên dựng 1 lần / request)
function reviewTotalsByArticle(snap: BookSnapshot): Map<string, number[]> {
  const map = new Map<string, number[]>()
  for (const r of snap.reviews) {
    const cur = map.get(r.articleId)
    if (cur) cur.push(r.total)
    else map.set(r.articleId, [r.total])
  }
  return map
}

function avgScore(totals: number[] | undefined): number | null {
  if (!totals || totals.length === 0) return null
  const sum = totals.reduce((s, t) => s + t, 0)
  return Math.round((sum / totals.length) * 100) / 100
}

// So sánh thời gian trên chuỗi ISO — parse về epoch cho chắc chắn (chuỗi ISO
// chuẩn cũng so sánh được từ điển, nhưng parse khỏi tranh cãi format).
function isoTime(iso: string): number {
  return Date.parse(iso)
}

// ── GIÁ SÁCH — mirror /api/books (route live: sắp xếp, avgScore, viReady, bộ
// đếm counted/published, tổng từ + quy đổi trang) ───────────────────────────
export function getBooksSnapshotResponse(): BooksResponse {
  const snap = loadSnapshot()
  if (!snap) return { books: [] } // không xảy ra trên thực tế (route đã check snapshotAvailable trước)
  const reviews = reviewTotalsByArticle(snap)
  const books = snap.books
    .filter((b) => b.status !== "archived") // mirror where: status != archived
    .sort((x, y) => isoTime(x.createdAt) - isoTime(y.createdAt)) // orderBy createdAt asc
    .map((b): BookCard => {
      const chapters: BookChapter[] = snap.chapters
        .filter((c) => c.bookId === b.id)
        .sort((x, y) => x.order - y.order || isoTime(x.createdAt) - isoTime(y.createdAt))
        .map((c): BookChapter => {
          const arts = snap.articles
            .filter((a) => a.parentArticleId === null && a.chapterId === c.id)
            .sort(
              (x, y) =>
                (x.chapterOrder ?? 999) - (y.chapterOrder ?? 999) ||
                isoTime(x.createdAt) - isoTime(y.createdAt),
            )
          const mapped: BookChapterArticle[] = arts.map((a) => ({
            id: a.id,
            slug: a.slug,
            title: a.title,
            status: a.status,
            tier: a.tier,
            lang: a.lang,
            wordCount: a.wordCount,
            avgScore: avgScore(reviews.get(a.id)),
            // 19/12 — cờ viReady đã TIỀN TÍNH trong snapshot (builder tính từ
            // contentVi+titleVi lúc chụp); KHÔNG tính lại từ contentVi (bỏ rồi).
            viReady: a.viReady === true,
            createdAt: a.createdAt,
            chapterOrder: a.chapterOrder,
          }))
          return { id: c.id, title: c.title, description: c.description, order: c.order, articles: mapped }
        })
      const all = chapters.flatMap((c) => c.articles)
      const counted = all.filter((a) => a.status !== "rejected")
      const published = counted.filter((a) => ["published", "scheduled"].includes(a.status))
      const totalWords = counted.reduce((s, a) => s + (a.wordCount ?? 0), 0)
      const totalWordsPublished = published.reduce((s, a) => s + (a.wordCount ?? 0), 0)
      return {
        id: b.id,
        slug: b.slug,
        title: b.title,
        subtitle: b.subtitle,
        description: b.description,
        domain: b.domain,
        coverImage: b.coverImage,
        status: b.status,
        createdAt: b.createdAt,
        chapterCount: chapters.length,
        articleCount: counted.length,
        publishedCount: published.length,
        totalWords,
        estimatedPages: Math.round(totalWords / WORDS_PER_PAGE),
        totalWordsPublished,
        chapters,
      }
    })
  return { books, snapshot: true as const, snapshotAt: snap.builtAt }
}

// ── BẢN THẢO — mirror book-manuscript.ts (outline + nội dung một mục) ──────
// Khóa mục bản thảo: preface | conclusion | references | appendix | lead:<uuid> | body:<uuid> | article:<uuid>
const KEY_RE = /^(preface|conclusion|references|appendix|lead:[0-9a-f-]{36}|body:[0-9a-f-]{36}|article:[0-9a-f-]{36})$/

function isValidSectionKey(key: string): boolean {
  return KEY_RE.test(key)
}

const CUSTOM_LABELS_VI: Record<string, string> = {
  preface: "Lời nói đầu",
  conclusion: "Lời kết",
  references: "Tham khảo",
  appendix: "Phụ lục",
}

const CUSTOM_LABELS_EN: Record<string, string> = {
  preface: "Preface",
  conclusion: "Conclusion",
  references: "References",
  appendix: "Appendix",
}

function labelsFor(lang: string): Record<string, string> {
  return lang === "en" ? CUSTOM_LABELS_EN : CUSTOM_LABELS_VI
}

function countWords(text: string): number {
  return (text.trim().match(/\S+/g) || []).length
}

// Làm sạch nội dung — mirror cleanForManuscript trong book-manuscript.ts (để
// ranh giới chia trang outline ↔ khung nội dung khớp nhau tuyệt đối).
function cleanForManuscript(raw: string | null | undefined): string {
  const { contentMd } = stripBannedParts((raw ?? "").replace(/\r\n/g, "\n"))
  return contentMd
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<link\b[^>]*>/gi, "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .trim()
}

// Mục lục con (heading ##/### + số trang) — cùng thuật toán chia trang chia sẻ
// server/client (splitManuscriptPages), input phải clean giống lúc hiển thị.
function headingsOf(raw: string | null | undefined): ManuscriptHeading[] {
  const content = cleanForManuscript(raw)
  if (!content) return []
  return splitManuscriptPages(content).headings
}

// Bối cảnh một cuốn sách trong snapshot (chapters + sections + parents đã sắp xếp)
type BookContext = {
  book: SnapshotBook
  bookLang: "vi" | "en"
  chapters: (SnapshotChapter & { articles: SnapshotArticle[] })[]
  overrides: Map<string, SnapshotSection>
}

function buildBookContext(snap: BookSnapshot, bookId: string): BookContext | null {
  const book = snap.books.find((b) => b.id === bookId)
  if (!book) return null
  const bookLang: "vi" | "en" = book.lang === "en" ? "en" : "vi"
  const chapters = snap.chapters
    .filter((c) => c.bookId === book.id)
    .sort((x, y) => x.order - y.order || isoTime(x.createdAt) - isoTime(y.createdAt))
    .map((c) => ({
      ...c,
      articles: snap.articles
        .filter((a) => a.parentArticleId === null && a.status !== "rejected" && a.chapterId === c.id)
        .sort(
          (x, y) =>
            (x.chapterOrder ?? 999) - (y.chapterOrder ?? 999) ||
            isoTime(x.createdAt) - isoTime(y.createdAt),
        ),
    }))
  const overrides = new Map(
    snap.sections.filter((s) => s.bookId === book.id).map((s) => [s.key, s]),
  )
  return { book, bookLang, chapters, overrides }
}

function toBookInfo(b: SnapshotBook): ManuscriptBookInfo {
  return {
    id: b.id,
    slug: b.slug,
    title: b.title,
    subtitle: b.subtitle,
    description: b.description,
    domain: b.domain,
    coverImage: b.coverImage,
    lang: b.lang === "en" ? "en" : "vi",
    author: b.author,
  }
}

// hasVi: live tính từ (contentVi && titleVi); snapshot đã bỏ contentVi của sách
// EN nhưng giữ CỜ viReady tiền tính (cùng định nghĩa lúc chụp) → dùng cờ đó.
function hasViOf(a: SnapshotArticle): boolean {
  return a.viReady === true
}

// chọn nội dung gốc theo ngôn ngữ cuốn sách — mirror pickOriginal
function pickOriginal(
  bookLang: string,
  a: { contentMd: string | null; contentVi: string | null },
): { content: string; langUsed: "vi" | "en" } {
  if (bookLang === "en") return { content: a.contentMd ?? "", langUsed: "en" }
  if (a.contentVi) return { content: a.contentVi, langUsed: "vi" }
  return { content: a.contentMd ?? "", langUsed: "en" }
}

/**
 * GET /api/books/[bookId]/manuscript từ snapshot.
 * · Không có key  → ManuscriptResponse (outline + thống kê — mirror manuscriptOutline).
 * · Có key        → ManuscriptSectionContent (nội dung một mục — mirror manuscriptSectionContent).
 * · null          → sách/khóa không có trong snapshot (route trả 503 + thông điệp kết nối).
 */
export function getManuscriptSnapshotResponse(
  bookId: string,
  key?: string,
): ManuscriptResponse | ManuscriptSectionContent | null {
  const snap = loadSnapshot()
  if (!snap) return null
  const ctx = buildBookContext(snap, bookId)
  if (!ctx) return null
  const flags = { snapshot: true as const, snapshotAt: snap.builtAt }

  if (key) {
    if (!isValidSectionKey(key)) return null
    return manuscriptSectionSnapshot(snap, ctx, key, flags)
  }
  return manuscriptOutlineSnapshot(ctx, flags)
}

// mirror manuscriptOutline(bookId) — cấu trúc mục lục + thống kê
function manuscriptOutlineSnapshot(
  ctx: BookContext,
  flags: { snapshot: true; snapshotAt: string },
): ManuscriptResponse {
  const { book, bookLang, chapters, overrides } = ctx
  const labels = labelsFor(bookLang)
  const sections: ManuscriptSectionMeta[] = []

  const pushCustom = (key: string) => {
    const row = overrides.get(key)
    const content = row?.contentMd ?? ""
    const nonEmpty = content.trim().length > 0
    sections.push({
      key,
      kind: key === "preface" ? "front" : "back",
      label: labels[key],
      chapterIndex: null,
      chapterTitle: null,
      articleIndex: null,
      wordCount: nonEmpty ? countWords(content) : 0,
      status: nonEmpty ? "edited" : "empty",
      langUsed: null,
      hasVi: false,
      updatedAt: row?.updatedAt ?? null,
      headings: headingsOf(content),
    })
  }

  pushCustom("preface")
  for (const [ci, ch] of chapters.entries()) {
    // CHƯƠNG HOÀN CHỈNH: đã có bản biên tập trọn (body:) → MỘT mục duy nhất
    const bodyKey = `body:${ch.id}`
    const bodyRow = overrides.get(bodyKey)
    const bodyContent = bodyRow?.contentMd ?? ""
    if (bodyContent.trim().length > 0) {
      sections.push({
        key: bodyKey,
        kind: "chapter",
        label: bookLang === "en" ? "Full chapter text" : "Toàn văn chương",
        chapterIndex: ci,
        chapterTitle: ch.title,
        articleIndex: null,
        wordCount: countWords(bodyContent),
        status: "edited",
        langUsed: null,
        hasVi: false,
        updatedAt: bodyRow?.updatedAt ?? null,
        headings: headingsOf(bodyContent),
      })
      continue
    }
    // đoạn mở chương (lead) — ban đầu để trống
    const leadKey = `lead:${ch.id}`
    const leadRow = overrides.get(leadKey)
    const leadContent = leadRow?.contentMd ?? ""
    const leadNonEmpty = leadContent.trim().length > 0
    sections.push({
      key: leadKey,
      kind: "chapter-lead",
      label: bookLang === "en" ? `Chapter ${ci + 1} opening` : `Đoạn mở chương ${ci + 1}`,
      chapterIndex: ci,
      chapterTitle: ch.title,
      articleIndex: null,
      wordCount: leadNonEmpty ? countWords(leadContent) : 0,
      status: leadNonEmpty ? "edited" : "empty",
      langUsed: null,
      hasVi: false,
      updatedAt: leadRow?.updatedAt ?? null,
      headings: headingsOf(leadContent),
    })
    for (const [ai, a] of ch.articles.entries()) {
      const row = overrides.get(`article:${a.id}`)
      const edited = !!(row && row.contentMd.trim().length > 0)
      const vi = hasViOf(a)
      sections.push({
        key: `article:${a.id}`,
        kind: "article",
        label: bookLang === "en" ? a.title : vi ? (a.titleVi ?? a.title) : a.title,
        chapterIndex: ci,
        chapterTitle: ch.title,
        articleIndex: ai,
        wordCount: edited ? countWords(row!.contentMd) : (a.wordCount ?? 0),
        status: edited ? "edited" : "original",
        langUsed: edited ? null : bookLang === "vi" ? (vi ? "vi" : "en") : null,
        hasVi: vi,
        updatedAt: row?.updatedAt ?? null,
        headings: edited ? headingsOf(row!.contentMd) : null,
      })
    }
  }
  pushCustom("conclusion")
  pushCustom("references")
  pushCustom("appendix")

  // thống kê — mirror đúng các bộ đếm của manuscriptOutline
  const articleSections = sections.filter((s) => s.kind === "article")
  const totalWords = sections.reduce((s, x) => s + x.wordCount, 0)
  const editedWords = sections.filter((s) => s.status === "edited").reduce((s, x) => s + x.wordCount, 0)
  const materialWords = sections
    .filter((s) => s.kind === "article" && s.status === "original")
    .reduce((s, x) => s + x.wordCount, 0)
  const stats: ManuscriptStats = {
    chapterCount: chapters.length,
    articleCount: chapters.reduce((s, c) => s + c.articles.length, 0),
    publishedCount: chapters.reduce(
      (s, c) => s + c.articles.filter((a) => ["published", "scheduled"].includes(a.status)).length,
      0,
    ),
    totalWords,
    estimatedPages: Math.round(totalWords / WORDS_PER_PAGE),
    editedWords,
    editedPages: Math.round(editedWords / WORDS_PER_PAGE),
    materialWords,
    pendingChapters: chapters.filter((ch) => !(overrides.get(`body:${ch.id}`)?.contentMd ?? "").trim()).length,
    editedSections: sections.filter((s) => s.status === "edited").length,
    missingVi: bookLang === "en" ? 0 : articleSections.filter((s) => s.hasVi === false).length,
    bookLang,
    generatedAt: new Date().toISOString(),
  }
  return { book: toBookInfo(book), stats, sections, ...flags }
}

// mirror manuscriptSectionContent(bookId, key) — nội dung đầy đủ một mục
function manuscriptSectionSnapshot(
  snap: BookSnapshot,
  ctx: BookContext,
  key: string,
  flags: { snapshot: true; snapshotAt: string },
): ManuscriptSectionContent | null {
  const { book, bookLang, chapters, overrides } = ctx
  const labels = labelsFor(bookLang)

  // khóa hợp lệ của sách (custom luôn hợp lệ; lead/body phải thuộc chương của sách;
  // article phải được gán vào chương của sách) — mirror resolveSectionKey
  if (key in labels) {
    const row = overrides.get(key)
    const content = cleanForManuscript(row?.contentMd)
    const nonEmpty = content.length > 0
    return {
      key,
      contentMd: content,
      status: nonEmpty ? "edited" : "empty",
      wordCount: nonEmpty ? countWords(content) : 0,
      langUsed: null,
      updatedAt: row?.updatedAt ?? null,
      ...flags,
      chapter: null,
      article: null,
    }
  }
  const [tag, id] = key.split(":")
  if (tag === "lead" || tag === "body") {
    const ch = chapters.find((c) => c.id === id)
    if (!ch) return null
    const row = overrides.get(key)
    const content = cleanForManuscript(row?.contentMd)
    const nonEmpty = content.length > 0
    return {
      key,
      contentMd: content,
      status: nonEmpty ? "edited" : "empty",
      wordCount: nonEmpty ? countWords(content) : 0,
      langUsed: null,
      updatedAt: row?.updatedAt ?? null,
      ...flags,
      chapter: { id: ch.id, title: ch.title, order: ch.order },
      article: null,
    }
  }
  if (tag === "article") {
    const a = snap.articles.find((x) => x.id === id && x.chapterId)
    const ch = a ? chapters.find((c) => c.id === a.chapterId) : undefined
    if (!a || !ch) return null
    const row = overrides.get(key)
    const hasVi = hasViOf(a)
    let content: string
    let status: ManuscriptSectionStatus
    let langUsed: ManuscriptSectionContent["langUsed"]
    if (row && row.contentMd.trim().length > 0) {
      content = cleanForManuscript(row.contentMd)
      status = "edited"
      langUsed = null
    } else {
      const picked = pickOriginal(book.lang, a)
      content = cleanForManuscript(picked.content)
      status = "original"
      // sách VI: gắn nhãn bản VI/EN; sách EN: EN là chuẩn, không nhãn
      langUsed = bookLang === "en" ? null : picked.langUsed
    }
    const settings = a.settings ?? {}
    return {
      key,
      contentMd: content,
      status,
      wordCount: countWords(content),
      langUsed,
      updatedAt: row?.updatedAt ?? null,
      ...flags,
      chapter: { id: ch.id, title: ch.title, order: ch.order },
      article: {
        id: a.id,
        slug: a.slug,
        title: a.title,
        displayTitle: bookLang === "en" ? a.title : hasVi ? (a.titleVi ?? a.title) : a.title,
        status: a.status,
        tier: a.tier,
        publishedAt: a.publishedAt,
        createdAt: a.createdAt,
        wordCountOriginal: a.wordCount,
        hasVi,
        viEditedByTb: settings.viEditedByTb === true,
        sources: [], // snapshot không kéo ArticleSource — SourcesList tự ẩn khi rỗng
      },
    }
  }
  return null
}

// ── TRÌNH ĐỌC — mirror /api/library/[slug] (ArticleDetail) ─────────────────
/**
 * GET /api/library/[slug] từ snapshot — null khi slug không có trong snapshot.
 * Snapshot không có ArticleSource/Schedule/ArticleMetric/review đầy đủ →
 * sources/publish/metrics/reviews phục vụ mảng RỖNG (trình đọc tự ẩn các khối).
 */
export function getArticleSnapshotResponse(slug: string): ArticleDetail | null {
  const snap = loadSnapshot()
  if (!snap) return null
  const a = snap.articles.find((x) => x.slug === slug)
  if (!a) return null
  const parent = a.parentArticleId
    ? snap.articles.find((p) => p.id === a.parentArticleId)
    : undefined
  const translations = snap.articles
    .filter((t) => t.parentArticleId === a.id)
    .map((t) => ({ slug: t.slug, title: t.title, lang: t.lang }))
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    summary: a.summary,
    tier: a.tier,
    lang: a.lang,
    status: a.status,
    wordCount: a.wordCount,
    publishedAt: a.publishedAt,
    createdAt: a.createdAt,
    updatedAt: a.updatedAt,
    githubPath: a.githubPath,
    // bản VI con của sách EN trong snapshot chỉ là meta (contentMd=null) →
    // trình đọc hiện "Bài chưa có nội dung hiển thị" (suy giảm dịu đã được TB chấp nhận)
    contentMd: a.contentMd,
    appendix: a.appendix,
    projectCode: a.projectCode,
    domain: a.projectDomain,
    parent: parent ? { slug: parent.slug, title: parent.title } : null,
    translations,
    sources: [],
    reviews: [],
    publish: [],
    metrics: [],
    snapshot: true as const,
    snapshotAt: snap.builtAt,
  }
}
