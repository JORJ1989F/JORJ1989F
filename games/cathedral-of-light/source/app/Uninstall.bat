@echo off
rem Cathedral of Light - Produced by Jack Orville Rose Jr
setlocal EnableExtensions
title Cathedral of Light - Uninstall
set "HERE=%~dp0"
if "%HERE:~-1%"=="\" set "HERE=%HERE:~0,-1%"
set "GAME=%HERE%\CathedralOfLight"
set "DATA=%APPDATA%\CathedralOfLight"
echo.
choice /c YN /n /m " Remove Cathedral of Light? Y or N: "
if errorlevel 2 exit /b 0
taskkill /im CathedralOfLight.exe /f >nul 2>&1
if exist "%GAME%\CathedralOfLight.exe" rmdir /s /q "%GAME%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){ $f=Join-Path $d 'Cathedral of Light.lnk'; if(Test-Path $f){ Remove-Item $f } }"
echo.
echo  The game is removed.
choice /c KD /n /m " Keep your saves, or delete them? K to keep, D to delete: "
if errorlevel 2 (
  if exist "%DATA%\saves" rmdir /s /q "%DATA%"
  echo  Saves deleted.
) else (
  if exist "%DATA%\installed-at.txt" del "%DATA%\installed-at.txt"
  echo  Saves kept.
)
echo.
pause
