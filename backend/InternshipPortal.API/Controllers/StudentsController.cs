using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using InternshipPortal.API.Models;
using InternshipPortal.API.Services;

namespace InternshipPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly IStudentService _studentService;

        public StudentsController(IStudentService studentService)
        {
            _studentService = studentService;
        }

        // GET: api/students
        [HttpGet]
        public async Task<IActionResult> GetStudents()
        {
            try
            {
                var students = await _studentService.GetAllStudentsAsync();
                
                // Handle null case
                if (students == null)
                {
                    return Ok(new
                    {
                        Success = true,
                        Message = "0 students found",
                        Data = new List<Student>()
                    });
                }
                
                var studentsList = students.ToList();
                return Ok(new
                {
                    Success = true,
                    Message = $"{studentsList.Count} students found",
                    Data = studentsList
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving students: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/students/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetStudent(int id)
        {
            try
            {
                var student = await _studentService.GetStudentByIdAsync(id);

                if (student == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Student not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Student retrieved successfully",
                    Data = student
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving student: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/students/user/5
        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetStudentByUserId(int userId)
        {
            try
            {
                var student = await _studentService.GetStudentByUserIdAsync(userId);

                if (student == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Student not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Student retrieved successfully",
                    Data = student
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving student: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/students/available
        [HttpGet("available")]
        public async Task<IActionResult> GetAvailableStudents()
        {
            try
            {
                var students = await _studentService.GetAvailableStudentsAsync();

                return Ok(new
                {
                    Success = true,
                    Message = $"{students.Count()} available students found",
                    Data = students
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving available students: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/students/available/company/{companyId}
        [HttpGet("available/company/{companyId}")]
        public async Task<IActionResult> GetAvailableStudentsByCompany(int companyId)
        {
            try
            {
                var students = await _studentService.GetAvailableStudentsByCompanyAsync(companyId);

                return Ok(new
                {
                    Success = true,
                    Message = $"{students.Count()} available students found for company",
                    Data = students
                });
            }
            catch (Exception ex)
            {
                return Ok(new
                {
                    Success = true,
                    Message = "0 available students found",
                    Data = new List<Student>()
                });
            }
        }

        // POST: api/students
        [HttpPost]
        public async Task<IActionResult> PostStudent([FromBody] Student student)
        {
            try
            {
                if (student == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Student data is required",
                        Data = (object?)null
                    });
                }

                var createdStudent = await _studentService.CreateStudentAsync(student);

                return Ok(new
                {
                    Success = true,
                    Message = "Student created successfully",
                    Data = createdStudent
                });
            }
            catch (InvalidOperationException ex)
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
                    Message = "Error creating student: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // PUT: api/students/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutStudent(int id, [FromBody] Student student)
        {
            try
            {
                if (id != student.StudentID)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Student ID mismatch",
                        Data = (object?)null
                    });
                }

                var existingStudent = await _studentService.GetStudentByIdAsync(id);
                if (existingStudent == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Student not found",
                        Data = (object?)null
                    });
                }

                var updatedStudent = await _studentService.UpdateStudentAsync(id, student);

                return Ok(new
                {
                    Success = true,
                    Message = "Student updated successfully",
                    Data = updatedStudent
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
                    Message = "Error updating student: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // DELETE: api/students/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            try
            {
                var deleted = await _studentService.DeleteStudentAsync(id);
                if (!deleted)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Student not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Student deleted successfully",
                    Data = (object?)null
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error deleting student: " + ex.Message,
                    Data = (object?)null
                });
            }
        }
    }
}
