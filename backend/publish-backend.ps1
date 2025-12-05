# PowerShell script to publish the .NET backend
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Publishing Internship Portal Backend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$apiPath = Join-Path $scriptPath "InternshipPortal.API"
$publishPath = Join-Path $scriptPath "Published"

# Check if API directory exists
if (-not (Test-Path $apiPath)) {
    Write-Host "ERROR: API directory not found at: $apiPath" -ForegroundColor Red
    exit 1
}

Write-Host "Step 1: Cleaning previous publish..." -ForegroundColor Yellow
if (Test-Path $publishPath) {
    Remove-Item -Path $publishPath -Recurse -Force
}

Write-Host "Step 2: Publishing .NET application..." -ForegroundColor Yellow
Set-Location $apiPath

# Publish the application
dotnet publish -c Release -o $publishPath

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Publishing failed!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Publishing Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Published files location: $publishPath" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Run install-service.ps1 to install as Windows Service" -ForegroundColor White
Write-Host "2. Or run start-background.ps1 to run in background" -ForegroundColor White
Write-Host ""

Set-Location $scriptPath





