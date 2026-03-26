@echo off
cd /d C:\Users\User\Downloads\agency
set "CF=C:\Program Files (x86)\cloudflared\cloudflared.exe"
if not exist "%CF%" set "CF=cloudflared"
"%CF%" tunnel --url http://localhost:5000
if %errorlevel% neq 0 (
  echo.
  echo Tunnel start failed. Error code: %errorlevel%
)
echo.
echo Press any key to close this window...
pause >nul
