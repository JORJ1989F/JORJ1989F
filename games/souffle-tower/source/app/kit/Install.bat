@echo off
rem Souffle Tower installer. Produced by Jack Orville Rose Jr
rem Installs into the folder this file is in. No admin rights, no downloads.
setlocal EnableExtensions DisableDelayedExpansion
title Install Souffle Tower
set "HERE=%~dp0"
set "SRC=%HERE%files"
set "DST=%HERE%SouffleTower"
set "DATA=%APPDATA%\SouffleTower"
set "QUIET="
if /i "%~1"=="/q" set "QUIET=1"
echo.
echo   Souffle Tower
echo   Produced by Jack Orville Rose Jr
echo.
if not exist "%SRC%\SouffleTower.exe" if not exist "%DST%\SouffleTower.exe" goto notunzipped

echo   Closing Souffle Tower if it is open...
taskkill /IM SouffleTower.exe /F >nul 2>&1

if not exist "%DATA%" mkdir "%DATA%" >nul 2>&1
if not exist "%DATA%\mods" mkdir "%DATA%\mods" >nul 2>&1

if not exist "%SRC%\SouffleTower.exe" goto shortcuts

set "OLD="
if exist "%DATA%\installed.txt" set /p OLD=<"%DATA%\installed.txt"
if defined OLD if /i not "%OLD%"=="%DST%" call :remove "%OLD%"
call :remove "%DST%"
if exist "%DST%\SouffleTower.exe" goto locked

echo   Installing to "%DST%"
move "%SRC%" "%DST%" >nul 2>&1
if not exist "%DST%\SouffleTower.exe" xcopy "%SRC%" "%DST%\" /E /I /Q /Y >nul 2>&1
if not exist "%DST%\SouffleTower.exe" goto failed
copy /Y "%HERE%Uninstall.bat" "%DST%\Uninstall.bat" >nul 2>&1

:shortcuts
>"%DATA%\installed.txt" echo %DST%
echo   Making shortcuts on the Desktop and in the Start menu...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ $s=$w.CreateShortcut((Join-Path $d 'Souffle Tower.lnk')); $s.TargetPath=(Join-Path $env:DST 'SouffleTower.exe'); $s.WorkingDirectory=$env:DST; $s.IconLocation=(Join-Path $env:DST 'SouffleTower.exe')+',0'; $s.Description='Souffle Tower'; $s.Save() }" >nul 2>&1
if errorlevel 1 echo   The shortcuts could not be made. Start SouffleTower.exe in the SouffleTower folder instead.
set "UN=HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\SouffleTower"
reg add "%UN%" /v DisplayName /d "Souffle Tower" /f >nul 2>&1
reg add "%UN%" /v Publisher /d "Produced by Jack Orville Rose Jr" /f >nul 2>&1
reg add "%UN%" /v DisplayVersion /d "1.0.0" /f >nul 2>&1
reg add "%UN%" /v DisplayIcon /d "%DST%\SouffleTower.exe" /f >nul 2>&1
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
start "" /D "%DST%" "%DST%\SouffleTower.exe"
exit /b 0

:remove
rem Only ever removes a folder named SouffleTower that holds SouffleTower.exe
if "%~1"=="" exit /b 0
if /i not "%~nx1"=="SouffleTower" exit /b 0
if not exist "%~1\SouffleTower.exe" exit /b 0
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
echo   The earlier version could not be removed. Close Souffle Tower and try again.
if defined QUIET exit /b 1
pause
exit /b 1

:failed
echo   The files could not be copied. Check that this folder can be written to
echo   and that the disk has 500 MB free.
if defined QUIET exit /b 1
pause
exit /b 1
