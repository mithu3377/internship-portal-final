using InternshipPortal.API.Models;

namespace InternshipPortal.API.Services;

public interface IUserService
{
    Task<User?> GetUserByIdAsync(int userId);
    Task<User?> GetUserByUsernameAsync(string username);
    Task<User?> AuthenticateUserAsync(string username, string password);
    Task<User> CreateUserAsync(User user);
    Task<bool> UsernameExistsAsync(string username);
    Task<IEnumerable<User>> GetAllUsersAsync();
}











































