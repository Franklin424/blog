using System.ComponentModel.DataAnnotations.Schema;

namespace BlogAPI.Core.Entities
{
    public class Comment : BaseEntity
    {
        public string Texte { get; set; } 

        public Guid? PostId { get; set; }
        [ForeignKey(nameof(PostId))]
        public virtual Post? Post { get; set; }

        public Guid? UserId { get; set; }
        [ForeignKey(nameof(UserId))]
        public virtual User? User { get; set; }
    }
}
