namespace QuanLyPhongTro.Server.Models
{
    public class UserDTO
    {
        public string UserName { get; set; }
        public string Password { get; set; } // FE gửi password, backend sẽ hash
        public string FullName { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
    }
}
