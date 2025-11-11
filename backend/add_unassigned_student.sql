-- Add a new student who is NOT assigned for internship
-- This student will be available for assignment by Admin

USE InternshipPortalDB;
GO

PRINT 'Adding a new unassigned student...';
PRINT '';

-- First, create a User for the student
DECLARE @NewUserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student5')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student5', 'password', 'Student', 'newstudent@university.com', 'David Kumar');
    
    SET @NewUserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student5 (David Kumar)';
    PRINT '  UserID: ' + CAST(@NewUserID AS VARCHAR);
END
ELSE
BEGIN
    SELECT @NewUserID = UserID FROM Users WHERE Username = 'student5';
    PRINT 'ℹ User already exists: student5';
    PRINT '  UserID: ' + CAST(@NewUserID AS VARCHAR);
END

-- Create the Student record - NOT ASSIGNED (InternshipStatus = 0)
IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-005')
BEGIN
    INSERT INTO Students (
        UserID, 
        Name, 
        RegNo, 
        Technology, 
        HasShownInterest, 
        AssignedCompanyID, 
        AssignedCompanyName, 
        InternshipStatus, 
        CertificateStatus,
        StartDate,
        EndDate
    )
    VALUES (
        @NewUserID,
        'David Kumar',
        'STU-005',
        'Full Stack Development',
        0,  -- Has not shown interest yet
        NULL,  -- Not assigned to any company
        NULL,  -- No company name
        0,  -- InternshipStatus: 0 = Not Assigned
        1,  -- CertificateStatus: 1 = Not Available
        NULL,  -- No start date yet
        NULL   -- No end date yet
    );
    PRINT '✓ Created student: David Kumar (STU-005)';
    PRINT '  Status: NOT ASSIGNED';
    PRINT '  Available for assignment by Admin';
END
ELSE
BEGIN
    PRINT 'ℹ Student already exists: STU-005';
    -- Update to ensure it's unassigned
    UPDATE Students 
    SET AssignedCompanyID = NULL,
        AssignedCompanyName = NULL,
        InternshipStatus = 0,
        HasShownInterest = 0,
        StartDate = NULL,
        EndDate = NULL
    WHERE RegNo = 'STU-005';
    PRINT '✓ Updated student: STU-005 - Now NOT ASSIGNED';
END

PRINT '';
PRINT '=== Verification: Unassigned Students ===';
SELECT 
    s.Name,
    s.RegNo,
    s.Technology,
    CASE WHEN s.HasShownInterest = 1 THEN 'Yes' ELSE 'No' END AS HasShownInterest,
    CASE 
        WHEN s.InternshipStatus = 0 THEN 'Not Assigned'
        WHEN s.InternshipStatus = 1 THEN 'Shown Interest'
        WHEN s.InternshipStatus = 2 THEN 'Assigned'
    END AS Status,
    s.AssignedCompanyName AS Company
FROM Students s
WHERE s.InternshipStatus = 0 OR s.AssignedCompanyID IS NULL
ORDER BY s.Name;

PRINT '';
PRINT '✅ Student successfully added!';
PRINT '   Name: David Kumar';
PRINT '   RegNo: STU-005';
PRINT '   Status: NOT ASSIGNED (Available for assignment)';
GO












