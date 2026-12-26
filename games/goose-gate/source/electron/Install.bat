@echo off
rem Goose Gate installer. Produced by Jack Orville Rose Jr. No admin rights, no downloads.
setlocal
title Goose Gate setup
set "HERE=%~dp0"
set "DEST=%HERE%GooseGate"
set "DATA=%APPDATA%\GooseGate"
if not exist "%HERE%files\GooseGate.exe" (
  echo The game files are missing. Unzip the whole zip first, then run Install.bat again.
  pause
  exit /b 1
)
echo Closing the game if it is open...
taskkill /im GooseGate.exe /f >nul 2>&1
ping -n 2 127.0.0.1 >nul
if not exist "%DATA%" mkdir "%DATA%"
if exist "%DATA%\install-path.txt" (
  set /p OLD=<"%DATA%\install-path.txt"
  call :removeold
)
if exist "%DEST%\GooseGate.exe" rmdir /s /q "%DEST%"
echo Installing to "%DEST%"
robocopy "%HERE%files" "%DEST%" /e /njh /njs /ndl /nfl /np >nul
if errorlevel 8 (
  echo Could not copy the files. Check that this folder is not read-only and has 600 MB free.
  pause
  exit /b 1
)
>"%DATA%\install-path.txt" echo %DEST%
copy /y "%HERE%Uninstall.bat" "%DEST%\Uninstall.bat" >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){$s=$w.CreateShortcut((Join-Path $d 'Goose Gate.lnk')); $s.TargetPath=(Join-Path $env:DEST 'GooseGate.exe'); $s.WorkingDirectory=$env:DEST; $s.Description='Goose Gate. Produced by Jack Orville Rose Jr'; $s.Save()}"
echo.
echo Done. Start Goose Gate from the Desktop or the Start menu.
echo Your saves are in %DATA%
pause
exit /b 0
:removeold
if not defined OLD exit /b 0
if /i not "%OLD:~-9%"=="GooseGate" exit /b 0
if not exist "%OLD%\GooseGate.exe" exit /b 0
echo Removing the earlier version. Saves are kept.
rmdir /s /q "%OLD%"
exit /b 0
