using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public interface ICompanyService
{
    Task<IEnumerable<Company>> GetAllCompaniesAsync();
    Task<Company?> GetCompanyByIdAsync(int id);
    Task<IEnumerable<Company>> GetCompaniesByManagerIdAsync(int managerId);
    Task<Company> CreateCompanyAsync(Company company, string managerEmail, string managerName, string? managerPassword);
    Task<Company> UpdateCompanyAsync(int id, Company company);
    Task<bool> DeleteCompanyAsync(int id);
    Task<bool> CompanyExistsAsync(int id);
}











































