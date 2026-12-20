# Đường rollback đợt 3 ch8 (21/12/2026)

Đợt 3 ghi 3 section: body:ch8 (map placeholder→số) + references (143→154 mục) + appendix (7→8 khối).
Rollback = khôi phục NGUYÊN content 3 section từ backup (c8-r2-backups/) bằng insertSection upsert:

```
bun -e 'import{makeDb}from"/home/z/my-project/scripts/tmp/c8-sql-db.mjs";import fs from"node:fs";import crypto from"node:crypto";const e={};for(const l of fs.readFileSync("/home/z/my-project/.env","utf-8").split(/\r?\n/)){if(!l.includes("=")||l.trim().startsWith("#"))continue;const i=l.indexOf("=");let k=l.slice(0,i).trim(),v=l.slice(i+1).trim();if((v.startsWith(String.fromCharCode(34))&&v.endsWith(String.fromCharCode(34)))||(v.startsWith(String.fromCharCode(39))&&v.endsWith(String.fromCharCode(39))))v=v.slice(1,-1);e[k]=v;}const db=makeDb(e);const md5=(s)=>crypto.createHash("md5").update(s,"utf-8").digest("hex");const B="a80a893f-bb71-49fa-8343-dc973a5d2a35";const T="/home/z/my-project/scripts/tmp/c8-r2-backups";const jobs=[["body:8ebe17e3-843d-40f1-8103-d0a15a8a2774","body-before-map.md"],["references","references-143.md"],["appendix","appendix-7chuong.md"]];for(const [k,f] of jobs){const c=fs.readFileSync(T+"/"+f,"utf-8");const r=await db.insertSection({bookId:B,key:k,contentMd:c,id:crypto.randomUUID()});if(r.md5!==md5(c))throw new Error("rollback "+k+" md5 lệch");console.log("rollback OK:",k,r.md5);}'
```
