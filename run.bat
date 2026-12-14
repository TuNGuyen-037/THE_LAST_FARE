@echo off
setlocal
cd /d "%~dp0"
set "GAME_URL=http://127.0.0.1:8765/index.html"

if not exist "index.html" (
  echo Khong tim thay index.html trong thu muc du an.
  pause
  exit /b 1
)

where python >nul 2>nul
if not errorlevel 1 (
  set "PYTHON_CMD=python"
  goto :start_server
)

where py >nul 2>nul
if not errorlevel 1 (
  set "PYTHON_CMD=py -3"
  goto :start_server
)

echo Can cai Python 3 de chay local server cho cac JavaScript modules.
echo Tai Python tai https://www.python.org/downloads/ roi chay lai run.bat.
pause
exit /b 1

:start_server
%PYTHON_CMD% --version >nul 2>nul
if errorlevel 1 goto :python_unavailable

start "THE LAST FARE local server" /min %PYTHON_CMD% -m http.server 8765 --bind 127.0.0.1 --directory "%~dp0"
if errorlevel 1 goto :server_failed

:wait_for_server
for /L %%i in (1,1,15) do (
  %PYTHON_CMD% -c "import urllib.request; urllib.request.urlopen('%GAME_URL%', timeout=1)" >nul 2>&1
  if not errorlevel 1 goto :open_game
  timeout /t 1 /nobreak >nul
)
goto :server_failed

:open_game
start "" "%GAME_URL%"
echo Game dang chay tai http://127.0.0.1:8765/index.html
echo Dong cua so server dang thu nho de dung game.
endlocal
exit /b 0

:python_unavailable
echo Python launcher co tren may nhung khong mo duoc Python 3.
echo Hay cai hoac sua lai Python 3, sau do chay lai run.bat.
pause
endlocal
exit /b 1

:server_failed
echo Khong the khoi dong game tai %GAME_URL%.
echo Kiem tra Python 3 va dam bao cong 8765 khong bi ung dung khac su dung.
pause
endlocal
exit /b 1
