@echo off
echo ========================================
echo   Install Backend as Windows Service
echo ========================================
echo.
echo This script requires Administrator privileges.
echo.
echo It will:
echo 1. Install the backend as a Windows Service
echo 2. Configure it to start automatically on boot
echo 3. Start the service now
echo.
pause

cd /d "%~dp0"

:: Check for admin rights
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running with Administrator privileges...
    echo.
    powershell.exe -ExecutionPolicy Bypass -File "%~dp0install-service.ps1"
    if %errorLevel% == 0 (
        echo.
        echo Starting service...
        powershell.exe -ExecutionPolicy Bypass -File "%~dp0start-service.ps1"
        echo.
        echo ========================================
        echo   Installation Complete!
        echo ========================================
        echo.
        echo The backend is now running as a Windows Service.
        echo API available at: http://localhost:5143
        echo Swagger UI: http://localhost:5143/swagger
        echo.
        echo The service will start automatically when Windows boots.
    ) else (
        echo.
        echo ERROR: Installation failed!
        echo Please check the error messages above.
    )
) else (
    echo ERROR: This script must be run as Administrator!
    echo.
    echo Please:
    echo 1. Right-click this file
    echo 2. Select "Run as administrator"
    echo.
)

pause



