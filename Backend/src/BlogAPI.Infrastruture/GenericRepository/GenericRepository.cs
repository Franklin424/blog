using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using BlogAPI.Core.Entities;
using BlogAPI.Infrastruture.Data;
using System.Linq.Expressions;

namespace BlogAPI.Infrastruture.GenericRepository
{
    public class GenericRepository<T> : IGenericRepository<T> where T : BaseEntity
    {
        #region Constructor
        private readonly AppDbContext _ctx;
        private DbSet<T> entities;
        protected readonly ILogger _logger;

        public GenericRepository(AppDbContext ctx, ILogger logger)
        {
            _ctx = ctx;
            entities = _ctx.Set<T>();
            _logger = logger;
        }
        #endregion

        #region Values Property
        /// <summary>
        /// Gets the DbSet for the current entity type, 
        /// providing direct access to the underlying collection.
        /// </summary>
        DbSet<T> IGenericRepository<T>.Values => entities;
        #endregion

        #region Get By Id method
        /// <summary>
        /// Retrieves an entity by its unique identifier.
        /// </summary>
        /// <param name="id">The GUID of the entity to retrieve.</param>
        /// <returns>The entity if found, otherwise null.</returns>
        public async Task<T?> GetById(Guid id)
        {
            _logger.LogInformation("Attempting to retrieve {EntityType} with ID: {EntityId}", typeof(T).Name, id);
            var entity = await entities.FirstOrDefaultAsync(e => e.Id == id && !e.IsDeleted);
            if (entity == null)
            {
                _logger.LogWarning("{EntityType} with ID: {EntityId} not found.", typeof(T).Name, id);
            }
            else
            {
                _logger.LogInformation("{EntityType} with ID: {EntityId} retrieved successfully.", typeof(T).Name, id);
            }
            return entity;
        }
        #endregion

        #region Get All method
        /// <summary>
        /// Retrieves all entities that have not been soft-deleted.
        /// </summary>
        /// <returns>An enumerable collection of non-deleted entities.</returns>
        public IQueryable<T> GetAll()
        {
            _logger.LogInformation("Retrieving all non-deleted {EntityType} entities.", typeof(T).Name);
            
            // Modified to filter out entities where DeletedDate is not null
            var result = entities.Where(e => e.DeletedDate == null && !e.IsDeleted);
            _logger.LogInformation("Successfully retrieved {Count} non-deleted {EntityType} entities.", result.ToList().Count, typeof(T).Name);
            return result;
        }
        #endregion

        #region Insert Method
        /// <summary>
        /// Inserts a new entity into the database asynchronously.
        /// Sets the <see cref="BaseEntity.AddedDate"/> to the current UTC time.
        /// </summary>
        /// <param name="entity">The entity to insert.</param>
        /// <returns>A task representing the asynchronous operation.</returns>
        /// <exception cref="ArgumentNullException">Thrown if the entity is null.</exception>
        public async Task Insert(T entity)
        {
            if (entity == null)
            {
                _logger.LogError("Attempted to insert a null entity of type {EntityType}.", typeof(T).Name);
                throw new ArgumentNullException(nameof(entity), "Entity to insert cannot be null.");
            }

            entity.AddedDate = DateTime.UtcNow;
            
            await _ctx.AddAsync(entity);
            _logger.LogInformation("Entity of type {EntityType} with ID: {EntityId} marked for insertion. AddedDate set to {AddedDate}.", typeof(T).Name, entity.Id, entity.AddedDate);
        }
        #endregion

        #region Update Method
        /// <summary>
        /// Updates an existing entity in the database.
        /// Sets the <see cref="BaseEntity.ModifiedDate"/> to the current UTC time.
        /// </summary>
        /// <param name="entity">The entity to update.</param>
        /// <returns><c>true</c> if the update operation was successful; otherwise, <c>false</c>.</returns>
        /// <exception cref="ArgumentNullException">Thrown if the entity is null.</exception>
        public bool Update(T entity)
        {
            try
            {
                if (entity == null)
                {
                    _logger.LogError("Attempted to update a null entity of type {EntityType}.", typeof(T).Name);
                    throw new ArgumentNullException(nameof(entity), "Entity to update cannot be null.");
                }

                entity.ModifiedDate = DateTime.UtcNow;
                _ctx.Update(entity);
                
                _logger.LogInformation("Entity of type {EntityType} with ID: {EntityId} marked for update. ModifiedDate set to {ModifiedDate}.", typeof(T).Name, entity.Id, entity.ModifiedDate);
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to update entity of type {EntityType} with ID: {EntityId}. Error: {ErrorMessage}", typeof(T).Name, entity?.Id, ex.Message);
                return false;
            }
        }
        #endregion

        #region Count Method
        /// <summary>
        /// Counts the total number of non-deleted entities in the repository.
        /// </summary>
        /// <returns>The total count of entities where <see cref="BaseEntity.DeletedDate"/> is null.</returns>
        public async Task<int> Count()
        {
            _logger.LogInformation("Counting all non-deleted {EntityType} entities.", typeof(T).Name);
            // Modified to count only entities where DeletedDate is not null
            var count = await entities.CountAsync(e => e.DeletedDate == null && !e.IsDeleted);
            _logger.LogInformation("Found {Count} non-deleted {EntityType} entities.", count, typeof(T).Name);
            return count;
        }
        #endregion

        #region Delete Method
        /// <summary>
        /// Soft-deletes an entity by setting its <see cref="BaseEntity.DeletedDate"/> to the current UTC time.
        /// The entity is not physically removed from the database.
        /// </summary>
        /// <param name="id">The GUID of the entity to soft-delete.</param>
        /// <returns><c>true</c> if the soft-deletion was successful; otherwise, <c>false</c>.</returns>
        /// <exception cref="ArgumentNullException">Thrown if the entity with the specified ID is not found.</exception>
        public async Task<bool> Delete(Guid id)
        {
            try
            {
                _logger.LogInformation("Attempting to soft-delete {EntityType} with ID: {EntityId}.", typeof(T).Name, id);
                var entity = await GetById(id); // Use the Get method to retrieve the entity

                if (entity == null)
                {
                    _logger.LogError("Cannot soft-delete {EntityType} with ID: {EntityId}. Entity not found.", typeof(T).Name, id);
                    throw new ArgumentNullException(nameof(entity), $"Entity of type {typeof(T).Name} with ID {id} not found for deletion.");
                }

                entity.DeletedDate = DateTime.UtcNow;
                entity.IsDeleted = true; // Mark the entity as deleted
                
                _ctx.Update(entity); // Mark entity as modified
                _logger.LogInformation("{EntityType} with ID: {EntityId} successfully soft-deleted. DeletedDate set to {DeletedDate}.", typeof(T).Name, id, entity.DeletedDate);
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to soft-delete entity of type {EntityType} with ID: {EntityId}. Error: {ErrorMessage}", typeof(T).Name, id, ex.Message);
                return false;
            }
        }
        #endregion

        #region Find Method
        /// <summary>
        /// Finds entities based on a predicate, 
        /// with optional includes, ordering, pagination (skip & take), and tracking options.
        /// </summary>
        /// <param name="predicate"></param>
        /// <param name="includes"></param>
        /// <param name="orderBy"></param>
        /// <param name="skip"></param>
        /// <param name="take"></param>
        /// <param name="disableTracking"></param>
        /// <returns></returns>
        public IEnumerable<T> Find(
                Expression<Func<T, bool>>? predicate = null,
                Func<IQueryable<T>, IQueryable<T>>? includes = null,
                Func<IQueryable<T>, IOrderedQueryable<T>>? orderBy = null,
                int? skip = null,
                int? take = null,
                bool disableTracking = false)
        {

            IQueryable<T> query = entities;

            if (disableTracking)
            {
                query = query.AsNoTracking();
            }

            if (predicate != null)
            {
                query = query.Where(predicate);
            }

            //Appliquer des includes complexes(comme des includes imbriqués)
            if (includes != null)
            {
                query = includes(query);
            }

            if (orderBy != null)
            {
                query = orderBy(query);
            }

            if (skip.HasValue)
            {
                query = query.Skip(skip.Value);
            }

            if (take.HasValue)
            {
                query = query.Take(take.Value);
            }

            return query.ToList();
        }
        #endregion

        #region Count with predicate Method
        /// <summary>
        /// Counts the number of entities in the repository that match a given predicate.
        /// </summary>
        /// <param name="predicate"></param>
        /// <returns></returns>
        public async Task<int> CountAsync(Expression<Func<T, bool>>? predicate = null)
        {
            IQueryable<T> query = entities;

            if (predicate != null)
                query = query.Where(predicate);

            return await query.CountAsync();
        }
        #endregion
    }
}
