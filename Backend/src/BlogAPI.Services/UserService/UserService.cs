using BlogAPI.Core.DTO.User;
using BlogAPI.Core.Entities;
using BlogAPI.Core.FluentUtilities;
using BlogAPI.Infrastruture.UnitOfWork;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

namespace BlogAPI.Services.UserService
{
    public class UserService : IUserService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly ILogger<UserService> _logger;

        public UserService(IUnitOfWork unitOfWork, ILogger<UserService> logger)
        {
            _unitOfWork = unitOfWork;
            _logger = logger;
        }

        public async Task<(bool, string, int, object)> CountUserAsync()
        {
            try
            {
                // Récupère le nombre de utilisateurs qui ne sont pas marqués comme supprimés (soft-delete).
                var nbUser = await _unitOfWork.User.Count();

                // Retourne un tuple de succès avec le nombre de utilisateurs et un statut OK.
                _logger.LogInformation("CountUserAsync: Le nombre de utilisateurs a été récupéré avec succès.");
                return (true, "Nombre de utilisateurs récupéré avec succès.", StatusCodes.Status200OK, nbUser);
            }
            catch (Exception ex)
            {
                // Récupère le message de l'exception interne s'il existe, sinon le message de l'exception principale.
                var innerExceptionMessage = ex.InnerException != null ? ex.InnerException.Message : ex.Message;

                // Enregistre une erreur critique, incluant l'exception, pour toute erreur inattendue lors du comptage des utilisateurs.
                _logger.LogError(ex, $"CountUserAsync: Une erreur inattendue est survenue lors du comptage des utilisateurs : {innerExceptionMessage}.");

                // Retourne un tuple indiquant l'échec, un message d'erreur générique et un statut 500 Internal Server Error.
                return (false, "Une erreur inattendue est survenue lors du comptage des utilisateurs. Veuillez réessayer plus tard.", StatusCodes.Status500InternalServerError, null);
            }
        }

        public async Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> GetAllUsersAsync()
        {
            try
            {
                var users = _unitOfWork.User.GetAll().ToList();
                var userDTOs = users.Select(u => new User
                {
                    Id = u.Id,
                    Nom = u.Nom,
                    Email = u.Email,
                    AddedDate = u.AddedDate,
                    ModifiedDate = u.ModifiedDate
                }).ToList();

                _logger.LogInformation("Successfully retrieved all users.");
                return (true, "Users retrieved successfully.", StatusCodes.Status200OK, userDTOs);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving all users.");
                return (false, "Error retrieving users.", StatusCodes.Status500InternalServerError, null);
            }
        }

        public async Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> GetUserByIdAsync(Guid id)
        {
            try
            {
                var user = await _unitOfWork.User.GetById(id);
                if (user == null)
                {
                    _logger.LogWarning($"User with ID {id} not found.");
                    return (false, "User not found.", StatusCodes.Status404NotFound, null);
                }

                var userDTO = new User
                {
                    Id = user.Id,
                    Nom = user.Nom,
                    Email = user.Email,
                    AddedDate = user.AddedDate,
                    ModifiedDate = user.ModifiedDate
                };

                _logger.LogInformation($"Successfully retrieved user with ID {id}.");
                return (true, "User retrieved successfully.", StatusCodes.Status200OK, userDTO);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error retrieving user with ID {id}.");
                return (false, "Error retrieving user.", StatusCodes.Status500InternalServerError, null);
            }
        }

        public async Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> CreateUserAsync(CreateUserDTO userDto)
        {
            try
            {
                var validator = new CreateUserDTOValidator();
                var validationResult = await validator.ValidateAsync(userDto);
                if (!validationResult.IsValid)
                {
                    var errors = string.Join("; ", validationResult.Errors.Select(e => e.ErrorMessage));
                    _logger.LogWarning($"Validation failed for CreateUserDTO: {errors}");
                    return (false, errors, StatusCodes.Status400BadRequest, null);
                }

                // Check if user with same email already exists
                var existingUser = _unitOfWork.User.GetAll().FirstOrDefault(u => u.Email == userDto.Email);
                if (existingUser != null)
                {
                    _logger.LogWarning($"User with email {userDto.Email} already exists.");
                    return (false, "User with this email already exists.", StatusCodes.Status409Conflict, null);
                }
                
                var user = new User
                {
                    Nom = userDto.Nom,
                    Email = userDto.Email,
                    MotDePasse = userDto.MotDePasse // In a real app, hash this password!
                };

                await _unitOfWork.User.Insert(user);
                _unitOfWork.Save();

                _logger.LogInformation($"User {user.Nom} created successfully with ID {user.Id}.");
                return (true, "User created successfully.", StatusCodes.Status201Created, user.Id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating user.");
                _unitOfWork.Rollback();
                return (false, "Error creating user.", StatusCodes.Status500InternalServerError, null);
            }
        }

        public async Task<(bool IsSuccess, string Message, int StatusCode, object? Data)> UpdateUserAsync(UpdateUserDTO userDto)
        {
            try
            {
                var validator = new UpdateUserDTOValidator();
                var validationResult = await validator.ValidateAsync(userDto);
                if (!validationResult.IsValid)
                {
                    var errors = string.Join("; ", validationResult.Errors.Select(e => e.ErrorMessage));
                    _logger.LogWarning($"Validation failed for UpdateUserDTO: {errors}");
                    return (false, errors, StatusCodes.Status400BadRequest, null);
                }

                if (string.IsNullOrWhiteSpace(userDto.Id) || !Guid.TryParse(userDto.Id, out Guid parsedUserDtoId))
                {
                    return (false, "L'identifiant de l'élève est invalide.", StatusCodes.Status400BadRequest, null);
                }

                var existingUser = await _unitOfWork.User.GetById(parsedUserDtoId);
                if (existingUser == null)
                {
                    _logger.LogWarning($"User with ID {userDto.Id} not found for update.");
                    return (false, "User not found.", StatusCodes.Status404NotFound, null);
                }

                // Check if another user with the same email already exists
                var userWithSameEmail = _unitOfWork.User.GetAll().FirstOrDefault(u => u.Email == userDto.Email && u.Id != parsedUserDtoId);
                if (userWithSameEmail != null)
                {
                    _logger.LogWarning($"Another user with email {userDto.Email} already exists.");
                    return (false, "Another user with this email already exists.", StatusCodes.Status409Conflict, null);
                }

                existingUser.Nom = userDto.Nom;
                existingUser.Email = userDto.Email;
                if (!string.IsNullOrEmpty(userDto.MotDePasse))
                {
                    existingUser.MotDePasse = userDto.MotDePasse; // In a real app, hash this password!
                }

                _unitOfWork.User.Update(existingUser);
                _unitOfWork.Save();

                _logger.LogInformation($"User {existingUser.Nom} updated successfully with ID {existingUser.Id}.");
                return (true, "User updated successfully.", StatusCodes.Status200OK, existingUser.Id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error updating user with ID {userDto.Id}.");
                _unitOfWork.Rollback();
                return (false, "Error updating user.", StatusCodes.Status500InternalServerError, null);
            }
        }

        public async Task<(bool IsSuccess, string Message, int StatusCode)> DeleteUserAsync(Guid id)
        {
            try
            {
                var user = await _unitOfWork.User.GetById(id);
                if (user == null)
                {
                    _logger.LogWarning($"User with ID {id} not found for deletion.");
                    return (false, "User not found.", StatusCodes.Status404NotFound);
                }

                await _unitOfWork.User.Delete(id);
                _unitOfWork.Save();

                _logger.LogInformation($"User with ID {id} deleted successfully.");
                return (true, "User deleted successfully.", StatusCodes.Status200OK);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error deleting user with ID {id}.");
                _unitOfWork.Rollback();
                return (false, "Error deleting user.", StatusCodes.Status500InternalServerError);
            }
        }
    }
}
