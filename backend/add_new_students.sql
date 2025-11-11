-- Add More New Students to the Database
-- This script adds 5 new students with different technologies and statuses
--
USE InternshipPortalDB;
GO

PRINT 'Adding new students to the database...';
PRINT '';

-- ==========================================
-- Student 1: Zain Ali - Backend Development
-- ==========================================
DECLARE @Student9UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student9')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student9', 'password', 'Student', 'zain.ali@university.com', 'Zain Ali');
    
    SET @Student9UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student9 (Zain Ali)';
    PRINT '  UserID: ' + CAST(@Student9UserID AS VARCHAR);
END
ELSE
BEGIN
    SELECT @Student9UserID = UserID FROM Users WHERE Username = 'student9';
    PRINT 'ℹ User already exists: student9';
    PRINT '  UserID: ' + CAST(@Student9UserID AS VARCHAR);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-009')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student9UserID, 'Zain Ali', 'STU-009', 'Backend Development',
        0, NULL, NULL, 0, 1, NULL, NULL
    );
    PRINT '✓ Created student: Zain Ali (STU-009) - NOT ASSIGNED';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 0, HasShownInterest = 0,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-009';
    PRINT '✓ Updated student: STU-009 - Now NOT ASSIGNED';
END

-- ==========================================
-- Student 2: Fatima Khan - React Native
-- ==========================================
DECLARE @Student10UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student10')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student10', 'password', 'Student', 'fatima.khan@university.com', 'Fatima Khan');
    
    SET @Student10UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student10 (Fatima Khan)';
    PRINT '  UserID: ' + CAST(@Student10UserID AS VARCHAR);
END
ELSE
BEGIN
    SELECT @Student10UserID = UserID FROM Users WHERE Username = 'student10';
    PRINT 'ℹ User already exists: student10';
    PRINT '  UserID: ' + CAST(@Student10UserID AS VARCHAR);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-010')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student10UserID, 'Fatima Khan', 'STU-010', 'React Native',
        1, NULL, NULL, 1, 1, NULL, NULL
    );
    PRINT '✓ Created student: Fatima Khan (STU-010) - SHOWN INTEREST';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 1, HasShownInterest = 1,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-010';
    PRINT '✓ Updated student: STU-010 - SHOWN INTEREST';
END

-- ==========================================
-- Student 3: Ahmed Raza - Cloud Computing
-- ==========================================
DECLARE @Student11UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student11')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student11', 'password', 'Student', 'ahmed.raza@university.com', 'Ahmed Raza');
    
    SET @Student11UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student11 (Ahmed Raza)';
    PRINT '  UserID: ' + CAST(@Student11UserID AS VARCHAR);
END
ELSE
BEGIN
    SELECT @Student11UserID = UserID FROM Users WHERE Username = 'student11';
    PRINT 'ℹ User already exists: student11';
    PRINT '  UserID: ' + CAST(@Student11UserID AS VARCHAR);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-011')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student11UserID, 'Ahmed Raza', 'STU-011', 'Cloud Computing',
        0, NULL, NULL, 0, 1, NULL, NULL
    );
    PRINT '✓ Created student: Ahmed Raza (STU-011) - NOT ASSIGNED';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 0, HasShownInterest = 0,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-011';
    PRINT '✓ Updated student: STU-011 - Now NOT ASSIGNED';
END

-- ==========================================
-- Student 4: Hira Sheikh - Frontend Development
-- ==========================================
DECLARE @Student12UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student12')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student12', 'password', 'Student', 'hira.sheikh@university.com', 'Hira Sheikh');
    
    SET @Student12UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student12 (Hira Sheikh)';
    PRINT '  UserID: ' + CAST(@Student12UserID AS VARCHAR);
END
ELSE
BEGIN
    SELECT @Student12UserID = UserID FROM Users WHERE Username = 'student12';
    PRINT 'ℹ User already exists: student12';
    PRINT '  UserID: ' + CAST(@Student12UserID AS VARCHAR);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-012')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student12UserID, 'Hira Sheikh', 'STU-012', 'Frontend Development',
        1, NULL, NULL, 1, 1, NULL, NULL
    );
    PRINT '✓ Created student: Hira Sheikh (STU-012) - SHOWN INTEREST';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 1, HasShownInterest = 1,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-012';
    PRINT '✓ Updated student: STU-012 - SHOWN INTEREST';
END

-- ==========================================
-- Student 5: Usman Malik - DevOps
-- ==========================================
DECLARE @Student13UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student13')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student13', 'password', 'Student', 'usman.malik@university.com', 'Usman Malik');
    
    SET @Student13UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student13 (Usman Malik)';
    PRINT '  UserID: ' + CAST(@Student13UserID AS VARCHAR);
END
ELSE
BEGIN
    SELECT @Student13UserID = UserID FROM Users WHERE Username = 'student13';
    PRINT 'ℹ User already exists: student13';
    PRINT '  UserID: ' + CAST(@Student13UserID AS VARCHAR);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-013')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student13UserID, 'Usman Malik', 'STU-013', 'DevOps',
        0, NULL, NULL, 0, 1, NULL, NULL
    );
    PRINT '✓ Created student: Usman Malik (STU-013) - NOT ASSIGNED';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 0, HasShownInterest = 0,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-013';
    PRINT '✓ Updated student: STU-013 - Now NOT ASSIGNED';
END

-- ==========================================
-- Student 6: Aisha Bibi - Full Stack
-- ==========================================
DECLARE @Student14UserID INT;

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student14')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name)
    VALUES ('student14', 'password', 'Student', 'aisha.bibi@university.com', 'Aisha Bibi');
    
    SET @Student14UserID = SCOPE_IDENTITY();
    PRINT '✓ Created user: student14 (Aisha Bibi)';
    PRINT '  UserID: ' + CAST(@Student14UserID AS VARCHAR);
END
ELSE
BEGIN
    SELECT @Student14UserID = UserID FROM Users WHERE Username = 'student14';
    PRINT 'ℹ User already exists: student14';
    PRINT '  UserID: ' + CAST(@Student14UserID AS VARCHAR);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-014')
BEGIN
    INSERT INTO Students (
        UserID, Name, RegNo, Technology, 
        HasShownInterest, AssignedCompanyID, AssignedCompanyName, 
        InternshipStatus, CertificateStatus, StartDate, EndDate
    )
    VALUES (
        @Student14UserID, 'Aisha Bibi', 'STU-014', 'Full Stack Development',
        1, NULL, NULL, 1, 1, NULL, NULL
    );
    PRINT '✓ Created student: Aisha Bibi (STU-014) - SHOWN INTEREST';
END
ELSE
BEGIN
    UPDATE Students 
    SET AssignedCompanyID = NULL, AssignedCompanyName = NULL,
        InternshipStatus = 1, HasShownInterest = 1,
        StartDate = NULL, EndDate = NULL
    WHERE RegNo = 'STU-014';
    PRINT '✓ Updated student: STU-014 - SHOWN INTEREST';
END

PRINT '';
PRINT '=== Verification: All New Students ===';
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
WHERE s.RegNo IN ('STU-009', 'STU-010', 'STU-011', 'STU-012', 'STU-013', 'STU-014')
ORDER BY s.RegNo;

PRINT '';
PRINT '✅ Successfully added/updated 6 new students!';
PRINT '';
PRINT 'New Students Added:';
PRINT '  1. Zain Ali (STU-009) - Backend Development - NOT ASSIGNED';
PRINT '     Username: student9 / Password: password';
PRINT '';
PRINT '  2. Fatima Khan (STU-010) - React Native - SHOWN INTEREST';
PRINT '     Username: student10 / Password: password';
PRINT '';
PRINT '  3. Ahmed Raza (STU-011) - Cloud Computing - NOT ASSIGNED';
PRINT '     Username: student11 / Password: password';
PRINT '';
PRINT '  4. Hira Sheikh (STU-012) - Frontend Development - SHOWN INTEREST';
PRINT '     Username: student12 / Password: password';
PRINT '';
PRINT '  5. Usman Malik (STU-013) - DevOps - NOT ASSIGNED';
PRINT '     Username: student13 / Password: password';
PRINT '';
PRINT '  6. Aisha Bibi (STU-014) - Full Stack Development - SHOWN INTEREST';
PRINT '     Username: student14 / Password: password';
PRINT '';
PRINT 'Summary:';
PRINT '  - 3 students have NOT ASSIGNED status (can show interest)';
PRINT '  - 3 students have SHOWN INTEREST status (waiting for assignment)';
GO









