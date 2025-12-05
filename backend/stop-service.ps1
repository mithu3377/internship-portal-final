# PowerShell script to stop the Windows Service
$serviceName = "InternshipPortalAPI"

Write-Host "Stopping $serviceName service..." -ForegroundColor Yellow

try {
    Stop-Service -Name $serviceName -Force
    Write-Host ""
    Write-Host "Service stopped successfully!" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Failed to stop service" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}





