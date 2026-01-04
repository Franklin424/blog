namespace BlogAPI.Core.DTO.User
{
    public class UpdateUserDTO
    {
        public String Id { get; set; }
        public string Nom { get; set; } 
        public string Email { get; set; } 
        public string? MotDePasse { get; set; }
    }
}
