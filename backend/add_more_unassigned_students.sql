-- Add 2-3 more students who are NOT assigned for internship
-- These students will be available for assignment by Admin

USE InternshipPortalDB;
GO

PRINT 'Adding more unassigned students...';
PRINT '';

-- ==========================================
-- Student 1: Sarah Ahmed
-- ==========================================
DECLARE @Student6UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student6')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student6', 'password', 'Student', 'sarah.ahmed@university.com', 'Sarah Ahmed');
    
    SET @Student6UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student6 (Sarah Ahmed)';
END
ELSE
BEGIN
    SELECT @Student6UserID = UserID FROM Users WHERE Username = 'student6';
    PRINT 'ℹ User already exists: student6';
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-006')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student6UserID, 'Sarah Ahmed', 'STU-006', 'Mobile Development',
        0, NULL, NULL, 0, 1, NULL, NULL
    );
    PRINT '✓ Created student: Sarah Ahmed (STU-006) - NOT ASSIGNED';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 0, HasShownInterest = 0,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-006';
    PRINT '✓ Updated student: STU-006 - Now NOT ASSIGNED';
END

-- ==========================================
-- Student 2: Muhammad Hassan
-- ==========================================
DECLARE @Student7UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student7')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student7', 'password', 'Student', 'muhammad.hassan@university.com', 'Muhammad Hassan');
    
    SET @Student7UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student7 (Muhammad Hassan)';
END
ELSE
BEGIN
    SELECT @Student7UserID = UserID FROM Users WHERE Username = 'student7';
    PRINT 'ℹ User already exists: student7';
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-007')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student7UserID, 'Muhammad Hassan', 'STU-007', 'Data Science',
        0, NULL, NULL, 0, 1, NULL, NULL
    );
    PRINT '✓ Created student: Muhammad Hassan (STU-007) - NOT ASSIGNED';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 0, HasShownInterest = 0,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-007';
    PRINT '✓ Updated student: STU-007 - Now NOT ASSIGNED';
END

-- ==========================================
-- Student 3: Ayesha Malik
-- ==========================================
DECLARE @Student8UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student8')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student8', 'password', 'Student', 'ayesha.malik@university.com', 'Ayesha Malik');
    
    SET @Student8UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student8 (Ayesha Malik)';
END
ELSE
BEGIN
    SELECT @Student8UserID = UserID FROM Users WHERE Username = 'student8';
    PRINT 'ℹ User already exists: student8';
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-008')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student8UserID, 'Ayesha Malik', 'STU-008', 'UI/UX Design',
        0, NULL, NULL, 0, 1, NULL, NULL
    );
    PRINT '✓ Created student: Ayesha Malik (STU-008) - NOT ASSIGNED';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 0, HasShownInterest = 0,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-008';
    PRINT '✓ Updated student: STU-008 - Now NOT ASSIGNED';
END

PRINT '';
PRINT '=== Verification: All Unassigned Students ===';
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
    s.AssignedCompanyName AS Company,
    u.Username,
    u.Email
FROM Students s
INNER JOIN Users u ON s.UserID = u.UserID
WHERE s.InternshipStatus = 0 OR s.AssignedCompanyID IS NULL
ORDER BY s.RegNo;

PRINT '';
PRINT '✅ Successfully added/updated 3 students!';
PRINT '';
PRINT 'New Students Added:';
PRINT '  1. Sarah Ahmed (STU-006) - Mobile Development';
PRINT '     Username: student6 / Password: password';
PRINT '';
PRINT '  2. Muhammad Hassan (STU-007) - Data Science';
PRINT '     Username: student7 / Password: password';
PRINT '';
PRINT '  3. Ayesha Malik (STU-008) - UI/UX Design';
PRINT '     Username: student8 / Password: password';
PRINT '';
PRINT 'All students are NOT ASSIGNED and available for assignment by Admin.';
GO











