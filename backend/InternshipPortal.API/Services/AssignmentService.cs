using Microsoft.EntityFrameworkCore;
using Microsoft.Data.SqlClient;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public class AssignmentService : IAssignmentService
{
    private readonly InternshipPortalContext _context;

    public AssignmentService(InternshipPortalContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Assignment>> GetAllAssignmentsAsync()
    {
        try
        {
            // Check if context is available
            if (_context == null || _context.Assignments == null)
            {
                Console.WriteLine("Error: Database context or Assignments DbSet is null");
                return new List<Assignment>();
            }

            var assignments = await _context.Assignments
                .AsNoTracking()
                .ToListAsync();

            Console.WriteLine($"GetAllAssignmentsAsync: Retrieved {assignments.Count} assignments");
            return assignments;
        }
        catch (Microsoft.EntityFrameworkCore.DbUpdateException dbEx)
        {
            Console.WriteLine($"Database update error in GetAllAssignmentsAsync: {dbEx.Message}");
            if (dbEx.InnerException != null)
            {
                Console.WriteLine($"Inner exception: {dbEx.InnerException.Message}");
            }
            // Return empty list instead of throwing
            return new List<Assignment>();
        }
        catch (Exception ex)
        {
            // Log the error for debugging
            Console.WriteLine($"Error in GetAllAssignmentsAsync: {ex.Message}");
            Console.WriteLine($"Error type: {ex.GetType().Name}");
            if (ex.InnerException != null)
            {
                Console.WriteLine($"Inner exception: {ex.InnerException.Message}");
            }
            Console.WriteLine($"Stack trace: {ex.StackTrace}");
            // Return empty list instead of throwing to prevent 500 errors
            return new List<Assignment>();
        }
    }

    public async Task<Assignment?> GetAssignmentByIdAsync(int id)
    {
        try
        {
            return await _context.Assignments.FindAsync(id);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error in GetAssignmentByIdAsync: {ex.Message}");
            return null;
        }
    }

    public async Task<IEnumerable<Assignment>> GetAssignmentsByStudentIdAsync(int studentId)
    {
        try
        {
            return await _context.Assignments
                .Where(a => a.StudentID == studentId)
                .ToListAsync();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error in GetAssignmentsByStudentIdAsync: {ex.Message}");
            return new List<Assignment>();
        }
    }

    public async Task<IEnumerable<Assignment>> GetAssignmentsByCompanyIdAsync(int companyId)
    {
        try
        {
            return await _context.Assignments
                .Where(a => a.CompanyID == companyId)
                .ToListAsync();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error in GetAssignmentsByCompanyIdAsync: {ex.Message}");
            return new List<Assignment>();
        }
    }

    public async Task<IEnumerable<Assignment>> GetAssignmentsByManagerIdAsync(int managerId)
    {
        try
        {
            return await _context.Assignments
                .Join(_context.Companies,
                    assignment => assignment.CompanyID,
                    company => company.CompanyID,
                    (assignment, company) => new { Assignment = assignment, Company = company })
                .Where(x => x.Company.ManagerID == managerId)
                .Select(x => x.Assignment)
                .ToListAsync();
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error in GetAssignmentsByManagerIdAsync: {ex.Message}");
            return new List<Assignment>();
        }
    }

    public async Task<Assignment> CreateAssignmentAsync(Assignment assignment)
    {
        // Check if company exists and has available slots
        var company = await _context.Companies.FindAsync(assignment.CompanyID);
        if (company == null)
        {
            throw new KeyNotFoundException("Company not found");
        }

        if (company.CurrentInternships >= company.MaxInternships)
        {
            throw new InvalidOperationException("Company has no available internship slots");
        }

        // Set assigned date if not already set
        if (!assignment.AssignedDate.HasValue)
        {
            assignment.AssignedDate = DateTime.Now;
        }

        _context.Assignments.Add(assignment);
        
        // Increment company's current internships count
        company.CurrentInternships += 1;
        
        // Update student record
        var student = await _context.Students.FindAsync(assignment.StudentID);
        if (student != null)
        {
            student.AssignedCompanyID = assignment.CompanyID;
            student.AssignedCompanyName = assignment.CompanyName;
            student.InternshipStatus = 2; // Assigned
        }

        await _context.SaveChangesAsync();
        return assignment;
    }

    public async Task<Assignment> UpdateAssignmentAsync(int id, Assignment assignment)
    {
        if (id != assignment.AssignmentID)
        {
            throw new ArgumentException("ID mismatch");
        }

        // Get the existing entity from the database to avoid tracking conflicts
        var existingAssignment = await _context.Assignments.FindAsync(id);
        if (existingAssignment == null)
        {
            throw new KeyNotFoundException($"Assignment with ID {id} not found");
        }

        // DO NOT update StudentID and CompanyID - these are foreign keys that should remain constant
        // Only update fields that can actually change during the assignment lifecycle
        // existingAssignment.StudentID = assignment.StudentID; // DO NOT UPDATE - Foreign key
        // existingAssignment.CompanyID = assignment.CompanyID; // DO NOT UPDATE - Foreign key
        
        // Update only mutable fields
        if (!string.IsNullOrEmpty(assignment.StudentName))
        {
            existingAssignment.StudentName = assignment.StudentName;
        }
        if (!string.IsNullOrEmpty(assignment.CompanyName))
        {
            existingAssignment.CompanyName = assignment.CompanyName;
        }
        if (assignment.AssignedDate.HasValue)
        {
            existingAssignment.AssignedDate = assignment.AssignedDate;
        }
        if (assignment.StartDate.HasValue)
        {
            existingAssignment.StartDate = assignment.StartDate;
        }
        if (assignment.EndDate.HasValue)
        {
            existingAssignment.EndDate = assignment.EndDate;
        }
        existingAssignment.Status = assignment.Status;
        existingAssignment.Progress = assignment.Progress;
        existingAssignment.CertificateIssued = assignment.CertificateIssued;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await AssignmentExistsAsync(id))
            {
                throw new KeyNotFoundException($"Assignment with ID {id} not found");
            }
            throw;
        }
        catch (DbUpdateException dbEx)
        {
            // Log the database error for debugging
            Console.WriteLine($"Database error in UpdateAssignmentAsync: {dbEx.Message}");
            if (dbEx.InnerException != null)
            {
                Console.WriteLine($"Inner exception: {dbEx.InnerException.Message}");
            }
            throw; // Re-throw to be handled by controller
        }

        return existingAssignment;
    }

    public async Task<bool> DeleteAssignmentAsync(int id)
    {
        var assignment = await _context.Assignments.FindAsync(id);
        if (assignment == null)
        {
            return false;
        }

        // Get company before deleting assignment
        var company = await _context.Companies.FindAsync(assignment.CompanyID);
        
        // Update student record
        var student = await _context.Students.FindAsync(assignment.StudentID);
        if (student != null)
        {
            student.AssignedCompanyID = null;
            student.AssignedCompanyName = null;
            student.InternshipStatus = 0; // Not Assigned
        }

        _context.Assignments.Remove(assignment);
        
        // Decrement company's current internships count
        if (company != null && company.CurrentInternships > 0)
        {
            company.CurrentInternships -= 1;
        }

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> AssignmentExistsAsync(int id)
    {
        return await _context.Assignments.AnyAsync(e => e.AssignmentID == id);
    }
}










