@echo off
title Buang peringatan waktu solat - Surau Al-Mujahideen
set "VBS=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\Surau Al-Mujahideen - Waktu Solat WhatsApp.vbs"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0henti.ps1" >nul 2>&1
if exist "%VBS%" del "%VBS%"
echo.
echo  Peringatan waktu solat telah dihentikan dan tidak akan bermula lagi.
echo  (Fail dalam folder ini boleh dipadam jika tidak diperlukan.)
echo.
pause
