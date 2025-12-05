# PowerShell script to start the Windows Service
$serviceName = "InternshipPortalAPI"

Write-Host "Starting $serviceName service..." -ForegroundColor Yellow

try {
    Start-Service -Name $serviceName
    Write-Host ""
    Write-Host "Service started successfully!" -ForegroundColor Green
    Write-Host "API is now running at: http://localhost:5143" -ForegroundColor Cyan
    Write-Host "Swagger UI: http://localhost:5143/swagger" -ForegroundColor Cyan
} catch {
    Write-Host "ERROR: Failed to start service" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    exit 1
}





