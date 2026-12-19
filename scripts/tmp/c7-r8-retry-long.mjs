// c7-r8-retry-finalize.mjs — VÒNG RETRY đợt 9: chờ Supabase restricted (402 exceed_egress_quota) hồi thông.
// Khuôn kinh nghiệm đợt 8: restriction hồi sau vài giờ — probe REST nhẹ mỗi 45s; khi 200 → chạy
// c7-r8-finalize-rest.mjs (idempotent) → c7-r8-verify-rest.mjs (14 nhóm). Mỗi lần chạy tối đa ~8 phút.
import { execSync } from "child_process";
import fs from "node:fs";

const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) {
  if (!l.includes("=") || l.trim().startsWith("#")) continue;
  const i = l.indexOf("=");
  let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[k] = v;
}
const url = (env.SUPABASE_URL || "").replace(/\/+$/, "");
const key = env.SUPABASE_SERVICE_ROLE_KEY;

async function probe() {
  try {
    const res = await fetch(
      `${url}/rest/v1/BookSection?select=key&bookId=eq.a80a893f-bb71-49fa-8343-dc973a5d2a35&key=eq.references&limit=1`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    return res.status;
  } catch (e) {
    return -1;
  }
}

const started = Date.now();
const MAX_MS = 45 * 60_000;
let attempt = 0;
while (Date.now() - started < MAX_MS) {
  attempt++;
  const code = await probe();
  const mins = ((Date.now() - started) / 60000).toFixed(1);
  if (code === 200) {
    console.log(`lần ${attempt} (${mins}'): HTTP 200 — HỒI THÔNG! Chạy finalize-rest...`);
    try {
      execSync("bun scripts/tmp/c7-r8-finalize-rest.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"], timeout: 120_000 });
      console.log("FINALIZE XONG — chạy verify-rest...");
      execSync("bun scripts/tmp/c7-r8-verify-rest.mjs", { cwd: "/home/z/my-project", encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"], timeout: 180_000 });
      console.log("VERIFY XONG — đợt 9 trọn pipeline.");
      process.exit(0);
    } catch (e) {
      console.log("★ Pipeline lỗi sau khi hồi thông (có thể flapping):");
      console.log(((e.stdout || "") + (e.stderr || "")).slice(-1500));
      process.exit(2);
    }
  }
  console.log(`lần ${attempt} (${mins}'): HTTP ${code} — vẫn restricted, chờ 45s...`);
  await new Promise((r) => setTimeout(r, 45_000));
}
console.log(`Hết 8 phút (${attempt} lần probe) — VẪN RESTRICTED. Chạy lại script này để tiếp tục chờ.`);
process.exit(3);
