namespace BlogAPI.Core.Entities
{
    public class Category : BaseEntity
    {
        public string Nom { get; set; }
        public string Description { get; set; }
        public virtual ICollection<Post>? Posts { get; set; }
    }
}
