@echo off
echo ========================================
echo   Testing Backend API
echo ========================================
echo.

echo Step 1: Checking service status...
sc query InternshipPortalAPI
echo.

echo Step 2: Starting service (if not running)...
net start InternshipPortalAPI 2>nul
if %errorLevel% == 0 (
    echo Service started successfully!
) else (
    echo Service might already be running or needs admin rights.
)
echo.

echo Step 3: Waiting 3 seconds for service to initialize...
timeout /t 3 /nobreak >nul
echo.

echo Step 4: Testing API connection...
curl -s http://localhost:5143/swagger/index.html >nul 2>&1
if %errorLevel% == 0 (
    echo SUCCESS: Backend is running!
    echo.
    echo API is available at:
    echo   - Swagger UI: http://localhost:5143/swagger
    echo   - API Base: http://localhost:5143/api
    echo.
    echo Opening Swagger UI in browser...
    start http://localhost:5143/swagger
) else (
    echo ERROR: Backend is not responding!
    echo.
    echo Please check:
    echo 1. Service is running: sc query InternshipPortalAPI
    echo 2. Check logs in: Published\logs\service.log
    echo 3. Try starting manually: net start InternshipPortalAPI
)
echo.

pause









