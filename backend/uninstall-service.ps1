# PowerShell script to uninstall the Windows Service
$serviceName = "InternshipPortalAPI"
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$nssmPath = Join-Path $scriptPath "nssm.exe"

Write-Host "Uninstalling $serviceName service..." -ForegroundColor Yellow

# Check if service exists
$existingService = Get-Service -Name $serviceName -ErrorAction SilentlyContinue
if (-not $existingService) {
    Write-Host "Service does not exist." -ForegroundColor Yellow
    exit 0
}

# Stop service if running
if ($existingService.Status -eq 'Running') {
    Write-Host "Stopping service..." -ForegroundColor Yellow
    Stop-Service -Name $serviceName -Force
    Start-Sleep -Seconds 2
}

# Remove service
if (Test-Path $nssmPath) {
    & $nssmPath remove $serviceName confirm
    Write-Host ""
    Write-Host "Service uninstalled successfully!" -ForegroundColor Green
} else {
    Write-Host "ERROR: NSSM not found. Cannot uninstall service." -ForegroundColor Red
    Write-Host "You may need to uninstall manually using: sc delete $serviceName" -ForegroundColor Yellow
    exit 1
}





