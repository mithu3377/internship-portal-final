@echo off
:: Fix service by using short path names (8.3 format) to avoid path issues
:: MUST be run as Administrator!

echo ========================================
echo   Fix Service with Short Path Names
echo ========================================
echo.

:: Check for admin rights
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script must be run as Administrator!
    pause
    exit /b 1
)

cd /d "%~dp0"

echo Step 1: Stopping and removing old service...
net stop InternshipPortalAPI >nul 2>&1
if exist nssm.exe (
    nssm.exe remove InternshipPortalAPI confirm >nul 2>&1
    timeout /t 2 /nobreak >nul
)
echo.

echo Step 2: Getting short path names (8.3 format)...
for %%I in ("Published\InternshipPortal.API.exe") do set SHORT_EXE=%%~sI
for %%I in ("Published") do set SHORT_DIR=%%~sI

echo   Short EXE path: %SHORT_EXE%
echo   Short directory: %SHORT_DIR%
echo.

echo Step 3: Installing service with short paths...
if exist nssm.exe (
    nssm.exe install InternshipPortalAPI "%SHORT_EXE%" ""
    nssm.exe set InternshipPortalAPI AppDirectory "%SHORT_DIR%"
    nssm.exe set InternshipPortalAPI DisplayName "Internship Portal API"
    nssm.exe set InternshipPortalAPI Description "Internship Portal Backend API Service"
    nssm.exe set InternshipPortalAPI Start SERVICE_AUTO_START
    
    :: Create logs directory
    if not exist "Published\logs" mkdir "Published\logs"
    nssm.exe set InternshipPortalAPI AppStdout "%SHORT_DIR%\logs\service.log"
    nssm.exe set InternshipPortalAPI AppStderr "%SHORT_DIR%\logs\service-error.log"
    
    echo Service installed successfully!
) else (
    echo ERROR: nssm.exe not found!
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
    echo Waiting 5 seconds for initialization...
    timeout /t 5 /nobreak >nul
    
    curl -s http://localhost:5143/swagger/index.html >nul 2>&1
    if %errorLevel% == 0 (
        echo SUCCESS: API is running!
        echo Opening Swagger UI...
        start http://localhost:5143/swagger
    ) else (
        echo Service started. Please wait a moment and try:
        echo   http://localhost:5143/swagger
    )
) else (
    echo.
    echo ERROR: Failed to start service!
    echo Check logs: Published\logs\service-error.log
)

echo.
pause






