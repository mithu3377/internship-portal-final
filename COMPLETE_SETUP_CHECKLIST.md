# Complete Backend + Frontend Setup Checklist

## Phase 1: Backend Setup (Visual Studio)

### Database Setup
- [ ] SQL Server is installed and running
- [ ] Create new database: `InternshipPortalDB`
  ```sql
  CREATE DATABASE InternshipPortalDB;
  ```
- [ ] Run database setup script: `backend/COMPLETE_SETUP.sql`
- [ ] Verify tables created: Companies, Students, Users, Assignments, Certificates
- [ ] Run seed data: `backend/seed_data.sql`
- [ ] Verify data exists:
  ```sql
  SELECT COUNT(*) FROM Companies;
  SELECT COUNT(*) FROM Students;
  SELECT * FROM Users; -- For login testing
  ```

### Backend Application
- [ ] Open Visual Studio
- [ ] Open solution: `backend/InternshipPortal.API/InternshipPortal.API.sln`
- [ ] Update connection string in `appsettings.json` if needed:
  ```json
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER\\SQLEXPRESS;Database=InternshipPortalDB;..."
  }
  ```
- [ ] Build solution: `Ctrl+Shift+B`
- [ ] Start debugging: `F5`
- [ ] Wait for message: `Now listening on: http://0.0.0.0:5143`
- [ ] Open browser: `http://localhost:5143/swagger`
- [ ] Verify Swagger UI loads with all endpoints visible
- [ ] Test endpoints in Swagger:
  - [ ] `GET /api/companies` → Returns company list
  - [ ] `GET /api/students` → Returns student list
  - [ ] `POST /api/auth/login` with `{"username":"admin","password":"admin"}` → Returns user and token
  - [ ] `GET /api/assignments` → Returns assignment list
  - [ ] `GET /api/certificates` → Returns certificate list

### Backend Health Check
- [ ] Backend console shows no errors
- [ ] Database connection successful
- [ ] CORS is enabled (check Program.cs line ~53)
- [ ] Backend listening on 0.0.0.0:5143 (not just localhost)

## Phase 2: Frontend Environment Setup

### System Requirements
- [ ] Node.js v20 or higher installed
  ```powershell
  node -v  # Should show v20.x.x or higher
  ```
- [ ] npm v10 or higher installed
  ```powershell
  npm -v  # Should show 10.x.x or higher
  ```
- [ ] Android SDK installed
  ```powershell
  $env:ANDROID_HOME  # Should show path, e.g., C:\Android\sdk
  ```
- [ ] Android emulator available or physical device connected via adb

### Frontend Application
- [ ] Navigate to project root: `cd C:\Users\Ali Haider\internfrontend-main\internfrontend-main`
- [ ] Verify `package.json` exists
- [ ] Install dependencies:
  ```powershell
  npm install
  ```
- [ ] Wait for installation to complete (should take 1-2 minutes)
- [ ] Verify `node_modules/` directory created with packages

### API Configuration (Check ApiService.js)
- [ ] Open: `src/services/ApiService.js`
- [ ] Verify POSSIBLE_URLS includes:
  ```javascript
  const POSSIBLE_URLS = [
    'http://10.0.2.2:5143/api',      // Android emulator
    'http://localhost:5143/api',     // iOS simulator / same machine
  ];
  ```
- [ ] For physical device, verify your PC IP address:
  ```powershell
  ipconfig  # Find "IPv4 Address" (e.g., 192.168.x.x)
  ```
- [ ] Optional: Add your PC IP to POSSIBLE_URLS for physical device testing

## Phase 3: Frontend Building

### Metro Server
- [ ] Open terminal/PowerShell
- [ ] Navigate to project root
- [ ] Start Metro:
  ```powershell
  npm start
  ```
- [ ] Wait for: `Metro waiting on exp://...`
- [ ] Keep this terminal open (don't close)
- [ ] Note: You can press `d` in this terminal to debug

### Android Emulator / Device
- [ ] Ensure emulator is running or device is connected:
  ```powershell
  adb devices  # Should show device/emulator
  ```
- [ ] If no emulator, launch from Android Studio:
  - Open Android Studio
  - Click "Virtual Device Manager"
  - Start an emulator (recommended: API 28+)
  - Wait for emulator to fully boot

### Build and Run App
- [ ] Open new terminal/PowerShell (keep Metro terminal running)
- [ ] Navigate to project root
- [ ] Build and run:
  ```powershell
  npm run android
  ```
- [ ] Wait for build to complete (first build takes 2-5 minutes)
- [ ] App should:
  - [ ] Install on emulator/device
  - [ ] Open automatically
  - [ ] Show login screen

## Phase 4: Testing the App

### Login
- [ ] App shows login screen
- [ ] Enter credentials:
  - Username: `admin`
  - Password: `admin`
- [ ] Or use valid credentials from database Users table
- [ ] Click "Login" button
- [ ] Wait for authentication...

### Data Loading
- [ ] After successful login:
  - [ ] Dashboard or home screen appears
  - [ ] Companies load (if applicable to user role)
  - [ ] Students load (if applicable to user role)
  - [ ] Assignments load (if applicable)
  - [ ] No "Network Error" alerts
  - [ ] No console errors

### Navigation
- [ ] Navigate through different screens
- [ ] Verify data displays:
  - [ ] Companies list shows all companies
  - [ ] Students list shows all students
  - [ ] Other list screens show appropriate data
- [ ] No crashes or freezes

### Logout
- [ ] Click logout button
- [ ] Return to login screen
- [ ] Can login again successfully

## Phase 5: Debugging (If Issues Occur)

### Browser Console
- [ ] In Metro terminal, press `d` for debugger
- [ ] Opens: `http://localhost:8081/debugger-ui`
- [ ] Open Chrome DevTools: `F12`
- [ ] Check Console tab for errors
- [ ] Look for logs starting with `[ApiService]`
- [ ] Check what URL app is trying to connect to

### Backend Console
- [ ] In Visual Studio, check Output window
- [ ] Look for HTTP request logs showing your API calls
- [ ] Look for error messages from database or business logic
- [ ] Check if requests are being received

### Network Testing
- [ ] Run the test script:
  ```powershell
  .\test-backend.ps1
  ```
- [ ] Verify all 5 tests pass
- [ ] If any fail, identifies which endpoint has issues

### Common Errors

#### "Network Request Failed"
- [ ] Backend not running - check Visual Studio
- [ ] Wrong port - verify 5143 in appsettings.json
- [ ] Firewall blocking - check Windows Firewall

#### "Invalid Email or Password"
- [ ] No users in database - run seed data
- [ ] Wrong credentials - check Users table
- [ ] Backend database not connected - check connection string

#### "Blank Screen After Login"
- [ ] No data in database - run seed scripts
- [ ] API endpoints returning errors - test in Swagger
- [ ] Check app console for errors (press `d`)

#### "Cannot Connect to Backend"
- [ ] Using wrong IP for physical device - use actual IPv4
- [ ] Emulator can only reach 10.0.2.2 - NOT localhost or 127.0.0.1
- [ ] Network security config not updated - verify network_security_config.xml

## Phase 6: Production Checklist (Optional)

- [ ] Remove mock authentication fallback (if desired)
- [ ] Implement JWT tokens instead of dummy tokens
- [ ] Add password hashing (bcrypt)
- [ ] Implement role-based access control
- [ ] Remove console.log statements
- [ ] Add error boundaries in React
- [ ] Test on multiple Android versions
- [ ] Test with real device (not just emulator)
- [ ] Performance optimization
- [ ] API rate limiting

## Quick Reference: Key Ports & URLs

| Service | Port | URL |
|---------|------|-----|
| Backend | 5143 | http://localhost:5143 |
| Swagger | 5143 | http://localhost:5143/swagger |
| Metro | 8081 | http://localhost:8081 |
| API | 5143 | http://0.0.0.0:5143/api |

## Quick Reference: Database Connection

| Component | Connection String |
|-----------|-------------------|
| Backend | `Server=DESKTOP-9NTB2JP\SQLEXPRESS;Database=InternshipPortalDB;...` |
| Frontend | Uses HTTP API at 10.0.2.2:5143/api |

## Troubleshooting Commands

```powershell
# Check Node.js version
node -v

# Check npm version
npm -v

# Check if backend port is in use
netstat -ano | findstr :5143

# Get local PC IP address
ipconfig

# List Android devices/emulators
adb devices

# Clear npm cache (if stuck)
npm cache clean --force

# Clear React Native cache (if stuck)
watchman watch-del-all

# Kill Metro server process
Get-Process node | Stop-Process

# Kill Java processes (Android build processes)
Get-Process java -ErrorAction SilentlyContinue | Stop-Process
```

## Helpful Documentation Files

- `FRONTEND_SETUP_GUIDE.md` - Complete frontend setup guide
- `DATA_LOADING_FIX.md` - Data loading troubleshooting
- `test-backend.ps1` - Backend connectivity test script
- `quick-start.ps1` - Interactive startup helper
- `quick-start.bat` - Batch startup helper

## Final Verification

Before considering setup complete:

- [ ] Backend starts without errors
- [ ] Swagger UI accessible at http://localhost:5143/swagger
- [ ] All API endpoints tested and return data
- [ ] Database has test data
- [ ] Frontend installs dependencies successfully
- [ ] App builds without errors
- [ ] App opens in emulator/device
- [ ] Login works with test credentials
- [ ] Data loads after login
- [ ] Console shows no critical errors
- [ ] Navigation between screens works
- [ ] Logout and re-login works

## Success Indicators

✓ You have completed setup when:
1. Backend console shows `Now listening on: http://0.0.0.0:5143`
2. Swagger UI is accessible
3. App successfully logs in
4. After login, data displays (companies, students, etc.)
5. No network errors or crashes
6. Can navigate between screens
7. Logout returns to login screen
