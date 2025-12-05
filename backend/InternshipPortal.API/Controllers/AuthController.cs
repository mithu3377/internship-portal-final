using Microsoft.AspNetCore.Mvc;
using InternshipPortal.API.Data;
using InternshipPortal.API.Models;
using Microsoft.EntityFrameworkCore;

namespace InternshipPortal.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly InternshipPortalContext _context;

    public AuthController(InternshipPortalContext context)
    {
        _context = context;
    }

    // POST: api/auth/login
    [HttpPost("login")]
    public async Task<ActionResult<object>> Login([FromBody] LoginRequest request)
    {
        try
        {
            // Validate input
            if (string.IsNullOrEmpty(request?.Username) || string.IsNullOrEmpty(request?.Password))
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Username and password are required",
                    Data = (object?)null
                });
            }

            // Try to find user by username or email
            var user = await _context.Users
                .FirstOrDefaultAsync(u => 
                    (u.Username == request.Username || u.Email == request.Username) 
                    && u.Password == request.Password);

            if (user == null)
            {
                return Unauthorized(new
                {
                    Success = false,
                    Message = "Invalid username or password",
                    Data = (object?)null
                });
            }

            // Return user data and token (without password)
            var userData = new
            {
                id = user.UserID,
                userId = user.UserID,
                username = user.Username,
                email = user.Email,
                name = user.Name,
                role = user.Role
            };

            var responseData = new
            {
                user = userData,
                token = "dummy-token" // In production, generate JWT token
            };

            return Ok(new
            {
                Success = true,
                Message = "Login successful",
                Data = responseData
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                Success = false,
                Message = "Error during login: " + ex.Message,
                Data = (object?)null
            });
        }
    }

    // POST: api/auth/register
    [HttpPost("register")]
    public async Task<ActionResult<User>> Register(User user)
    {
        try
        {
            // Check if username already exists
            if (await _context.Users.AnyAsync(u => u.Username == user.Username))
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Username already exists",
                    Data = (object?)null
                });
            }

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                Success = true,
                Message = "User registered successfully",
                Data = new
                {
                    user = user,
                    token = "dummy-token"
                }
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                Success = false,
                Message = "Error during registration: " + ex.Message,
                Data = (object?)null
            });
        }
    }

    // GET: api/auth/users
    [HttpGet("users")]
    public async Task<ActionResult<IEnumerable<User>>> GetUsers()
    {
        try
        {
            var users = await _context.Users.ToListAsync();
            return Ok(new
            {
                Success = true,
                Message = $"{users.Count} users found",
                Data = users
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                Success = false,
                Message = "Error retrieving users: " + ex.Message,
                Data = (object?)null
            });
        }
    }
}

public class LoginRequest
{
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

