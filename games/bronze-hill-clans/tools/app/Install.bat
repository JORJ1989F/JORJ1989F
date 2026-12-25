@echo off
setlocal
title Bronze Hill Clans
set "PROG=%~dp0Program"
set "DATA=%APPDATA%\BronzeHillClans"
if not exist "%PROG%\BronzeHillClans.exe" goto notfound
echo.
echo   BRONZE HILL CLANS
echo   Produced by Jack Orville Rose Jr
echo.
echo   Installing. This needs no internet and no administrator rights.
taskkill /im BronzeHillClans.exe /f >nul 2>&1
if not exist "%DATA%" mkdir "%DATA%"
set "OLD="
if exist "%DATA%\installed-at.txt" set /p OLD=<"%DATA%\installed-at.txt"
if not defined OLD goto fresh
if /i "%OLD%"=="%PROG%" goto fresh
if not exist "%OLD%\BronzeHillClans.exe" goto fresh
echo   Removing the earlier version. Your saves are kept.
rmdir /s /q "%OLD%"
:fresh
>"%DATA%\installed-at.txt" <nul set /p ="%PROG%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=New-Object -ComObject WScript.Shell; foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ $l=$s.CreateShortcut((Join-Path $d 'Bronze Hill Clans.lnk')); $l.TargetPath=(Join-Path $env:PROG 'BronzeHillClans.exe'); $l.WorkingDirectory=$env:PROG; $l.IconLocation=(Join-Path $env:PROG 'BronzeHillClans.exe')+',0'; $l.Description='Bronze Hill Clans'; $l.Save() }"
if errorlevel 1 goto noshort
echo   Done. Look for Bronze Hill Clans on your Desktop and in the Start menu.
echo   Keep this folder where it is: the game lives in it.
goto play
:noshort
echo   The game is ready, but the shortcuts could not be made.
echo   You can always start it from: "%PROG%\BronzeHillClans.exe"
:play
echo.
choice /c YN /n /m "  Play now? (Y/N) "
if errorlevel 2 exit /b 0
start "" /d "%PROG%" "%PROG%\BronzeHillClans.exe"
exit /b 0
:notfound
echo.
echo   Please unzip the whole file first: right-click it and choose Extract All.
echo   Then run Install.bat from the new folder.
echo.
pause
exit /b 1
