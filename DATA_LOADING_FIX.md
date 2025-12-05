# Data Loading Issue - Quick Fix Guide

## Problem Summary
The React Native app is running but not loading data from the backend. The issue is typically one of:

1. **Backend not running** - Most common
2. **Wrong API URL** - App can't reach backend at 10.0.2.2:5143
3. **Database has no data** - Backend running but no data in database
4. **CORS issues** - Backend blocking requests (unlikely, already configured)
5. **Network connectivity** - Emulator/device can't reach host machine

## Quick Diagnosis

### Step 1: Verify Backend is Running
```powershell
# Open PowerShell and run:
curl http://localhost:5143/swagger
```

**Expected**: Should see HTML content (Swagger UI)
**If error**: Backend is NOT running - start it in Visual Studio

### Step 2: Test API Endpoints
```powershell
# Run the test script
.\test-backend.ps1
```

**Expected**: All 5 tests pass with ✓
**If failed**: Backend has issues - check error messages

### Step 3: Check Database Has Data
```sql
-- Run in SQL Server Management Studio or in backend console

-- Check companies
SELECT COUNT(*) as CompanyCount FROM Companies;

-- Check students  
SELECT COUNT(*) as StudentCount FROM Students;

-- Check users (for login)
SELECT * FROM Users;
```

**Expected**: Should see rows for Companies and Students
**If empty**: Need to seed database (see step 4)

### Step 4: Seed Database with Test Data
Ask your backend team or run the SQL scripts:
- `backend/COMPLETE_SETUP.sql` - Full setup
- `backend/seed_data.sql` - Test data only
- `backend/INSERT_DATA_ONLY.sql` - Data insertion

## Complete Solution: Step-by-Step

### Part A: Ensure Backend is Ready

1. **Open Visual Studio**
   - File → Open Solution
   - Navigate to: `backend/InternshipPortal.API/InternshipPortal.API.sln`

2. **Configure Connection String** (if needed)
   - Edit: `backend/InternshipPortal.API/appsettings.json`
   - Verify server name matches your SQL Server instance
   - Check database name is `InternshipPortalDB`

3. **Seed Database**
   - Open SQL Server Object Explorer in Visual Studio
   - Right-click database → New Query
   - Run: `backend/COMPLETE_SETUP.sql`
   - Or run: `backend/seed_data.sql`

4. **Start Backend**
   - Press **F5** or click "Start"
   - Wait for: `Now listening on: http://0.0.0.0:5143`
   - Open browser: http://localhost:5143/swagger
   - Should see Swagger UI with all endpoints

5. **Verify Data is Accessible**
   ```
   GET http://localhost:5143/api/companies
   GET http://localhost:5143/api/students
   POST http://localhost:5143/api/auth/login
   ```
   All should return data in response

### Part B: Prepare Frontend

1. **Install Dependencies**
   ```powershell
   cd C:\Users\Ali Haider\internfrontend-main\internfrontend-main
   npm install
   ```

2. **Optional: Update API URL** (only if not using emulator)
   - For Physical Device: Edit `src/services/ApiService.js`
   - Find: `POSSIBLE_URLS`
   - Change `10.0.2.2` to your PC's IP address (find with `ipconfig`)
   - Example: `http://192.168.1.100:5143/api`

### Part C: Run the App

#### Option 1: Using Quick Start Script (Recommended)
```powershell
# PowerShell
./quick-start.ps1

# Or Batch
quick-start.bat
```

Then choose option 1 to build and run.

#### Option 2: Manual Start
```powershell
# Terminal 1: Start Metro
npm start

# Terminal 2: Build and Run
npm run android
```

#### Option 3: Using Run Script
```powershell
./run-all.ps1
```

### Part D: Verify Data Loads

1. **Android App opens**
2. **Login screen appears**
3. **Enter credentials**: 
   - Username: `admin`
   - Password: `admin`
   (Or use valid credentials from database)
4. **After login**: Should see data loading
5. **Dashboard appears** with companies/students/data

## Troubleshooting

### Issue: "Network Request Failed"
**Cause**: Backend not accessible
**Fix**:
1. Check backend is running in Visual Studio (look for console saying "listening on...")
2. Test: `curl http://localhost:5143/swagger`
3. For physical device: Use your PC IP instead of 10.0.2.2

### Issue: "Invalid Email or Password"
**Cause**: Wrong credentials or no users in database
**Fix**:
1. Check database has users: `SELECT * FROM Users;`
2. Add users if needed using backend seeds
3. Use credentials from database
4. Check password is correct (case-sensitive if plain text)

### Issue: "Blank screen after login"
**Cause**: Data loading failed silently
**Fix**:
1. Check browser console for errors:
   - Press `d` in React Native terminal
   - Open `http://localhost:8081/debugger-ui`
   - Look at Console tab
2. Check backend API endpoints return data:
   - `GET /api/companies`
   - `GET /api/students`
3. Verify database has data

### Issue: "Connection refused" or "Cannot reach backend"
**Cause**: Backend not running on correct port
**Fix**:
1. Check backend port in `appsettings.json`: should be `5143`
2. Check no other app is using port 5143: `netstat -ano | findstr :5143`
3. Restart backend in Visual Studio
4. For Android emulator: 10.0.2.2 must be used (NOT localhost)

### Issue: Data shows but only mock data
**Cause**: App fell back to mock data due to API failure
**Fix**:
1. Backend was probably not running when you started the app
2. Close app
3. Start backend
4. Restart app

## Quick Checklist

- [ ] Backend running in Visual Studio
- [ ] Backend listening on http://0.0.0.0:5143
- [ ] Database (InternshipPortalDB) exists and has data
- [ ] Can access http://localhost:5143/swagger
- [ ] npm install completed successfully
- [ ] No errors in `npm run android` command
- [ ] React Native app opens in emulator/device
- [ ] Login works with valid credentials
- [ ] Data loads after login (companies, students, etc.)

## Key Points

1. **Backend MUST run in Visual Studio first** - App cannot work without it
2. **Android Emulator uses 10.0.2.2** - This is special alias for host localhost
3. **Physical Device needs PC IP** - Not 10.0.2.2, must use actual IPv4
4. **Database must have data** - Empty database = no data to load
5. **Check console logs** - React Native console shows exact errors

## Files You Created

- `FRONTEND_SETUP_GUIDE.md` - Complete setup documentation
- `test-backend.ps1` - Script to test backend connectivity
- `quick-start.ps1` - Interactive startup script
- `quick-start.bat` - Batch version of startup script

## Next Steps

1. Run `./test-backend.ps1` to verify backend
2. Run `./quick-start.ps1 -Action start` to start app
3. Check console logs if data doesn't load
4. See FRONTEND_SETUP_GUIDE.md for advanced troubleshooting

## Emergency Fallback

If everything fails and you need the app to work:
- The app has built-in mock data as fallback
- When backend is unreachable, it uses mocked users and data
- This is for development/testing only
- For production: Must have real backend running

## Support

For issues with:
- **Backend**: Check `backend/` directory and Visual Studio console
- **Frontend**: Check `src/` directory and React Native console (press `d`)
- **Database**: Check SQL Server Management Studio
- **Emulator**: Check Android Studio or run `emulator -list-avds`
