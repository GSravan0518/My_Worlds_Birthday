@echo off
title A Beautiful Soul Deserves to Know — Server
echo ==============================================================================
echo   Launching "A Beautiful Soul Deserves to Know" Birthday Experience
echo   Birthday: December 21  ^|  Journey Began: December 20, 2021
echo ==============================================================================
echo.
cd /d "%~dp0"

REM Check if node is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found in PATH.
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

REM Open browser after 2 seconds
start "" powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process 'http://localhost:3000'"

REM Run Node backend server
node server.js
pause
