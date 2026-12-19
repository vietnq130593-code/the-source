// probe SQL shim: baseline byte-match body:ch7 vs c7-r8-body.md (dump 05:23 UTC)
import { makeDb } from "./c7-r8-sql-db.mjs";
import fs from "node:fs";
const envLines = fs.readFileSync("/home/z/my-project/.env", "utf-8").split(/\r?\n/);
const env = {};
for (const l of envLines) { if (!l.includes("=") || l.trim().startsWith("#")) continue; const i = l.indexOf("="); let k = l.slice(0, i).trim(), v = l.slice(i + 1).trim(); if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1); env[k] = v; }
const db = makeDb(env);
const r = await db.bookSection.findUnique({ where: { bookId_key: { bookId: "a80a893f-bb71-49fa-8343-dc973a5d2a35", key: "body:420a037e-a2aa-433f-832a-42148f6a4a69" } } });
const dump = fs.readFileSync("/home/z/my-project/scripts/tmp/c7-r8-body.md", "utf-8");
const wc = (s) => (s || "").match(/\S+/g)?.length || 0;
console.log("SQL đọc body:ch7:", `${r.contentMd.length} chars · ${wc(r.contentMd)} từ · updatedAt ${r.updatedAt}`);
console.log("Dump đầu phiên:", `${dump.length} chars · ${wc(dump)} từ`);
console.log("BYTE-MATCH vs dump:", r.contentMd === dump ? "ĐÚNG — baseline nguyên vẹn, chưa ai ghi đợt 9" : "★ LỆCH!");
const refs = await db.bookSection.findUnique({ where: { bookId_key: { bookId: "a80a893f-bb71-49fa-8343-dc973a5d2a35", key: "references" } } });
console.log("refs:", [...refs.contentMd.matchAll(/^\[(\d+)\]/gm)].length, "mục");
await db.$disconnect();
