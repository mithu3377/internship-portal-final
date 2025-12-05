# Frontend Setup and Troubleshooting Guide

## Prerequisites

- Node.js >= 20
- React Native CLI
- Android emulator OR physical device with adb configured
- Backend running on `http://0.0.0.0:5143` (Visual Studio)

## Configuration Summary

### Backend Configuration
- **Port**: 5143
- **Host**: 0.0.0.0 (listens on all interfaces)
- **CORS**: Enabled for all origins (`AllowReactNative` policy)
- **Database**: SQL Server (InternshipPortalDB)

### Frontend Configuration
The app tries to connect to the backend in this order:

1. **Android Emulator**: `http://10.0.2.2:5143/api`
2. **iOS Simulator/Same Machine**: `http://localhost:5143/api`
3. **Environment Variable**: Set `API_BASE_URL` if using custom IP

## Running the App

### Step 1: Start Backend in Visual Studio
1. Open Visual Studio
2. Open `backend\InternshipPortal.API\InternshipPortal.API.sln`
3. Press F5 to run with debugging
4. Wait for the console to show: `Now listening on: http://0.0.0.0:5143`

### Step 2: Install Node Dependencies
```powershell
cd C:\Users\Ali Haider\internfrontend-main\internfrontend-main
npm install
```

### Step 3: Start React Native Metro Server
```powershell
npm start
```
Leave this running in a separate terminal.

### Step 4: Build and Run Android App
```powershell
npm run android
```

Or use the run script:
```powershell
.\run-all.ps1
```

## Troubleshooting

### Issue: App Shows "Network Request Failed"
**Cause**: Backend not accessible from emulator/device

**Solution**:
1. Verify backend is running in Visual Studio
2. Check backend is listening on port 5143:
   ```powershell
   netstat -ano | findstr :5143
   ```
3. For Android Emulator: 10.0.2.2 is special alias for host machine's localhost
4. For Physical Device: Replace 10.0.2.2 with your computer's IP:
   ```
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.x.x)
   Then set in ApiService.js or via environment variable

### Issue: App Shows "Login Failed" But No Network Error
**Cause**: Wrong endpoint or response format

**Solution**:
1. Check backend's Swagger UI at `http://localhost:5143/swagger`
2. Verify Auth endpoint exists: `POST /api/auth/login`
3. Check response format in backend: should be
   ```json
   {
     "success": true,
     "message": "Login successful",
     "data": {
       "user": { ... },
       "token": "..."
     }
   }
   ```

### Issue: Data Not Loading (Companies, Students, etc.)
**Cause**: One of the following:
1. Backend endpoints not returning data
2. Response format incorrect
3. Database connection issue

**Solution**:
1. Test endpoints in Swagger:
   - `GET /api/companies`
   - `GET /api/students`
   - `GET /api/assignments`
   - `GET /api/certificates`

2. Check database has data:
   ```sql
   SELECT COUNT(*) FROM Companies;
   SELECT COUNT(*) FROM Students;
   ```

3. Check console logs in React Native debugger for actual response format

### Issue: Android Emulator Cannot Connect to Localhost
**Reason**: Android emulator's localhost is sandboxed

**Solution**:
The special alias `10.0.2.2` is configured in ApiService.js
This automatically resolves to the host machine's localhost for Android emulator

### Issue: Physical Device Cannot Connect
**Solution**:
1. Get your PC's IP address:
   ```powershell
   ipconfig
   ```
   
2. Use that IP instead of 10.0.2.2:
   ```javascript
   // Option 1: Modify ApiService.js POSSIBLE_URLS
   const POSSIBLE_URLS = [
     'http://192.168.x.x:5143/api', // Your actual IP
   ];
   
   // Option 2: Set environment variable when building
   API_BASE_URL=http://192.168.x.x:5143/api npm run android
   ```

3. Ensure both PC and device are on same WiFi network

## Testing the Connection

### From Terminal
```powershell
# Test backend is running
curl http://localhost:5143/swagger

# Test companies endpoint
curl http://localhost:5143/api/companies

# Test login endpoint
curl -X POST http://localhost:5143/api/auth/login -H "Content-Type: application/json" -d '{"username":"admin","password":"admin"}'
```

### From React Native App
The app automatically logs to console. Enable debugging:
1. Press `d` in the terminal running React Native
2. Open Chrome DevTools: `http://localhost:8081/debugger-ui`
3. View Console tab for logs
4. Look for `[ApiService]` logs showing URL and responses

## Common Login Credentials (if using backend data)
- **Admin**: username: `admin`, password: `admin`
- **Manager**: username: `manager`, password: `manager`
- **Student**: username: `student`, password: `student`

Check backend database for actual credentials:
```sql
SELECT Username, Password, Role FROM Users;
```

## Quick Start Script

For convenience, run both backend and frontend:

### Using PowerShell
```powershell
# Terminal 1: Backend
cd backend\InternshipPortal.API
dotnet run

# Terminal 2: Frontend Metro
npm start

# Terminal 3: Frontend Build
npm run android
```

Or use the provided script:
```powershell
.\run-all.ps1
```

## Backend Health Check Endpoints

- Swagger UI: `http://localhost:5143/swagger`
- Health: `http://localhost:5143/api/companies` (GET)
- All endpoints require headers:
  ```
  Content-Type: application/json
  Authorization: Bearer <token> (for protected routes)
  ```

## Next Steps

1. Verify backend is running and accessible
2. Check backend database has test data
3. Start React Native app in emulator/device
4. Watch console logs for any errors
5. Test login with valid credentials from backend database
6. Check if data loads after successful login
