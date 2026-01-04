using System.ComponentModel.DataAnnotations.Schema;

namespace BlogAPI.Core.Entities
{
    public class Post : BaseEntity
    {
        public string Titre { get; set; }

        public string Contenu { get; set; }

        public Guid? UserId { get; set; }
        [ForeignKey(nameof(UserId))]
        public virtual User? User { get; set; }

        public virtual ICollection<Comment>? Comments { get; set; }
        public virtual ICollection<Category>? Categories { get; set; }
    }
}
