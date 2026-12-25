@echo off
rem Glasshouse Bloom installer. Produced by Jack Orville Rose Jr
rem Installs in the folder this file is run from. No admin rights, no downloads.
setlocal EnableExtensions DisableDelayedExpansion
title Glasshouse Bloom - Install
set "GB_DIR=%~dp0GlasshouseBloom"
set "GB_EXE=%GB_DIR%\GlasshouseBloom.exe"
if not exist "%GB_EXE%" (
  echo.
  echo  The game folder was not found next to this file.
  echo  Please right-click the zip, choose Extract All, then run Install.bat from the extracted folder.
  echo.
  pause
  exit /b 1
)
echo.
echo  Installing Glasshouse Bloom in:
echo  %GB_DIR%
echo.
taskkill /f /im GlasshouseBloom.exe >nul 2>&1
rem Remove an earlier version installed somewhere else. Saves are kept in APPDATA and are not touched.
set "GB_OLD="
for /f "tokens=2,*" %%A in ('reg query "HKCU\Software\GlasshouseBloom" /v InstallDir 2^>nul ^| find "REG_SZ"') do set "GB_OLD=%%B"
if not defined GB_OLD goto link
if /i "%GB_OLD%"=="%GB_DIR%" goto link
if /i not "%GB_OLD:~-16%"=="\GlasshouseBloom" goto link
if not exist "%GB_OLD%\GlasshouseBloom.exe" goto link
echo  Removing the earlier version...
rmdir /s /q "%GB_OLD%"
:link
reg add "HKCU\Software\GlasshouseBloom" /v InstallDir /t REG_SZ /d "%GB_DIR%" /f >nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=New-Object -ComObject WScript.Shell; foreach($d in 'Desktop','Programs'){ $s=$w.CreateShortcut((Join-Path ([Environment]::GetFolderPath($d)) 'Glasshouse Bloom.lnk')); $s.TargetPath=$env:GB_EXE; $s.WorkingDirectory=$env:GB_DIR; $s.IconLocation=$env:GB_EXE+',0'; $s.Description='Glasshouse Bloom'; $s.Save() }"
if errorlevel 1 (
  echo  The shortcuts could not be made. You can still start GlasshouseBloom.exe in the folder above.
) else (
  echo  Done. Shortcuts are on the Desktop and in the Start menu.
)
echo.
choice /c YN /m " Play now"
if errorlevel 2 exit /b 0
start "" "%GB_EXE%"
exit /b 0
