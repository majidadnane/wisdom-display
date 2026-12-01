# Installs the Wisdom Centre display on this computer, keyboard only.
# Run from Windows+R:
#   powershell -ep Bypass -c "[Net.ServicePointManager]::SecurityProtocol='Tls12';iex(irm https://majidadnane.github.io/wisdom-display/install.txt)"
# (install.txt is a copy of this file, served as plain text so irm returns it as a script)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = 'Tls12'
$site = 'https://majidadnane.github.io/wisdom-display/'

Write-Host ''
Write-Host 'Installing the Wisdom Centre display...' -ForegroundColor Yellow

# 1. Pick the folder: C:\WisdomDisplay, or the user's own folder if C:\ is not writable
$root = 'C:\WisdomDisplay'
try { New-Item -ItemType Directory -Force -Path $root | Out-Null }
catch { $root = Join-Path $env:USERPROFILE 'WisdomDisplay'; New-Item -ItemType Directory -Force -Path $root | Out-Null }

# 2. Download and unpack (an existing copy is replaced; nothing else is touched)
$zip = Join-Path $env:TEMP 'WisdomDisplay.zip'
Write-Host 'Downloading...'
Invoke-WebRequest -UseBasicParsing -Uri ($site + 'WisdomDisplay.zip') -OutFile $zip
Write-Host 'Unpacking...'
Expand-Archive -Path $zip -DestinationPath $root -Force
Remove-Item $zip -ErrorAction SilentlyContinue
$app = Join-Path $root 'WisdomDisplay'

# 3. Start with Windows, 20 seconds after sign in
$startup = [Environment]::GetFolderPath('Startup')
$launcher = Join-Path $app 'Start Display.bat'
Set-Content -Path (Join-Path $startup 'Wisdom Display.bat') -Encoding ASCII -Value @(
  '@echo off',
  'timeout /t 20 /nobreak >nul',
  ('call "' + $launcher + '"')
)

# 4. Never let the screen or the computer sleep while plugged in
foreach ($s in 'monitor-timeout-ac', 'standby-timeout-ac', 'hibernate-timeout-ac') { powercfg /change $s 0 | Out-Null }

Write-Host ''
Write-Host ('Installed in ' + $app) -ForegroundColor Green
Write-Host 'It will open by itself every time this computer starts.'
Write-Host 'Opening it now. Press Alt+F4 to close it.'
Start-Sleep -Seconds 3
Start-Process -FilePath $launcher
