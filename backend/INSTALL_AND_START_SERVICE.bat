@echo off
echo ========================================
echo   Install Backend as Windows Service
echo ========================================
echo.
echo This will:
echo 1. Install the backend as a Windows Service
echo 2. Configure it to start automatically on boot
echo 3. Start the service now
echo.
echo NOTE: You must run this as Administrator!
echo.
echo The service will automatically start when you restart your laptop.
echo.
pause

cd /d "%~dp0"

:: Check for admin rights
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running with Administrator privileges...
    echo.
    
    echo Step 1: Stopping any running backend processes...
    taskkill /F /IM InternshipPortal.API.exe >nul 2>&1
    echo.
    
    echo Step 2: Installing as Windows Service...
    powershell.exe -ExecutionPolicy Bypass -File "%~dp0install-service.ps1"
    if %errorLevel% neq 0 (
        echo ERROR: Service installation failed!
        pause
        exit /b 1
    )
    
    echo.
    echo Step 3: Starting service...
    powershell.exe -ExecutionPolicy Bypass -File "%~dp0start-service.ps1"
    if %errorLevel% neq 0 (
        echo ERROR: Failed to start service!
        pause
        exit /b 1
    )
    
    echo.
    echo ========================================
    echo   Setup Complete!
    echo ========================================
    echo.
    echo The backend is now installed as a Windows Service!
    echo.
    echo API available at: http://localhost:5143
    echo Swagger UI: http://localhost:5143/swagger
    echo.
    echo IMPORTANT: The service will start automatically when Windows boots.
    echo You can now restart your laptop and the API will be running!
    echo.
    echo To manage the service:
    echo   - Start: net start InternshipPortalAPI
    echo   - Stop: net stop InternshipPortalAPI
    echo   - Status: sc query InternshipPortalAPI
    echo.
) else (
    echo ERROR: This script must be run as Administrator!
    echo.
    echo Please:
    echo 1. Right-click this file
    echo 2. Select "Run as administrator"
    echo.
)

pause






