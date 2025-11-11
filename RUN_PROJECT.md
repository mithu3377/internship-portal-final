# How to Run the Project with Backend

## Quick Start Guide

### Option 1: Using Batch File (Easiest)

1. **Start Backend API:**
   - Navigate to `backend` folder
   - Double-click `start-api.bat`
   - OR run in PowerShell:
     ```powershell
     cd backend
     .\start-api.bat
     ```
   - The API will start on `http://localhost:5143`
   - Swagger UI will be available at `http://localhost:5143/swagger`

2. **Start React Native Metro:**
   - Open a NEW terminal/PowerShell window
   - Navigate to project root
   - Run:
     ```powershell
     npx react-native start
     ```

3. **Run on Android Emulator:**
   - Open ANOTHER terminal window
   - Run:
     ```powershell
     npm run android
     ```

### Option 2: Manual Commands

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
dotnet run
```

**Terminal 2 - Metro Bundler:**
```powershell
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main"
npx react-native start
```

**Terminal 3 - Android App:**
```powershell
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main"
npm run android
```

## Verify Services Are Running

### Check Backend:
- Open browser: `http://localhost:5143/swagger`
- You should see Swagger UI with all API endpoints

### Check Metro Bundler:
- Look for message: "Metro waiting on port 8081"
- Should show "Welcome to Metro!"

## API Configuration

The frontend is configured to connect to:
- **Android Emulator**: `http://10.0.2.2:5143/api`
- **iOS Simulator**: `http://localhost:5143/api`
- **Physical Device**: Replace `10.0.2.2` with your computer's IP address

## Troubleshooting

### Backend won't start:
1. Check if SQL Server is running
2. Verify database exists: `InternshipPortalDB`
3. Check connection string in `backend/InternshipPortal.API/appsettings.json`
4. Run database setup scripts if needed:
   - `backend/database_schema.sql`
   - `backend/seed_data.sql`

### Metro bundler won't start:
1. Make sure Node.js is installed (version >= 20)
2. Run `npm install` if dependencies are missing
3. Clear cache: `npx react-native start --reset-cache`

### App can't connect to backend:
1. Verify backend is running on port 5143
2. Check API URL in `src/services/ApiService.js`
3. For physical device, use your computer's IP instead of localhost

## Default Login Credentials

- **Student**: `qadis@student.com` / `password`
- **Admin**: `nauman@admin.com` / `password`
- **Manager**: `manager@company.com` / `password`







