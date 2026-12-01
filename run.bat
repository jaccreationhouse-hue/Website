@echo off
title JAC MediaLand IT Solutions Website
echo ========================================================
echo   Starting JAC MediaLand IT Solutions Full-Stack Server
echo ========================================================
echo.
echo Opening:
echo   - Frontend: http://localhost:5173
echo   - Backend:  http://localhost:5000
echo.
start http://localhost:5173
npm run dev
pause
