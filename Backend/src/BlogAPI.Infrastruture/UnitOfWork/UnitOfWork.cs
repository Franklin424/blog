using BlogAPI.Infrastructure.GenericRepository;
using BlogAPI.Infrastruture.Data;
using BlogAPI.Infrastruture.Repositories;
using Microsoft.Extensions.Logging;

namespace BlogAPI.Infrastruture.UnitOfWork
{
    public class UnitOfWork : IUnitOfWork
    {
        #region Repositories
        public IUserRepository User { get; private set; }
        #endregion

        #region Constructor
        public readonly AppDbContext _ctx;
        private bool _disposed;
        private string _errorMessage = string.Empty;
        private readonly ILogger _logger;

        public UnitOfWork(AppDbContext ctx, ILoggerFactory loggerFactory)
        {
            _ctx = ctx;
            _logger = loggerFactory.CreateLogger("logs");
            User = new UserRepository(ctx, _logger);
        }
        #endregion

        #region Dispose and RollBack Methods 
        public void Dispose()
        {
            Dispose(true);
            GC.SuppressFinalize(this);
        }

        public void Rollback()
        {
            _ctx.Dispose();
        }

        protected virtual void Dispose(bool disposing)
        {
            if (!_disposed)
                if (disposing)
                    _ctx.Dispose();
            _disposed = true;
        }

        public void Save()
        {
            _ctx.SaveChanges();
        }
        #endregion
    }
}
