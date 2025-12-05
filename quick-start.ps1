#!/usr/bin/env powershell
# Quick Start Script for Internship Portal Frontend
# Usage: ./quick-start.ps1

param(
    [ValidateSet("start", "clean", "test")]
    [string]$Action = "start"
)

$ErrorActionPreference = "Stop"

Write-Host "`n" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "     Internship Portal - Frontend Quick Start" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "`n"

# Check if running from correct directory
if (-not (Test-Path "package.json")) {
    Write-Host "ERROR: package.json not found!" -ForegroundColor Red
    Write-Host "Please run this script from the root directory:" -ForegroundColor Yellow
    Write-Host "C:\Users\Ali Haider\internfrontend-main\internfrontend-main`n" -ForegroundColor Yellow
    exit 1
}

Write-Host "[1] Checking Prerequisites...`n" -ForegroundColor Cyan

# Check Node.js
try {
    $nodeVersion = node -v
    Write-Host "  ✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js not found! Please install Node.js v20 or higher`n" -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm -v
    Write-Host "  ✓ npm found: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ npm not found!`n" -ForegroundColor Red
    exit 1
}

# Check Android SDK
if ($env:ANDROID_HOME) {
    Write-Host "  ✓ Android SDK found at: $($env:ANDROID_HOME)" -ForegroundColor Green
} else {
    Write-Host "  ⚠ ANDROID_HOME not set - make sure Android SDK is installed" -ForegroundColor Yellow
}

Write-Host "`n[2] Verifying Backend...`n" -ForegroundColor Cyan

try {
    $response = Invoke-WebRequest -Uri "http://localhost:5143/swagger" -Method GET -TimeoutSec 3 -ErrorAction Stop
    Write-Host "  ✓ Backend is running on http://localhost:5143`n" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Backend is NOT running!`n" -ForegroundColor Red
    Write-Host "  To start the backend:" -ForegroundColor Yellow
    Write-Host "  1. Open Visual Studio" -ForegroundColor Yellow
    Write-Host "  2. Open backend\InternshipPortal.API\InternshipPortal.API.sln" -ForegroundColor Yellow
    Write-Host "  3. Press F5 to run`n" -ForegroundColor Yellow
    exit 1
}

if ($Action -eq "test") {
    Write-Host "[3] Running Backend Tests...`n" -ForegroundColor Cyan
    & ./test-backend.ps1
    exit 0
}

if ($Action -eq "clean") {
    Write-Host "[3] Cleaning Build Artifacts...`n" -ForegroundColor Cyan
    
    if (Test-Path "node_modules") {
        Write-Host "  Removing node_modules..." -ForegroundColor Yellow
        Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
    }
    
    if (Test-Path "android\build") {
        Write-Host "  Removing android build..." -ForegroundColor Yellow
        Remove-Item -Path "android\build" -Recurse -Force -ErrorAction SilentlyContinue
    }
    
    if (Test-Path "android\.gradle") {
        Write-Host "  Removing gradle cache..." -ForegroundColor Yellow
        Remove-Item -Path "android\.gradle" -Recurse -Force -ErrorAction SilentlyContinue
    }
    
    Write-Host "`n[4] Reinstalling Dependencies...`n" -ForegroundColor Cyan
    npm install
    
    Write-Host "`n✓ Clean build complete!" -ForegroundColor Green
    Write-Host "  Now run: ./quick-start.ps1 -Action start`n" -ForegroundColor Yellow
    exit 0
}

# Start action (default)
Write-Host "[3] Installing Dependencies...`n" -ForegroundColor Cyan

if (-not (Test-Path "node_modules")) {
    Write-Host "  Running: npm install" -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  ✗ npm install failed`n" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "  ✓ node_modules already exists" -ForegroundColor Green
}

Write-Host "`n[4] Starting App...`n" -ForegroundColor Cyan

Write-Host "Choose action:" -ForegroundColor Cyan
Write-Host "  1) Build and Run Android App (recommended)" -ForegroundColor Cyan
Write-Host "  2) Start Metro Server Only" -ForegroundColor Cyan
Write-Host "  3) Full Clean Build" -ForegroundColor Cyan
Write-Host "  4) Run Backend Tests" -ForegroundColor Cyan
Write-Host ""

$choice = Read-Host "Enter choice (1-4)"

switch ($choice) {
    "1" {
        Write-Host "`nStarting Android app...`n" -ForegroundColor Green
        npm run android
    }
    "2" {
        Write-Host "`nStarting Metro server...`n" -ForegroundColor Green
        Write-Host "Press Ctrl+C to stop`n" -ForegroundColor Yellow
        npm start
    }
    "3" {
        Write-Host "`nRunning full clean build...`n" -ForegroundColor Yellow
        & $PSScriptRoot/quick-start.ps1 -Action clean
        if ($LASTEXITCODE -eq 0) {
            Write-Host "`nNow building and running app...`n" -ForegroundColor Cyan
            npm run android
        }
    }
    "4" {
        Write-Host "`nRunning backend tests...`n" -ForegroundColor Cyan
        & $PSScriptRoot/test-backend.ps1
    }
    default {
        Write-Host "Invalid choice!" -ForegroundColor Red
        exit 1
    }
}

Write-Host "`nFor more help, see FRONTEND_SETUP_GUIDE.md`n" -ForegroundColor Yellow
