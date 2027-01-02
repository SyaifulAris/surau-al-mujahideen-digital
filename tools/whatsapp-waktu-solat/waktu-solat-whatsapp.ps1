# ============================================================================
#  Surau Al-Mujahideen - Peringatan waktu solat ke WhatsApp (separuh automatik)
#  Tepat masuk waktu Subuh/Zohor/Asar/Maghrib/Isyak (zon WLY01, Kuala Lumpur):
#    1. WhatsApp dibuka dengan mesej siap ditaip (anda pilih group & tekan Hantar)
#    2. Mesej yang sama disalin ke clipboard (boleh terus Ctrl+V dalam group)
#    3. Notifikasi Windows dipaparkan (klik untuk buka semula WhatsApp)
#  Tiada mesej dihantar secara automatik - anda sendiri yang tekan Hantar.
#  Sumber waktu: fail waktu solat apps surau (JAKIM e-Solat), sandaran JAKIM terus.
#  Teks mesej boleh diubah dalam mesej.txt dan mesej-jumaat.txt (Notepad).
# ============================================================================
param([switch]$Uji)

$ErrorActionPreference = 'Stop'
$Zon = 'WLY01'
$MinitLewat = 15          # abaikan waktu yang sudah lepas lebih 15 minit (cth. laptop baru dihidupkan)
$UrlApps = if ($env:SURAU_URL_JADUAL) { $env:SURAU_URL_JADUAL } else { 'https://syaifularis.github.io/surau-al-mujahideen-digital/data/waktu-solat.json' }
$UrlJakim = "https://www.e-solat.gov.my/index.php?r=esolatApi/TakwimSolat&period=month&zone=$Zon"
$Dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$FailCache = Join-Path $Dir 'cache-waktu-solat.json'
$FailLog = Join-Path $Dir 'log.txt'
$FailTelah = Join-Path $Dir 'telah-dipaparkan.txt'
$WAKTU = @(
  @{ k = 'subuh'; n = 'Subuh' },
  @{ k = 'zohor'; n = 'Zohor' },
  @{ k = 'asar'; n = 'Asar' },
  @{ k = 'maghrib'; n = 'Maghrib' },
  @{ k = 'isyak'; n = 'Isyak' }
)
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Tulis-Log([string]$t) {
  try {
    if ((Test-Path $FailLog) -and (Get-Item $FailLog).Length -gt 300KB) { Remove-Item $FailLog -Force }
    Add-Content -Path $FailLog -Value ("{0:yyyy-MM-dd HH:mm:ss}  {1}" -f (Get-Date), $t) -Encoding UTF8
  } catch {}
  if ($Uji) { Write-Host $t }
}

# Waktu Malaysia (UTC+8) walaupun zon waktu laptop berbeza
function Masa-KL { [DateTime]::UtcNow.AddHours(8) }

$BULAN = @{ jan=1; feb=2; mar=3; mac=3; apr=4; may=5; mei=5; jun=6; jul=7; aug=8; ogo=8; sep=9; oct=10; okt=10; nov=11; dec=12; dis=12 }

function Muat-Jadual {
  # 1) Fail waktu solat apps surau (sama seperti yang dipaparkan dalam apps)
  try {
    $j = Invoke-RestMethod -Uri $UrlApps -TimeoutSec 30 -Headers @{ 'Cache-Control' = 'no-cache' }
    if ($j.days -and $j.days.Count -gt 0) {
      $hari = @($j.days | ForEach-Object { [pscustomobject]@{ date = $_.date; subuh = $_.subuh; zohor = $_.zohor; asar = $_.asar; maghrib = $_.maghrib; isyak = $_.isyak } })
      Tulis-Log ("Jadual dimuat daripada apps surau: {0} hari" -f $hari.Count)
      return $hari
    }
  } catch { Tulis-Log ("Apps surau gagal: " + $_.Exception.Message) }
  # 2) JAKIM e-Solat terus
  try {
    $j = Invoke-RestMethod -Uri $UrlJakim -TimeoutSec 30
    $hm = { param($s) if ($s) { ([string]$s).Substring(0, 5) } }
    $hari = @($j.prayerTime | ForEach-Object {
      $p = ([string]$_.date).Split('-')
      $m = $BULAN[$p[1].ToLower().Substring(0, 3)]
      [pscustomobject]@{ date = ('{0}-{1:D2}-{2:D2}' -f [int]$p[2], [int]$m, [int]$p[0]); subuh = & $hm $_.fajr; zohor = & $hm $_.dhuhr; asar = & $hm $_.asr; maghrib = & $hm $_.maghrib; isyak = & $hm $_.isha }
    })
    if ($hari.Count -gt 0) { Tulis-Log ("Jadual dimuat daripada JAKIM: {0} hari" -f $hari.Count); return $hari }
  } catch { Tulis-Log ("JAKIM gagal: " + $_.Exception.Message) }
  return $null
}

$script:Jadual = $null
$script:JadualDimuat = [DateTime]::MinValue

function Jadual-Hari([string]$tarikh) {
  $perlu = (-not $script:Jadual) -or (-not ($script:Jadual | Where-Object { $_.date -eq $tarikh })) -or (((Get-Date) - $script:JadualDimuat).TotalHours -gt 12)
  if ($perlu -and ((Get-Date) - $script:JadualDimuat).TotalMinutes -gt 5) {
    $script:JadualDimuat = Get-Date
    $baru = Muat-Jadual
    if ($baru) {
      $script:Jadual = $baru
      try { $baru | ConvertTo-Json -Depth 3 | Set-Content -Path $FailCache -Encoding UTF8 } catch {}
    } elseif (-not $script:Jadual -and (Test-Path $FailCache)) {
      try { $script:Jadual = @(Get-Content $FailCache -Raw -Encoding UTF8 | ConvertFrom-Json); Tulis-Log 'Guna jadual simpanan (luar talian).' } catch {}
    }
  }
  if ($script:Jadual) { return ($script:Jadual | Where-Object { $_.date -eq $tarikh } | Select-Object -First 1) }
  return $null
}

function Jam12([string]$hm) {
  $h = [int]$hm.Substring(0, 2); $mi = $hm.Substring(3, 2)
  $sfx = if ($h -lt 12) { 'pagi' } elseif ($h -lt 14) { 'tengah hari' } elseif ($h -lt 19) { 'petang' } else { 'malam' }
  $h12 = if ($h % 12 -eq 0) { 12 } else { $h % 12 }
  return "{0}:{1} {2}" -f $h12, $mi, $sfx
}

function Teks-Mesej([string]$nama, [string]$hm, [bool]$jumaat) {
  $fail = Join-Path $Dir ($(if ($jumaat) { 'mesej-jumaat.txt' } else { 'mesej.txt' }))
  $tpl = if (Test-Path $fail) { Get-Content $fail -Raw -Encoding UTF8 } else { 'Telah masuk waktu solat {WAKTU} bagi Kuala Lumpur ({JAM}). Jom sama-sama ke rumah Allah menunaikan solat berjemaah :)' }
  return $tpl.Trim().Replace('{WAKTU}', $nama).Replace('{JAM}', (Jam12 $hm))
}

function Ada-WhatsAppDesktop {
  try { return (Test-Path 'Registry::HKEY_CLASSES_ROOT\whatsapp') -or (Test-Path 'Registry::HKEY_CURRENT_USER\Software\Classes\whatsapp') } catch { return $false }
}

function Pautan-WhatsApp([string]$mesej) {
  $enc = [Uri]::EscapeDataString($mesej)
  if (Ada-WhatsAppDesktop) { return "whatsapp://send?text=$enc" }
  return "https://web.whatsapp.com/send?text=$enc"
}

function Papar-Notifikasi([string]$tajuk, [string]$isi, [string]$pautan) {
  try {
    [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] > $null
    [Windows.Data.Xml.Dom.XmlDocument, Windows.Data.Xml.Dom.XmlDocument, ContentType = WindowsRuntime] > $null
    $e = { param($s) [Security.SecurityElement]::Escape($s) }
    $xml = "<toast scenario=""reminder"" activationType=""protocol"" launch=""$(& $e $pautan)"">" +
      "<visual><binding template=""ToastGeneric""><text>$(& $e $tajuk)</text><text>$(& $e $isi)</text></binding></visual>" +
      "<actions><action content=""Buka WhatsApp"" activationType=""protocol"" arguments=""$(& $e $pautan)""/><action content=""Tutup"" activationType=""system"" arguments=""dismiss""/></actions>" +
      "<audio src=""ms-winsoundevent:Notification.Reminder""/></toast>"
    $doc = New-Object Windows.Data.Xml.Dom.XmlDocument
    $doc.LoadXml($xml)
    $appId = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\WindowsPowerShell\v1.0\powershell.exe'
    [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($appId).Show([Windows.UI.Notifications.ToastNotification]::new($doc))
  } catch { Tulis-Log ("Notifikasi Windows gagal: " + $_.Exception.Message) }
}

function Lancar([string]$nama, [string]$hm, [bool]$jumaat, [string]$awalan = '') {
  $mesej = $awalan + (Teks-Mesej $nama $hm $jumaat)
  $pautan = Pautan-WhatsApp $mesej
  try { Set-Clipboard -Value $mesej } catch { Tulis-Log ("Clipboard gagal: " + $_.Exception.Message) }
  try { Start-Process $pautan } catch { Tulis-Log ("Buka WhatsApp gagal: " + $_.Exception.Message) }
  $mosque = [char]::ConvertFromUtf32(0x1F54C)
  Papar-Notifikasi "$mosque Waktu $nama ($(Jam12 $hm))" 'Mesej siap ditaip - pilih group Surau Al-Mujahideen & tekan Hantar. (Juga disalin: Ctrl+V)' $pautan
  Tulis-Log ("Dipaparkan: {0} {1}" -f $nama, $hm)
}

# ---------------------------------------------------------------- UJIAN
if ($Uji) {
  $kini = Masa-KL
  $t = $kini.ToString('yyyy-MM-dd')
  Write-Host ''
  Write-Host '  Surau Al-Mujahideen - Ujian peringatan waktu solat' -ForegroundColor Green
  Write-Host ('  Masa Kuala Lumpur sekarang: {0:dddd, d MMM yyyy h:mm tt}' -f $kini)
  $h = Jadual-Hari $t
  if (-not $h) { Write-Host '  GAGAL memuat jadual waktu solat. Semak sambungan internet.' -ForegroundColor Red; Read-Host '  Tekan Enter untuk tutup'; exit 1 }
  Write-Host ''
  Write-Host "  Jadual hari ini ($t, zon $Zon):" -ForegroundColor Cyan
  foreach ($w in $WAKTU) { Write-Host ('    {0,-8} {1}' -f $w.n, (Jam12 $h.($w.k))) }
  Write-Host ''
  Write-Host ("  WhatsApp Desktop dijumpai: {0}" -f $(if (Ada-WhatsAppDesktop) { 'Ya' } else { 'Tidak - akan guna WhatsApp Web dalam pelayar' }))
  Write-Host '  Membuka contoh mesej (bertanda UJIAN). JANGAN hantar ke group - pilih "Message yourself" / tutup sahaja.' -ForegroundColor Yellow
  $seterus = $WAKTU | Where-Object { [DateTime]::ParseExact("$t $($h.($_.k))", 'yyyy-MM-dd HH:mm', $null) -gt $kini } | Select-Object -First 1
  if (-not $seterus) { $seterus = $WAKTU[0] }
  Lancar $seterus.n $h.($seterus.k) ($kini.DayOfWeek -eq 'Friday' -and $seterus.k -eq 'zohor') '[UJIAN] '
  Write-Host ''
  Read-Host '  Siap. Tekan Enter untuk tutup'
  exit 0
}

# ---------------------------------------------------------------- PROGRAM UTAMA
$mutex = New-Object System.Threading.Mutex($false, 'Local\SurauAlMujahideenWaktuSolatWhatsApp')
if (-not $mutex.WaitOne(0)) { exit 0 }   # sudah berjalan

Tulis-Log 'Program peringatan waktu solat bermula.'
$telah = @{}
if (Test-Path $FailTelah) { Get-Content $FailTelah -Encoding UTF8 | ForEach-Object { $telah[$_] = $true } }

while ($true) {
  try {
    $kini = Masa-KL
    $t = $kini.ToString('yyyy-MM-dd')
    $h = Jadual-Hari $t
    if ($h) {
      foreach ($w in $WAKTU) {
        $hm = $h.($w.k)
        if (-not $hm) { continue }
        $masa = [DateTime]::ParseExact("$t $hm", 'yyyy-MM-dd HH:mm', $null)
        $kunci = "$t|$($w.k)"
        $beza = ($kini - $masa).TotalMinutes
        if ($beza -ge 0 -and -not $telah[$kunci]) {
          $telah[$kunci] = $true
          if ($beza -le $MinitLewat) {
            Lancar $w.n $hm ($kini.DayOfWeek -eq 'Friday' -and $w.k -eq 'zohor')
          } else {
            Tulis-Log ("Dilangkau (sudah lepas {0:N0} minit): {1}" -f $beza, $w.n)
          }
          # simpan rekod hari ini sahaja
          $telah.Keys | Where-Object { $_.StartsWith($t) } | Set-Content -Path $FailTelah -Encoding UTF8
        }
      }
    }
  } catch { Tulis-Log ("Ralat: " + $_.Exception.Message) }
  Start-Sleep -Seconds 20
}
