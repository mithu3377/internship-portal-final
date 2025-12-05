# PowerShell script to run the backend directly (without installing as service)
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Starting Internship Portal Backend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$publishPath = Join-Path $scriptPath "Published"
$exePath = Join-Path $publishPath "InternshipPortal.API.exe"

# Check if published files exist
if (-not (Test-Path $exePath)) {
    Write-Host "ERROR: Published files not found!" -ForegroundColor Red
    Write-Host "Please run publish-backend.ps1 first" -ForegroundColor Yellow
    exit 1
}

# Check if already running
$existingProcess = Get-Process -Name "InternshipPortal.API" -ErrorAction SilentlyContinue
if ($existingProcess) {
    Write-Host "Backend is already running (PID: $($existingProcess.Id))" -ForegroundColor Yellow
    Write-Host "API is available at: http://localhost:5143" -ForegroundColor Cyan
    Write-Host "Swagger UI: http://localhost:5143/swagger" -ForegroundColor Cyan
    exit 0
}

Write-Host "Starting backend..." -ForegroundColor Yellow
Write-Host "Published path: $publishPath" -ForegroundColor Gray
Write-Host ""

# Change to published directory and run
Set-Location $publishPath
Start-Process -FilePath $exePath -WindowStyle Normal

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Backend Started!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# Test connection
$connectionTest = Test-NetConnection -ComputerName localhost -Port 5143 -InformationLevel Quiet -WarningAction SilentlyContinue
if ($connectionTest) {
    Write-Host ""
    Write-Host "✓ Backend is running successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "API URLs:" -ForegroundColor Cyan
    Write-Host "  - API Base: http://localhost:5143/api" -ForegroundColor White
    Write-Host "  - Swagger UI: http://localhost:5143/swagger" -ForegroundColor White
    Write-Host ""
    Write-Host "Opening Swagger UI in browser..." -ForegroundColor Yellow
    Start-Sleep -Seconds 1
    Start-Process "http://localhost:5143/swagger"
} else {
    Write-Host ""
    Write-Host "⚠ Backend process started but connection test failed." -ForegroundColor Yellow
    Write-Host "Please check the console window for any errors." -ForegroundColor Yellow
    Write-Host "The backend may need a few more seconds to start." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "To stop the backend, close the console window or press Ctrl+C" -ForegroundColor Gray
Write-Host ""

Set-Location $scriptPath






