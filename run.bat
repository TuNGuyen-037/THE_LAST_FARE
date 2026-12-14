@echo off
setlocal
cd /d "%~dp0"

if not exist "index.html" (
  echo Khong tim thay index.html trong thu muc du an.
  pause
  exit /b 1
)

where py >nul 2>nul
if not errorlevel 1 (
  start "THE LAST FARE local server" /min py -3 -m http.server 8765 --bind 127.0.0.1 --directory "%~dp0"
  goto :open_game
)

where python >nul 2>nul
if not errorlevel 1 (
  start "THE LAST FARE local server" /min python -m http.server 8765 --bind 127.0.0.1 --directory "%~dp0"
  goto :open_game
)

echo Can cai Python 3 de chay local server cho cac JavaScript modules.
echo Tai Python tai https://www.python.org/downloads/ roi chay lai run.bat.
pause
exit /b 1

:open_game
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:8765/index.html"
echo Game dang chay tai http://127.0.0.1:8765/index.html
echo Dong cua so server dang thu nho de dung game.
endlocal
