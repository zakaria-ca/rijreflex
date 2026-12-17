@echo off
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Installeer eerst Node.js 24 of hoger via https://nodejs.org/ en open dit bestand opnieuw.
  pause
  exit /b 1
)
node.exe start.mjs
if errorlevel 1 pause
