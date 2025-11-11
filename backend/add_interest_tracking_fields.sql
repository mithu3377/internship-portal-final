-- Add InterestCompanyID and InterestShownDate fields to Students table
-- This allows tracking which company a student is interested in and when they showed interest
-- Auto-cancellation will cancel interests older than 2 days

USE InternshipPortalDB;
GO

-- Add InterestCompanyID column
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Students') AND name = 'InterestCompanyID')
BEGIN
    ALTER TABLE Students
    ADD InterestCompanyID INT NULL;
    
    PRINT 'Added InterestCompanyID column to Students table';
END
ELSE
BEGIN
    PRINT 'InterestCompanyID column already exists';
END
GO

-- Add InterestShownDate column
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID('Students') AND name = 'InterestShownDate')
BEGIN
    ALTER TABLE Students
    ADD InterestShownDate DATETIME NULL;
    
    PRINT 'Added InterestShownDate column to Students table';
END
ELSE
BEGIN
    PRINT 'InterestShownDate column already exists';
END
GO

-- Add foreign key constraint for InterestCompanyID (optional, but recommended)
-- Using NO ACTION to avoid cascade path conflicts
IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE name = 'FK_Students_Companies_Interest')
BEGIN
    BEGIN TRY
        ALTER TABLE Students
        ADD CONSTRAINT FK_Students_Companies_Interest
        FOREIGN KEY (InterestCompanyID) REFERENCES Companies(CompanyID) 
        ON DELETE NO ACTION 
        ON UPDATE NO ACTION;
        
        PRINT 'Added foreign key constraint for InterestCompanyID';
    END TRY
    BEGIN CATCH
        PRINT 'Warning: Could not add foreign key constraint. This is not critical - the columns exist and the app will work.';
        PRINT 'Error: ' + ERROR_MESSAGE();
    END CATCH
END
ELSE
BEGIN
    PRINT 'Foreign key constraint for InterestCompanyID already exists';
END
GO

-- For existing students who have shown interest, set InterestShownDate to current date
-- This ensures existing data works with the auto-cancellation feature
UPDATE Students
SET InterestShownDate = GETDATE()
WHERE HasShownInterest = 1 
    AND InterestShownDate IS NULL
    AND InternshipStatus = 1;
GO

PRINT 'Migration completed successfully!';
GO

