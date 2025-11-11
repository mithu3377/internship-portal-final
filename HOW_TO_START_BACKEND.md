# 🚀 HOW TO START THE BACKEND - SIMPLE GUIDE

## ✅ EASIEST WAY: Double-Click the Batch File

I've created a file called **`START_BACKEND.bat`** in your project root folder.

### Steps:
1. **Open File Explorer**
2. **Navigate to:** `C:\Users\Ali Haider\internfrontend-main\internfrontend-main`
3. **Double-click:** `START_BACKEND.bat`
4. **A new window will open** showing the backend starting
5. **Wait for this message:**
   ```
   Now listening on: http://localhost:5143
   Application started. Press Ctrl+C to shut down.
   ```

## ✅ Alternative: Use PowerShell

1. **Open PowerShell**
2. **Navigate to project root:**
   ```powershell
   cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main"
   ```
3. **Run the batch file:**
   ```powershell
   .\START_BACKEND.bat
   ```

## ✅ Manual Method (If batch file doesn't work)

1. **Open PowerShell**
2. **Run these commands:**
   ```powershell
   cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
   dotnet run
   ```

## ✅ Verify Backend is Running

### Check 1: Look at the terminal window
You should see:
```
Now listening on: http://localhost:5143
Application started. Press Ctrl+C to shut down.
```

### Check 2: Open Swagger UI
Open your browser and go to:
```
http://localhost:5143/swagger
```

**You should see:**
- ✅ Swagger UI interface
- ✅ All API endpoints listed
- ✅ NO "ERR_CONNECTION_REFUSED" error

### Check 3: Test an endpoint
1. Click on `GET /api/Companies`
2. Click "Execute"
3. You should see a response (even if it's `[]`)

## 🐛 Common Issues

### Issue: "Couldn't find a project to run"
**Cause:** You're in the wrong directory

**Fix:**
```powershell
# Make sure you're in the backend directory
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
dotnet run
```

### Issue: "Cannot open database"
**Cause:** SQL Server is not running

**Fix:**
1. Open **Services** (Win+R, type `services.msc`)
2. Find **SQL Server (SQLEXPRESS)** or **MSSQLSERVER**
3. Right-click → **Start**

### Issue: "Database does not exist"
**Cause:** Database hasn't been created

**Fix:**
1. Open **SQL Server Management Studio (SSMS)**
2. Connect to your SQL Server
3. Run: `backend/database_schema.sql`
4. Then run: `backend/seed_data.sql`

### Issue: Port 5143 already in use
**Cause:** Another instance is running

**Fix:**
```powershell
# Find the process
netstat -ano | Select-String "5143"

# Stop it (replace [PID] with the number you see)
Stop-Process -Id [PID] -Force
```

## 📋 Quick Checklist

Before starting backend:
- [ ] SQL Server is running
- [ ] Database `InternshipPortalDB` exists
- [ ] You're in the correct directory (or using the batch file)

After starting backend:
- [ ] Terminal shows "Now listening on: http://localhost:5143"
- [ ] Browser can open http://localhost:5143/swagger
- [ ] Swagger UI shows all endpoints
- [ ] Can execute API calls in Swagger

## 🎯 What to Do Right Now

1. **Double-click `START_BACKEND.bat`** in your project root folder
2. **Wait 10-15 seconds** for it to start
3. **Open browser:** http://localhost:5143/swagger
4. **If Swagger opens** → Backend is running! ✅
5. **If you see errors** → Check the terminal window for error messages

## 💡 Pro Tip

**Keep the backend terminal window open** while developing. You'll see:
- API requests being made
- Any errors that occur
- Logs from your application

**To stop the backend:** Press `Ctrl+C` in the terminal window.

---

**The easiest way: Just double-click `START_BACKEND.bat`!** 🚀



