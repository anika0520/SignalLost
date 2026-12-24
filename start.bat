@echo off
rem Double-click to play on Windows.
cd /d "%~dp0"
where python >nul 2>nul || (echo Signal Lost needs Python 3.9 or newer from https://www.python.org/downloads/ & pause & exit /b 1)
if not exist server\.venv\Scripts\uvicorn.exe (
  echo First run: setting up the server. This needs the internet once and takes about a minute.
  python -m venv server\.venv && server\.venv\Scripts\python -m pip install -q --disable-pip-version-check -r server\requirements.txt
)
start "" http://localhost:8787
if exist server\.venv\Scripts\uvicorn.exe (cd server & .venv\Scripts\uvicorn app.main:app --port 8787 --log-level warning) else (python -m http.server 8787 --directory web\dist)
pause
