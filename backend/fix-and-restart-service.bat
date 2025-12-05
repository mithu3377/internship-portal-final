@echo off
:: Fix and restart the Windows Service
:: MUST be run as Administrator!

echo ========================================
echo   Fix and Restart Backend Service
echo ========================================
echo.

:: Check for admin rights
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script must be run as Administrator!
    echo.
    echo Please:
    echo 1. Right-click this file
    echo 2. Select "Run as administrator"
    echo.
    pause
    exit /b 1
)

echo Running with Administrator privileges...
echo.

cd /d "%~dp0"

echo Step 1: Stopping service if running...
net stop InternshipPortalAPI >nul 2>&1
echo.

echo Step 2: Removing old service configuration...
if exist nssm.exe (
    nssm.exe remove InternshipPortalAPI confirm >nul 2>&1
    timeout /t 2 /nobreak >nul
) else (
    echo WARNING: nssm.exe not found. Service may not be properly configured.
)
echo.

echo Step 3: Reinstalling service with correct configuration...
powershell.exe -ExecutionPolicy Bypass -File "%~dp0install-service.ps1"
if %errorLevel% neq 0 (
    echo ERROR: Service installation failed!
    pause
    exit /b 1
)
echo.

echo Step 4: Starting service...
net start InternshipPortalAPI
if %errorLevel% == 0 (
    echo.
    echo ========================================
    echo   Service Started Successfully!
    echo ========================================
    echo.
    echo Waiting 5 seconds for service to initialize...
    timeout /t 5 /nobreak >nul
    echo.
    
    echo Testing API connection...
    curl -s http://localhost:5143/swagger/index.html >nul 2>&1
    if %errorLevel% == 0 (
        echo.
        echo SUCCESS: API is now running!
        echo.
        echo API URLs:
        echo   - Swagger UI: http://localhost:5143/swagger
        echo   - API Base: http://localhost:5143/api
        echo.
        echo Opening Swagger UI in browser...
        start http://localhost:5143/swagger
    ) else (
        echo.
        echo Service started but API not responding yet.
        echo Please wait 10-20 seconds and try accessing:
        echo   http://localhost:5143/swagger
        echo.
        echo Check logs: Published\logs\service-error.log
    )
) else (
    echo.
    echo ERROR: Failed to start service!
    echo.
    echo Please check:
    echo   1. Logs: Published\logs\service-error.log
    echo   2. Windows Event Viewer
    echo   3. Database connection in appsettings.json
    echo   4. SQL Server is running
    echo.
)

echo.
pause






