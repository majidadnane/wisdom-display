# Installs the Wisdom Centre display on this computer and makes it start with Windows.
# Run from PowerShell:  [Net.ServicePointManager]::SecurityProtocol='Tls12'; irm https://majidadnane.github.io/wisdom-display/install.txt | iex
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$dest = Join-Path $env:USERPROFILE 'WisdomDisplay'
$zip  = Join-Path $env:TEMP 'wisdom-display.zip'
$tmp  = Join-Path $env:TEMP 'wisdom-display-unpacked'

Write-Host ''
Write-Host 'Downloading the Wisdom Centre display...' -ForegroundColor Yellow
Invoke-WebRequest 'https://github.com/majidadnane/wisdom-display/archive/refs/heads/main.zip' -OutFile $zip -UseBasicParsing
if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
# Windows 8.1 has no Expand-Archive, so unzip with .NET directly
Add-Type -AssemblyName System.IO.Compression.FileSystem
[IO.Compression.ZipFile]::ExtractToDirectory($zip, $tmp)
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Path (Join-Path $tmp 'wisdom-display-main\*') -Destination $dest -Recurse -Force
Remove-Item $tmp -Recurse -Force
Remove-Item $zip -Force

Write-Host 'Setting it to open whenever this computer starts...' -ForegroundColor Yellow
$startup = [Environment]::GetFolderPath('Startup')
$launcher = "@echo off`r`ntimeout /t 20 /nobreak >nul`r`ncall `"$dest\Start Display.bat`"`r`n"
Set-Content -Path (Join-Path $startup 'Wisdom Display.bat') -Value $launcher -Encoding ASCII
powercfg /change monitor-timeout-ac 0 | Out-Null
powercfg /change standby-timeout-ac 0 | Out-Null
powercfg /change hibernate-timeout-ac 0 | Out-Null

Write-Host ''
Write-Host "Done. Installed in $dest" -ForegroundColor Green
Write-Host 'Opening the display now. Press Alt+F4 to close it.' -ForegroundColor Green
Start-Sleep -Seconds 3
Start-Process -FilePath (Join-Path $dest 'Start Display.bat')
