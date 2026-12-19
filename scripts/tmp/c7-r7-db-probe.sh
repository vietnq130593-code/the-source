#!/bin/bash
# Probe Supabase pooler TCP every 45s; log + flag file when OK
LOG=/home/z/my-project/scripts/tmp/c7-r7-db-probe.log
FLAG=/home/z/my-project/scripts/tmp/c7-r7-db-ok.flag
while true; do
  if timeout 8 bash -c 'echo > /dev/tcp/aws-0-ap-south-1.pooler.supabase.com/5432' 2>/dev/null; then
    echo "[$(date '+%F %T')] DB-OK" >> "$LOG"
    touch "$FLAG"
    break
  else
    echo "[$(date '+%F %T')] DB-FAIL" >> "$LOG"
  fi
  sleep 45
done
