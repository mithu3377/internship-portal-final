using Microsoft.AspNetCore.Mvc;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

namespace InternshipPortal.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CompaniesController : ControllerBase
{
    private readonly InternshipPortalContext _context;

    public CompaniesController(InternshipPortalContext context)
    {
        _context = context;
    }

    // GET: api/companies
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Company>>> GetCompanies()
    {
        return await _context.Companies.ToListAsync();
    }

    // GET: api/companies/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Company>> GetCompany(int id)
    {
        var company = await _context.Companies.FindAsync(id);

        if (company == null)
        {
            return NotFound();
        }

        return company;
    }

    // GET: api/companies/manager/5
    [HttpGet("manager/{managerId}")]
    public async Task<ActionResult<IEnumerable<Company>>> GetCompaniesByManager(int managerId)
    {
        return await _context.Companies
            .Where(c => c.ManagerID == managerId)
            .ToListAsync();
    }

    // POST: api/companies
    [HttpPost]
    public async Task<ActionResult<Company>> PostCompany([FromBody] CompanyRequest request)
    {
        // Log the incoming request for debugging
        Console.WriteLine($"PostCompany: Received request - ManagerEmail: {request.ManagerEmail}, ManagerName: {request.ManagerName}, HasPassword: {!string.IsNullOrEmpty(request.ManagerPassword)}");

        // Validate required fields
        if (string.IsNullOrEmpty(request.ManagerEmail))
        {
            return BadRequest(new { message = "Manager email is required" });
        }

        if (string.IsNullOrEmpty(request.ManagerName))
        {
            return BadRequest(new { message = "Manager name is required" });
        }

        // Check if manager user already exists by email or username (email is used as username)
        var existingManager = await _context.Users
            .FirstOrDefaultAsync(u => u.Email == request.ManagerEmail || u.Username == request.ManagerEmail);

        int managerUserId;
        bool managerWasCreated = false;

        if (existingManager != null)
        {
            Console.WriteLine($"PostCompany: Found existing manager with UserID: {existingManager.UserID}");
            // Use existing manager
            managerUserId = existingManager.UserID;
            
            // Update manager name if provided
            if (!string.IsNullOrEmpty(request.ManagerName))
            {
                existingManager.Name = request.ManagerName;
                await _context.SaveChangesAsync(); // Save name update
            }
        }
        else
        {
            Console.WriteLine($"PostCompany: Creating new manager user for email: {request.ManagerEmail}");
            
            // Validate password is provided
            if (string.IsNullOrEmpty(request.ManagerPassword))
            {
                return BadRequest(new { message = "Manager password is required when creating a new manager" });
            }

            // Create new manager user
            var newManager = new User
            {
                Username = request.ManagerEmail, // Use email as username
                Password = request.ManagerPassword, // Use provided password
                Email = request.ManagerEmail,
                Name = request.ManagerName,
                Role = "Manager",
                CreatedDate = DateTime.Now
            };

            _context.Users.Add(newManager);
            await _context.SaveChangesAsync(); // Save to get the UserID
            managerUserId = newManager.UserID;
            managerWasCreated = true;
            
            Console.WriteLine($"PostCompany: Created new manager user with UserID: {managerUserId}");
        }

        // Create company with manager information
        var company = new Company
        {
            Name = request.Name,
            Area = request.Area,
            Technologies = request.Technologies,
            MaxInternships = request.MaxInternships,
            CurrentInternships = request.CurrentInternships,
            ManagerID = managerUserId, // Link to manager's UserID
            ManagerName = request.ManagerName,
            ManagerEmail = request.ManagerEmail,
            UserID = managerUserId, // Company belongs to the manager
            IsActive = request.IsActive,
            CreatedDate = DateTime.Now
        };

        _context.Companies.Add(company);
        await _context.SaveChangesAsync();

        Console.WriteLine($"PostCompany: Company created successfully with ID: {company.CompanyID}, ManagerID: {managerUserId}");

        return CreatedAtAction(nameof(GetCompany), new { id = company.CompanyID }, new { 
            company = company,
            managerCreated = managerWasCreated,
            managerUserId = managerUserId
        });
    }

    // PUT: api/companies/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutCompany(int id, Company company)
    {
        if (id != company.CompanyID)
        {
            return BadRequest();
        }

        _context.Entry(company).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!CompanyExists(id))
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

    // DELETE: api/companies/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteCompany(int id)
    {
        var company = await _context.Companies.FindAsync(id);
        if (company == null)
        {
            return NotFound();
        }

        _context.Companies.Remove(company);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool CompanyExists(int id)
    {
        return _context.Companies.Any(e => e.CompanyID == id);
    }
}

// Request DTO for creating company with manager password
public class CompanyRequest
{
    [JsonPropertyName("name")]
    public string Name { get; set; } = string.Empty;
    
    [JsonPropertyName("area")]
    public string? Area { get; set; }
    
    [JsonPropertyName("technologies")]
    public string? Technologies { get; set; }
    
    [JsonPropertyName("maxInternships")]
    public int MaxInternships { get; set; } = 0;
    
    [JsonPropertyName("currentInternships")]
    public int CurrentInternships { get; set; } = 0;
    
    [JsonPropertyName("managerID")]
    public int ManagerID { get; set; }
    
    [JsonPropertyName("managerName")]
    public string ManagerName { get; set; } = string.Empty;
    
    [JsonPropertyName("managerEmail")]
    public string ManagerEmail { get; set; } = string.Empty;
    
    [JsonPropertyName("managerPassword")]
    public string? ManagerPassword { get; set; }
    
    [JsonPropertyName("isActive")]
    public bool IsActive { get; set; } = true;
}

