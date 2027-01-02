# Hentikan program peringatan waktu solat yang sedang berjalan (digunakan oleh PASANG.bat & BUANG.bat)
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" |
  Where-Object { $_.CommandLine -like '*waktu-solat-whatsapp.ps1*' -and $_.CommandLine -notlike '*-Uji*' -and $_.ProcessId -ne $PID } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
