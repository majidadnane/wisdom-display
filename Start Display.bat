@echo off
rem Opens the Wisdom Centre display full screen. Press Alt+F4 to close it.
set "PAGE=%~dp0index.html"
set "PROFILE=%LOCALAPPDATA%\WisdomDisplayBrowser"
taskkill /im chrome.exe /f >nul 2>&1
taskkill /im msedge.exe /f >nul 2>&1
timeout /t 3 /nobreak >nul
for %%B in ("%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe") do if exist %%B (start "" %%B --kiosk "%PAGE%" --user-data-dir="%PROFILE%" --no-first-run --noerrdialogs --disable-session-crashed-bubble --disable-features=Translate & goto :done)
for %%B in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe") do if exist %%B (start "" %%B --kiosk "%PAGE%" --edge-kiosk-type=fullscreen --user-data-dir="%PROFILE%" --no-first-run --noerrdialogs & goto :done)
echo Could not find Chrome or Edge on this computer.
pause
:done
