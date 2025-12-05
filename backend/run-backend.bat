@echo off
echo ========================================
echo   Starting Backend (Direct Run)
echo ========================================
echo.
echo This will start the backend directly without installing as a service.
echo.
pause

cd /d "%~dp0"

powershell.exe -ExecutionPolicy Bypass -File "%~dp0run-backend.ps1"

pause






