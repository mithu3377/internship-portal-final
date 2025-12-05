using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public interface IAssignmentService
{
    Task<IEnumerable<Assignment>> GetAllAssignmentsAsync();
    Task<Assignment?> GetAssignmentByIdAsync(int id);
    Task<IEnumerable<Assignment>> GetAssignmentsByStudentIdAsync(int studentId);
    Task<IEnumerable<Assignment>> GetAssignmentsByCompanyIdAsync(int companyId);
    Task<IEnumerable<Assignment>> GetAssignmentsByManagerIdAsync(int managerId);
    Task<Assignment> CreateAssignmentAsync(Assignment assignment);
    Task<Assignment> UpdateAssignmentAsync(int id, Assignment assignment);
    Task<bool> DeleteAssignmentAsync(int id);
    Task<bool> AssignmentExistsAsync(int id);
}




































