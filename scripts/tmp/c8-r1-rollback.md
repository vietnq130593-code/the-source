# Đường rollback đợt 2 ch8 (21/12/2026)

body:8ebe17e3-843d-40f1-8103-d0a15a8a2774 là section MỚI (trước đợt 2 không tồn tại).
Rollback = XOÁ section (khôi phục trạng thái 0 từ):

```
bun -e 'import{makeDb}from"/home/z/my-project/scripts/tmp/c8-sql-db.mjs";import fs from"node:fs";const e={};for(const l of fs.readFileSync("/home/z/my-project/.env","utf-8").split(/\r?\n/)){if(!l.includes("=")||l.trim().startsWith("#"))continue;const i=l.indexOf("=");let k=l.slice(0,i).trim(),v=l.slice(i+1).trim();if((v.startsWith(String.fromCharCode(34))&&v.endsWith(String.fromCharCode(34)))||(v.startsWith("'")&&v.endsWith("'")))v=v.slice(1,-1);e[k]=v;}const db=makeDb(e);const n=await db.deleteSection("a80a893f-bb71-49fa-8343-dc973a5d2a35","body:8ebe17e3-843d-40f1-8103-d0a15a8a2774");console.log("đã xoá",n,"dòng");'
```
