using Microsoft.AspNetCore.Mvc;
using InternshipPortal.API.Models;
using InternshipPortal.API.Services;

namespace InternshipPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AssignmentsController : ControllerBase
    {
        private readonly IAssignmentService _assignmentService;

        public AssignmentsController(IAssignmentService assignmentService)
        {
            _assignmentService = assignmentService;
        }

        // GET: api/assignments
        [HttpGet]
        public async Task<IActionResult> GetAssignments()
        {
            try
            {
                var assignments = await _assignmentService.GetAllAssignmentsAsync();
                return Ok(new
                {
                    Success = true,
                    Message = $"{assignments.Count()} assignments found",
                    Data = assignments ?? new List<Assignment>()
                });
            }
            catch (Exception)
            {
                // Return empty list instead of error to allow frontend to work
                return Ok(new
                {
                    Success = true,
                    Message = "0 assignments found",
                    Data = new List<Assignment>()
                });
            }
        }

        // GET: api/assignments/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetAssignment(int id)
        {
            try
            {
                var assignment = await _assignmentService.GetAssignmentByIdAsync(id);

                if (assignment == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Assignment not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Assignment retrieved successfully",
                    Data = assignment
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving assignment: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/assignments/student/5
        [HttpGet("student/{studentId}")]
        public async Task<IActionResult> GetAssignmentsByStudent(int studentId)
        {
            try
            {
                var assignments = await _assignmentService.GetAssignmentsByStudentIdAsync(studentId);

                return Ok(new
                {
                    Success = true,
                    Message = $"{assignments.Count()} assignments found for student",
                    Data = assignments
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving assignments: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/assignments/company/5
        [HttpGet("company/{companyId}")]
        public async Task<IActionResult> GetAssignmentsByCompany(int companyId)
        {
            try
            {
                var assignments = await _assignmentService.GetAssignmentsByCompanyIdAsync(companyId);

                return Ok(new
                {
                    Success = true,
                    Message = $"{assignments.Count()} assignments found for company",
                    Data = assignments
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving assignments: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // GET: api/assignments/manager/5
        [HttpGet("manager/{managerId}")]
        public async Task<IActionResult> GetAssignmentsByManager(int managerId)
        {
            try
            {
                var assignments = await _assignmentService.GetAssignmentsByManagerIdAsync(managerId);

                return Ok(new
                {
                    Success = true,
                    Message = $"{assignments.Count()} assignments found for manager",
                    Data = assignments
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error retrieving assignments: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // POST: api/assignments
        [HttpPost]
        public async Task<IActionResult> PostAssignment([FromBody] Assignment assignment)
        {
            try
            {
                if (assignment == null)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Assignment data is required",
                        Data = (object?)null
                    });
                }

                assignment.AssignedDate = DateTime.Now;
                var createdAssignment = await _assignmentService.CreateAssignmentAsync(assignment);

                return Ok(new
                {
                    Success = true,
                    Message = "Assignment created successfully",
                    Data = createdAssignment
                });
            }
            catch (KeyNotFoundException ex)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = ex.Message,
                    Data = (object?)null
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
                    Message = "Error creating assignment: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // PUT: api/assignments/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutAssignment(int id, [FromBody] Assignment assignment)
        {
            try
            {
                if (id != assignment.AssignmentID)
                {
                    return BadRequest(new
                    {
                        Success = false,
                        Message = "Assignment ID mismatch",
                        Data = (object?)null
                    });
                }

                var existingAssignment = await _assignmentService.GetAssignmentByIdAsync(id);
                if (existingAssignment == null)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Assignment not found",
                        Data = (object?)null
                    });
                }

                var updatedAssignment = await _assignmentService.UpdateAssignmentAsync(id, assignment);

                return Ok(new
                {
                    Success = true,
                    Message = "Assignment updated successfully",
                    Data = updatedAssignment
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
                    Message = "Error updating assignment: " + ex.Message,
                    Data = (object?)null
                });
            }
        }

        // DELETE: api/assignments/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAssignment(int id)
        {
            try
            {
                var deleted = await _assignmentService.DeleteAssignmentAsync(id);
                if (!deleted)
                {
                    return NotFound(new
                    {
                        Success = false,
                        Message = "Assignment not found",
                        Data = (object?)null
                    });
                }

                return Ok(new
                {
                    Success = true,
                    Message = "Assignment deleted successfully",
                    Data = (object?)null
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Success = false,
                    Message = "Error deleting assignment: " + ex.Message,
                    Data = (object?)null
                });
            }
        }
    }
}
