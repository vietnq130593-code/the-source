// c8-sql-db.mjs — SQL-through-Management-API shim cho pipeline ch8 (khuôn c7-r8-sql-db.mjs)
// Project Supabase đang restrict exceed_egress_quota: TCP 5432 + PostgREST đều chặn,
// Management API (api.supabase.com) còn chạy — POST /v1/projects/{ref}/database/query.
// Nâng cấp so với khuôn c7: hashRows() (probe md5+length — egress ~100B/lần) và
// insertSection() (body:ch8 CHƯA TỒN TẠI — cần INSERT; ON CONFLICT DO UPDATE để an toàn),
// deleteSection() (đường rollback cho đợt ghi-create: xoá section vừa tạo).
// Nâng cấp đợt 3 (map [144]+ MỘT lần): appendSection() — nối suffix NGUYÊN PHIÊN BÊN SERVER
// ("contentMd" || suffix — chỉ tốn egress của suffix, không tái ghi 24KB refs / 83KB appendix),
// replaceMapSection() — chuỗi replace() lồng nhau ánh xạ placeholder → số NGUYÊN PHIÊN BÊN
// SERVER (body ~24,5KB không qua mạng; an toàn vì đã chứng minh local-map == sql-map bằng md5).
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
  // đợt 3: nối suffix vào cuối contentMd NGUYÊN PHIÊN BÊN SERVER — egress = |suffix|
  async appendSection(bookId, key, suffix) {
    if (suffix.includes(TAG)) throw new Error("suffix chứa dollar-quote tag — từ chối ghi (an toàn)");
    const rows = await this.query(
      `UPDATE "BookSection" SET "contentMd" = "contentMd" || ${q(suffix)}, "updatedAt"=now() WHERE "bookId"=${q(bookId)} AND "key"=${q(key)} RETURNING "key", md5("contentMd") AS md5, length("contentMd") AS len`,
    );
    if (rows.length !== 1) throw new Error(`appendSection khớp ${rows.length} dòng (kỳ vọng 1): ${key}`);
    return rows[0];
  }
  // đợt 3: chuỗi replace() lồng nhau ánh xạ placeholder → số bên server (egress ~1KB thay vì 24,5KB)
  async replaceMapSection(bookId, key, pairs) {
    let expr = '"contentMd"';
    for (const [from, to] of pairs) {
      if (from.includes(TAG) || to.includes(TAG)) throw new Error("cặp replace chứa dollar-quote tag — từ chối");
      expr = `replace(${expr}, ${q(from)}, ${q(to)})`;
    }
    const rows = await this.query(
      `UPDATE "BookSection" SET "contentMd" = ${expr}, "updatedAt"=now() WHERE "bookId"=${q(bookId)} AND "key"=${q(key)} RETURNING "key", md5("contentMd") AS md5, length("contentMd") AS len`,
    );
    if (rows.length !== 1) throw new Error(`replaceMapSection khớp ${rows.length} dòng (kỳ vọng 1): ${key}`);
    return rows[0];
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
