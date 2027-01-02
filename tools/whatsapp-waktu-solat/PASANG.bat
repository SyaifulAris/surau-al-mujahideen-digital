@echo off
title Pasang peringatan waktu solat - Surau Al-Mujahideen
set "DIR=%~dp0"
set "VBS=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\Surau Al-Mujahideen - Waktu Solat WhatsApp.vbs"
echo.
echo  ==========================================================
echo   Surau Al-Mujahideen - Peringatan waktu solat ke WhatsApp
echo  ==========================================================
echo.
echo  Memasang ...
powershell -NoProfile -ExecutionPolicy Bypass -File "%DIR%henti.ps1" >nul 2>&1
> "%VBS%" echo CreateObject("WScript.Shell").Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""%DIR%waktu-solat-whatsapp.ps1""", 0, False
if not exist "%VBS%" (
  echo  GAGAL: tidak dapat menulis ke folder Startup.
  pause
  exit /b 1
)
start "" wscript.exe "%VBS%"
echo.
echo  SIAP! Program kini berjalan di latar belakang dan akan bermula
echo  sendiri setiap kali anda log masuk ke laptop ini.
echo.
echo  Tepat masuk waktu Subuh, Zohor, Asar, Maghrib dan Isyak (Kuala Lumpur):
echo   - WhatsApp dibuka dengan mesej siap ditaip
echo   - Pilih group Surau Al-Mujahideen, kemudian tekan Hantar
echo   - Mesej juga disalin: boleh terus Ctrl+V dalam group
echo.
echo  Untuk mencuba sekarang, klik dua kali UJI.bat
echo.
pause
