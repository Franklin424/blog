using BlogAPI.Core.Entities;
using BlogAPI.Infrastructure.GenericRepository;
using BlogAPI.Infrastruture.Data;
using BlogAPI.Infrastruture.GenericRepository;
using Microsoft.Extensions.Logging;

namespace BlogAPI.Infrastruture.Repositories
{
    public class UserRepository : GenericRepository<User>, IUserRepository
    {
        public UserRepository(AppDbContext ctx, ILogger logger) : base(ctx, logger)
        {
        }
    }
}
