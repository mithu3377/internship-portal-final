using Microsoft.AspNetCore.Mvc;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Data.SqlClient;

namespace InternshipPortal.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly InternshipPortalContext _context;

    public StudentsController(InternshipPortalContext context)
    {
        _context = context;
    }

    // GET: api/students
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Student>>> GetStudents()
    {
        return await _context.Students.ToListAsync();
    }

    // GET: api/students/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Student>> GetStudent(int id)
    {
        var student = await _context.Students.FindAsync(id);

        if (student == null)
        {
            return NotFound();
        }

        return student;
    }

    // GET: api/students/user/5
    [HttpGet("user/{userId}")]
    public async Task<ActionResult<Student>> GetStudentByUserId(int userId)
    {
        var student = await _context.Students
            .FirstOrDefaultAsync(s => s.UserID == userId);

        if (student == null)
        {
            return NotFound();
        }

        return student;
    }

    // GET: api/students/available
    [HttpGet("available")]
    public async Task<ActionResult<IEnumerable<Student>>> GetAvailableStudents()
    {
        // Auto-cancel interests older than 2 days
        await CancelExpiredInterests();

        return await _context.Students
            .Where(s => s.InternshipStatus == 1 && s.HasShownInterest && s.AssignedCompanyID == null)
            .ToListAsync();
    }

    // GET: api/students/available/company/{companyId}
    [HttpGet("available/company/{companyId}")]
    public async Task<ActionResult<IEnumerable<Student>>> GetAvailableStudentsByCompany(int companyId)
    {
        try
        {
            // Auto-cancel interests older than 2 days
            await CancelExpiredInterests();

            // Return students who showed interest in the specific company and are not assigned
            return await _context.Students
                .Where(s => s.InternshipStatus == 1 
                    && s.HasShownInterest 
                    && s.InterestCompanyID == companyId
                    && s.AssignedCompanyID == null)
                .ToListAsync();
        }
        catch (SqlException ex) when (ex.Message.Contains("Invalid column name") && ex.Message.Contains("InterestCompanyID"))
        {
            // Database migration hasn't been run yet - fallback to showing all available students
            // This allows the app to work while migration is pending
            // TODO: Remove this fallback after migration is run
            return await _context.Students
                .Where(s => s.InternshipStatus == 1 && s.HasShownInterest && s.AssignedCompanyID == null)
                .ToListAsync();
        }
        catch (Exception ex)
        {
            // Log error and return empty list
            // In production, return proper error response
            return new List<Student>();
        }
    }

    // Helper method to auto-cancel interests older than 2 days
    private async Task CancelExpiredInterests()
    {
        try
        {
            var twoDaysAgo = DateTime.UtcNow.AddDays(-2);
            
            var expiredInterests = await _context.Students
                .Where(s => s.HasShownInterest 
                    && s.InterestShownDate.HasValue 
                    && s.InterestShownDate.Value < twoDaysAgo
                    && s.AssignedCompanyID == null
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
        catch (SqlException ex) when (ex.Message.Contains("Invalid column name") && (ex.Message.Contains("InterestCompanyID") || ex.Message.Contains("InterestShownDate")))
        {
            // Database migration hasn't been run yet - skip auto-cancellation
            // This is expected if migration hasn't been applied
        }
        catch
        {
            // Ignore other errors in auto-cancellation to prevent breaking the main query
        }
    }

    // POST: api/students
    [HttpPost]
    public async Task<ActionResult<Student>> PostStudent(Student student)
    {
        _context.Students.Add(student);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetStudent), new { id = student.StudentID }, student);
    }

    // PUT: api/students/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutStudent(int id, Student student)
    {
        if (id != student.StudentID)
        {
            return BadRequest();
        }

        _context.Entry(student).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!StudentExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // DELETE: api/students/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteStudent(int id)
    {
        var student = await _context.Students.FindAsync(id);
        if (student == null)
        {
            return NotFound();
        }

        _context.Students.Remove(student);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool StudentExists(int id)
    {
        return _context.Students.Any(e => e.StudentID == id);
    }
}

