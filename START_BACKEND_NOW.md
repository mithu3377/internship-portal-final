# 🚀 START BACKEND NOW - COPY & PASTE THESE COMMANDS

## ⚡ QUICK START (Copy & Paste)

Open **PowerShell** and run these commands **ONE BY ONE**:

```powershell
# Step 1: Navigate to backend directory
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"

# Step 2: Start the backend
dotnet run
```

## 📋 What You Should See

### ✅ SUCCESS:
```
Building...
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5143
info: Microsoft.Hosting.Lifetime[0]
      Application started. Press Ctrl+C to shut down.
```

### ❌ COMMON ERRORS:

**Error 1: "Cannot open database"**
```
System.Data.SqlClient.SqlException: Cannot open database "InternshipPortalDB"
```
**Fix:** Start SQL Server service

**Error 2: "Database does not exist"**
```
System.Data.SqlClient.SqlException: Database 'InternshipPortalDB' does not exist
```
**Fix:** Run database setup scripts in SQL Server Management Studio

**Error 3: "A network-related or instance-specific error"**
```
A network-related or instance-specific error occurred while establishing a connection to SQL Server
```
**Fix:** Check SQL Server is running and connection string is correct

## 🔧 If You See Errors

### Fix 1: Start SQL Server
1. Press `Win + R`
2. Type: `services.msc`
3. Find **SQL Server (SQLEXPRESS)** or **MSSQLSERVER**
4. Right-click → **Start**

### Fix 2: Create Database
1. Open **SQL Server Management Studio (SSMS)**
2. Connect to: `DESKTOP-9NTB2JP\SQLEXPRESS`
3. Open and run: `backend/database_schema.sql`
4. Then run: `backend/seed_data.sql`

### Fix 3: Check Connection String
Open: `backend/InternshipPortal.API/appsettings.json`

Make sure it has:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=DESKTOP-9NTB2JP\\SQLEXPRESS;Database=InternshipPortalDB;Trusted_Connection=True;MultipleActiveResultSets=True;TrustServerCertificate=True"
  }
}
```

## ✅ Once Backend Starts

1. **Keep the PowerShell window open** (don't close it!)
2. **Open browser:** http://localhost:5143/swagger
3. **You should see Swagger UI** with all endpoints
4. **Test your React Native app** - it should work now!

## 🎯 IMPORTANT

- **DO NOT close the PowerShell window** while using the app
- **To stop backend:** Press `Ctrl+C` in the PowerShell window
- **To restart:** Run `dotnet run` again

---

**Copy and paste the commands above into PowerShell RIGHT NOW!** 🚀



