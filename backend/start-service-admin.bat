@echo off
echo ========================================
echo   Start Backend Service (Admin)
echo ========================================
echo.
echo This will start the Windows Service.
echo NOTE: You must run this as Administrator!
echo.
pause

cd /d "%~dp0"

:: Check for admin rights
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running with Administrator privileges...
    echo.
    
    echo Checking service status...
    sc query InternshipPortalAPI
    echo.
    
    echo Starting service...
    net start InternshipPortalAPI
    if %errorLevel% == 0 (
        echo.
        echo ========================================
        echo   Service Started Successfully!
        echo ========================================
        echo.
        echo Waiting for service to initialize...
        timeout /t 3 /nobreak >nul
        
        echo Testing API connection...
        curl -s http://localhost:5143/swagger/index.html >nul 2>&1
        if %errorLevel% == 0 (
            echo.
            echo SUCCESS: API is running!
            echo.
            echo API available at: http://localhost:5143
            echo Swagger UI: http://localhost:5143/swagger
            echo.
            start http://localhost:5143/swagger
        ) else (
            echo.
            echo Service started but API not responding yet.
            echo Please wait a few seconds and try again.
            echo Check logs in: Published\logs\service-error.log
        )
    ) else (
        echo.
        echo ERROR: Failed to start service!
        echo.
        echo Please check:
        echo 1. Service logs: Published\logs\service-error.log
        echo 2. Windows Event Viewer for errors
        echo 3. Database connection in appsettings.json
        echo.
    )
) else (
    echo ERROR: This script must be run as Administrator!
    echo.
    echo Please:
    echo 1. Right-click this file
    echo 2. Select "Run as administrator"
    echo.
)

echo.
pause






