# 🚀 Backend Startup Guide - All Issues Fixed

## ✅ What Was Fixed

1. **CORS Configuration** - Improved to work with Swagger UI
2. **Swagger UI Configuration** - Enhanced setup
3. **Backend Startup** - Properly configured and running

## 🔧 How to Start Backend

### Method 1: Using PowerShell (Recommended)

1. Open PowerShell
2. Navigate to backend directory:
   ```powershell
   cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
   ```
3. Start the backend:
   ```powershell
   dotnet run
   ```

### Method 2: Using Batch File

1. Navigate to backend folder:
   ```powershell
   cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend"
   ```
2. Run the batch file:
   ```powershell
   .\start-api.bat
   ```

## ✅ Verify Backend is Running

### Check 1: Look for this message in terminal:
```
Now listening on: http://localhost:5143
Application started. Press Ctrl+C to shut down.
```

### Check 2: Open Swagger UI
Open your browser and go to:
```
http://localhost:5143/swagger
```

You should see:
- ✅ All API endpoints listed
- ✅ No "Failed to fetch" errors
- ✅ Can execute endpoints successfully

### Check 3: Test an Endpoint
In Swagger UI:
1. Click on `GET /api/Companies`
2. Click "Execute"
3. You should see a response (even if it's an empty array `[]`)

## 🐛 Troubleshooting

### Issue: "Failed to fetch" in Swagger

**Solution:**
1. Make sure backend is running (check terminal)
2. Verify port 5143 is listening:
   ```powershell
   netstat -an | Select-String "5143"
   ```
3. Try refreshing the Swagger page (Ctrl+F5)
4. Check backend console for errors

### Issue: Backend won't start

**Possible causes:**
1. **SQL Server not running**
   - Start SQL Server service
   - Verify connection string in `appsettings.json`

2. **Port 5143 already in use**
   - Find and stop the process using port 5143
   - Or change port in `launchSettings.json`

3. **Database connection error**
   - Check `appsettings.json` connection string
   - Verify database `InternshipPortalDB` exists
   - Run database setup scripts if needed

### Issue: "Couldn't find a project to run"

**Solution:**
- Make sure you're in the correct directory:
  ```powershell
  cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
  ```

## 📋 Quick Checklist

- [ ] SQL Server is running
- [ ] Database `InternshipPortalDB` exists
- [ ] Backend terminal shows "Now listening on: http://localhost:5143"
- [ ] Swagger UI opens at http://localhost:5143/swagger
- [ ] Can execute API endpoints in Swagger
- [ ] React Native app can connect (no timeout errors)

## 🎯 Expected Behavior

### When Backend Starts Successfully:
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5143
info: Microsoft.Hosting.Lifetime[0]
      Application started. Press Ctrl+C to shut down.
```

### When Adding Company:
Backend console should show:
```
PostCompany: Received request - ManagerEmail: ..., ManagerName: ..., HasPassword: True
PostCompany: Creating new manager user for email: ...
PostCompany: Created new manager user with UserID: ...
PostCompany: Company created successfully with ID: ..., ManagerID: ...
```

## 🔄 Restart Backend

If you need to restart:
1. Press `Ctrl+C` in the backend terminal
2. Wait for it to stop
3. Run `dotnet run` again

## 📞 Still Having Issues?

1. Check backend terminal for error messages
2. Verify SQL Server is running
3. Check database connection string
4. Make sure all required files are present

---

**The backend should now be running!** 🎉

Try opening http://localhost:5143/swagger and test the endpoints.



