#!/bin/bash
# Double-click to play. Starts the game server and opens the game in your browser.
#   ./start.command          this computer only
#   ./start.command --lan    also lets people on the same network join
cd "$(dirname "$0")" || exit 1
HOST=127.0.0.1; [ "$1" = "--lan" ] && HOST=0.0.0.0

PY=""
for c in python3.13 python3.12 python3.11 python3 python; do
  if command -v "$c" >/dev/null 2>&1 && "$c" -c 'import sys; sys.exit(sys.version_info < (3, 9))' 2>/dev/null; then PY="$c"; break; fi
done
if [ -z "$PY" ]; then
  echo "Signal Lost needs Python 3.9 or newer. Get it from https://www.python.org/downloads/ and run this again."
  read -n 1 -s -r -p "Press any key to close."; exit 1
fi

PORT=8787
while "$PY" -c "import socket,sys; s=socket.socket(); sys.exit(s.connect_ex(('127.0.0.1',$PORT)))" 2>/dev/null; do PORT=$((PORT + 1)); done
URL="http://localhost:$PORT"
open_page() { sleep 2; if command -v open >/dev/null 2>&1; then open "$URL"; elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL"; fi; }

if [ ! -x server/.venv/bin/uvicorn ]; then
  echo "First run: setting up the server. This needs the internet once and takes about a minute."
  "$PY" -m venv server/.venv && server/.venv/bin/python -m pip install -q --disable-pip-version-check -r server/requirements.txt
fi

open_page &
echo; echo "Signal Lost is at $URL"
if [ "$HOST" = "0.0.0.0" ]; then
  IP=$("$PY" -c "import socket; s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM); s.connect(('10.255.255.255',1)); print(s.getsockname()[0])" 2>/dev/null)
  [ -n "$IP" ] && echo "On the same network: http://$IP:$PORT"
fi
echo "Close this window to stop it."; echo
if [ -x server/.venv/bin/uvicorn ]; then
  cd server && exec .venv/bin/uvicorn app.main:app --host "$HOST" --port "$PORT" --log-level warning
fi
echo "The server could not be set up, so this is the game on its own: everything works except leaderboards and co-op between computers."
exec "$PY" -m http.server "$PORT" --bind "$HOST" --directory web/dist
