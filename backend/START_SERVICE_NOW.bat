@echo off
:: This script starts the Windows Service
:: MUST be run as Administrator!

echo ========================================
echo   Starting Backend Service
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

echo Current service status:
sc query InternshipPortalAPI | findstr "STATE"
echo.

echo Starting service...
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
        echo This might be due to:
        echo   - Database connection issues
        echo   - Service still initializing (wait 10-20 seconds)
        echo.
        echo Check logs: Published\logs\service-error.log
        echo.
        echo Try accessing: http://localhost:5143/swagger
    )
) else (
    echo.
    echo ERROR: Failed to start service!
    echo.
    echo Possible causes:
    echo   1. Database not accessible
    echo   2. Port 5143 already in use
    echo   3. Service configuration issue
    echo.
    echo Check error logs: Published\logs\service-error.log
    echo.
    echo You can also check Windows Event Viewer for detailed errors.
)

echo.
pause






