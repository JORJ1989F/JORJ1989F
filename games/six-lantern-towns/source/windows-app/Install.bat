@echo off
setlocal
title Six Lantern Towns - Install
set "HERE=%~dp0"
set "NEW=%HERE%SixLanternTowns"
set "DATA=%APPDATA%\SixLanternTowns"
if exist "%HERE%Files\SixLanternTowns.exe" goto found
echo The game files are missing. Unzip everything first, then run Install.bat again.
goto fail
:found
echo Installing Six Lantern Towns to "%NEW%"
taskkill /f /im SixLanternTowns.exe >nul 2>nul
if not exist "%DATA%" mkdir "%DATA%"
rem Remove an earlier version from wherever it was. Saves in APPDATA are never touched.
set "OLD="
if exist "%DATA%\install-path.txt" set /p OLD=<"%DATA%\install-path.txt"
if not defined OLD goto here
if exist "%OLD%\SixLanternTowns.exe" rmdir /s /q "%OLD%"
:here
if exist "%NEW%\SixLanternTowns.exe" rmdir /s /q "%NEW%"
if exist "%NEW%" goto busy
move "%HERE%Files" "%NEW%" >nul
if not exist "%NEW%\SixLanternTowns.exe" goto busy
>"%DATA%\install-path.txt" echo %NEW%
set "VBS=%TEMP%\six_shortcut.vbs"
>"%VBS%" echo Set s = CreateObject("WScript.Shell")
>>"%VBS%" echo For Each d In Array(s.SpecialFolders("Desktop"), "%APPDATA%\Microsoft\Windows\Start Menu\Programs")
>>"%VBS%" echo Set l = s.CreateShortcut(d ^& "\Six Lantern Towns.lnk")
>>"%VBS%" echo l.TargetPath = "%NEW%\SixLanternTowns.exe"
>>"%VBS%" echo l.WorkingDirectory = "%NEW%"
>>"%VBS%" echo l.IconLocation = "%NEW%\SixLanternTowns.exe,0"
>>"%VBS%" echo l.Save
>>"%VBS%" echo Next
cscript //nologo "%VBS%"
del "%VBS%" >nul 2>nul
echo.
echo Done. Start the game from the Desktop or the Start menu.
echo Keep this folder. The game lives inside it.
if not defined SIX_QUIET pause
exit /b 0
:busy
echo The old copy is still in use. Close the game and run Install.bat again.
:fail
if not defined SIX_QUIET pause
exit /b 1
