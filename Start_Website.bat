@echo off
echo ===================================================
echo     Starting Candidate Experience Tracker
echo ===================================================
echo.

echo Starting Backend Server (Wait a few seconds...)
start "Backend Server" cmd /k "cd backend && npm.cmd run dev"

timeout /t 3 >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm.cmd run dev"

echo.
echo Both servers are starting up! 
echo The website will automatically open in your browser shortly.
echo You can close this small black window.
echo ===================================================
timeout /t 5 >nul
