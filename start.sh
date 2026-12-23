#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
PORT=5288

if lsof -iTCP:"$PORT" -sTCP:LISTEN -P -n >/dev/null 2>&1; then
  echo "⚠️  端口 $PORT 已被占用："
  lsof -iTCP:"$PORT" -sTCP:LISTEN -P -n
  exit 1
fi

echo "🚀 正在启动《防线：末日守望》本地服务：http://127.0.0.1:${PORT}/"
exec npm run dev
