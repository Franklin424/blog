using BlogAPI.Core.DTO.User;

namespace BlogAPI.Services.UserService
{
    public interface IUserService
    {
        Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> CountUserAsync();
        Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> GetAllUsersAsync();
        Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> GetUserByIdAsync(Guid id);
        Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> CreateUserAsync(CreateUserDTO userDto);
        Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> UpdateUserAsync(UpdateUserDTO userDto);
        Task<(bool IsSuccess, string Message, int StatusCode)> DeleteUserAsync(Guid id);
    }
}
