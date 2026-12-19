// c7-r8-sql-db.mjs — SQL-through-Management-API shim thay PrismaClient cho pipeline c7-r8 (đợt 9)
// khi project Supabase bị restrict exceed_egress_quota: CẢ TCP 5432 LẪN PostgREST :443 đều 402/blocked,
// nhưng Management API (api.supabase.com — control plane) vẫn chạy — endpoint
// POST /v1/projects/{ref}/database/query chấp nhận SQL (TB cấp sbp_ token quản trị).
// Dùng dollar-quoting $q$...$q$ cho mọi chuỗi — KHÔNG dùng khi content chứa '$q$'.
// Export: makeDb(env) — interface giống Prisma cho 4 call-shape pipeline (bookSection findUnique/
// findMany/update + chapter findMany). CHỈ DÙNG CHO PROJECT CỦA TB — mọi query đều tĩnh + dollar-quote.

const DEFAULT_REF = "vshwqexftsftwxavgavo";
const TAG = "$q$"; // dollar-quote tag — assert không xuất hiện trong payload

class SqlPrismaClient {
  constructor() {
    this.env = {};
    this.bookSection = {
      findUnique: async ({ where }) => {
        const { bookId, key } = where.bookId_key;
        const rows = await this.query(
          `SELECT "bookId","key","contentMd","createdAt","updatedAt" FROM "BookSection" WHERE "bookId"=${q(bookId)} AND "key"=${q(key)} LIMIT 1`,
        );
        return rows.length === 0 ? null : norm(rows[0]);
      },
      findMany: async ({ where, select }) => {
        const cols = select
          ? Object.keys(select).filter((c) => select[c]).map((c) => `"${c}"`).join(",")
          : `"bookId","key","contentMd","createdAt","updatedAt"`;
        let sql = `SELECT ${cols} FROM "BookSection" WHERE "bookId"=${q(where.bookId)}`;
        if (where.key && where.key.in) sql += ` AND "key" IN (${where.key.in.map(q).join(",")})`;
        else if (where.key !== undefined) sql += ` AND "key"=${q(where.key)}`;
        const rows = await this.query(sql);
        return rows.map(norm);
      },
      update: async ({ where, data }) => {
        const { bookId, key } = where.bookId_key;
        if (data.contentMd === undefined) throw new Error("SQL shim: chỉ hỗ trợ update contentMd");
        const body = data.contentMd;
        if (body.includes(TAG)) throw new Error("content chứa dollar-quote tag — từ chối ghi (an toàn)");
        const rows = await this.query(
          `UPDATE "BookSection" SET "contentMd"=${q(body)}, "updatedAt"=now() WHERE "bookId"=${q(bookId)} AND "key"=${q(key)} RETURNING "key"`,
        );
        if (rows.length === 0) throw new Error(`SQL update khớp 0 dòng: ${key}`);
        return { ...data };
      },
    };
    this.chapter = {
      findMany: async ({ where, orderBy, select }) => {
        const cols = select
          ? Object.keys(select).filter((c) => select[c]).map((c) => `"${c}"`).join(",")
          : `"id","bookId","title","order"`;
        let sql = `SELECT ${cols} FROM "Chapter" WHERE "bookId"=${q(where.bookId)}`;
        if (orderBy && orderBy.order) sql += ` ORDER BY "order" ${orderBy.order === "asc" ? "ASC" : "DESC"}`;
        const rows = await this.query(sql);
        return rows.map(norm);
      },
    };
  }
  async query(sql) {
    const token = this.env && this.env.SUPABASE_MGMT_TOKEN;
    if (!token) throw new Error("SUPABASE_MGMT_TOKEN thiếu trong .env — không thể gọi Management API");
    const ref = (this.env && this.env.SUPABASE_PROJECT_REF) || DEFAULT_REF;
    const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: sql }),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`MGMT-SQL HTTP ${res.status}: ${text.slice(0, 300)}`);
    return JSON.parse(text);
  }
  async $disconnect() {
    /* no-op */
  }
}

const q = (s) => {
  const str = String(s);
  if (str.includes(TAG)) throw new Error(`giá trị chứa dollar-quote tag ${TAG} — từ chối`);
  return TAG + str + TAG;
};
const norm = (r) => r; // raw SQL đã trả đúng tên cột camelCase (DDL quoted)

export function makeDb(env) {
  const db = new SqlPrismaClient();
  db.env = env || {};
  return db;
}

export { SqlPrismaClient };
