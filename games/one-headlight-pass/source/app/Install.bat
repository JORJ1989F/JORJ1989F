@echo off
rem One Headlight Pass - Produced by Jack Orville Rose Jr
setlocal EnableExtensions DisableDelayedExpansion
title Install One Headlight Pass
set "HERE=%~dp0"
if "%HERE:~-1%"=="\" set "HERE=%HERE:~0,-1%"
set "GAME=%HERE%\Game"
set "EXE=%GAME%\OneHeadlightPass.exe"
set "KEY=HKCU\Software\OneHeadlightPass"
set "UN=HKCU\Software\Microsoft\Windows\CurrentVersion\Uninstall\OneHeadlightPass"
if not exist "%EXE%" (
  echo.
  echo  The game files are not next to this installer.
  echo  Right-click the zip, choose "Extract All", then run Install.bat
  echo  from the folder that opens.
  echo.
  pause
  exit /b 1
)
echo.
echo  Installing One Headlight Pass in:
echo  "%HERE%"
echo.
taskkill /im OneHeadlightPass.exe /f >nul 2>nul
set "OLD="
for /f "tokens=2,*" %%a in ('reg query "%KEY%" /v InstallDir 2^>nul ^| find /i "InstallDir"') do set "OLD=%%b"
if defined OLD if /i not "%OLD%"=="%HERE%" if exist "%OLD%\Game\OneHeadlightPass.exe" (
  echo  Removing the earlier version. Your saves are kept.
  rmdir /s /q "%OLD%\Game"
)
reg add "%KEY%" /v InstallDir /t REG_SZ /d "%HERE%" /f >nul
set "OHP_EXE=%EXE%"
set "OHP_DIR=%GAME%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in [Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs')){ $s=$w.CreateShortcut((Join-Path $d 'One Headlight Pass.lnk')); $s.TargetPath=$env:OHP_EXE; $s.WorkingDirectory=$env:OHP_DIR; $s.IconLocation=$env:OHP_EXE+',0'; $s.Description='One Headlight Pass'; $s.Save() }"
if errorlevel 1 echo  The shortcuts could not be made. Start Game\OneHeadlightPass.exe instead.
reg add "%UN%" /v DisplayName /t REG_SZ /d "One Headlight Pass" /f >nul
reg add "%UN%" /v DisplayIcon /t REG_SZ /d "%EXE%" /f >nul
reg add "%UN%" /v DisplayVersion /t REG_SZ /d "2.0.0" /f >nul
reg add "%UN%" /v Publisher /t REG_SZ /d "Jack Orville Rose Jr" /f >nul
reg add "%UN%" /v UninstallString /t REG_SZ /d "\"%HERE%\Uninstall.bat\"" /f >nul
reg add "%UN%" /v NoModify /t REG_DWORD /d 1 /f >nul
reg add "%UN%" /v NoRepair /t REG_DWORD /d 1 /f >nul
echo.
echo  Done. Look for One Headlight Pass on the Desktop and in the Start menu.
echo  Keep this folder: the game lives in it.
echo.
choice /c YN /n /m "  Start the game now? [Y/N] "
if errorlevel 2 exit /b 0
start "" "%EXE%"
exit /b 0
