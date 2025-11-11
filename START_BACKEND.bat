@echo off
echo ========================================
echo   Starting Internship Portal API
echo ========================================
echo.

cd /d "%~dp0backend\InternshipPortal.API"

echo Current directory: %CD%
echo.
echo Starting backend server...
echo.

dotnet run

pause



