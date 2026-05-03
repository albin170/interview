@echo off
echo =============================================
echo   AI Interview Simulator - Frontend Setup
echo =============================================

cd /d "%~dp0frontend"

echo.
echo [1/2] Installing npm dependencies...
npm install

echo.
echo [2/2] Starting Vite dev server on http://localhost:5173
echo       Press Ctrl+C to stop.
echo.
npm run dev
