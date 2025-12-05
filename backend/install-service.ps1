# PowerShell script to install backend as Windows Service using NSSM
# NSSM (Non-Sucking Service Manager) - https://nssm.cc/

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Install Backend as Windows Service" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$publishPath = Join-Path $scriptPath "Published"
$serviceName = "InternshipPortalAPI"
$nssmPath = Join-Path $scriptPath "nssm.exe"

# Check if published files exist
if (-not (Test-Path $publishPath)) {
    Write-Host "ERROR: Published files not found!" -ForegroundColor Red
    Write-Host "Please run publish-backend.ps1 first" -ForegroundColor Yellow
    exit 1
}

# Check if NSSM exists, if not, download it
if (-not (Test-Path $nssmPath)) {
    Write-Host "NSSM not found. Downloading NSSM..." -ForegroundColor Yellow
    
    $nssmUrl = "https://nssm.cc/release/nssm-2.24.zip"
    $nssmZip = Join-Path $scriptPath "nssm.zip"
    
    try {
        Invoke-WebRequest -Uri $nssmUrl -OutFile $nssmZip
        Expand-Archive -Path $nssmZip -DestinationPath $scriptPath -Force
        
        # Find nssm.exe in the extracted folder (it's in win64 or win32 subfolder)
        $extractedPath = Get-ChildItem -Path $scriptPath -Directory -Filter "nssm-*" | Select-Object -First 1
        if ($extractedPath) {
            $win64Path = Join-Path $extractedPath.FullName "win64\nssm.exe"
            $win32Path = Join-Path $extractedPath.FullName "win32\nssm.exe"
            
            if (Test-Path $win64Path) {
                Copy-Item $win64Path $nssmPath -Force
            } elseif (Test-Path $win32Path) {
                Copy-Item $win32Path $nssmPath -Force
            }
            
            # Cleanup
            Remove-Item $nssmZip -Force -ErrorAction SilentlyContinue
            Remove-Item $extractedPath.FullName -Recurse -Force -ErrorAction SilentlyContinue
        }
    } catch {
        Write-Host "ERROR: Failed to download NSSM" -ForegroundColor Red
        Write-Host "Please download manually from: https://nssm.cc/download" -ForegroundColor Yellow
        Write-Host "Extract nssm.exe to: $scriptPath" -ForegroundColor Yellow
        exit 1
    }
}

# Check if service already exists
$existingService = Get-Service -Name $serviceName -ErrorAction SilentlyContinue
if ($existingService) {
    Write-Host "Service already exists. Removing old service..." -ForegroundColor Yellow
    
    # Stop service if running
    if ($existingService.Status -eq 'Running') {
        Stop-Service -Name $serviceName -Force
    }
    
    # Remove service using NSSM
    & $nssmPath remove $serviceName confirm
    Start-Sleep -Seconds 2
}

Write-Host "Installing Windows Service..." -ForegroundColor Yellow

# Get the full path to the published EXE (preferred) or DLL
$exePath = Join-Path $publishPath "InternshipPortal.API.exe"
$dllPath = Join-Path $publishPath "InternshipPortal.API.dll"

# Use dotnet.exe with DLL for better compatibility (more reliable than EXE)
# Get full path to dotnet.exe
$dotnetPath = (Get-Command dotnet -ErrorAction SilentlyContinue).Source
if (-not $dotnetPath) {
    Write-Host "ERROR: dotnet.exe not found in PATH" -ForegroundColor Red
    Write-Host "Please ensure .NET 8.0 Runtime is installed" -ForegroundColor Yellow
    exit 1
}

# Try EXE first (more reliable for self-contained apps), then fall back to DLL
if (Test-Path $exePath) {
    Write-Host "Using EXE file directly (preferred for self-contained apps)" -ForegroundColor Cyan
    $exePathAbsolute = (Resolve-Path $exePath).Path
    Write-Host "  EXE: $exePathAbsolute" -ForegroundColor Gray
    # Install with EXE directly - no arguments needed
    & $nssmPath install $serviceName "$exePathAbsolute" ""
} elseif (Test-Path $dllPath) {
    Write-Host "Using DLL with dotnet.exe" -ForegroundColor Cyan
    Write-Host "  dotnet.exe: $dotnetPath" -ForegroundColor Gray
    Write-Host "  DLL: $dllPath" -ForegroundColor Gray
    # Install service using NSSM with dotnet.exe
    # NSSM requires: install <service> <app> [arguments]
    # For dotnet.exe, we pass the DLL path as an argument
    $dllPathAbsolute = (Resolve-Path $dllPath).Path
    # For paths with spaces, NSSM should handle it, but let's be explicit
    # Install with dotnet.exe as application and DLL as argument
    & $nssmPath install $serviceName "$dotnetPath" "$dllPathAbsolute"
} else {
    Write-Host "ERROR: Neither EXE nor DLL found in published folder!" -ForegroundColor Red
    exit 1
}

# Configure service
& $nssmPath set $serviceName AppDirectory "$publishPath"
& $nssmPath set $serviceName DisplayName "Internship Portal API"
& $nssmPath set $serviceName Description "Internship Portal Backend API Service"
& $nssmPath set $serviceName Start SERVICE_AUTO_START
& $nssmPath set $serviceName AppStdout "$publishPath\logs\service.log"
& $nssmPath set $serviceName AppStderr "$publishPath\logs\service-error.log"

# Create logs directory
$logsDir = Join-Path $publishPath "logs"
if (-not (Test-Path $logsDir)) {
    New-Item -ItemType Directory -Path $logsDir -Force | Out-Null
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Service Installed Successfully!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Service Name: $serviceName" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the service:" -ForegroundColor Yellow
Write-Host "  Start-Service -Name $serviceName" -ForegroundColor White
Write-Host "  OR run: start-service.ps1" -ForegroundColor White
Write-Host ""
Write-Host "To stop the service:" -ForegroundColor Yellow
Write-Host "  Stop-Service -Name $serviceName" -ForegroundColor White
Write-Host "  OR run: stop-service.ps1" -ForegroundColor White
Write-Host ""
Write-Host "To uninstall the service:" -ForegroundColor Yellow
Write-Host "  uninstall-service.ps1" -ForegroundColor White
Write-Host ""



