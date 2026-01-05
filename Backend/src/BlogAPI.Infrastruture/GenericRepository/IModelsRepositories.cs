using BlogAPI.Core.Entities;
using BlogAPI.Infrastruture.GenericRepository;

namespace BlogAPI.Infrastructure.GenericRepository
{
    #region Identity
    public interface IUserRepository : IGenericRepository<User> { }
    #endregion

}
