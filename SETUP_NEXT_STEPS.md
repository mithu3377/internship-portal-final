# Next Steps - Setting Up Interest Tracking & Auto-Cancellation

## ✅ Step 1: Database Migration (REQUIRED)

You need to run the SQL migration script to add the new fields to your database.

### Instructions:
1. Open **SQL Server Management Studio (SSMS)**
2. Connect to your server: `DESKTOP-9NTB2JP\SQLEXPRESS`
3. Open the file: `backend/add_interest_tracking_fields.sql`
4. Execute the entire script (Press F5 or click Execute)
5. You should see messages like:
   - "Added InterestCompanyID column to Students table"
   - "Added InterestShownDate column to Students table"
   - "Migration completed successfully!"

### What this does:
- Adds `InterestCompanyID` column to track which company a student is interested in
- Adds `InterestShownDate` column to track when interest was shown
- Sets default dates for existing students who already showed interest

---

## ✅ Step 2: Backend is Ready

The backend has been rebuilt successfully with the new model fields. You can now restart it.

### To restart the backend:
```powershell
cd "C:\Users\Ali Haider\internfrontend-main\internfrontend-main\backend\InternshipPortal.API"
dotnet run
```

Or if you have it running in a separate window, just restart that window.

---

## ✅ Step 3: Test the Features

### Test 1: Student Shows Interest
1. Login as a student
2. Go to "Request For Internship" screen
3. Select a company (e.g., "Mobile Apps Ltd")
4. Click to show interest
5. ✅ Verify: Interest is saved with company ID and timestamp

### Test 2: Admin Views Filtered Students
1. Login as admin
2. Go to "Assign Student" screen
3. **Don't select any company** - You should see all students who showed interest
4. **Select "Mobile Apps Ltd"** - You should see ONLY students who showed interest in "Mobile Apps Ltd"
5. **Select a different company** - The student list should change to show only students interested in that company
6. ✅ Verify: Student list updates when you change company selection

### Test 3: Auto-Cancellation (Optional - for testing)
To test auto-cancellation, you can manually set an old date in the database:
```sql
-- Set a student's interest date to 3 days ago (for testing)
UPDATE Students
SET InterestShownDate = DATEADD(day, -3, GETDATE())
WHERE StudentID = [YourTestStudentID];
```

Then reload the admin assignment screen - the interest should be automatically cancelled.

---

## 📋 Summary of What Was Changed

### Backend:
- ✅ Added `InterestCompanyID` and `InterestShownDate` to Student model
- ✅ Added `/api/students/available/company/{companyId}` endpoint
- ✅ Added auto-cancellation logic (runs automatically when loading students)

### Frontend:
- ✅ Updated `InternshipRequestScreen` to save company ID when showing interest
- ✅ Updated `AssignStudentScreen` to filter students by selected company
- ✅ Added better empty state messages

### Database:
- ⚠️ **YOU NEED TO RUN THE MIGRATION SCRIPT** (Step 1 above)

---

## 🚨 Important Notes

1. **The database migration is REQUIRED** - Without it, the new fields won't exist and the app will fail
2. **Restart the backend** after running the migration
3. **Existing students** who already showed interest will have their `InterestShownDate` set to the current date automatically
4. **Auto-cancellation** runs automatically every time you load students - no manual intervention needed

---

## 🐛 Troubleshooting

### If you see errors about missing fields:
- Make sure you ran the SQL migration script
- Restart the backend after running the migration

### If students don't filter by company:
- Check that students have `InterestCompanyID` set when they show interest
- Check browser/app console for any API errors
- Verify the backend endpoint is working: `http://localhost:5143/swagger`

### If auto-cancellation doesn't work:
- Check that `InterestShownDate` is being saved correctly
- Verify the date is more than 2 days old
- Check backend logs for any errors

---

## ✅ Ready to Go!

Once you complete Step 1 (database migration), everything should work automatically. The features are integrated and ready to use!

