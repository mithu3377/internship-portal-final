#!/usr/bin/env powershell
# Test backend connectivity and endpoints
# Run this script to verify your backend is running correctly

$BackendUrl = "http://localhost:5143"
$ApiUrl = "$BackendUrl/api"

Write-Host "=== Internship Portal Backend Health Check ===" -ForegroundColor Cyan
Write-Host "Backend URL: $BackendUrl" -ForegroundColor Yellow
Write-Host ""

# Test 1: Basic connectivity
Write-Host "[1/5] Testing basic connectivity..." -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "$BackendUrl/swagger" -Method GET -TimeoutSec 5 -ErrorAction Stop
    Write-Host "✓ Backend is accessible (HTTP $($response.StatusCode))" -ForegroundColor Green
    Write-Host "  Swagger UI available at: $BackendUrl/swagger" -ForegroundColor Green
} catch {
    Write-Host "✗ Backend is NOT accessible" -ForegroundColor Red
    Write-Host "  Make sure the backend is running in Visual Studio" -ForegroundColor Yellow
    Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Test 2: Companies endpoint
Write-Host ""
Write-Host "[2/5] Testing GET /api/companies..." -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "$ApiUrl/companies" -Method GET -TimeoutSec 5 -ErrorAction Stop
    $data = $response.Content | ConvertFrom-Json
    if ($data.Success) {
        Write-Host "✓ Companies endpoint working" -ForegroundColor Green
        Write-Host "  Response: $($data.Message)" -ForegroundColor Green
        Write-Host "  Records found: $(($data.Data | Measure-Object).Count)" -ForegroundColor Green
    } else {
        Write-Host "⚠ Companies endpoint returned error" -ForegroundColor Yellow
        Write-Host "  Message: $($data.Message)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "✗ Companies endpoint failed" -ForegroundColor Red
    Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 3: Students endpoint
Write-Host ""
Write-Host "[3/5] Testing GET /api/students..." -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "$ApiUrl/students" -Method GET -TimeoutSec 5 -ErrorAction Stop
    $data = $response.Content | ConvertFrom-Json
    if ($data.Success) {
        Write-Host "✓ Students endpoint working" -ForegroundColor Green
        Write-Host "  Response: $($data.Message)" -ForegroundColor Green
        Write-Host "  Records found: $(($data.Data | Measure-Object).Count)" -ForegroundColor Green
    } else {
        Write-Host "⚠ Students endpoint returned error" -ForegroundColor Yellow
        Write-Host "  Message: $($data.Message)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "✗ Students endpoint failed" -ForegroundColor Red
    Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 4: Login endpoint
Write-Host ""
Write-Host "[4/5] Testing POST /api/auth/login..." -ForegroundColor Cyan
$loginPayload = @{
    username = "admin"
    password = "admin"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "$ApiUrl/auth/login" -Method POST -Body $loginPayload -ContentType "application/json" -TimeoutSec 5 -ErrorAction Stop
    $data = $response.Content | ConvertFrom-Json
    if ($data.Success) {
        Write-Host "✓ Login endpoint working" -ForegroundColor Green
        Write-Host "  Message: $($data.Message)" -ForegroundColor Green
        Write-Host "  User: $($data.Data.user.name) (Role: $($data.Data.user.role))" -ForegroundColor Green
    } else {
        Write-Host "⚠ Login failed with credentials: admin/admin" -ForegroundColor Yellow
        Write-Host "  Message: $($data.Message)" -ForegroundColor Yellow
        Write-Host "  Check your database for correct credentials" -ForegroundColor Yellow
    }
} catch {
    Write-Host "✗ Login endpoint failed" -ForegroundColor Red
    Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 5: Database connectivity
Write-Host ""
Write-Host "[5/5] Summary" -ForegroundColor Cyan
Write-Host ""
Write-Host "If all tests passed:" -ForegroundColor Green
Write-Host "  1. Your backend is working correctly"
Write-Host "  2. The frontend should be able to load data"
Write-Host "  3. Use 'npm run android' to start the app"
Write-Host ""
Write-Host "If tests failed:" -ForegroundColor Yellow
Write-Host "  1. Make sure Visual Studio is running the backend"
Write-Host "  2. Check the backend console for errors"
Write-Host "  3. Verify SQL Server database connection"
Write-Host "  4. Run this script again"
Write-Host ""
Write-Host "Frontend URLs to use:" -ForegroundColor Cyan
Write-Host "  Android Emulator: http://10.0.2.2:5143/api" -ForegroundColor Cyan
Write-Host "  iOS Simulator: http://localhost:5143/api" -ForegroundColor Cyan
Write-Host "  Physical Device: http://<your-pc-ip>:5143/api" -ForegroundColor Cyan
