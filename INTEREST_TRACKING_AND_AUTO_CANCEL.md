# Interest Tracking and Auto-Cancellation Feature

## Overview
This document describes the implementation of two key features:
1. **Auto-cancellation of student interests after 2 days** - If admin doesn't assign a student within 2 days, their interest is automatically cancelled and they can show interest in another company.
2. **Company-specific student filtering** - When an admin selects a company, only students who showed interest in that specific company are displayed.

## Database Changes

### New Fields in Students Table
- `InterestCompanyID` (INT NULL) - Tracks which company the student is interested in
- `InterestShownDate` (DATETIME NULL) - Tracks when the student showed interest

### Migration Script
Run `backend/add_interest_tracking_fields.sql` in SQL Server Management Studio to add these fields to your database.

## Backend Changes

### 1. Student Model (`backend/Models/Student.cs`)
Added two new nullable fields:
- `InterestCompanyID`
- `InterestShownDate`

### 2. Students Controller (`backend/Controllers/StudentsController.cs`)

#### New Endpoint
- `GET /api/students/available/company/{companyId}` - Returns students who showed interest in a specific company

#### Auto-Cancellation Logic
The `CancelExpiredInterests()` method automatically:
- Finds students with interests older than 2 days
- Resets their `HasShownInterest` to `false`
- Clears `InterestCompanyID` and `InterestShownDate`
- Sets `InternshipStatus` back to `0` (Not Assigned)

This method is called automatically when:
- Getting all available students (`/api/students/available`)
- Getting students by company (`/api/students/available/company/{companyId}`)

## Frontend Changes

### 1. ApiService (`src/services/ApiService.js`)
Added new method:
- `getAvailableStudentsByCompany(companyId)` - Fetches students interested in a specific company

### 2. InternshipRequestScreen (`src/screens/InternshipRequestScreen.js`)
Updated to save:
- `InterestCompanyID` - The company the student is interested in
- `InterestShownDate` - Current timestamp when showing interest

### 3. AssignStudentScreen (`src/screens/AssignStudentScreen.js`)
Major updates:
- **Dynamic filtering**: When a company is selected, only students who showed interest in that company are displayed
- **Auto-reload**: Student list updates automatically when company selection changes
- **Better empty states**: Shows appropriate messages when no students are found for a company

## How It Works

### Student Shows Interest
1. Student selects a company on `InternshipRequestScreen`
2. System saves:
   - `HasShownInterest = true`
   - `InterestCompanyID = [selected company ID]`
   - `InterestShownDate = [current timestamp]`
   - `InternshipStatus = 1`

### Admin Views Assignment Screen
1. Admin opens `AssignStudentScreen`
2. If no company is selected: Shows all students who have shown interest
3. If a company is selected: Shows only students who showed interest in that specific company
4. Auto-cancellation runs automatically when loading students

### Auto-Cancellation (After 2 Days)
1. When loading students, system checks for interests older than 2 days
2. If found:
   - `HasShownInterest = false`
   - `InterestCompanyID = null`
   - `InterestShownDate = null`
   - `InternshipStatus = 0`
3. Student can now show interest in another company

### Admin Assigns Student
1. Admin selects a company
2. Only students interested in that company are shown
3. Admin clicks "Assign" on a student
4. Assignment is created and student is assigned
5. Student list refreshes to show remaining interested students

## Testing Steps

1. **Run Database Migration**
   ```sql
   -- Run in SQL Server Management Studio
   USE InternshipPortalDB;
   GO
   -- Execute backend/add_interest_tracking_fields.sql
   ```

2. **Test Student Interest**
   - Login as a student
   - Show interest in a company (e.g., "Mobile Apps Ltd")
   - Verify interest is saved with company ID and date

3. **Test Company Filtering**
   - Login as admin
   - Go to Assign Student screen
   - Select "Mobile Apps Ltd"
   - Verify only students who showed interest in "Mobile Apps Ltd" are displayed
   - Select a different company
   - Verify the student list changes to show only students interested in that company

4. **Test Auto-Cancellation**
   - Create a test student interest with `InterestShownDate` set to 3 days ago
   - Load the available students endpoint
   - Verify the interest is automatically cancelled
   - Verify the student can show interest again

## Important Notes

- Auto-cancellation only affects interests that are **not yet assigned** (`AssignedCompanyID IS NULL`)
- Students must be unassigned to show interest again (if they were assigned, they need to be unassigned first)
- The 2-day timer is based on UTC time
- Auto-cancellation runs automatically on API calls - no scheduled task needed

## Future Enhancements

- Add notification system to alert students when their interest is about to expire
- Add admin notification when interests are about to expire
- Add dashboard showing pending interests with time remaining
- Add ability to manually cancel interests before 2 days

