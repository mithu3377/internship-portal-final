# Internship Portal - Frontend Data Loading Fix

## Overview

Your React Native frontend app is not loading data because the connection between the app and backend needs proper configuration. This document explains the issue and the solution.

## Root Cause Analysis

The app has been configured correctly but requires the backend to be running. Here's what we fixed:

### What Was Already Working ✓
1. **ApiService.js** - Correctly configured to try:
   - Android Emulator: `http://10.0.2.2:5143/api`
   - iOS Simulator: `http://localhost:5143/api`
   - Environment variable override support
2. **Network Security** - Android allows cleartext traffic to 10.0.2.2
3. **Backend CORS** - Already enables all origins
4. **Data Services** - AuthContext, InternshipContext properly structured

### What You Need to Do ✓
1. **Start Backend** - Visual Studio must run the backend
2. **Seed Database** - Add test data
3. **Verify Connection** - Test API endpoints
4. **Build App** - npm and gradle build
5. **Run App** - Android emulator or physical device

## Complete Solution

### Step 1: Backend Preparation (5-10 minutes)

#### 1.1 Setup Database
```sql
-- Run this in SQL Server Management Studio

-- Create database
CREATE DATABASE InternshipPortalDB;

-- Use the database
USE InternshipPortalDB;

-- Run the setup script from: backend/COMPLETE_SETUP.sql
-- Or run: backend/seed_data.sql
```

#### 1.2 Start Backend
1. Open Visual Studio
2. File → Open Solution
3. Navigate to: `backend/InternshipPortal.API/InternshipPortal.API.sln`
4. Update `appsettings.json` connection string if needed
5. Press **F5** to start debugging
6. Wait for: `Now listening on: http://0.0.0.0:5143`

#### 1.3 Verify Backend
```powershell
# Test the backend
curl http://localhost:5143/swagger

# Test API endpoints
curl http://localhost:5143/api/companies
curl http://localhost:5143/api/students

# Test login
$body = @{username="admin"; password="admin"} | ConvertTo-Json
curl -X POST http://localhost:5143/api/auth/login -Body $body -ContentType "application/json"
```

### Step 2: Frontend Preparation (3-5 minutes)

#### 2.1 Install Dependencies
```powershell
cd C:\Users\Ali Haider\internfrontend-main\internfrontend-main
npm install
```

#### 2.2 Verify Configuration
ApiService.js is already correctly configured for:
- ✓ Android Emulator: 10.0.2.2:5143/api
- ✓ iOS Simulator: localhost:5143/api
- ✓ Physical Device: Set via environment variable

No changes needed unless using physical device with specific IP.

### Step 3: Build and Run (5-10 minutes)

#### Option A: Using Quick Start Script (Recommended)
```powershell
# PowerShell
./quick-start.ps1

# Then select option 1: "Build and Run Android App"
```

#### Option B: Manual Steps
```powershell
# Terminal 1: Start Metro Server
npm start
# Keep this running

# Terminal 2: Build and Run
npm run android
```

#### Option C: Using Run All Script
```powershell
./run-all.ps1
```

### Step 4: Testing

1. **App opens** → Login screen appears
2. **Enter credentials** → admin / admin (or valid user from database)
3. **Click Login** → Authentication successful
4. **Dashboard** → Data should load:
   - Companies list
   - Students list
   - Assignments
   - Other data as applicable

5. **Verify no errors** → Press `d` in Metro terminal to see console

## Troubleshooting

### Problem: "Network Request Failed"
```
Cause: Backend not running or not accessible
Fix:
1. Check backend is running in Visual Studio
2. Verify listening on port 5143
3. Test: curl http://localhost:5143/swagger
4. Check Windows Firewall isn't blocking
```

### Problem: "Invalid Email or Password"
```
Cause: No users in database or wrong credentials
Fix:
1. Run database seed script: backend/seed_data.sql
2. Verify users exist: SELECT * FROM Users;
3. Check credentials are correct (case-sensitive)
4. Default: admin/admin (if seeded)
```

### Problem: "Blank Screen After Login"
```
Cause: No data in database or API returning errors
Fix:
1. Run full setup: backend/COMPLETE_SETUP.sql
2. Verify data: SELECT COUNT(*) FROM Companies;
3. Test endpoints in Swagger UI
4. Check app console: press 'd' in Metro terminal
```

### Problem: "Cannot Connect (Android Emulator)"
```
Cause: Wrong URL for emulator
Fix:
1. Android emulator must use 10.0.2.2 (not localhost)
2. ApiService.js already has this configured
3. Check network_security_config.xml allows 10.0.2.2
4. Verify backend listening on 0.0.0.0:5143
```

### Problem: "Cannot Connect (Physical Device)"
```
Cause: Using 10.0.2.2 for physical device (only for emulator)
Fix:
1. Get your PC IP: ipconfig (look for IPv4 Address)
2. Update ApiService.js POSSIBLE_URLS:
   'http://192.168.x.x:5143/api', (use your actual IP)
3. Device and PC must be on same WiFi
4. Rebuild app with: npm run android
```

## New Files Created

These helper files have been created to assist with setup and troubleshooting:

1. **FRONTEND_SETUP_GUIDE.md** - Complete frontend setup documentation
2. **DATA_LOADING_FIX.md** - Data loading troubleshooting guide
3. **COMPLETE_SETUP_CHECKLIST.md** - Full checklist for complete setup
4. **test-backend.ps1** - PowerShell script to test backend connectivity
5. **quick-start.ps1** - Interactive startup script (PowerShell)
6. **quick-start.bat** - Interactive startup script (Batch)

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                   React Native App                       │
│         (Android Emulator or Physical Device)            │
│                                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │           src/services/ApiService.js            │   │
│  │  POSSIBLE_URLS:                                 │   │
│  │  - http://10.0.2.2:5143/api (Android emulator)  │   │
│  │  - http://localhost:5143/api (iOS simulator)    │   │
│  │  - http://PC_IP:5143/api (Physical device)      │   │
│  └──────────────┬──────────────────────────────────┘   │
│                 │                                       │
└─────────────────┼───────────────────────────────────────┘
                  │ HTTP Requests
                  │ (Port 5143)
                  ▼
┌─────────────────────────────────────────────────────────┐
│          Visual Studio Backend (ASP.NET Core)           │
│              InternshipPortal.API                       │
│                                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │           Controllers (Program.cs)              │   │
│  │  - AuthController      /api/auth/login          │   │
│  │  - CompaniesController /api/companies           │   │
│  │  - StudentsController  /api/students            │   │
│  │  - AssignmentsController /api/assignments       │   │
│  │  - CertificatesController /api/certificates     │   │
│  │                                                  │   │
│  │  CORS Enabled: AllowReactNative policy          │   │
│  │  Listening on: http://0.0.0.0:5143              │   │
│  └──────────────┬──────────────────────────────────┘   │
│                 │                                       │
└─────────────────┼───────────────────────────────────────┘
                  │ SQL Queries
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│            SQL Server Database                          │
│               InternshipPortalDB                        │
│                                                          │
│  Tables:                                                │
│  - Users (Login credentials)                            │
│  - Companies (Company information)                      │
│  - Students (Student information)                       │
│  - Assignments (Student-Company assignments)           │
│  - Certificates (Internship certificates)              │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

1. **User opens app** → Shows login screen
2. **User enters credentials** → POST /api/auth/login
3. **Backend verifies** → Returns user data + token
4. **Token stored** → Sent with future requests
5. **App loads data** → GET /api/companies, /api/students, etc.
6. **Backend queries database** → Returns data in JSON format
7. **App displays data** → Shows companies, students, assignments

## Configuration Files

### Backend Configuration
- **Location**: `backend/InternshipPortal.API/appsettings.json`
- **Port**: 5143
- **Connection String**: Points to InternshipPortalDB
- **CORS**: Enabled for all origins

### Frontend Configuration
- **Location**: `src/services/ApiService.js`
- **Android Emulator URL**: 10.0.2.2:5143/api
- **iOS URL**: localhost:5143/api
- **Timeout**: 15 seconds per request

## Test Credentials (After Database Seeding)

| Role | Username | Password | Email |
|------|----------|----------|-------|
| Admin | admin | admin | admin@portal.com |
| Manager | manager | manager | manager@portal.com |
| Student | student | student | student@portal.com |

Default credentials only work if database is seeded with provided scripts.

## Quick Commands

```powershell
# Check backend
curl http://localhost:5143/swagger

# Test backend endpoints
.\test-backend.ps1

# Interactive startup
./quick-start.ps1

# Start Metro
npm start

# Build and run
npm run android

# Clean build
npm cache clean --force
watchman watch-del-all
Remove-Item -Recurse node_modules

# Get local IP (for physical device)
ipconfig
```

## Performance Tips

1. **First build** - Takes 2-5 minutes (one-time)
2. **Subsequent builds** - Takes 30-60 seconds
3. **Metro server** - Can stay running between builds
4. **Keep backend running** - Don't close Visual Studio between tests

## Security Notes

- Current implementation uses dummy tokens
- Passwords are stored as plain text (development only!)
- Use real JWT tokens in production
- Implement password hashing (bcrypt) in production
- Add proper authentication and authorization
- Remove development CORS policy in production

## Next Steps

1. **Ensure backend is running** - Visual Studio window
2. **Run test script** - `./test-backend.ps1`
3. **Start frontend** - `./quick-start.ps1`
4. **Test login** - Use credentials from database
5. **Verify data loads** - Check console for errors

## Support & Help

For detailed help on specific topics:
- **Frontend setup** → See `FRONTEND_SETUP_GUIDE.md`
- **Data loading issues** → See `DATA_LOADING_FIX.md`
- **Complete setup** → See `COMPLETE_SETUP_CHECKLIST.md`
- **Backend testing** → Run `.\test-backend.ps1`

## Summary

### The Fix (Already Done ✓)
- ApiService configured correctly ✓
- Network security configured ✓
- CORS enabled in backend ✓
- Data services properly structured ✓
- Contexts for auth and data ✓

### What You Need to Do (Today)
1. Start backend in Visual Studio
2. Seed database with test data
3. Run frontend with: `./quick-start.ps1`
4. Login with: admin/admin
5. Verify data loads

### Expected Result
- App starts successfully
- Login works
- Data loads from backend
- No network errors
- Can navigate between screens

**You're all set! The app is ready to run with the backend.** 🚀
