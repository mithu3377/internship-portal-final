-- ============================================================
-- INTERNSHIP PORTAL - DATA INSERTION ONLY
-- This file contains ONLY INSERT statements for existing tables
-- Use this when database and tables already exist
-- ============================================================
-- Database: InternshipPortalDB
-- Tables must exist: Users, Students, Companies, Assignments, Certificates
-- ============================================================

USE InternshipPortalDB;
GO

PRINT '==========================================';
PRINT 'INSERTING ALL DATA INTO EXISTING TABLES';
PRINT '==========================================';
PRINT '';

-- ============================================================
-- STEP 1: INSERT USERS
-- ============================================================
PRINT 'Step 1: Inserting Users...';

-- Clear existing data if needed (optional - uncomment if you want to start fresh)
-- DELETE FROM Certificates;
-- DELETE FROM Assignments;
-- DELETE FROM Students;
-- DELETE FROM Companies;
-- DELETE FROM Users;

-- Admin Users
IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'admin')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('admin', 'admin123', 'Admin', 'admin@portal.com', 'Administrator');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'admin2')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('admin2', 'admin123', 'Admin', 'admin2@portal.com', 'Secondary Admin');
END

-- Manager Users
IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'manager')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('manager', 'manager123', 'Manager', 'manager@tech.com', 'John Manager');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'manager2')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('manager2', 'manager123', 'Manager', 'sarah@design.com', 'Sarah Johnson');
END

-- Student Users
IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student', 'student123', 'Student', 'student@university.com', 'Alex Student');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student2')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student2', 'student123', 'Student', 'emma@university.com', 'Emma Wilson');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student3')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student3', 'student123', 'Student', 'mike@university.com', 'Mike Chen');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student4')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student4', 'student123', 'Student', 'lisa@university.com', 'Lisa Anderson');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student5')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student5', 'password', 'Student', 'newstudent@university.com', 'David Kumar');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student6')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student6', 'password', 'Student', 'sarah.ahmed@university.com', 'Sarah Ahmed');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student7')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student7', 'password', 'Student', 'muhammad.hassan@university.com', 'Muhammad Hassan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student8')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student8', 'password', 'Student', 'ayesha.malik@university.com', 'Ayesha Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student9')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student9', 'password', 'Student', 'zain.ali@university.com', 'Zain Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student10')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student10', 'password', 'Student', 'fatima.khan@university.com', 'Fatima Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student11')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student11', 'password', 'Student', 'ahmed.raza@university.com', 'Ahmed Raza');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student12')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student12', 'password', 'Student', 'hira.sheikh@university.com', 'Hira Sheikh');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student13')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student13', 'password', 'Student', 'usman.malik@university.com', 'Usman Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student14')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student14', 'password', 'Student', 'aisha.bibi@university.com', 'Aisha Bibi');
END

-- Additional 50 students who haven't shown interest
IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student15')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student15', 'password', 'Student', 'student15@university.com', 'Bilal Ahmed');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student16')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student16', 'password', 'Student', 'student16@university.com', 'Hassan Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student17')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student17', 'password', 'Student', 'student17@university.com', 'Sana Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student18')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student18', 'password', 'Student', 'student18@university.com', 'Omar Sheikh');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student19')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student19', 'password', 'Student', 'student19@university.com', 'Zara Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student20')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student20', 'password', 'Student', 'student20@university.com', 'Hamza Raza');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student21')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student21', 'password', 'Student', 'student21@university.com', 'Amina Bibi');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student22')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student22', 'password', 'Student', 'student22@university.com', 'Yusuf Hassan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student23')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student23', 'password', 'Student', 'student23@university.com', 'Maryam Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student24')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student24', 'password', 'Student', 'student24@university.com', 'Ibrahim Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student25')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student25', 'password', 'Student', 'student25@university.com', 'Layla Ahmed');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student26')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student26', 'password', 'Student', 'student26@university.com', 'Tariq Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student27')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student27', 'password', 'Student', 'student27@university.com', 'Noor Sheikh');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student28')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student28', 'password', 'Student', 'student28@university.com', 'Khalid Raza');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student29')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student29', 'password', 'Student', 'student29@university.com', 'Sara Bibi');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student30')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student30', 'password', 'Student', 'student30@university.com', 'Faisal Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student31')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student31', 'password', 'Student', 'student31@university.com', 'Hina Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student32')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student32', 'password', 'Student', 'student32@university.com', 'Waleed Ahmed');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student33')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student33', 'password', 'Student', 'student33@university.com', 'Ayesha Hassan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student34')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student34', 'password', 'Student', 'student34@university.com', 'Bashir Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student35')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student35', 'password', 'Student', 'student35@university.com', 'Zainab Sheikh');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student36')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student36', 'password', 'Student', 'student36@university.com', 'Rashid Raza');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student37')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student37', 'password', 'Student', 'student37@university.com', 'Fatima Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student38')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student38', 'password', 'Student', 'student38@university.com', 'Nadeem Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student39')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student39', 'password', 'Student', 'student39@university.com', 'Sadia Bibi');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student40')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student40', 'password', 'Student', 'student40@university.com', 'Kamran Ahmed');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student41')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student41', 'password', 'Student', 'student41@university.com', 'Rabia Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student42')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student42', 'password', 'Student', 'student42@university.com', 'Shahid Hassan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student43')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student43', 'password', 'Student', 'student43@university.com', 'Nida Sheikh');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student44')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student44', 'password', 'Student', 'student44@university.com', 'Asad Raza');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student45')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student45', 'password', 'Student', 'student45@university.com', 'Hira Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student46')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student46', 'password', 'Student', 'student46@university.com', 'Tahir Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student47')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student47', 'password', 'Student', 'student47@university.com', 'Amina Bibi');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student48')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student48', 'password', 'Student', 'student48@university.com', 'Zubair Ahmed');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student49')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student49', 'password', 'Student', 'student49@university.com', 'Saba Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student50')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student50', 'password', 'Student', 'student50@university.com', 'Imran Hassan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student51')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student51', 'password', 'Student', 'student51@university.com', 'Ayesha Sheikh');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student52')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student52', 'password', 'Student', 'student52@university.com', 'Bilal Raza');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student53')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student53', 'password', 'Student', 'student53@university.com', 'Hina Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student54')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student54', 'password', 'Student', 'student54@university.com', 'Usman Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student55')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student55', 'password', 'Student', 'student55@university.com', 'Sana Bibi');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student56')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student56', 'password', 'Student', 'student56@university.com', 'Fahad Ahmed');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student57')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student57', 'password', 'Student', 'student57@university.com', 'Zara Malik');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student58')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student58', 'password', 'Student', 'student58@university.com', 'Haris Hassan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student59')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student59', 'password', 'Student', 'student59@university.com', 'Noor Sheikh');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student60')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student60', 'password', 'Student', 'student60@university.com', 'Saad Raza');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student61')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student61', 'password', 'Student', 'student61@university.com', 'Amina Ali');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student62')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student62', 'password', 'Student', 'student62@university.com', 'Zain Khan');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student63')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student63', 'password', 'Student', 'student63@university.com', 'Hira Bibi');
END

IF NOT EXISTS (SELECT * FROM Users WHERE Username = 'student64')
BEGIN
    INSERT INTO Users (Username, Password, Role, Email, Name) 
    VALUES ('student64', 'password', 'Student', 'student64@university.com', 'Arham Ahmed');
END

PRINT '  ✓ Users inserted';

-- ============================================================
-- STEP 2: GET USER IDs AND INSERT COMPANIES
-- ============================================================
DECLARE @AdminUserID INT, @Admin2UserID INT;
DECLARE @ManagerUserID INT, @Manager2UserID INT;
DECLARE @StudentUserID INT, @Student2UserID INT, @Student3UserID INT, @Student4UserID INT;
DECLARE @Student5UserID INT, @Student6UserID INT, @Student7UserID INT, @Student8UserID INT;
DECLARE @Student9UserID INT, @Student10UserID INT, @Student11UserID INT, @Student12UserID INT;
DECLARE @Student13UserID INT, @Student14UserID INT;
DECLARE @Student15UserID INT, @Student16UserID INT, @Student17UserID INT, @Student18UserID INT, @Student19UserID INT;
DECLARE @Student20UserID INT, @Student21UserID INT, @Student22UserID INT, @Student23UserID INT, @Student24UserID INT;
DECLARE @Student25UserID INT, @Student26UserID INT, @Student27UserID INT, @Student28UserID INT, @Student29UserID INT;
DECLARE @Student30UserID INT, @Student31UserID INT, @Student32UserID INT, @Student33UserID INT, @Student34UserID INT;
DECLARE @Student35UserID INT, @Student36UserID INT, @Student37UserID INT, @Student38UserID INT, @Student39UserID INT;
DECLARE @Student40UserID INT, @Student41UserID INT, @Student42UserID INT, @Student43UserID INT, @Student44UserID INT;
DECLARE @Student45UserID INT, @Student46UserID INT, @Student47UserID INT, @Student48UserID INT, @Student49UserID INT;
DECLARE @Student50UserID INT, @Student51UserID INT, @Student52UserID INT, @Student53UserID INT, @Student54UserID INT;
DECLARE @Student55UserID INT, @Student56UserID INT, @Student57UserID INT, @Student58UserID INT, @Student59UserID INT;
DECLARE @Student60UserID INT, @Student61UserID INT, @Student62UserID INT, @Student63UserID INT, @Student64UserID INT;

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
SELECT @Student15UserID = UserID FROM Users WHERE Username = 'student15';
SELECT @Student16UserID = UserID FROM Users WHERE Username = 'student16';
SELECT @Student17UserID = UserID FROM Users WHERE Username = 'student17';
SELECT @Student18UserID = UserID FROM Users WHERE Username = 'student18';
SELECT @Student19UserID = UserID FROM Users WHERE Username = 'student19';
SELECT @Student20UserID = UserID FROM Users WHERE Username = 'student20';
SELECT @Student21UserID = UserID FROM Users WHERE Username = 'student21';
SELECT @Student22UserID = UserID FROM Users WHERE Username = 'student22';
SELECT @Student23UserID = UserID FROM Users WHERE Username = 'student23';
SELECT @Student24UserID = UserID FROM Users WHERE Username = 'student24';
SELECT @Student25UserID = UserID FROM Users WHERE Username = 'student25';
SELECT @Student26UserID = UserID FROM Users WHERE Username = 'student26';
SELECT @Student27UserID = UserID FROM Users WHERE Username = 'student27';
SELECT @Student28UserID = UserID FROM Users WHERE Username = 'student28';
SELECT @Student29UserID = UserID FROM Users WHERE Username = 'student29';
SELECT @Student30UserID = UserID FROM Users WHERE Username = 'student30';
SELECT @Student31UserID = UserID FROM Users WHERE Username = 'student31';
SELECT @Student32UserID = UserID FROM Users WHERE Username = 'student32';
SELECT @Student33UserID = UserID FROM Users WHERE Username = 'student33';
SELECT @Student34UserID = UserID FROM Users WHERE Username = 'student34';
SELECT @Student35UserID = UserID FROM Users WHERE Username = 'student35';
SELECT @Student36UserID = UserID FROM Users WHERE Username = 'student36';
SELECT @Student37UserID = UserID FROM Users WHERE Username = 'student37';
SELECT @Student38UserID = UserID FROM Users WHERE Username = 'student38';
SELECT @Student39UserID = UserID FROM Users WHERE Username = 'student39';
SELECT @Student40UserID = UserID FROM Users WHERE Username = 'student40';
SELECT @Student41UserID = UserID FROM Users WHERE Username = 'student41';
SELECT @Student42UserID = UserID FROM Users WHERE Username = 'student42';
SELECT @Student43UserID = UserID FROM Users WHERE Username = 'student43';
SELECT @Student44UserID = UserID FROM Users WHERE Username = 'student44';
SELECT @Student45UserID = UserID FROM Users WHERE Username = 'student45';
SELECT @Student46UserID = UserID FROM Users WHERE Username = 'student46';
SELECT @Student47UserID = UserID FROM Users WHERE Username = 'student47';
SELECT @Student48UserID = UserID FROM Users WHERE Username = 'student48';
SELECT @Student49UserID = UserID FROM Users WHERE Username = 'student49';
SELECT @Student50UserID = UserID FROM Users WHERE Username = 'student50';
SELECT @Student51UserID = UserID FROM Users WHERE Username = 'student51';
SELECT @Student52UserID = UserID FROM Users WHERE Username = 'student52';
SELECT @Student53UserID = UserID FROM Users WHERE Username = 'student53';
SELECT @Student54UserID = UserID FROM Users WHERE Username = 'student54';
SELECT @Student55UserID = UserID FROM Users WHERE Username = 'student55';
SELECT @Student56UserID = UserID FROM Users WHERE Username = 'student56';
SELECT @Student57UserID = UserID FROM Users WHERE Username = 'student57';
SELECT @Student58UserID = UserID FROM Users WHERE Username = 'student58';
SELECT @Student59UserID = UserID FROM Users WHERE Username = 'student59';
SELECT @Student60UserID = UserID FROM Users WHERE Username = 'student60';
SELECT @Student61UserID = UserID FROM Users WHERE Username = 'student61';
SELECT @Student62UserID = UserID FROM Users WHERE Username = 'student62';
SELECT @Student63UserID = UserID FROM Users WHERE Username = 'student63';
SELECT @Student64UserID = UserID FROM Users WHERE Username = 'student64';

-- ============================================================
-- STEP 3: INSERT COMPANIES
-- ============================================================
PRINT '';
PRINT 'Step 2: Inserting Companies...';

IF NOT EXISTS (SELECT * FROM Companies WHERE Name = 'Tech Solutions Inc')
BEGIN
    INSERT INTO Companies (UserID, Name, Area, Technologies, MaxInternships, CurrentInternships, ManagerID, ManagerName, ManagerEmail, IsActive)
    VALUES (@ManagerUserID, 'Tech Solutions Inc', 'Web Development', 'React, Node.js, MongoDB, Express', 10, 2, @ManagerUserID, 'John Manager', 'manager@tech.com', 1);
END

IF NOT EXISTS (SELECT * FROM Companies WHERE Name = 'Creative Design Studio')
BEGIN
    INSERT INTO Companies (UserID, Name, Area, Technologies, MaxInternships, CurrentInternships, ManagerID, ManagerName, ManagerEmail, IsActive)
    VALUES (@Manager2UserID, 'Creative Design Studio', 'UI/UX Design', 'Figma, Adobe XD, Sketch, InVision', 8, 1, @Manager2UserID, 'Sarah Johnson', 'sarah@design.com', 1);
END

IF NOT EXISTS (SELECT * FROM Companies WHERE Name = 'Data Analytics Hub')
BEGIN
    INSERT INTO Companies (UserID, Name, Area, Technologies, MaxInternships, CurrentInternships, ManagerID, ManagerName, ManagerEmail, IsActive)
    VALUES (@ManagerUserID, 'Data Analytics Hub', 'Data Science', 'Python, Pandas, NumPy, SQL, Tableau', 6, 0, @ManagerUserID, 'John Manager', 'manager@tech.com', 1);
END

IF NOT EXISTS (SELECT * FROM Companies WHERE Name = 'Mobile Apps Ltd')
BEGIN
    INSERT INTO Companies (UserID, Name, Area, Technologies, MaxInternships, CurrentInternships, ManagerID, ManagerName, ManagerEmail, IsActive)
    VALUES (@ManagerUserID, 'Mobile Apps Ltd', 'Mobile Development', 'React Native, Flutter, Swift, Kotlin', 12, 3, @ManagerUserID, 'John Manager', 'manager@tech.com', 1);
END

PRINT '  ✓ Companies inserted';

-- ============================================================
-- STEP 4: GET COMPANY IDs FOR REFERENCE
-- ============================================================
DECLARE @TechSolutionsID INT, @DesignStudioID INT, @DataHubID INT, @MobileAppsID INT;
SELECT @TechSolutionsID = CompanyID FROM Companies WHERE Name = 'Tech Solutions Inc';
SELECT @DesignStudioID = CompanyID FROM Companies WHERE Name = 'Creative Design Studio';
SELECT @DataHubID = CompanyID FROM Companies WHERE Name = 'Data Analytics Hub';
SELECT @MobileAppsID = CompanyID FROM Companies WHERE Name = 'Mobile Apps Ltd';

-- ============================================================
-- STEP 5: INSERT STUDENTS
-- ============================================================
PRINT '';
PRINT 'Step 3: Inserting Students...';

-- Main students
IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-001')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@StudentUserID, 'Alex Student', 'STU-001', 'Web Development', 1, @TechSolutionsID, 'Tech Solutions Inc', 2, 2, GETDATE(), DATEADD(month, 3, GETDATE()));
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-002')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student2UserID, 'Emma Wilson', 'STU-002', 'UI/UX Design', 1, @DesignStudioID, 'Creative Design Studio', 2, 1, GETDATE(), DATEADD(month, 3, GETDATE()));
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-003')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student3UserID, 'Mike Chen', 'STU-003', 'Mobile Development', 1, @MobileAppsID, 'Mobile Apps Ltd', 2, 2, GETDATE(), DATEADD(month, 3, GETDATE()));
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-004')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student4UserID, 'Lisa Anderson', 'STU-004', 'Data Science', 1, NULL, NULL, 1, 1, NULL, NULL);
END

-- Additional unassigned students
IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-005')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student5UserID, 'David Kumar', 'STU-005', 'Full Stack Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-006')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student6UserID, 'Sarah Ahmed', 'STU-006', 'Mobile Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-007')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student7UserID, 'Muhammad Hassan', 'STU-007', 'Data Science', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-008')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student8UserID, 'Ayesha Malik', 'STU-008', 'UI/UX Design', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-009')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student9UserID, 'Zain Ali', 'STU-009', 'Backend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-010')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student10UserID, 'Fatima Khan', 'STU-010', 'React Native', 1, NULL, NULL, 1, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-011')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student11UserID, 'Ahmed Raza', 'STU-011', 'Cloud Computing', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-012')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student12UserID, 'Hira Sheikh', 'STU-012', 'Frontend Development', 1, NULL, NULL, 1, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-013')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student13UserID, 'Usman Malik', 'STU-013', 'DevOps', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-014')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student14UserID, 'Aisha Bibi', 'STU-014', 'Full Stack Development', 1, NULL, NULL, 1, 1, NULL, NULL);
END

-- Test students with interest (using different RegNo to avoid conflicts)
IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = '2021-Arid-4566')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@StudentUserID, 'Qadis Parvez', '2021-Arid-4566', 'Flutter', 1, NULL, NULL, 1, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = '2021-Arid-4404')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student2UserID, 'Ali Haider', '2021-Arid-4404', 'React Native', 1, NULL, NULL, 1, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = '2020-Arid-0126')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student3UserID, 'Daud Ansar', '2020-Arid-0126', 'React JS', 1, NULL, NULL, 1, 1, NULL, NULL);
END

-- 50 additional students who haven't shown interest
IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-015')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student15UserID, 'Bilal Ahmed', 'STU-015', 'Web Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-016')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student16UserID, 'Hassan Ali', 'STU-016', 'Mobile Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-017')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student17UserID, 'Sana Khan', 'STU-017', 'UI/UX Design', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-018')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student18UserID, 'Omar Sheikh', 'STU-018', 'Data Science', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-019')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student19UserID, 'Zara Malik', 'STU-019', 'Full Stack Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-020')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student20UserID, 'Hamza Raza', 'STU-020', 'Backend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-021')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student21UserID, 'Amina Bibi', 'STU-021', 'Frontend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-022')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student22UserID, 'Yusuf Hassan', 'STU-022', 'React Native', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-023')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student23UserID, 'Maryam Ali', 'STU-023', 'Flutter', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-024')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student24UserID, 'Ibrahim Khan', 'STU-024', 'Cloud Computing', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-025')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student25UserID, 'Layla Ahmed', 'STU-025', 'DevOps', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-026')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student26UserID, 'Tariq Malik', 'STU-026', 'Web Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-027')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student27UserID, 'Noor Sheikh', 'STU-027', 'Mobile Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-028')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student28UserID, 'Khalid Raza', 'STU-028', 'UI/UX Design', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-029')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student29UserID, 'Sara Bibi', 'STU-029', 'Data Science', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-030')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student30UserID, 'Faisal Ali', 'STU-030', 'Full Stack Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-031')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student31UserID, 'Hina Khan', 'STU-031', 'Backend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-032')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student32UserID, 'Waleed Ahmed', 'STU-032', 'Frontend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-033')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student33UserID, 'Ayesha Hassan', 'STU-033', 'React Native', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-034')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student34UserID, 'Bashir Malik', 'STU-034', 'Flutter', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-035')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student35UserID, 'Zainab Sheikh', 'STU-035', 'Cloud Computing', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-036')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student36UserID, 'Rashid Raza', 'STU-036', 'DevOps', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-037')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student37UserID, 'Fatima Ali', 'STU-037', 'Web Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-038')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student38UserID, 'Nadeem Khan', 'STU-038', 'Mobile Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-039')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student39UserID, 'Sadia Bibi', 'STU-039', 'UI/UX Design', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-040')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student40UserID, 'Kamran Ahmed', 'STU-040', 'Data Science', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-041')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student41UserID, 'Rabia Malik', 'STU-041', 'Full Stack Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-042')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student42UserID, 'Shahid Hassan', 'STU-042', 'Backend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-043')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student43UserID, 'Nida Sheikh', 'STU-043', 'Frontend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-044')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student44UserID, 'Asad Raza', 'STU-044', 'React Native', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-045')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student45UserID, 'Hira Ali', 'STU-045', 'Flutter', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-046')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student46UserID, 'Tahir Khan', 'STU-046', 'Cloud Computing', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-047')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student47UserID, 'Amina Bibi', 'STU-047', 'DevOps', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-048')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student48UserID, 'Zubair Ahmed', 'STU-048', 'Web Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-049')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student49UserID, 'Saba Malik', 'STU-049', 'Mobile Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-050')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student50UserID, 'Imran Hassan', 'STU-050', 'UI/UX Design', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-051')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student51UserID, 'Ayesha Sheikh', 'STU-051', 'Data Science', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-052')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student52UserID, 'Bilal Raza', 'STU-052', 'Full Stack Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-053')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student53UserID, 'Hina Ali', 'STU-053', 'Backend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-054')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student54UserID, 'Usman Khan', 'STU-054', 'Frontend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-055')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student55UserID, 'Sana Bibi', 'STU-055', 'React Native', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-056')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student56UserID, 'Fahad Ahmed', 'STU-056', 'Flutter', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-057')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student57UserID, 'Zara Malik', 'STU-057', 'Cloud Computing', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-058')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student58UserID, 'Haris Hassan', 'STU-058', 'DevOps', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-059')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student59UserID, 'Noor Sheikh', 'STU-059', 'Web Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-060')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student60UserID, 'Saad Raza', 'STU-060', 'Mobile Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-061')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student61UserID, 'Amina Ali', 'STU-061', 'UI/UX Design', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-062')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student62UserID, 'Zain Khan', 'STU-062', 'Data Science', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-063')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student63UserID, 'Hira Bibi', 'STU-063', 'Full Stack Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

IF NOT EXISTS (SELECT * FROM Students WHERE RegNo = 'STU-064')
BEGIN
    INSERT INTO Students (UserID, Name, RegNo, Technology, HasShownInterest, AssignedCompanyID, AssignedCompanyName, InternshipStatus, CertificateStatus, StartDate, EndDate)
    VALUES (@Student64UserID, 'Arham Ahmed', 'STU-064', 'Backend Development', 0, NULL, NULL, 0, 1, NULL, NULL);
END

PRINT '  ✓ Students inserted';

-- ============================================================
-- STEP 6: INSERT ASSIGNMENTS
-- ============================================================
PRINT '';
PRINT 'Step 4: Inserting Assignments...';

-- Assignment for Alex Student (STU-001) at Tech Solutions Inc
IF NOT EXISTS (SELECT * FROM Assignments WHERE StudentName = 'Alex Student' AND CompanyName = 'Tech Solutions Inc')
BEGIN
    INSERT INTO Assignments (StudentID, CompanyID, StudentName, CompanyName, AssignedDate, StartDate, EndDate, Status, Progress, CertificateIssued)
    SELECT StudentID, @TechSolutionsID, Name, 'Tech Solutions Inc', GETDATE(), StartDate, EndDate, 2, 45, 0
    FROM Students WHERE RegNo = 'STU-001';
END

-- Assignment for Emma Wilson (STU-002) at Creative Design Studio
IF NOT EXISTS (SELECT * FROM Assignments WHERE StudentName = 'Emma Wilson' AND CompanyName = 'Creative Design Studio')
BEGIN
    INSERT INTO Assignments (StudentID, CompanyID, StudentName, CompanyName, AssignedDate, StartDate, EndDate, Status, Progress, CertificateIssued)
    SELECT StudentID, @DesignStudioID, Name, 'Creative Design Studio', GETDATE(), StartDate, EndDate, 2, 30, 0
    FROM Students WHERE RegNo = 'STU-002';
END

-- Assignment for Mike Chen (STU-003) at Mobile Apps Ltd
IF NOT EXISTS (SELECT * FROM Assignments WHERE StudentName = 'Mike Chen' AND CompanyName = 'Mobile Apps Ltd')
BEGIN
    INSERT INTO Assignments (StudentID, CompanyID, StudentName, CompanyName, AssignedDate, StartDate, EndDate, Status, Progress, CertificateIssued)
    SELECT StudentID, @MobileAppsID, Name, 'Mobile Apps Ltd', GETDATE(), StartDate, EndDate, 2, 60, 0
    FROM Students WHERE RegNo = 'STU-003';
END

PRINT '  ✓ Assignments inserted';

-- ============================================================
-- STEP 7: INSERT CERTIFICATES
-- ============================================================
PRINT '';
PRINT 'Step 5: Inserting Certificates...';

-- Certificate for Alex Student
IF NOT EXISTS (SELECT * FROM Certificates WHERE StudentName = 'Alex Student' AND CompanyName = 'Tech Solutions Inc')
BEGIN
    INSERT INTO Certificates (AssignmentID, StudentID, CompanyID, StudentName, CompanyName, IssueDate, Duration, SkillsAcquired, ProjectDescription, IsVerified)
    SELECT (SELECT AssignmentID FROM Assignments WHERE StudentName = 'Alex Student' AND CompanyName = 'Tech Solutions Inc'),
           StudentID, @TechSolutionsID, Name, 'Tech Solutions Inc', GETDATE(), '3 Months',
           'React, Node.js, MongoDB, REST APIs, Git', 
           'Developed a full-stack web application with user authentication and data management features', 
           1
    FROM Students WHERE RegNo = 'STU-001';
END

PRINT '  ✓ Certificates inserted';
GO

-- ============================================================
-- FINAL SUMMARY
-- ============================================================
PRINT '';
PRINT '==========================================';
PRINT 'DATA INSERTION COMPLETED SUCCESSFULLY!';
PRINT '==========================================';
PRINT '';

-- Show summary
SELECT 'Users' AS TableName, COUNT(*) AS RecordCount FROM Users
UNION ALL
SELECT 'Companies', COUNT(*) FROM Companies
UNION ALL
SELECT 'Students', COUNT(*) FROM Students
UNION ALL
SELECT 'Assignments', COUNT(*) FROM Assignments
UNION ALL
SELECT 'Certificates', COUNT(*) FROM Certificates;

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
PRINT '  - student15-64 / password (50 students - No interest shown)';
PRINT '';

GO

