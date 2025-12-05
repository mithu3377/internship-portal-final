using Microsoft.AspNetCore.Mvc;
using InternshipPortal.API.Models;
using InternshipPortal.API.Services;

namespace InternshipPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CertificatesController : ControllerBase
    {
        private readonly ICertificateService _certificateService;

        public CertificatesController(ICertificateService certificateService)
        {
            _certificateService = certificateService;
        }

        // GET: api/certificates
        [HttpGet]
        public async Task<IActionResult> GetCertificates()
        {
            try
            {
                var certificates = await _certificateService.GetAllCertificatesAsync();
                return Ok(new
                {
                    Success = true,
                    Message = $"{certificates.Count()} certificates found",
                    Data = certificates
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving certificates: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/certificates/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetCertificate(int id)
        {
            try
            {
                var certificate = await _certificateService.GetCertificateByIdAsync(id);

                if (certificate == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Certificate not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Certificate retrieved successfully",
                    Data = certificate
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving certificate: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/certificates/student/5
        [HttpGet("student/{studentId}")]
        public async Task<IActionResult> GetCertificatesByStudent(int studentId)
        {
            try
            {
                var certificates = await _certificateService.GetCertificatesByStudentIdAsync(studentId);

                return Ok(new
                {
                    Success = true,
                    Message = $"{certificates.Count()} certificates found for student",
                    Data = certificates
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving certificates: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/certificates/company/5
        [HttpGet("company/{companyId}")]
        public async Task<IActionResult> GetCertificatesByCompany(int companyId)
        {
            try
            {
                var certificates = await _certificateService.GetCertificatesByCompanyIdAsync(companyId);

                return Ok(new
                {
                    Success = true,
                    Message = $"{certificates.Count()} certificates found for company",
                    Data = certificates
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving certificates: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // POST: api/certificates
        [HttpPost]
        public async Task<IActionResult> PostCertificate([FromBody] Certificate certificate)
        {
            try
            {
                if (certificate == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Certificate data is required",
                        Data = (object?)null
                    });
                }

                certificate.IssueDate = DateTime.Now;
                var createdCertificate = await _certificateService.CreateCertificateAsync(certificate);

                return Ok(new
                {
                    Success = true,
                    Message = "Certificate created successfully",
                    Data = createdCertificate
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error creating certificate: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // PUT: api/certificates/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCertificate(int id, [FromBody] Certificate certificate)
        {
            try
            {
                if (id != certificate.CertificateID)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Certificate ID mismatch",
                        Data = (object?)null
                    });
                }

                var existingCertificate = await _certificateService.GetCertificateByIdAsync(id);
                if (existingCertificate == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Certificate not found",
                        Data = (object?)null
                    });
                }

                var updatedCertificate = await _certificateService.UpdateCertificateAsync(id, certificate);

                return Ok(new
                {
                    Success = true,
                    Message = "Certificate updated successfully",
                    Data = updatedCertificate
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
                    Message = "Error updating certificate: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // DELETE: api/certificates/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCertificate(int id)
        {
            try
            {
                var deleted = await _certificateService.DeleteCertificateAsync(id);
                if (!deleted)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Certificate not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Certificate deleted successfully",
                    Data = (object?)null
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error deleting certificate: " + ex.Message,
                    Data = (object?)null
                });
            }
        }
    }
}
