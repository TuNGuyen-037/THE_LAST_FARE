@echo off
setlocal

if not exist "%~dp0index.html" (
  echo Khong tim thay index.html trong thu muc du an.
  pause
  exit /b 1
)

start "" "%~dp0index.html"
if errorlevel 1 (
  echo Khong mo duoc index.html bang ung dung mac dinh.
  pause
  exit /b 1
)

endlocal
