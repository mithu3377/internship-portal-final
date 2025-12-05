using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public interface IStudentService
{
    Task<IEnumerable<Student>> GetAllStudentsAsync();
    Task<Student?> GetStudentByIdAsync(int id);
    Task<Student?> GetStudentByUserIdAsync(int userId);
    Task<IEnumerable<Student>> GetAvailableStudentsAsync();
    Task<IEnumerable<Student>> GetAvailableStudentsByCompanyAsync(int companyId);
    Task<Student> CreateStudentAsync(Student student);
    Task<Student> UpdateStudentAsync(int id, Student student);
    Task<bool> DeleteStudentAsync(int id);
    Task<bool> StudentExistsAsync(int id);
}











































