using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public interface ICertificateService
{
    Task<IEnumerable<Certificate>> GetAllCertificatesAsync();
    Task<Certificate?> GetCertificateByIdAsync(int id);
    Task<IEnumerable<Certificate>> GetCertificatesByStudentIdAsync(int studentId);
    Task<IEnumerable<Certificate>> GetCertificatesByCompanyIdAsync(int companyId);
    Task<Certificate> CreateCertificateAsync(Certificate certificate);
    Task<Certificate> UpdateCertificateAsync(int id, Certificate certificate);
    Task<bool> DeleteCertificateAsync(int id);
    Task<bool> CertificateExistsAsync(int id);
}




































