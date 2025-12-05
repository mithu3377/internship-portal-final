@echo off
echo Testing if the EXE can run directly...
echo.

cd /d "%~dp0\Published"

echo Starting InternshipPortal.API.exe directly...
echo This will open a console window. Close it to stop the API.
echo.

start InternshipPortal.API.exe

echo.
echo Waiting 5 seconds for API to start...
timeout /t 5 /nobreak >nul

echo.
echo Testing API connection...
curl -s http://localhost:5143/swagger/index.html >nul 2>&1
if %errorLevel% == 0 (
    echo SUCCESS: API is running!
    echo Opening Swagger UI...
    start http://localhost:5143/swagger
) else (
    echo API not responding yet. Check the console window for errors.
)

echo.
pause






