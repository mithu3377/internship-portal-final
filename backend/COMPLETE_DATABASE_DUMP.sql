-- ============================================================
-- COMPLETE INTERNSHIP PORTAL DATABASE DUMP
-- This file contains the complete database schema, all data,
-- and useful stored procedures for the Internship Portal
-- ============================================================
-- Created: Complete Database with All Data and Procedures
-- Database: InternshipPortalDB
-- ============================================================

USE master;
GO

PRINT '==========================================';
PRINT 'INTERNSHIP PORTAL - COMPLETE DATABASE SETUP';
PRINT '==========================================';
PRINT '';

-- Drop the database if it exists
IF EXISTS (SELECT name FROM sys.databases WHERE name = 'InternshipPortalDB')
BEGIN
    ALTER DATABASE InternshipPortalDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE InternshipPortalDB;
    PRINT '✓ Dropped existing database: InternshipPortalDB';
END
GO

-- Create new database
CREATE DATABASE InternshipPortalDB;
GO
PRINT '✓ Created database: InternshipPortalDB';
GO

USE InternshipPortalDB;
GO

PRINT '';
PRINT '==========================================';
PRINT 'CREATING TABLES...';
PRINT '==========================================';
PRINT '';

-- ============================================================
-- 1. USERS TABLE
-- ============================================================
CREATE TABLE Users (
    UserID INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(100) UNIQUE NOT NULL,
    Password NVARCHAR(255) NOT NULL,
    Role NVARCHAR(20) NOT NULL CHECK (Role IN ('Admin','Student','Manager')),
    Email NVARCHAR(100),
    Name NVARCHAR(100),
    CreatedDate DATETIME DEFAULT GETDATE()
);
PRINT '  ✓ Created Users table';

-- ============================================================
-- 2. STUDENTS TABLE
-- ============================================================
CREATE TABLE Students (
    StudentID INT PRIMARY KEY IDENTITY(1,1),
    UserID INT,
    Name NVARCHAR(100) NOT NULL,
    RegNo NVARCHAR(50) UNIQUE NOT NULL,
    Technology NVARCHAR(100),
    HasShownInterest BIT DEFAULT 0,
    AssignedCompanyID INT NULL,
    AssignedCompanyName NVARCHAR(150) NULL,
    InternshipStatus INT DEFAULT 0, -- 0=Not Assigned, 1=Shown Interest, 2=Assigned
    CertificateStatus INT DEFAULT 1, -- 1=Not Available, 2=In Progress, 3=Issued
    StartDate DATETIME NULL,
    EndDate DATETIME NULL,
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);
PRINT '  ✓ Created Students table';

-- ============================================================
-- 3. COMPANIES TABLE
-- ============================================================
CREATE TABLE Companies (
    CompanyID INT PRIMARY KEY IDENTITY(1,1),
    UserID INT,
    Name NVARCHAR(150) NOT NULL,
    Area NVARCHAR(100),
    Technologies NVARCHAR(500),
    MaxInternships INT DEFAULT 0,
    CurrentInternships INT DEFAULT 0,
    ManagerID INT,
    ManagerName NVARCHAR(100),
    ManagerEmail NVARCHAR(100),
    IsActive BIT DEFAULT 1,
    CreatedDate DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE
);
PRINT '  ✓ Created Companies table';

-- ============================================================
-- 4. ASSIGNMENTS TABLE
-- ============================================================
CREATE TABLE Assignments (
    AssignmentID INT PRIMARY KEY IDENTITY(1,1),
    StudentID INT,
    CompanyID INT,
    StudentName NVARCHAR(100),
    CompanyName NVARCHAR(150),
    AssignedDate DATETIME DEFAULT GETDATE(),
    StartDate DATETIME,
    EndDate DATETIME,
    Status INT DEFAULT 1, -- 1=Assigned, 2=In Progress, 3=Completed
    Progress INT DEFAULT 0,
    CertificateIssued BIT DEFAULT 0,
    FOREIGN KEY (StudentID) REFERENCES Students(StudentID) ON DELETE NO ACTION,
    FOREIGN KEY (CompanyID) REFERENCES Companies(CompanyID) ON DELETE NO ACTION
);
PRINT '  ✓ Created Assignments table';

-- ============================================================
-- 5. CERTIFICATES TABLE
-- ============================================================
CREATE TABLE Certificates (
    CertificateID INT PRIMARY KEY IDENTITY(1,1),
    AssignmentID INT,
    StudentID INT,
    CompanyID INT,
    StudentName NVARCHAR(100),
    CompanyName NVARCHAR(150),
    IssueDate DATETIME DEFAULT GETDATE(),
    Duration NVARCHAR(50),
    SkillsAcquired NVARCHAR(MAX),
    ProjectDescription NVARCHAR(MAX),
    IsVerified BIT DEFAULT 1,
    FOREIGN KEY (AssignmentID) REFERENCES Assignments(AssignmentID) ON DELETE NO ACTION
);
PRINT '  ✓ Created Certificates table';

PRINT '';
PRINT '==========================================';
PRINT 'INSERTING ALL DATA...';
PRINT '==========================================';
PRINT '';

-- ============================================================
-- INSERT USERS
-- ============================================================
PRINT 'Inserting Users...';

-- Admin Users
INSERT INTO Users (Username, Password, Role, Email, Name) VALUES
('admin', 'admin123', 'Admin', 'admin@portal.com', 'Administrator'),
('admin2', 'admin123', 'Admin', 'admin2@portal.com', 'Secondary Admin');

-- Manager Users
INSERT INTO Users (Username, Password, Role, Email, Name) VALUES
('manager', 'manager123', 'Manager', 'manager@tech.com', 'John Manager'),
('manager2', 'manager123', 'Manager', 'sarah@design.com', 'Sarah Johnson');

-- Student Users
INSERT INTO Users (Username, Password, Role, Email, Name) VALUES
('student', 'student123', 'Student', 'student@university.com', 'Alex Student'),
('student2', 'student123', 'Student', 'emma@university.com', 'Emma Wilson'),
('student3', 'student123', 'Student', 'mike@university.com', 'Mike Chen'),
('student4', 'student123', 'Student', 'lisa@university.com', 'Lisa Anderson'),
('student5', 'password', 'Student', 'newstudent@university.com', 'David Kumar'),
('student6', 'password', 'Student', 'sarah.ahmed@university.com', 'Sarah Ahmed'),
('student7', 'password', 'Student', 'muhammad.hassan@university.com', 'Muhammad Hassan'),
('student8', 'password', 'Student', 'ayesha.malik@university.com', 'Ayesha Malik'),
('student9', 'password', 'Student', 'zain.ali@university.com', 'Zain Ali'),
('student10', 'password', 'Student', 'fatima.khan@university.com', 'Fatima Khan'),
('student11', 'password', 'Student', 'ahmed.raza@university.com', 'Ahmed Raza'),
('student12', 'password', 'Student', 'hira.sheikh@university.com', 'Hira Sheikh'),
('student13', 'password', 'Student', 'usman.malik@university.com', 'Usman Malik'),
('student14', 'password', 'Student', 'aisha.bibi@university.com', 'Aisha Bibi');

PRINT '  ✓ Inserted 15 users';

-- Get User IDs
DECLARE @AdminUserID INT, @Admin2UserID INT;
DECLARE @ManagerUserID INT, @Manager2UserID INT;
DECLARE @StudentUserID INT, @Student2UserID INT, @Student3UserID INT, @Student4UserID INT;
DECLARE @Student5UserID INT, @Student6UserID INT, @Student7UserID INT, @Student8UserID INT;
DECLARE @Student9UserID INT, @Student10UserID INT, @Student11UserID INT, @Student12UserID INT;
DECLARE @Student13UserID INT, @Student14UserID INT;

SELECT @AdminUserID = UserID FROM Users WHERE Username = 'admin';
SELECT @Admin2UserID = UserID FROM Users WHERE Username = 'admin2';
SELECT @ManagerUserID = UserID FROM Users WHERE Username = 'manager';
SELECT @Manager2UserID = UserID FROM Users WHERE Username = 'manager2';
SELECT @StudentUserID = UserID FROM Users WHERE Username = 'student';
SELECT @Student2UserID = UserID FROM Users WHERE Username = 'student2';
SELECT @Student3UserID = UserID FROM Users WHERE Username = 'student3';
SELECT @Student4UserID = UserID FROM Users WHERE Username = 'student4';
SELECT @Student5UserID = UserID FROM Users WHERE Username = 'student5';
SELECT @Student6UserID = UserID FROM Users WHERE Username = 'student6';
SELECT @Student7UserID = UserID FROM Users WHERE Username = 'student7';
SELECT @Student8UserID = UserID FROM Users WHERE Username = 'student8';
SELECT @Student9UserID = UserID FROM Users WHERE Username = 'student9';
SELECT @Student10UserID = UserID FROM Users WHERE Username = 'student10';
SELECT @Student11UserID = UserID FROM Users WHERE Username = 'student11';
SELECT @Student12UserID = UserID FROM Users WHERE Username = 'student12';
SELECT @Student13UserID = UserID FROM Users WHERE Username = 'student13';
SELECT @Student14UserID = UserID FROM Users WHERE Username = 'student14';

-- ============================================================
-- INSERT COMPANIES
-- ============================================================
PRINT 'Inserting Companies...';

INSERT INTO Companies (UserID, Name, Area, Technologies, MaxInternships, CurrentInternships, ManagerID, ManagerName, ManagerEmail, IsActive)
VALUES
(@ManagerUserID, 'Tech Solutions Inc', 'Web Development', 'React, Node.js, MongoDB, Express', 10, 2, @ManagerUserID, 'John Manager', 'manager@tech.com', 1),
(@Manager2UserID, 'Creative Design Studio', 'UI/UX Design', 'Figma, Adobe XD, Sketch, InVision', 8, 1, @Manager2UserID, 'Sarah Johnson', 'sarah@design.com', 1),
(@ManagerUserID, 'Data Analytics Hub', 'Data Science', 'Python, Pandas, NumPy, SQL, Tableau', 6, 0, @ManagerUserID, 'John Manager', 'manager@tech.com', 1),
(@ManagerUserID, 'Mobile Apps Ltd', 'Mobile Development', 'React Native, Flutter, Swift, Kotlin', 12, 3, @ManagerUserID, 'John Manager', 'manager@tech.com', 1);

PRINT '  ✓ Inserted 4 companies';

-- Get Company IDs
DECLARE @TechSolutionsID INT, @DesignStudioID INT, @DataHubID INT, @MobileAppsID INT;
SELECT @TechSolutionsID = CompanyID FROM Companies WHERE Name = 'Tech Solutions Inc';
SELECT @DesignStudioID = CompanyID FROM Companies WHERE Name = 'Creative Design Studio';
SELECT @DataHubID = CompanyID FROM Companies WHERE Name = 'Data Analytics Hub';
SELECT @MobileAppsID = CompanyID FROM Companies WHERE Name = 'Mobile Apps Ltd';

-- ============================================================
-- INSERT STUDENTS
-- ============================================================
PRINT 'Inserting Students...';

-- Main students (from COMPLETE_SETUP.sql)
INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
VALUES
(@StudentUserID, 'Alex Student', 'STU-001', 'Web Development', 1, @TechSolutionsID, 'Tech Solutions Inc', 2, 2, GETDATE(), DATEADD(month, 3, GETDATE())),
(@Student2UserID, 'Emma Wilson', 'STU-002', 'UI/UX Design', 1, @DesignStudioID, 'Creative Design Studio', 2, 1, GETDATE(), DATEADD(month, 3, GETDATE())),
(@Student3UserID, 'Mike Chen', 'STU-003', 'Mobile Development', 1, @MobileAppsID, 'Mobile Apps Ltd', 2, 2, GETDATE(), DATEADD(month, 3, GETDATE())),
(@Student4UserID, 'Lisa Anderson', 'STU-004', 'Data Science', 1, NULL, NULL, 1, 1, NULL, NULL);

-- Additional students (from add_unassigned_student.sql)
INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
VALUES
(@Student5UserID, 'David Kumar', 'STU-005', 'Full Stack Development', 0, NULL, NULL, 0, 1, NULL, NULL);

-- More unassigned students (from add_more_unassigned_students.sql)
INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
VALUES
(@Student6UserID, 'Sarah Ahmed', 'STU-006', 'Mobile Development', 0, NULL, NULL, 0, 1, NULL, NULL),
(@Student7UserID, 'Muhammad Hassan', 'STU-007', 'Data Science', 0, NULL, NULL, 0, 1, NULL, NULL),
(@Student8UserID, 'Ayesha Malik', 'STU-008', 'UI/UX Design', 0, NULL, NULL, 0, 1, NULL, NULL);

-- New students (from add_new_students.sql)
INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
VALUES
(@Student9UserID, 'Zain Ali', 'STU-009', 'Backend Development', 0, NULL, NULL, 0, 1, NULL, NULL),
(@Student10UserID, 'Fatima Khan', 'STU-010', 'React Native', 1, NULL, NULL, 1, 1, NULL, NULL),
(@Student11UserID, 'Ahmed Raza', 'STU-011', 'Cloud Computing', 0, NULL, NULL, 0, 1, NULL, NULL),
(@Student12UserID, 'Hira Sheikh', 'STU-012', 'Frontend Development', 1, NULL, NULL, 1, 1, NULL, NULL),
(@Student13UserID, 'Usman Malik', 'STU-013', 'DevOps', 0, NULL, NULL, 0, 1, NULL, NULL),
(@Student14UserID, 'Aisha Bibi', 'STU-014', 'Full Stack Development', 1, NULL, NULL, 1, 1, NULL, NULL);

-- Test students with interest (from add_test_students_for_interest.sql)
INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
VALUES
(@StudentUserID, 'Qadis Parvez', '2021-Arid-4566', 'Flutter', 1, NULL, NULL, 1, 1, NULL, NULL),
(@Student2UserID, 'Ali Haider', '2021-Arid-4404', 'React Native', 1, NULL, NULL, 1, 1, NULL, NULL),
(@Student3UserID, 'Daud Ansar', '2020-Arid-0126', 'React JS', 1, NULL, NULL, 1, 1, NULL, NULL);

PRINT '  ✓ Inserted 17 students';

-- ============================================================
-- INSERT ASSIGNMENTS
-- ============================================================
PRINT 'Inserting Assignments...';

INSERT INTO Assignments (StudentID, CompanyID, StudentName, CompanyName, AssignedDate, StartDate, EndDate, Status, Progress, CertificateIssued)
SELECT StudentID, @TechSolutionsID, Name, 'Tech Solutions Inc', GETDATE(), StartDate, EndDate, 2, 45, 0
FROM Students WHERE RegNo = 'STU-001';

INSERT INTO Assignments (StudentID, CompanyID, StudentName, CompanyName, AssignedDate, StartDate, EndDate, Status, Progress, CertificateIssued)
SELECT StudentID, @DesignStudioID, Name, 'Creative Design Studio', GETDATE(), StartDate, EndDate, 2, 30, 0
FROM Students WHERE RegNo = 'STU-002';

INSERT INTO Assignments (StudentID, CompanyID, StudentName, CompanyName, AssignedDate, StartDate, EndDate, Status, Progress, CertificateIssued)
SELECT StudentID, @MobileAppsID, Name, 'Mobile Apps Ltd', GETDATE(), StartDate, EndDate, 2, 60, 0
FROM Students WHERE RegNo = 'STU-003';

PRINT '  ✓ Inserted 3 assignments';

-- ============================================================
-- INSERT CERTIFICATES
-- ============================================================
PRINT 'Inserting Certificates...';

INSERT INTO Certificates (AssignmentID, StudentID, CompanyID, StudentName, CompanyName, IssueDate, Duration, SkillsAcquired, ProjectDescription, IsVerified)
SELECT (SELECT AssignmentID FROM Assignments WHERE StudentName = 'Alex Student' AND CompanyName = 'Tech Solutions Inc'),
       StudentID, @TechSolutionsID, Name, 'Tech Solutions Inc', GETDATE(), '3 Months',
       'React, Node.js, MongoDB, REST APIs, Git', 'Developed a full-stack web application with user authentication and data management features', 1
FROM Students WHERE RegNo = 'STU-001';

PRINT '  ✓ Inserted 1 certificate';

PRINT '';
PRINT '==========================================';
PRINT 'CREATING STORED PROCEDURES...';
PRINT '==========================================';
PRINT '';

-- ============================================================
-- STORED PROCEDURE: Get All Students with Details
-- ============================================================
CREATE PROCEDURE sp_GetAllStudents
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        s.StudentID,
        s.Name,
        s.RegNo,
        s.Technology,
        s.HasShownInterest,
        s.AssignedCompanyID,
        s.AssignedCompanyName,
        CASE 
            WHEN s.InternshipStatus = 0 THEN 'Not Assigned'
            WHEN s.InternshipStatus = 1 THEN 'Shown Interest'
            WHEN s.InternshipStatus = 2 THEN 'Assigned'
        END AS InternshipStatus,
        CASE 
            WHEN s.CertificateStatus = 1 THEN 'Not Available'
            WHEN s.CertificateStatus = 2 THEN 'In Progress'
            WHEN s.CertificateStatus = 3 THEN 'Issued'
        END AS CertificateStatus,
        s.StartDate,
        s.EndDate,
        u.Username,
        u.Email,
        u.Role
    FROM Students s
    INNER JOIN Users u ON s.UserID = u.UserID
    ORDER BY s.StudentID;
END;
GO
PRINT '  ✓ Created sp_GetAllStudents';

-- ============================================================
-- STORED PROCEDURE: Get Unassigned Students
-- ============================================================
CREATE PROCEDURE sp_GetUnassignedStudents
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        s.StudentID,
        s.Name,
        s.RegNo,
        s.Technology,
        s.HasShownInterest,
        CASE 
            WHEN s.InternshipStatus = 0 THEN 'Not Assigned'
            WHEN s.InternshipStatus = 1 THEN 'Shown Interest'
            WHEN s.InternshipStatus = 2 THEN 'Assigned'
        END AS Status,
        u.Username,
        u.Email
    FROM Students s
    INNER JOIN Users u ON s.UserID = u.UserID
    WHERE s.InternshipStatus = 0 OR s.AssignedCompanyID IS NULL
    ORDER BY s.Name;
END;
GO
PRINT '  ✓ Created sp_GetUnassignedStudents';

-- ============================================================
-- STORED PROCEDURE: Get Students Who Shown Interest
-- ============================================================
CREATE PROCEDURE sp_GetStudentsWithInterest
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        s.StudentID,
        s.Name,
        s.RegNo,
        s.Technology,
        s.HasShownInterest,
        u.Username,
        u.Email
    FROM Students s
    INNER JOIN Users u ON s.UserID = u.UserID
    WHERE s.HasShownInterest = 1 AND (s.InternshipStatus = 1 OR s.AssignedCompanyID IS NULL)
    ORDER BY s.Name;
END;
GO
PRINT '  ✓ Created sp_GetStudentsWithInterest';

-- ============================================================
-- STORED PROCEDURE: Get All Companies with Details
-- ============================================================
CREATE PROCEDURE sp_GetAllCompanies
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        c.CompanyID,
        c.Name,
        c.Area,
        c.Technologies,
        c.MaxInternships,
        c.CurrentInternships,
        (c.MaxInternships - c.CurrentInternships) AS AvailableSlots,
        c.ManagerID,
        c.ManagerName,
        c.ManagerEmail,
        c.IsActive,
        c.CreatedDate,
        u.Username,
        u.Email
    FROM Companies c
    INNER JOIN Users u ON c.UserID = u.UserID
    WHERE c.IsActive = 1
    ORDER BY c.Name;
END;
GO
PRINT '  ✓ Created sp_GetAllCompanies';

-- ============================================================
-- STORED PROCEDURE: Assign Student to Company
-- ============================================================
CREATE PROCEDURE sp_AssignStudentToCompany
    @StudentID INT,
    @CompanyID INT,
    @StartDate DATETIME = NULL,
    @EndDate DATETIME = NULL
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        BEGIN TRANSACTION;
        
        DECLARE @StudentName NVARCHAR(100);
        DECLARE @CompanyName NVARCHAR(150);
        DECLARE @CurrentInternships INT;
        DECLARE @MaxInternships INT;
        
        -- Get student and company details
        SELECT @StudentName = Name FROM Students WHERE StudentID = @StudentID;
        SELECT @CompanyName = Name, @CurrentInternships = CurrentInternships, @MaxInternships = MaxInternships 
        FROM Companies WHERE CompanyID = @CompanyID;
        
        -- Check if company has available slots
        IF @CurrentInternships >= @MaxInternships
        BEGIN
            RAISERROR('Company has reached maximum internship capacity', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END
        
        -- Set default dates if not provided
        IF @StartDate IS NULL SET @StartDate = GETDATE();
        IF @EndDate IS NULL SET @EndDate = DATEADD(MONTH, 3, @StartDate);
        
        -- Create assignment
        INSERT INTO Assignments (StudentID, CompanyID, StudentName, CompanyName, AssignedDate, StartDate, EndDate, Status, Progress, CertificateIssued)
        VALUES (@StudentID, @CompanyID, @StudentName, @CompanyName, GETDATE(), @StartDate, @EndDate, 1, 0, 0);
        
        -- Update student record
        UPDATE Students 
        SET AssignedCompanyID = @CompanyID,
            AssignedCompanyName = @CompanyName,
            InternshipStatus = 2,
            StartDate = @StartDate,
            EndDate = @EndDate
        WHERE StudentID = @StudentID;
        
        -- Update company slot count
        UPDATE Companies
        SET CurrentInternships = CurrentInternships + 1
        WHERE CompanyID = @CompanyID;
        
        COMMIT TRANSACTION;
        SELECT 'Success' AS Result, 'Student assigned successfully' AS Message;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        SELECT 'Error' AS Result, ERROR_MESSAGE() AS Message;
    END CATCH
END;
GO
PRINT '  ✓ Created sp_AssignStudentToCompany';

-- ============================================================
-- STORED PROCEDURE: Update Assignment Progress
-- ============================================================
CREATE PROCEDURE sp_UpdateAssignmentProgress
    @AssignmentID INT,
    @Progress INT,
    @Status INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        -- Validate progress range
        IF @Progress < 0 OR @Progress > 100
        BEGIN
            RAISERROR('Progress must be between 0 and 100', 16, 1);
            RETURN;
        END
        
        UPDATE Assignments
        SET Progress = @Progress,
            Status = ISNULL(@Status, Status)
        WHERE AssignmentID = @AssignmentID;
        
        -- If progress is 100%, mark as completed
        IF @Progress = 100
        BEGIN
            UPDATE Assignments SET Status = 3 WHERE AssignmentID = @AssignmentID;
        END
        
        SELECT 'Success' AS Result, 'Progress updated successfully' AS Message;
    END TRY
    BEGIN CATCH
        SELECT 'Error' AS Result, ERROR_MESSAGE() AS Message;
    END CATCH
END;
GO
PRINT '  ✓ Created sp_UpdateAssignmentProgress';

-- ============================================================
-- STORED PROCEDURE: Issue Certificate
-- ============================================================
CREATE PROCEDURE sp_IssueCertificate
    @AssignmentID INT,
    @Duration NVARCHAR(50) = NULL,
    @SkillsAcquired NVARCHAR(MAX) = NULL,
    @ProjectDescription NVARCHAR(MAX) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        BEGIN TRANSACTION;
        
        DECLARE @StudentID INT;
        DECLARE @CompanyID INT;
        DECLARE @StudentName NVARCHAR(100);
        DECLARE @CompanyName NVARCHAR(150);
        
        -- Get assignment details
        SELECT @StudentID = StudentID, @CompanyID = CompanyID, 
               @StudentName = StudentName, @CompanyName = CompanyName
        FROM Assignments WHERE AssignmentID = @AssignmentID;
        
        IF @StudentID IS NULL
        BEGIN
            RAISERROR('Assignment not found', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END
        
        -- Create certificate
        INSERT INTO Certificates (AssignmentID, StudentID, CompanyID, StudentName, CompanyName, 
                                 IssueDate, Duration, SkillsAcquired, ProjectDescription, IsVerified)
        VALUES (@AssignmentID, @StudentID, @CompanyID, @StudentName, @CompanyName, 
                GETDATE(), @Duration, @SkillsAcquired, @ProjectDescription, 1);
        
        -- Update assignment
        UPDATE Assignments SET CertificateIssued = 1 WHERE AssignmentID = @AssignmentID;
        
        -- Update student certificate status
        UPDATE Students SET CertificateStatus = 3 WHERE StudentID = @StudentID;
        
        COMMIT TRANSACTION;
        SELECT 'Success' AS Result, 'Certificate issued successfully' AS Message;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        SELECT 'Error' AS Result, ERROR_MESSAGE() AS Message;
    END CATCH
END;
GO
PRINT '  ✓ Created sp_IssueCertificate';

-- ============================================================
-- STORED PROCEDURE: Get Student Assignments
-- ============================================================
CREATE PROCEDURE sp_GetStudentAssignments
    @StudentID INT = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        a.AssignmentID,
        a.StudentID,
        a.CompanyID,
        a.StudentName,
        a.CompanyName,
        a.AssignedDate,
        a.StartDate,
        a.EndDate,
        CASE 
            WHEN a.Status = 1 THEN 'Assigned'
            WHEN a.Status = 2 THEN 'In Progress'
            WHEN a.Status = 3 THEN 'Completed'
        END AS Status,
        a.Progress,
        a.CertificateIssued,
        c.Area AS CompanyArea,
        c.Technologies AS CompanyTechnologies
    FROM Assignments a
    INNER JOIN Companies c ON a.CompanyID = c.CompanyID
    WHERE (@StudentID IS NULL OR a.StudentID = @StudentID)
    ORDER BY a.AssignedDate DESC;
END;
GO
PRINT '  ✓ Created sp_GetStudentAssignments';

-- ============================================================
-- STORED PROCEDURE: Get Company Assignments
-- ============================================================
CREATE PROCEDURE sp_GetCompanyAssignments
    @CompanyID INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        a.AssignmentID,
        a.StudentID,
        a.StudentName,
        a.AssignedDate,
        a.StartDate,
        a.EndDate,
        CASE 
            WHEN a.Status = 1 THEN 'Assigned'
            WHEN a.Status = 2 THEN 'In Progress'
            WHEN a.Status = 3 THEN 'Completed'
        END AS Status,
        a.Progress,
        a.CertificateIssued,
        s.RegNo,
        s.Technology
    FROM Assignments a
    INNER JOIN Students s ON a.StudentID = s.StudentID
    WHERE a.CompanyID = @CompanyID
    ORDER BY a.AssignedDate DESC;
END;
GO
PRINT '  ✓ Created sp_GetCompanyAssignments';

-- ============================================================
-- STORED PROCEDURE: Get Dashboard Statistics
-- ============================================================
CREATE PROCEDURE sp_GetDashboardStats
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        (SELECT COUNT(*) FROM Users WHERE Role = 'Admin') AS TotalAdmins,
        (SELECT COUNT(*) FROM Users WHERE Role = 'Manager') AS TotalManagers,
        (SELECT COUNT(*) FROM Users WHERE Role = 'Student') AS TotalStudents,
        (SELECT COUNT(*) FROM Companies WHERE IsActive = 1) AS TotalCompanies,
        (SELECT COUNT(*) FROM Students WHERE InternshipStatus = 0) AS UnassignedStudents,
        (SELECT COUNT(*) FROM Students WHERE InternshipStatus = 1) AS StudentsWithInterest,
        (SELECT COUNT(*) FROM Students WHERE InternshipStatus = 2) AS AssignedStudents,
        (SELECT COUNT(*) FROM Assignments WHERE Status = 2) AS ActiveAssignments,
        (SELECT COUNT(*) FROM Assignments WHERE Status = 3) AS CompletedAssignments,
        (SELECT COUNT(*) FROM Certificates) AS TotalCertificates;
END;
GO
PRINT '  ✓ Created sp_GetDashboardStats';

-- ============================================================
-- STORED PROCEDURE: Authenticate User
-- ============================================================
CREATE PROCEDURE sp_AuthenticateUser
    @Username NVARCHAR(100),
    @Password NVARCHAR(255)
AS
BEGIN
    SET NOCOUNT ON;
    SELECT 
        UserID,
        Username,
        Role,
        Email,
        Name,
        CreatedDate
    FROM Users
    WHERE Username = @Username AND Password = @Password;
END;
GO
PRINT '  ✓ Created sp_AuthenticateUser';

PRINT '';
PRINT '==========================================';
PRINT 'DATABASE SETUP COMPLETED SUCCESSFULLY!';
PRINT '==========================================';
PRINT '';

-- Show summary
PRINT '';
PRINT '=== DATABASE SUMMARY ===';
SELECT 'Users' AS TableName, COUNT(*) AS RecordCount FROM Users
UNION ALL
SELECT 'Companies', COUNT(*) FROM Companies
UNION ALL
SELECT 'Students', COUNT(*) FROM Students
UNION ALL
SELECT 'Assignments', COUNT(*) FROM Assignments
UNION ALL
SELECT 'Certificates', COUNT(*) FROM Certificates
UNION ALL
SELECT 'Stored Procedures', COUNT(*) FROM sys.procedures WHERE is_ms_shipped = 0;

PRINT '';
PRINT '=== USER CREDENTIALS ===';
PRINT 'Admin Users:';
PRINT '  - admin / admin123';
PRINT '  - admin2 / admin123';
PRINT '';
PRINT 'Manager Users:';
PRINT '  - manager / manager123';
PRINT '  - manager2 / manager123';
PRINT '';
PRINT 'Student Users:';
PRINT '  - student / student123 (Alex Student - Assigned)';
PRINT '  - student2 / student123 (Emma Wilson - Assigned)';
PRINT '  - student3 / student123 (Mike Chen - Assigned)';
PRINT '  - student4 / student123 (Lisa Anderson - Shown Interest)';
PRINT '  - student5-14 / password (Various statuses)';
PRINT '';

PRINT '=== STORED PROCEDURES CREATED ===';
PRINT '  1. sp_GetAllStudents - Get all students with details';
PRINT '  2. sp_GetUnassignedStudents - Get students not assigned';
PRINT '  3. sp_GetStudentsWithInterest - Get students who shown interest';
PRINT '  4. sp_GetAllCompanies - Get all active companies';
PRINT '  5. sp_AssignStudentToCompany - Assign student to company';
PRINT '  6. sp_UpdateAssignmentProgress - Update assignment progress';
PRINT '  7. sp_IssueCertificate - Issue certificate for assignment';
PRINT '  8. sp_GetStudentAssignments - Get assignments for student';
PRINT '  9. sp_GetCompanyAssignments - Get assignments for company';
PRINT '  10. sp_GetDashboardStats - Get dashboard statistics';
PRINT '  11. sp_AuthenticateUser - Authenticate user login';
PRINT '';

PRINT 'You can now test the API at: http://localhost:5000/swagger';
PRINT '';

GO












