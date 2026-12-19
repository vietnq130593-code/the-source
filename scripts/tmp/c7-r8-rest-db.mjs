// c7-r8-rest-db.mjs — PostgREST (Supabase REST over HTTPS :443) shim thay PrismaClient
// cho pipeline c7-r8 (đợt 9) khi sandbox chặn TCP Postgres trực tiếp (5432/6543).
// Export: class RestPrismaClient + factory makeDb(env) — khuôn đợt 8 (c7-r7-rest-db.mjs) tái sử dụng.

const DEFAULT_SUPABASE_URL = "https://vshwqexftsftwxavgavo.supabase.co";
const BOOKSECTION_COLS = "bookId,key,contentMd,createdAt,updatedAt";
const CHAPTER_COLS = "id,bookId,title,order,createdAt,updatedAt";

const enc = (v) => encodeURIComponent(String(v));

class RestPrismaClient {
  constructor() {
    this.env = {}; // makeDb(env) inject env vào đây

    this.bookSection = {
      findUnique: async ({ where }) => {
        const { bookId, key } = where.bookId_key;
        const rows = await this.req(
          "GET",
          `BookSection?select=${BOOKSECTION_COLS}&bookId=eq.${enc(bookId)}&key=eq.${enc(key)}`
        );
        return rows.length === 0 ? null : rows[0];
      },

      findMany: async ({ where, select }) => {
        const cols = select
          ? Object.keys(select).filter((c) => select[c]).map(enc).join(",")
          : BOOKSECTION_COLS;
        let path = `BookSection?select=${cols}&bookId=eq.${enc(where.bookId)}`;
        if (where.key && where.key.in) {
          path += `&key=in.(${where.key.in.map(enc).join(",")})`;
        } else if (where.key !== undefined) {
          path += `&key=eq.${enc(where.key)}`;
        }
        return this.req("GET", path);
      },

      update: async ({ where, data }) => {
        const { bookId, key } = where.bookId_key;
        const body = { ...data };
        if (body.updatedAt === undefined) body.updatedAt = new Date().toISOString();
        const rows = await this.req(
          "PATCH",
          `BookSection?bookId=eq.${enc(bookId)}&key=eq.${enc(key)}`,
          body,
          "return=representation"
        );
        return rows.length === 0 ? body : rows[0];
      },
    };

    this.chapter = {
      findMany: async ({ where, orderBy, select }) => {
        const cols = select
          ? Object.keys(select).filter((c) => select[c]).map(enc).join(",")
          : CHAPTER_COLS;
        let path = `Chapter?select=${cols}&bookId=eq.${enc(where.bookId)}`;
        if (orderBy && orderBy.order) path += `&order=order.${orderBy.order}`;
        return this.req("GET", path);
      },
    };
  }

  auth() {
    const key = this.env && this.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY thiếu trong .env — không thể gọi REST");
    const url = (this.env && this.env.SUPABASE_URL) || DEFAULT_SUPABASE_URL;
    return { key, url: String(url).replace(/\/+$/, "") };
  }

  async req(method, path, body, prefer) {
    const { key, url } = this.auth();
    const headers = {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    };
    if (prefer) headers.Prefer = prefer;
    const res = await fetch(`${url}/rest/v1/${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`REST ${method} /rest/v1/${path} → HTTP ${res.status}: ${text.slice(0, 400)}`);
    }
    return text === "" ? [] : JSON.parse(text);
  }

  async $disconnect() {
    /* no-op — REST stateless, giữ interface giống Prisma */
  }
}

export function makeDb(env) {
  const db = new RestPrismaClient();
  db.env = env || {};
  return db;
}

export { RestPrismaClient };
