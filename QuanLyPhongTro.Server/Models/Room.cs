namespace QuanLyPhongTro.Server.Models;
using System.Diagnostics.Contracts;

public class Room
{
    public int RoomId { get; set; }
    public string RoomCode { get; set; }
    public string RoomName { get; set; }
    public double Area { get; set; }
    public decimal Price { get; set; }
    public string Status { get; set; }
    public string Description { get; set; }
    public int? Floor { get; set; }
    public DateTime CreatedAt { get; set; }
    public ICollection<Contract>? Contracts { get; set; }
}