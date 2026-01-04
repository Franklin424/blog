using Microsoft.EntityFrameworkCore;
using BlogAPI.Core.Entities;
using System.Linq.Expressions;

namespace BlogAPI.Infrastruture.GenericRepository
{
    public interface IGenericRepository<T> where T : BaseEntity
    {
        /// <summary>
        /// Gets the DbSet for the current entity type, 
        /// providing direct access to the underlying collection.
        /// </summary>
        DbSet<T> Values { get; }

        /// <summary>
        /// Retrieves all entities that have not been soft-deleted.
        /// </summary>
        /// <returns></returns>
        IQueryable<T> GetAll();

        /// <summary>
        /// Inserts a new entity into the database.
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        Task Insert(T entity);

        /// <summary>
        /// Retrieves an entity by its unique identifier.
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        Task<T?> GetById(Guid id);

        /// <summary>
        /// Updates an existing entity in the database.
        /// </summary>
        /// <param name="entity"></param>
        /// <returns></returns>
        bool Update(T entity);

        /// <summary>
        /// Deletes an entity by marking it as soft-deleted.
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        Task<bool> Delete(Guid id);

        /// <summary>
        /// Counts the number of entities in the database that have not been soft-deleted.
        /// </summary>
        /// <returns></returns>
        Task<int> Count();

        /// <summary>
        /// Finds entities based on a predicate, 
        /// with optional includes, ordering, pagination(skip & take) , and tracking options.
        /// </summary>
        /// <param name="predicate"></param>
        /// <param name="includes"></param>
        /// <param name="orderBy"></param>
        /// <param name="skip"></param>
        /// <param name="take"></param>
        /// <param name="disableTracking"></param>
        /// <returns></returns>
        IEnumerable<T> Find(
                Expression<Func<T, bool>>? predicate = null,
                Func<IQueryable<T>, IQueryable<T>>? includes = null,
                Func<IQueryable<T>, IOrderedQueryable<T>>? orderBy = null,
                int? skip = null,
                int? take = null,
                bool disableTracking = false);

        /// <summary>
        /// Counts the number of entities in the repository that match a given predicate.
        /// </summary>
        /// <param name="predicate"></param>
        /// <returns></returns>
        Task<int> CountAsync(Expression<Func<T, bool>>? predicate = null);
    }
}
