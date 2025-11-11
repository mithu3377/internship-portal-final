# ⚠️ IMPORTANT: Restart Backend to Fix Manager User Creation

## Problem
The manager user creation code has been updated, but the backend is still running the old code. You need to **restart the backend** for the changes to take effect.

## Solution: Restart Backend API

### Step 1: Stop the Current Backend
1. Find the terminal/PowerShell window where the backend is running
2. Press `Ctrl+C` to stop it
3. Wait for it to fully stop

### Step 2: Restart the Backend
Open a new PowerShell window and run:

```powershell
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
dotnet run
```

OR use the batch file:

```powershell
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend"
.\start-api.bat
```

### Step 3: Verify It's Working
After restarting, when you add a company:
1. Check the backend console - you should see logs like:
   ```
   PostCompany: Received request - ManagerEmail: ..., ManagerName: ..., HasPassword: True
   PostCompany: Creating new manager user for email: ...
   PostCompany: Created new manager user with UserID: ...
   PostCompany: Company created successfully with ID: ..., ManagerID: ...
   ```

2. Check the Users table in SQL Server:
   - You should see a new entry with:
     - `Role` = "Manager"
     - `Username` = manager's email
     - `Password` = the password you entered
     - `Email` = manager's email
     - `Name` = manager's name

3. Check the Companies table:
   - The `ManagerID` should NOT be 0
   - It should match the `UserID` from the Users table

## What Was Fixed

✅ **Backend CompaniesController.cs:**
- Now creates a User entry in the Users table when adding a company
- Links the company to the manager's UserID
- Validates that manager email, name, and password are provided
- Handles existing managers (reuses them instead of creating duplicates)

✅ **Frontend AddCompanyScreen.js:**
- Already has password field
- Sends managerPassword to backend

## Testing Steps

1. **Restart the backend** (see steps above)
2. Open the React Native app
3. Go to "Enroll Company" screen
4. Fill in all fields including:
   - Company Name
   - Area
   - Technologies
   - Max Internships
   - **Manager Name** (e.g., "Atif")
   - **Manager Email** (e.g., "atif@manager.com")
   - **Manager Password** (e.g., "password123")
5. Click "Add Company"
6. Check the backend console for the log messages
7. Check SQL Server Users table - you should see the new manager
8. Try logging in with the manager's email and password

## Troubleshooting

**If manager still not created:**
- Make sure backend was restarted
- Check backend console for error messages
- Verify all fields are filled (especially password)
- Check that the backend console shows the log messages

**If ManagerID is still 0:**
- Backend wasn't restarted with new code
- Stop and restart the backend

**If you see errors in backend console:**
- Check that SQL Server is running
- Verify database connection string is correct
- Check that Users table exists



