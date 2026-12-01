@echo off
rem Makes the display open automatically whenever this computer starts, and stops the screen from sleeping.
set "STARTUP=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
(echo @echo off& echo timeout /t 20 /nobreak ^>nul& echo call "%~dp0Start Display.bat") > "%STARTUP%\Wisdom Display.bat"
powercfg /change monitor-timeout-ac 0
powercfg /change standby-timeout-ac 0
powercfg /change hibernate-timeout-ac 0
echo.
echo Done. The display will now open by itself every time this computer starts.
echo The screen and computer are set never to sleep.
echo.
pause
