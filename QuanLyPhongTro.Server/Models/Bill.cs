namespace QuanLyPhongTro.Server.Models
{
    public class Bill
    {
        public int BillId { get; set; }
        public int ContractId { get; set; }
        public Contract? Contract { get; set; }
        public string BillType { get; set; }
        public double? OldIndex { get; set; }
        public double? NewIndex { get; set; }
        public decimal Amount { get; set; }
        public int BillMonth { get; set; }
        public int BillYear { get; set; }
        public string Status { get; set; }
        public DateTime CreatedAt { get; set; }
        public ICollection<Payment>? Payments { get; set; }
    }
}
