@echo off
rem Seedship Meridian installer. Produced by Jack Orville Rose Jr
rem Installs into the folder this file is in. No admin rights, no downloads.
setlocal EnableExtensions DisableDelayedExpansion
title Install Seedship Meridian
set "HERE=%~dp0"
set "SRC=%HERE%files"
set "DST=%HERE%SeedshipMeridian"
set "DATA=%APPDATA%\SeedshipMeridian"
set "QUIET="
if /i "%~1"=="/q" set "QUIET=1"
echo.
echo   Seedship Meridian
echo   Produced by Jack Orville Rose Jr
echo.
if not exist "%SRC%\SeedshipMeridian.exe" if not exist "%DST%\SeedshipMeridian.exe" goto notunzipped

echo   Closing Seedship Meridian if it is open...
taskkill /IM SeedshipMeridian.exe /F >nul 2>&1

if not exist "%DATA%" mkdir "%DATA%" >nul 2>&1
if not exist "%DATA%\mods" mkdir "%DATA%\mods" >nul 2>&1

if not exist "%SRC%\SeedshipMeridian.exe" goto shortcuts

set "OLD="
if exist "%DATA%\installed.txt" set /p OLD=<"%DATA%\installed.txt"
if defined OLD if /i not "%OLD%"=="%DST%" call :remove "%OLD%"
call :remove "%DST%"
if exist "%DST%\SeedshipMeridian.exe" goto locked

echo   Installing to "%DST%"
move "%SRC%" "%DST%" >nul 2>&1
if not exist "%DST%\SeedshipMeridian.exe" xcopy "%SRC%" "%DST%\" /E /I /Q /Y >nul 2>&1
if not exist "%DST%\SeedshipMeridian.exe" goto failed
copy /Y "%HERE%Uninstall.bat" "%DST%\Uninstall.bat" >nul 2>&1

:shortcuts
>"%DATA%\installed.txt" echo %DST%
echo   Making shortcuts on the Desktop and in the Start menu...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ $s=$w.CreateShortcut((Join-Path $d 'Seedship Meridian.lnk')); $s.TargetPath=(Join-Path $env:DST 'SeedshipMeridian.exe'); $s.WorkingDirectory=$env:DST; $s.IconLocation=(Join-Path $env:DST 'SeedshipMeridian.exe')+',0'; $s.Description='Seedship Meridian'; $s.Save() }" >nul 2>&1
if errorlevel 1 echo   The shortcuts could not be made. Start SeedshipMeridian.exe in the SeedshipMeridian folder instead.
set "UN=HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\SeedshipMeridian"
reg add "%UN%" /v DisplayName /d "Seedship Meridian" /f >nul 2>&1
reg add "%UN%" /v Publisher /d "Produced by Jack Orville Rose Jr" /f >nul 2>&1
reg add "%UN%" /v DisplayVersion /d "1.0.0" /f >nul 2>&1
reg add "%UN%" /v DisplayIcon /d "%DST%\SeedshipMeridian.exe" /f >nul 2>&1
reg add "%UN%" /v InstallLocation /d "%DST%" /f >nul 2>&1
reg add "%UN%" /v UninstallString /d "\"%HERE%Uninstall.bat\"" /f >nul 2>&1
reg add "%UN%" /v NoModify /t REG_DWORD /d 1 /f >nul 2>&1
reg add "%UN%" /v NoRepair /t REG_DWORD /d 1 /f >nul 2>&1
echo.
echo   Done. Your saves are in "%DATA%"
echo   and are kept when you install again.
echo.
if defined QUIET exit /b 0
echo   Press any key to play.
pause >nul
start "" /D "%DST%" "%DST%\SeedshipMeridian.exe"
exit /b 0

:remove
rem Only ever removes a folder named SeedshipMeridian that holds SeedshipMeridian.exe
if "%~1"=="" exit /b 0
if /i not "%~nx1"=="SeedshipMeridian" exit /b 0
if not exist "%~1\SeedshipMeridian.exe" exit /b 0
if /i "%~1"=="%DATA%" exit /b 0
echo   Removing the earlier version. Your saves stay.
rmdir /S /Q "%~1" >nul 2>&1
exit /b 0

:notunzipped
echo   The game files are not here.
echo   Right-click the zip, choose Extract All, then run Install.bat
echo   from the folder that makes.
echo.
if defined QUIET exit /b 1
pause
exit /b 1

:locked
echo   The earlier version could not be removed. Close Seedship Meridian and try again.
if defined QUIET exit /b 1
pause
exit /b 1

:failed
echo   The files could not be copied. Check that this folder can be written to
echo   and that the disk has 400 MB free.
if defined QUIET exit /b 1
pause
exit /b 1
