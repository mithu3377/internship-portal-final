using Microsoft.AspNetCore.Mvc;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;
using Microsoft.EntityFrameworkCore;

namespace InternshipPortal.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AssignmentsController : ControllerBase
{
    private readonly InternshipPortalContext _context;

    public AssignmentsController(InternshipPortalContext context)
    {
        _context = context;
    }

    // GET: api/assignments
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Assignment>>> GetAssignments()
    {
        return await _context.Assignments.ToListAsync();
    }

    // GET: api/assignments/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Assignment>> GetAssignment(int id)
    {
        var assignment = await _context.Assignments.FindAsync(id);

        if (assignment == null)
        {
            return NotFound();
        }

        return assignment;
    }

    // GET: api/assignments/student/5
    [HttpGet("student/{studentId}")]
    public async Task<ActionResult<IEnumerable<Assignment>>> GetAssignmentsByStudent(int studentId)
    {
        return await _context.Assignments
            .Where(a => a.StudentID == studentId)
            .ToListAsync();
    }

    // GET: api/assignments/company/5
    [HttpGet("company/{companyId}")]
    public async Task<ActionResult<IEnumerable<Assignment>>> GetAssignmentsByCompany(int companyId)
    {
        return await _context.Assignments
            .Where(a => a.CompanyID == companyId)
            .ToListAsync();
    }

    // POST: api/assignments
    [HttpPost]
    public async Task<ActionResult<Assignment>> PostAssignment(Assignment assignment)
    {
        // Check if company exists and has available slots
        var company = await _context.Companies.FindAsync(assignment.CompanyID);
        if (company == null)
        {
            return BadRequest(new { message = "Company not found" });
        }

        if (company.CurrentInternships >= company.MaxInternships)
        {
            return BadRequest(new { message = "Company has no available internship slots" });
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

        return CreatedAtAction(nameof(GetAssignment), new { id = assignment.AssignmentID }, assignment);
    }

    // PUT: api/assignments/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutAssignment(int id, Assignment assignment)
    {
        if (id != assignment.AssignmentID)
        {
            return BadRequest();
        }

        _context.Entry(assignment).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!AssignmentExists(id))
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

    // DELETE: api/assignments/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteAssignment(int id)
    {
        var assignment = await _context.Assignments.FindAsync(id);
        if (assignment == null)
        {
            return NotFound();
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

        return NoContent();
    }

    private bool AssignmentExists(int id)
    {
        return _context.Assignments.Any(e => e.AssignmentID == id);
    }
}

