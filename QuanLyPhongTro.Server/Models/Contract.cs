namespace QuanLyPhongTro.Server.Models;

public class Contract
{
    public int ContractId { get; set; }
    public int RoomId { get; set; }
    public Room? Room { get; set; }
    public int TenantId { get; set; }
    public Tenant? Tenant { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public decimal Deposit { get; set; }
    public string Status { get; set; }
    public DateTime CreatedAt { get; set; }
    public ICollection<Bill>? Bills { get; set; }
}