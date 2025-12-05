using Microsoft.AspNetCore.Mvc;
using InternshipPortal.API.Models;
using InternshipPortal.API.Services;

namespace InternshipPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CompaniesController : ControllerBase
    {
        private readonly ICompanyService _companyService;

        public CompaniesController(ICompanyService companyService)
        {
            _companyService = companyService;
        }

        // GET: api/companies
        [HttpGet]
        public async Task<IActionResult> GetCompanies()
        {
            try
            {
                var companies = await _companyService.GetAllCompaniesAsync();
                return Ok(new
                {
                    Success = true,
                    Message = $"{companies.Count()} companies found",
                    Data = companies
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving companies: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/companies/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetCompany(int id)
        {
            try
            {
                var company = await _companyService.GetCompanyByIdAsync(id);

                if (company == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Company not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Company retrieved successfully",
                    Data = company
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving company: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/companies/manager/5
        [HttpGet("manager/{managerId}")]
        public async Task<IActionResult> GetCompaniesByManager(int managerId)
        {
            try
            {
                var companies = await _companyService.GetCompaniesByManagerIdAsync(managerId);

                return Ok(new
                {
                    Success = true,
                    Message = $"{companies.Count()} companies found for manager",
                    Data = companies
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving companies: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // POST: api/companies
        [HttpPost]
        public async Task<IActionResult> PostCompany([FromBody] CompanyCreateRequest request)
        {
            try
            {
                if (request?.Company == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Company data is required",
                        Data = (object?)null
                    });
                }

                var company = await _companyService.CreateCompanyAsync(
                    request.Company,
                    request.ManagerEmail ?? string.Empty,
                    request.ManagerName ?? string.Empty,
                    request.ManagerPassword);

                return Ok(new
                {
                    Success = true,
                    Message = "Company created successfully",
                    Data = company
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = ex.Message,
                    Data = (object?)null
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error creating company: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // PUT: api/companies/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCompany(int id, [FromBody] Company company)
        {
            try
            {
                if (id != company.CompanyID)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Company ID mismatch",
                        Data = (object?)null
                    });
                }

                var existingCompany = await _companyService.GetCompanyByIdAsync(id);
                if (existingCompany == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Company not found",
                        Data = (object?)null
                    });
                }

                var updatedCompany = await _companyService.UpdateCompanyAsync(id, company);

                return Ok(new
                {
                    Success = true,
                    Message = "Company updated successfully",
                    Data = updatedCompany
                });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = ex.Message,
                    Data = (object?)null
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error updating company: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // DELETE: api/companies/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCompany(int id)
        {
            try
            {
                var deleted = await _companyService.DeleteCompanyAsync(id);
                if (!deleted)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Company not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Company deleted successfully",
                    Data = (object?)null
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error deleting company: " + ex.Message,
                    Data = (object?)null
                });
            }
        }
    }

    public class CompanyCreateRequest
    {
        public Company? Company { get; set; }
        public string? ManagerEmail { get; set; }
        public string? ManagerName { get; set; }
        public string? ManagerPassword { get; set; }
    }
}
