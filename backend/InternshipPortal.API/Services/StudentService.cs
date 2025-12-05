using Microsoft.EntityFrameworkCore;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public class StudentService : IStudentService
{
    private readonly InternshipPortalContext _context;

    public StudentService(InternshipPortalContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Student>> GetAllStudentsAsync()
    {
        if (_context == null)
        {
            throw new InvalidOperationException("Database context is not initialized");
        }
        
        if (_context.Students == null)
        {
            throw new InvalidOperationException("Students DbSet is not initialized");
        }
        
        return await _context.Students.ToListAsync();
    }

    public async Task<Student?> GetStudentByIdAsync(int id)
    {
        return await _context.Students.FindAsync(id);
    }

    public async Task<Student?> GetStudentByUserIdAsync(int userId)
    {
        return await _context.Students
            .FirstOrDefaultAsync(s => s.UserID == userId);
    }

    public async Task<IEnumerable<Student>> GetAvailableStudentsAsync()
    {
        // Auto-cancel interests older than 2 days
        await CancelExpiredInterestsAsync();

        return await _context.Students
            .Where(s => s.InternshipStatus == 1 && s.HasShownInterest && !s.AssignedCompanyID.HasValue)
            .ToListAsync();
    }

    public async Task<IEnumerable<Student>> GetAvailableStudentsByCompanyAsync(int companyId)
    {
        // Auto-cancel interests older than 2 days
        await CancelExpiredInterestsAsync();

        try
        {
            return await _context.Students
                .Where(s => s.InternshipStatus == 1 
                    && s.HasShownInterest 
                    && !s.AssignedCompanyID.HasValue
                    && s.InterestCompanyID == companyId)
                .ToListAsync();
        }
        catch (Microsoft.Data.SqlClient.SqlException ex) when (ex.Message.Contains("Invalid column name") && ex.Message.Contains("InterestCompanyID"))
        {
            // Database migration hasn't been run yet - fallback to showing all available students
            return await _context.Students
                .Where(s => s.InternshipStatus == 1 && s.HasShownInterest && !s.AssignedCompanyID.HasValue)
                .ToListAsync();
        }
    }

    private async Task CancelExpiredInterestsAsync()
    {
        try
        {
            var twoDaysAgo = DateTime.UtcNow.AddDays(-2);

            var expiredInterests = await _context.Students
                .Where(s => s.HasShownInterest
                    && s.InterestShownDate.HasValue
                    && s.InterestShownDate.Value < twoDaysAgo
                    && !s.AssignedCompanyID.HasValue
                    && s.InternshipStatus == 1)
                .ToListAsync();

            foreach (var student in expiredInterests)
            {
                student.HasShownInterest = false;
                student.InterestCompanyID = null;
                student.InterestShownDate = null;
                student.InternshipStatus = 0; // Reset to Not Assigned
            }

            if (expiredInterests.Any())
            {
                await _context.SaveChangesAsync();
            }
        }
        catch (Microsoft.Data.SqlClient.SqlException ex) when (ex.Message.Contains("Invalid column name") && (ex.Message.Contains("InterestCompanyID") || ex.Message.Contains("InterestShownDate")))
        {
            // Database migration hasn't been run yet - skip auto-cancellation
        }
        catch
        {
            // Ignore other errors in auto-cancellation to prevent breaking the main query
        }
    }

    public async Task<Student> CreateStudentAsync(Student student)
    {
        // Validate that the UserID exists in the Users table
        var userExists = await _context.Users.AnyAsync(u => u.UserID == student.UserID);
        if (!userExists)
        {
            throw new InvalidOperationException($"User with ID {student.UserID} does not exist. Cannot create student record.");
        }

        // Check if a student record already exists for this UserID
        var existingStudent = await _context.Students
            .FirstOrDefaultAsync(s => s.UserID == student.UserID);
        if (existingStudent != null)
        {
            throw new InvalidOperationException("A student record already exists for this user. Use update instead.");
        }

        _context.Students.Add(student);
        await _context.SaveChangesAsync();
        return student;
    }

    public async Task<Student> UpdateStudentAsync(int id, Student student)
    {
        if (id != student.StudentID)
        {
            throw new ArgumentException("ID mismatch");
        }

        // Get the existing entity from the database to avoid tracking conflicts
        var existingStudent = await _context.Students.FindAsync(id);
        if (existingStudent == null)
        {
            throw new KeyNotFoundException($"Student with ID {id} not found");
        }

        // Update properties from the incoming student object
        existingStudent.UserID = student.UserID;
        existingStudent.Name = student.Name;
        existingStudent.RegNo = student.RegNo;
        existingStudent.Technology = student.Technology;
        existingStudent.HasShownInterest = student.HasShownInterest;
        existingStudent.InterestCompanyID = student.InterestCompanyID;
        existingStudent.InterestShownDate = student.InterestShownDate;
        existingStudent.AssignedCompanyID = student.AssignedCompanyID;
        existingStudent.AssignedCompanyName = student.AssignedCompanyName;
        existingStudent.InternshipStatus = student.InternshipStatus;
        existingStudent.CertificateStatus = student.CertificateStatus;
        existingStudent.StartDate = student.StartDate;
        existingStudent.EndDate = student.EndDate;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await StudentExistsAsync(id))
            {
                throw new KeyNotFoundException($"Student with ID {id} not found");
            }
            throw;
        }

        return existingStudent;
    }

    public async Task<bool> DeleteStudentAsync(int id)
    {
        var student = await _context.Students.FindAsync(id);
        if (student == null)
        {
            return false;
        }

        _context.Students.Remove(student);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> StudentExistsAsync(int id)
    {
        return await _context.Students.AnyAsync(e => e.StudentID == id);
    }
}





















