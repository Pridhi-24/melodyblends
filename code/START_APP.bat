@echo off
title MelodyBlend Dev Server
echo ==========================================
echo Starting MelodyBlend Music Platform...
echo ==========================================
start http://localhost:5173/
call npm.cmd run dev
pause
