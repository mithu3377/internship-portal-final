using Microsoft.EntityFrameworkCore;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public class CompanyService : ICompanyService
{
    private readonly InternshipPortalContext _context;
    private readonly IUserService _userService;

    public CompanyService(InternshipPortalContext context, IUserService userService)
    {
        _context = context;
        _userService = userService;
    }

    public async Task<IEnumerable<Company>> GetAllCompaniesAsync()
    {
        return await _context.Companies.ToListAsync();
    }

    public async Task<Company?> GetCompanyByIdAsync(int id)
    {
        return await _context.Companies.FindAsync(id);
    }

    public async Task<IEnumerable<Company>> GetCompaniesByManagerIdAsync(int managerId)
    {
        return await _context.Companies
            .Where(c => c.ManagerID == managerId)
            .ToListAsync();
    }

    public async Task<Company> CreateCompanyAsync(Company company, string managerEmail, string managerName, string? managerPassword)
    {
        // Validate required fields
        if (string.IsNullOrEmpty(managerEmail))
        {
            throw new ArgumentException("Manager email is required");
        }

        if (string.IsNullOrEmpty(managerName))
        {
            throw new ArgumentException("Manager name is required");
        }

        // Check if manager user already exists by email or username
        var existingManager = await _context.Users
            .FirstOrDefaultAsync(u => u.Email == managerEmail || u.Username == managerEmail);

        int managerUserId;

        if (existingManager != null)
        {
            // Use existing manager
            managerUserId = existingManager.UserID;
            
            // Update manager name if provided
            if (!string.IsNullOrEmpty(managerName))
            {
                existingManager.Name = managerName;
                await _context.SaveChangesAsync();
            }
        }
        else
        {
            // Validate password is provided
            if (string.IsNullOrEmpty(managerPassword))
            {
                throw new ArgumentException("Manager password is required when creating a new manager");
            }

            // Create new manager user
            var newManager = new User
            {
                Username = managerEmail, // Use email as username
                Password = managerPassword,
                Email = managerEmail,
                Name = managerName,
                Role = "Manager",
                CreatedDate = DateTime.Now
            };

            _context.Users.Add(newManager);
            await _context.SaveChangesAsync();
            managerUserId = newManager.UserID;
        }

        // Create company with manager information
        company.ManagerID = managerUserId;
        company.ManagerName = managerName;
        company.ManagerEmail = managerEmail;
        company.UserID = managerUserId;
        company.CreatedDate = DateTime.Now;

        _context.Companies.Add(company);
        await _context.SaveChangesAsync();

        return company;
    }

    public async Task<Company> UpdateCompanyAsync(int id, Company company)
    {
        if (id != company.CompanyID)
        {
            throw new ArgumentException("ID mismatch");
        }

        // Get the existing entity from the database to avoid tracking conflicts
        var existingCompany = await _context.Companies.FindAsync(id);
        if (existingCompany == null)
        {
            throw new KeyNotFoundException($"Company with ID {id} not found");
        }

        // Update properties from the incoming company object
        existingCompany.Name = company.Name;
        existingCompany.Area = company.Area;
        existingCompany.Technologies = company.Technologies;
        existingCompany.MaxInternships = company.MaxInternships;
        existingCompany.CurrentInternships = company.CurrentInternships;
        existingCompany.ManagerID = company.ManagerID;
        existingCompany.ManagerName = company.ManagerName;
        existingCompany.ManagerEmail = company.ManagerEmail;
        existingCompany.IsActive = company.IsActive;
        existingCompany.UserID = company.UserID;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await CompanyExistsAsync(id))
            {
                throw new KeyNotFoundException($"Company with ID {id} not found");
            }
            throw;
        }

        return existingCompany;
    }

    public async Task<bool> DeleteCompanyAsync(int id)
    {
        var company = await _context.Companies.FindAsync(id);
        if (company == null)
        {
            return false;
        }

        _context.Companies.Remove(company);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> CompanyExistsAsync(int id)
    {
        return await _context.Companies.AnyAsync(e => e.CompanyID == id);
    }
}

