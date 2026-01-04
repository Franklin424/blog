using BlogAPI.Core.Entities;
using BlogAPI.Infrastruture.GenericRepository;

namespace BlogAPI.Infrastruture.Repositories
{
    public interface IUserRepository : IGenericRepository<User>
    {
        // Add any User-specific repository methods here if needed
    }
}
