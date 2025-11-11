# 🚀 Quick Start - Backend API

## ✅ Backend is Starting!

The backend is now starting in the background. Follow these steps:

## Step 1: Wait 10-15 seconds

The backend needs time to:
- Build the project
- Connect to the database
- Start the web server

## Step 2: Verify Backend is Running

### Option A: Check in Browser
Open your browser and go to:
```
http://localhost:5143/swagger
```

**You should see:**
- ✅ Swagger UI with all API endpoints
- ✅ No "ERR_CONNECTION_REFUSED" error
- ✅ Can click on endpoints and see details

### Option B: Check Port
Run this in PowerShell:
```powershell
netstat -an | Select-String "5143.*LISTENING"
```

If you see output, the backend is running!

## Step 3: Test the API

1. **In Swagger UI:**
   - Click on `GET /api/Companies`
   - Click "Execute"
   - You should see a response (even if it's `[]`)

2. **In React Native App:**
   - Try adding a company
   - Should work without "Request timed out" error

## 🐛 If Backend Still Won't Start

### Check for Errors

Look for error messages. Common issues:

1. **SQL Server Not Running**
   ```
   Error: Cannot open database "InternshipPortalDB"
   ```
   **Fix:** Start SQL Server service

2. **Database Doesn't Exist**
   ```
   Error: Database 'InternshipPortalDB' does not exist
   ```
   **Fix:** Run database setup scripts:
   - `backend/database_schema.sql`
   - `backend/seed_data.sql`

3. **Port Already in Use**
   ```
   Error: Address already in use
   ```
   **Fix:** 
   ```powershell
   # Find process using port 5143
   netstat -ano | Select-String "5143"
   # Stop the process (replace PID with actual number)
   Stop-Process -Id [PID] -Force
   ```

## 📋 Manual Start (If Needed)

If the backend didn't start automatically:

1. **Open PowerShell**
2. **Navigate to backend:**
   ```powershell
   cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
   ```
3. **Start backend:**
   ```powershell
   dotnet run
   ```
4. **Look for this message:**
   ```
   Now listening on: http://localhost:5143
   Application started. Press Ctrl+C to shut down.
   ```

## ✅ Success Indicators

When backend is running correctly:
- ✅ Browser can access http://localhost:5143/swagger
- ✅ Swagger UI shows all endpoints
- ✅ Can execute API calls in Swagger
- ✅ React Native app can connect (no timeout)
- ✅ Adding company works and creates manager in Users table

## 🎯 Next Steps

Once backend is running:
1. ✅ Test Swagger UI
2. ✅ Test adding company in React Native app
3. ✅ Verify manager is created in Users table
4. ✅ Test manager login

---

**The backend should be starting now!** 

Wait 10-15 seconds, then try http://localhost:5143/swagger



