using BlogAPI.Core.DTO.User;
using BlogAPI.Services.UserService;
using Microsoft.AspNetCore.Mvc;
using SopecAPI.Core.DTO;

namespace BlogAPI.Controllers
{
    [Route("BlogAPI/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet("get-all")]
        public async Task<IActionResult> GetAllUsers()
        {
            var (isSuccess, message, statusCode, data) = await _userService.GetAllUsersAsync();
            if (!isSuccess)
            {
                return StatusCode(statusCode, new ResponseDTO { IsValid = false, Message = message });
            }
            return Ok(data);
        }

        [HttpGet("get-by-id/{id}")]
        public async Task<IActionResult> GetUserById(Guid id)
        {
            var (isSuccess, message, statusCode, data) = await _userService.GetUserByIdAsync(id);
            if (!isSuccess)
            {
                return StatusCode(statusCode, new ResponseDTO { IsValid = false, Message = message });
            }
            return Ok(data);
        }

        [HttpPost("create")]
        public async Task<IActionResult> CreateUser(CreateUserDTO userDto)
        {
            var (isSuccess, message, statusCode, data) = await _userService.CreateUserAsync(userDto);
            if (!isSuccess)
            {
                return StatusCode(statusCode, new ResponseDTO { IsValid = false, Message = message });
            }
            return Ok(new ResponseDTO { IsValid = true, Message = message });
        }

        [HttpPut("update")]
        public async Task<IActionResult> UpdateUser(UpdateUserDTO userDto)
        {
            var (isSuccess, message, statusCode, data) = await _userService.UpdateUserAsync(userDto);
            if (!isSuccess)
            {
                return StatusCode(statusCode, new ResponseDTO { IsValid = false, Message = message });
            }
            return Ok(new ResponseDTO { IsValid = true, Message = message });
        }

        [HttpDelete("delete/{id}")]
        public async Task<IActionResult> DeleteUser(Guid id)
        {
            var (isSuccess, message, statusCode) = await _userService.DeleteUserAsync(id);
            if (!isSuccess)
            {
                return StatusCode(statusCode, new ResponseDTO { IsValid = false, Message = message });
            }
            return Ok(new ResponseDTO { IsValid = true, Message = message });
        }
    }
}
