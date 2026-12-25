@echo off
setlocal
title Six Lantern Towns - Uninstall
set "HERE=%~dp0"
set "DATA=%APPDATA%\SixLanternTowns"
taskkill /f /im SixLanternTowns.exe >nul 2>nul
set "OLD="
if exist "%DATA%\install-path.txt" set /p OLD=<"%DATA%\install-path.txt"
if not defined OLD set "OLD=%HERE%SixLanternTowns"
if exist "%OLD%\SixLanternTowns.exe" rmdir /s /q "%OLD%"
set "VBS=%TEMP%\six_shortcut.vbs"
>"%VBS%" echo Set s = CreateObject("WScript.Shell")
>>"%VBS%" echo Set f = CreateObject("Scripting.FileSystemObject")
>>"%VBS%" echo For Each d In Array(s.SpecialFolders("Desktop"), "%APPDATA%\Microsoft\Windows\Start Menu\Programs")
>>"%VBS%" echo p = d ^& "\Six Lantern Towns.lnk"
>>"%VBS%" echo If f.FileExists(p) Then f.DeleteFile p
>>"%VBS%" echo Next
cscript //nologo "%VBS%"
del "%VBS%" >nul 2>nul
del "%DATA%\install-path.txt" >nul 2>nul
set "ANS=N"
if not defined SIX_QUIET set /p ANS=Delete your saved games and scores too? Type Y or N: 
if /i "%ANS%"=="Y" rmdir /s /q "%DATA%"
echo Six Lantern Towns is removed.
if not defined SIX_QUIET pause
exit /b 0
