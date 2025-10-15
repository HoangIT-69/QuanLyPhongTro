using QuanLyPhongTro.Server.Models;

public class Tenant
{
    public int TenantId { get; set; }
    public int? UserId { get; set; }           
    public User? User { get; set; }             

    public string FullName { get; set; }
    public string Phone { get; set; }
    public string Email { get; set; }
    public string IdentityNumber { get; set; }
    public string Address { get; set; }
    public string Gender { get; set; }
    public DateTime DateOfBirth { get; set; }
    public DateTime CreatedAt { get; set; }
    public ICollection<Contract>? Contracts { get; set; }
}