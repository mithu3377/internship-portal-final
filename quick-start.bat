@echo off
REM Quick Start Script for Internship Portal Frontend
REM This script helps you run the app and troubleshoot issues

setlocal enabledelayedexpansion

echo.
echo ============================================================
echo     Internship Portal - Frontend Quick Start
echo ============================================================
echo.

REM Check if running from correct directory
if not exist "package.json" (
    echo ERROR: package.json not found!
    echo Please run this script from the root directory of the project
    echo (C:\Users\Ali Haider\internfrontend-main\internfrontend-main)
    pause
    exit /b 1
)

echo [1] Checking Prerequisites...
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo   ERROR: Node.js not found! Please install Node.js v20 or higher
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
    echo   ✓ Node.js found: !NODE_VERSION!
)

REM Check npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo   ERROR: npm not found!
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
    echo   ✓ npm found: !NPM_VERSION!
)

REM Check Android SDK
if exist "%ANDROID_HOME%" (
    echo   ✓ Android SDK found at: %ANDROID_HOME%
) else (
    echo   WARNING: ANDROID_HOME not set
    echo   Make sure you have Android SDK installed
)

echo.
echo [2] Verifying Backend...
echo.

powershell -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:5143/swagger' -Method GET -TimeoutSec 3 -ErrorAction Stop; Write-Host '   ✓ Backend is running on http://localhost:5143'; exit 0 } catch { Write-Host '   ERROR: Backend is NOT running!'; Write-Host '   Please start the backend in Visual Studio first'; exit 1 }"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo   To start the backend:
    echo   1. Open Visual Studio
    echo   2. Open backend\InternshipPortal.API\InternshipPortal.API.sln
    echo   3. Press F5 to run
    echo.
    pause
    exit /b 1
)

echo.
echo [3] Installing Dependencies...
echo.

if not exist "node_modules" (
    echo   Running: npm install
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo   ERROR: npm install failed
        pause
        exit /b 1
    )
) else (
    echo   ✓ node_modules already exists
)

echo.
echo [4] Cleaning Gradle Cache...
echo.

if exist "android\build" (
    echo   Removing gradle build cache...
    rmdir /s /q android\build 2>nul
    rmdir /s /q android\.gradle 2>nul
)

echo.
echo [5] Choose Action:
echo.
echo   1) Build and Run App on Android Emulator (recommended)
echo   2) Start Metro Server Only (for manual testing)
echo   3) Clean Build Everything
echo   4) Run Backend Test
echo   5) Exit
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    echo.
    echo Starting Android app...
    call npm run android
    goto :end
)

if "%choice%"=="2" (
    echo.
    echo Starting Metro server...
    echo Press Ctrl+C to stop
    call npm start
    goto :end
)

if "%choice%"=="3" (
    echo.
    echo Cleaning everything...
    echo   Removing node_modules...
    rmdir /s /q node_modules 2>nul
    echo   Removing android build...
    rmdir /s /q android\build 2>nul
    rmdir /s /q android\.gradle 2>nul
    echo   Removing watchman cache...
    cd /d %APPDATA%
    rmdir /s /q .watchman_delete_me 2>nul
    echo   Reinstalling dependencies...
    call npm install
    echo   Clean build complete!
    echo   Now run this script again and choose option 1
    goto :end
)

if "%choice%"=="4" (
    echo.
    echo Running backend tests...
    powershell -ExecutionPolicy Bypass -File test-backend.ps1
    goto :end
)

if "%choice%"=="5" (
    goto :end
)

echo Invalid choice!
goto :end

:end
echo.
echo For more help, see FRONTEND_SETUP_GUIDE.md
echo.
pause
