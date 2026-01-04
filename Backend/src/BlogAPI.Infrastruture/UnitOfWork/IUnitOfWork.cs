using BlogAPI.Infrastruture.Repositories;

namespace BlogAPI.Infrastruture.UnitOfWork
{
    public interface IUnitOfWork
    {
        IUserRepository User { get; }
        void Rollback();
        void Save();
    }
}
