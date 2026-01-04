using Microsoft.Extensions.Logging;
using BlogAPI.Core.Entities;
using BlogAPI.Infrastruture.Data;
using BlogAPI.Infrastruture.GenericRepository;

namespace BlogAPI.Infrastruture.Repositories
{
    public class UserRepository : GenericRepository<User>, IUserRepository
    {
        public UserRepository(AppDbContext ctx, ILogger logger) : base(ctx, logger)
        {
        }
    }
}
