using Microsoft.EntityFrameworkCore;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public class CertificateService : ICertificateService
{
    private readonly InternshipPortalContext _context;

    public CertificateService(InternshipPortalContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Certificate>> GetAllCertificatesAsync()
    {
        return await _context.Certificates.ToListAsync();
    }

    public async Task<Certificate?> GetCertificateByIdAsync(int id)
    {
        return await _context.Certificates.FindAsync(id);
    }

    public async Task<IEnumerable<Certificate>> GetCertificatesByStudentIdAsync(int studentId)
    {
        return await _context.Certificates
            .Where(c => c.StudentID == studentId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Certificate>> GetCertificatesByCompanyIdAsync(int companyId)
    {
        return await _context.Certificates
            .Where(c => c.CompanyID == companyId)
            .ToListAsync();
    }

    public async Task<Certificate> CreateCertificateAsync(Certificate certificate)
    {
        _context.Certificates.Add(certificate);
        await _context.SaveChangesAsync();
        return certificate;
    }

    public async Task<Certificate> UpdateCertificateAsync(int id, Certificate certificate)
    {
        if (id != certificate.CertificateID)
        {
            throw new ArgumentException("ID mismatch");
        }

        _context.Entry(certificate).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!await CertificateExistsAsync(id))
            {
                throw new KeyNotFoundException($"Certificate with ID {id} not found");
            }
            throw;
        }

        return certificate;
    }

    public async Task<bool> DeleteCertificateAsync(int id)
    {
        var certificate = await _context.Certificates.FindAsync(id);
        if (certificate == null)
        {
            return false;
        }

        _context.Certificates.Remove(certificate);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> CertificateExistsAsync(int id)
    {
        return await _context.Certificates.AnyAsync(e => e.CertificateID == id);
    }
}




































