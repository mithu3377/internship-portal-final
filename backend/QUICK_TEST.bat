@echo off
echo Testing Backend API...
echo.

timeout /t 2 /nobreak >nul

curl -s http://localhost:5143/swagger/index.html >nul 2>&1
if %errorLevel% == 0 (
    echo ✓ Backend is RUNNING!
    echo.
    echo API URLs:
    echo   Swagger: http://localhost:5143/swagger
    echo   API: http://localhost:5143/api
    echo.
    start http://localhost:5143/swagger
) else (
    echo ✗ Backend is NOT running
    echo.
    echo Please start the service as Administrator:
    echo   1. Right-click PowerShell
    echo   2. Select "Run as Administrator"
    echo   3. Run: Start-Service -Name InternshipPortalAPI
)

pause









