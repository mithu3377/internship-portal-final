# PowerShell script to run both Backend and React Native Metro bundler
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Starting Internship Portal" -ForegroundColor Cyan
Write-Host "  Backend + React Native" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $scriptPath "backend"
$backendScript = Join-Path $backendPath "run-backend.ps1"

# Check if backend script exists
if (-not (Test-Path $backendScript)) {
    Write-Host "ERROR: Backend script not found at: $backendScript" -ForegroundColor Red
    exit 1
}

# Start Backend in a new window
Write-Host "Starting Backend..." -ForegroundColor Yellow
Start-Process powershell.exe -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-File", "`"$backendScript`"" -WorkingDirectory $backendPath

# Wait a bit for backend to start
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start React Native Metro bundler in a new window
Write-Host "Starting React Native Metro Bundler..." -ForegroundColor Yellow
Start-Process powershell.exe -ArgumentList "-NoExit", "-Command", "cd `"$scriptPath`"; npm start" -WorkingDirectory $scriptPath

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Both services are starting!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend API: http://localhost:5143/api" -ForegroundColor Cyan
Write-Host "Swagger UI: http://localhost:5143/swagger" -ForegroundColor Cyan
Write-Host "Metro Bundler: Running in separate window" -ForegroundColor Cyan
Write-Host ""
Write-Host "To run on device/emulator:" -ForegroundColor Yellow
Write-Host "  - Android: npm run android" -ForegroundColor White
Write-Host "  - iOS: npm run ios" -ForegroundColor White
Write-Host ""






