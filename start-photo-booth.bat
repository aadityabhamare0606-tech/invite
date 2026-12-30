@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org & pause & exit /b 1)
if not exist "node_modules\qrcode" call npm install
echo.
echo Sales page:   http://localhost:3000/photo-booth
echo Make a booth: http://localhost:3000/photo-booth/new
echo.
start "" cmd /c "timeout /t 8 >nul & start http://localhost:3000/photo-booth"
call npm run dev
pause
