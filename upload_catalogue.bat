@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\upload_catalogue.ps1"
set "RESULT=%ERRORLEVEL%"
pause
exit /b %RESULT%
