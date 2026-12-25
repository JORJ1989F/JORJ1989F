@echo off
rem Icebreaker Drift installer. Produced by Jack Orville Rose Jr. No admin rights, no downloads.
setlocal
title Icebreaker Drift setup
set "HERE=%~dp0"
set "DEST=%HERE%IcebreakerDrift"
set "DATA=%APPDATA%\IcebreakerDrift"
if not exist "%HERE%files\IcebreakerDrift.exe" (
  echo The game files are missing. Unzip the whole zip first, then run Install.bat again.
  pause
  exit /b 1
)
echo Closing the game if it is open...
taskkill /im IcebreakerDrift.exe /f >nul 2>&1
ping -n 2 127.0.0.1 >nul
if not exist "%DATA%" mkdir "%DATA%"
if exist "%DATA%\install-path.txt" (
  set /p OLD=<"%DATA%\install-path.txt"
  call :removeold
)
if exist "%DEST%\IcebreakerDrift.exe" rmdir /s /q "%DEST%"
echo Installing to "%DEST%"
robocopy "%HERE%files" "%DEST%" /e /njh /njs /ndl /nfl /np >nul
if errorlevel 8 (
  echo Could not copy the files. Check that this folder is not read-only and has 400 MB free.
  pause
  exit /b 1
)
>"%DATA%\install-path.txt" echo %DEST%
copy /y "%HERE%Uninstall.bat" "%DEST%\Uninstall.bat" >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){$s=$w.CreateShortcut((Join-Path $d 'Icebreaker Drift.lnk')); $s.TargetPath=(Join-Path $env:DEST 'IcebreakerDrift.exe'); $s.WorkingDirectory=$env:DEST; $s.Description='Icebreaker Drift. Produced by Jack Orville Rose Jr'; $s.Save()}"
echo.
echo Done. Start Icebreaker Drift from the Desktop or the Start menu.
echo Your saves are in %DATA%
pause
exit /b 0
:removeold
if not defined OLD exit /b 0
if /i not "%OLD:~-15%"=="IcebreakerDrift" exit /b 0
if not exist "%OLD%\IcebreakerDrift.exe" exit /b 0
echo Removing the earlier version. Saves are kept.
rmdir /s /q "%OLD%"
exit /b 0
