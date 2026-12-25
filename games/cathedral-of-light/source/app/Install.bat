@echo off
rem Cathedral of Light - Produced by Jack Orville Rose Jr
setlocal EnableExtensions
title Cathedral of Light - Install
set "HERE=%~dp0"
if "%HERE:~-1%"=="\" set "HERE=%HERE:~0,-1%"
set "GAME=%HERE%\CathedralOfLight"
set "NEW=%HERE%\files"
set "DATA=%APPDATA%\CathedralOfLight"
set "NOTE=%DATA%\installed-at.txt"
if not exist "%NEW%\CathedralOfLight.exe" if not exist "%GAME%\CathedralOfLight.exe" (
  echo.
  echo  The game files are not next to this installer.
  echo  Right-click the zip, choose "Extract All", then run Install.bat again.
  echo.
  pause
  exit /b 1
)
echo.
echo  Installing Cathedral of Light in:
echo  %GAME%
echo.
taskkill /im CathedralOfLight.exe /f >nul 2>&1
if exist "%NEW%\CathedralOfLight.exe" (
  if exist "%NOTE%" (
    set "OLD="
    set /p OLD=<"%NOTE%"
  )
)
if defined OLD if /i not "%OLD%"=="%GAME%" if exist "%OLD%\CathedralOfLight.exe" (
  echo  Removing the earlier version. Your saves are kept.
  rmdir /s /q "%OLD%"
)
if exist "%NEW%\CathedralOfLight.exe" (
  if exist "%GAME%\CathedralOfLight.exe" rmdir /s /q "%GAME%"
  if exist "%GAME%\CathedralOfLight.exe" (
    echo  The earlier version is still in use. Close the game and try again.
    pause
    exit /b 1
  )
  move "%NEW%" "%GAME%" >nul
)
if not exist "%GAME%\CathedralOfLight.exe" (
  echo  The files could not be moved. Try a folder you can write to, such as Documents.
  pause
  exit /b 1
)
if not exist "%DATA%" mkdir "%DATA%"
>"%NOTE%" echo %GAME%
set "CL_EXE=%GAME%\CathedralOfLight.exe"
set "CL_DIR=%GAME%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=New-Object -ComObject WScript.Shell; foreach($d in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){ $l=$s.CreateShortcut((Join-Path $d 'Cathedral of Light.lnk')); $l.TargetPath=$env:CL_EXE; $l.WorkingDirectory=$env:CL_DIR; $l.IconLocation=$env:CL_EXE+',0'; $l.Description='Cathedral of Light'; $l.Save() }"
if errorlevel 1 echo  Shortcuts could not be made. You can start CathedralOfLight.exe from the folder above.
echo.
echo  Done. Start the game from your Desktop or the Start menu.
echo.
choice /c YN /n /m " Play now? Y or N: "
if errorlevel 2 exit /b 0
start "" "%GAME%\CathedralOfLight.exe"
exit /b 0
