namespace BlogAPI.Core.Entities
{
    public class User : BaseEntity
    {
        public String Nom { get; set; }
        public String Email { get; set; }
        public String MotDePasse { get; set; }
        public virtual ICollection<Post>? Posts { get; set; }
    }
}
