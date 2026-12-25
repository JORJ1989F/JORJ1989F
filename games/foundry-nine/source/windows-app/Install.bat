@echo off
setlocal EnableExtensions DisableDelayedExpansion
title Foundry Nine - Install
rem Produced by Jack Orville Rose Jr. No admin rights, no downloads.
set "HERE=%~dp0"
set "FROM=%HERE%files"
set "TO=%HERE%FoundryNine"
set "HOME9=%APPDATA%\FoundryNine"
echo.
echo   FOUNDRY NINE
echo   Produced by Jack Orville Rose Jr
echo.
if not exist "%FROM%\FoundryNine.exe" if not exist "%TO%\FoundryNine.exe" (
  echo   The game files are missing. First extract the whole zip:
  echo   right-click it, choose Extract All, then run Install.bat again.
  echo.
  pause
  exit /b 1
)
echo   Closing the game if it is open...
taskkill /IM FoundryNine.exe /F >nul 2>&1
if not errorlevel 1 ping -n 3 127.0.0.1 >nul
if not exist "%HOME9%" mkdir "%HOME9%"
set "OLD="
if exist "%HOME9%\install-path.txt" set /p OLD=<"%HOME9%\install-path.txt"
if not exist "%FROM%\FoundryNine.exe" goto links
echo   Removing any earlier version. Saves are kept.
if defined OLD if exist "%OLD%\FoundryNine.exe" rmdir /S /Q "%OLD%"
if exist "%TO%\FoundryNine.exe" rmdir /S /Q "%TO%"
if exist "%TO%\FoundryNine.exe" (
  echo   The old version could not be removed. Close the game and try again.
  pause
  exit /b 1
)
echo   Installing to this folder...
move "%FROM%" "%TO%" >nul 2>&1
if not exist "%TO%\FoundryNine.exe" xcopy "%FROM%" "%TO%\" /E /I /Q /H /Y >nul
if not exist "%TO%\FoundryNine.exe" (
  echo   Installing failed. Check free space and that you can write to this folder.
  pause
  exit /b 1
)
:links
>"%HOME9%\install-path.txt" echo %TO%
copy /Y "%HERE%Uninstall.bat" "%TO%\Uninstall.bat" >nul 2>&1
echo   Making shortcuts...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=New-Object -ComObject WScript.Shell; foreach($d in 'Desktop','Programs'){ $l=$s.CreateShortcut((Join-Path ([Environment]::GetFolderPath($d)) 'Foundry Nine.lnk')); $l.TargetPath=(Join-Path $env:TO 'FoundryNine.exe'); $l.WorkingDirectory=$env:TO; $l.IconLocation=(Join-Path $env:TO 'FoundryNine.exe')+',0'; $l.Description='Foundry Nine'; $l.Save() }" >nul 2>&1
if errorlevel 1 echo   Shortcuts could not be made. Open FoundryNine\FoundryNine.exe instead.
echo.
echo   Done. Start it from the Desktop or the Start menu.
echo   Windows may say the publisher is unknown: choose More info, Run anyway.
echo.
if /I not "%~1"=="/quiet" pause
exit /b 0
