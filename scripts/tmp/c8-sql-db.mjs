// c8-sql-db.mjs — SQL-through-Management-API shim cho pipeline ch8 (khuôn c7-r8-sql-db.mjs)
// Project Supabase đang restrict exceed_egress_quota: TCP 5432 + PostgREST đều chặn,
// Management API (api.supabase.com) còn chạy — POST /v1/projects/{ref}/database/query.
// Nâng cấp so với khuôn c7: hashRows() (probe md5+length — egress ~100B/lần) và
// insertSection() (body:ch8 CHƯA TỒN TẠI — cần INSERT; ON CONFLICT DO UPDATE để an toàn),
// deleteSection() (đường rollback cho đợt ghi-create: xoá section vừa tạo).
// Kỷ luật egress: KHÔNG SELECT contentMd trọn vẹn khi chỉ cần đối chiếu — dùng md5().

const DEFAULT_REF = "vshwqexftsftwxavgavo";
const TAG = "$q$";

class SqlPrismaClient {
  constructor() {
    this.env = {};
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
  // probe md5 + length cho các key — KHÔNG kéo contentMd (egress ~100B)
  async hashRows(bookId, keys) {
    return this.query(
      `SELECT "key", md5("contentMd") AS md5, length("contentMd") AS len FROM "BookSection" WHERE "bookId"=${q(bookId)} AND "key" IN (${keys.map(q).join(",")})`,
    );
  }
  async findMany({ where, select }) {
    const cols = select ? Object.keys(select).filter((c) => select[c]).map((c) => `"${c}"`).join(",") : `"bookId","key","contentMd","createdAt","updatedAt"`;
    let sql = `SELECT ${cols} FROM "BookSection" WHERE "bookId"=${q(where.bookId)}`;
    if (where.key && where.key.in) sql += ` AND "key" IN (${where.key.in.map(q).join(",")})`;
    else if (where.key !== undefined) sql += ` AND "key"=${q(where.key)}`;
    return this.query(sql);
  }
  // INSERT section mới (body:ch8 chưa tồn tại); ON CONFLICT DO UPDATE giữ idempotent-create
  async insertSection({ bookId, key, contentMd, id }) {
    if (contentMd.includes(TAG)) throw new Error("content chứa dollar-quote tag — từ chối ghi (an toàn)");
    const rows = await this.query(
      `INSERT INTO "BookSection" ("id","bookId","key","contentMd","createdAt","updatedAt") VALUES (${q(id)}, ${q(bookId)}, ${q(key)}, ${q(contentMd)}, now(), now()) ON CONFLICT ("bookId","key") DO UPDATE SET "contentMd"=excluded."contentMd", "updatedAt"=now() RETURNING "key", md5("contentMd") AS md5`,
    );
    if (rows.length === 0) throw new Error("INSERT trả 0 dòng — dừng điều tra");
    return rows[0];
  }
  // rollback cho đợt ghi-create: xoá section (chỉ dùng khi cần hoàn tác đợt 2)
  async deleteSection(bookId, key) {
    const rows = await this.query(`DELETE FROM "BookSection" WHERE "bookId"=${q(bookId)} AND "key"=${q(key)} RETURNING "key"`);
    return rows.length;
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

export function makeDb(env) {
  const db = new SqlPrismaClient();
  db.env = env || {};
  return db;
}

export { SqlPrismaClient };
