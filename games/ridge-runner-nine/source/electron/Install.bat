@echo off
rem Ridge Runner Nine installer. Produced by Jack Orville Rose Jr
rem Installs in the folder this file is run from. No admin rights, no downloads.
setlocal EnableExtensions DisableDelayedExpansion
title Ridge Runner Nine - Install
set "RR_DIR=%~dp0RidgeRunnerNine"
set "RR_EXE=%RR_DIR%\RidgeRunnerNine.exe"
if not exist "%RR_EXE%" (
  echo.
  echo  The game folder was not found next to this file.
  echo  Please right-click the zip, choose Extract All, then run Install.bat from the extracted folder.
  echo.
  pause
  exit /b 1
)
echo.
echo  Installing Ridge Runner Nine in:
echo  %RR_DIR%
echo.
taskkill /f /im RidgeRunnerNine.exe >nul 2>&1
rem Remove an earlier version installed somewhere else. Saves are kept in APPDATA and are not touched.
set "RR_OLD="
for /f "tokens=2,*" %%A in ('reg query "HKCU\Software\RidgeRunnerNine" /v InstallDir 2^>nul ^| find "REG_SZ"') do set "RR_OLD=%%B"
if not defined RR_OLD goto link
if /i "%RR_OLD%"=="%RR_DIR%" goto link
if /i not "%RR_OLD:~-16%"=="\RidgeRunnerNine" goto link
if not exist "%RR_OLD%\RidgeRunnerNine.exe" goto link
echo  Removing the earlier version...
rmdir /s /q "%RR_OLD%"
:link
reg add "HKCU\Software\RidgeRunnerNine" /v InstallDir /t REG_SZ /d "%RR_DIR%" /f >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in 'Desktop','Programs'){ $s=$w.CreateShortcut((Join-Path ([Environment]::GetFolderPath($d)) 'Ridge Runner Nine.lnk')); $s.TargetPath=$env:RR_EXE; $s.WorkingDirectory=$env:RR_DIR; $s.IconLocation=$env:RR_EXE+',0'; $s.Description='Ridge Runner Nine'; $s.Save() }"
if errorlevel 1 (
  echo  The shortcuts could not be made. You can still start RidgeRunnerNine.exe in the folder above.
) else (
  echo  Done. Shortcuts are on the Desktop and in the Start menu.
)
echo.
choice /c YN /m " Play now"
if errorlevel 2 exit /b 0
start "" "%RR_EXE%"
exit /b 0
