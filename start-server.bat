@echo off
cd /d C:\Users\User\Downloads\agency
set "NODE=%ProgramFiles%\nodejs\node.exe"
if not exist "%NODE%" set "NODE=node"
"%NODE%" server\index.js
if %errorlevel% neq 0 (
  echo.
  echo Server start failed. Error code: %errorlevel%
)
echo.
echo Press any key to close this window...
pause >nul
