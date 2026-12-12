// ĐỢT 4 CH4 (11/12/2026) — dump body ch4 hiện tại + 9 bài gốc (đủ nội dung) ra tệp
// để rà biên tập viên: đối chiếu từng bài ↔ body, tìm nội dung bị cắt đáng khôi phục.
import { PrismaClient } from "@prisma/client"
import { writeFileSync } from "fs"
const db = new PrismaClient()
const BOOK = "a80a893f-bb71-49fa-8343-dc973a5d2a35"
const CH4 = "cfbc638f-4c75-4655-ac7c-aaf5c4bce555"

const bodySec = await db.bookSection.findUnique({ where: { bookId_key: { bookId: BOOK, key: `body:${CH4}` } } })
writeFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r4-body.md", bodySec.contentMd)
console.log("body:", (bodySec.contentMd.match(/\S+/g) || []).length, "từ")

const arts = await db.article.findMany({
  where: { chapterId: CH4, parentArticleId: null, status: { not: "rejected" } },
  orderBy: [{ chapterOrder: "asc" }, { createdAt: "asc" }],
})
let out = ""
for (const a of arts) {
  out += `\n\n════════════ BÀI ${a.chapterOrder} · ${a.title} ════════════\n\n` + a.contentMd
}
writeFileSync("/home/z/my-project/the-source/scripts/tmp/c4-r4-articles.md", out)
console.log("9 bài dump:", arts.length, "| tổng từ:", (out.match(/\S+/g) || []).length)
await db.$disconnect()
